"use server";

import { createClient } from "@saas-template/database";
import { model } from "@saas-template/ai";
import { generateText } from "ai";
import { createStorageClient, uploadBuffer } from "@saas-template/storage";
import { env } from "@/env.mjs";

export interface TestResult {
  success: boolean;
  message: string;
  latency: number;
}

export async function testDatabaseConnection(): Promise<TestResult> {
  const startTime = Date.now();

  try {
    // Check if env vars are set
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      const latency = Date.now() - startTime;
      return {
        success: false,
        message: "Supabase environment variables not configured. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY",
        latency,
      };
    }

    const supabase = createClient();

    // Test connection by attempting a lightweight query
    // Try common table names, or just verify the client can make requests
    const testTables = ["users", "profiles"];
    let connectionWorks = false;
    let lastError: string | null = null;

    for (const table of testTables) {
      const { error } = await supabase.from(table).select("id").limit(1);
      
      if (!error) {
        connectionWorks = true;
        break;
      }
      
      lastError = error.message;
      
      // If error is about table not existing, connection still works
      if (error.message.includes("does not exist") || 
          error.message.includes("relation") ||
          error.code === "42P01") {
        connectionWorks = true;
        break;
      }
    }

    const latency = Date.now() - startTime;

    if (connectionWorks) {
      return {
        success: true,
        message: "Database connection successful",
        latency,
      };
    }

    // If we got here, there might be a connection issue
    // But check if it's a network error vs a query error
    const isNetworkError = lastError?.includes("fetch") || 
                           lastError?.includes("network") ||
                           lastError?.includes("ENOTFOUND");

    return {
      success: !isNetworkError,
      message: isNetworkError
        ? `Connection failed: ${lastError}`
        : `Connection established (${lastError})`,
      latency,
    };
  } catch (error) {
    const latency = Date.now() - startTime;
    const errorMessage = error instanceof Error ? error.message : "Unknown database error";
    
    return {
      success: false,
      message: `Database error: ${errorMessage}`,
      latency,
    };
  }
}

export async function testAIGeneration(): Promise<TestResult & { response?: string }> {
  const startTime = Date.now();

  try {
    // Check if env vars are set
    if (!process.env.OPENAI_API_KEY) {
      const latency = Date.now() - startTime;
      return {
        success: false,
        message: "OpenAI API key not configured. Please set OPENAI_API_KEY",
        latency,
        response: undefined,
      };
    }

    const result = await generateText({
      model,
      prompt: "Reply with 'OK'",
      maxTokens: 10,
    });

    const latency = Date.now() - startTime;
    const responseText = result.text.trim();

    return {
      success: true,
      message: "AI generation successful",
      latency,
      response: responseText,
    };
  } catch (error) {
    const latency = Date.now() - startTime;
    return {
      success: false,
      message: error instanceof Error ? error.message : "Unknown AI error",
      latency,
      response: undefined,
    };
  }
}

export interface StorageUploadResult {
  success: boolean;
  message: string;
  url?: string;
  latency: number;
}

export async function testStorageUpload(
  file: File
): Promise<StorageUploadResult> {
  const startTime = Date.now();

  try {
    // Check if R2 is configured
    if (
      !env.R2_ENDPOINT ||
      !env.R2_ACCESS_KEY_ID ||
      !env.R2_SECRET_ACCESS_KEY ||
      !env.R2_BUCKET_NAME
    ) {
      const latency = Date.now() - startTime;
      return {
        success: false,
        message: "R2 storage not configured. Missing environment variables.",
        latency,
      };
    }

    // Create storage client
    const storageClient = createStorageClient({
      endpoint: env.R2_ENDPOINT,
      region: "auto",
      accessKeyId: env.R2_ACCESS_KEY_ID,
      secretAccessKey: env.R2_SECRET_ACCESS_KEY,
      bucket: env.R2_BUCKET_NAME,
    });

    // Convert file to buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Generate a unique key
    const key = `test-health/${Date.now()}-${file.name}`;

    // Upload file
    const result = await uploadBuffer(
      storageClient,
      env.R2_BUCKET_NAME,
      buffer,
      key,
      file.type,
      env.R2_ENDPOINT
    );

    const latency = Date.now() - startTime;

    return {
      success: true,
      message: "File uploaded successfully",
      url: result.url,
      latency,
    };
  } catch (error) {
    const latency = Date.now() - startTime;
    return {
      success: false,
      message: error instanceof Error ? error.message : "Unknown storage error",
      latency,
    };
  }
}

