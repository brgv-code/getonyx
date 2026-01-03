"use client";

import { useState } from "react";
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Badge } from "@saas-template/ui";
import {
  testDatabaseConnection,
  testAIGeneration,
  testStorageUpload,
  type TestResult,
  type StorageUploadResult,
} from "./actions";

export default function TestHealthPage() {
  const [uiTestActive, setUiTestActive] = useState(false);
  const [dbTest, setDbTest] = useState<TestResult | null>(null);
  const [dbLoading, setDbLoading] = useState(false);
  const [aiTest, setAiTest] = useState<(TestResult & { response?: string }) | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [storageTest, setStorageTest] = useState<StorageUploadResult | null>(null);
  const [storageLoading, setStorageLoading] = useState(false);

  const handleDatabaseTest = async () => {
    setDbLoading(true);
    setDbTest(null);
    try {
      const result = await testDatabaseConnection();
      setDbTest(result);
    } catch (error) {
      setDbTest({
        success: false,
        message: error instanceof Error ? error.message : "Unknown error",
        latency: 0,
      });
    } finally {
      setDbLoading(false);
    }
  };

  const handleAITest = async () => {
    setAiLoading(true);
    setAiTest(null);
    try {
      const result = await testAIGeneration();
      setAiTest(result);
    } catch (error) {
      setAiTest({
        success: false,
        message: error instanceof Error ? error.message : "Unknown error",
        latency: 0,
        response: undefined,
      });
    } finally {
      setAiLoading(false);
    }
  };

  const handleStorageTest = async (file: File) => {
    setStorageLoading(true);
    setStorageTest(null);
    try {
      const result = await testStorageUpload(file);
      setStorageTest(result);
    } catch (error) {
      setStorageTest({
        success: false,
        message: error instanceof Error ? error.message : "Unknown error",
        latency: 0,
      });
    } finally {
      setStorageLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleStorageTest(file);
    }
  };

  return (
    <div className="container mx-auto p-8 max-w-7xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">System Diagnostics</h1>
        <p className="text-muted-foreground">
          Integration smoke tests for core services. All systems should show
          green for a healthy setup.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card 1: UI System */}
        <Card>
          <CardHeader>
            <CardTitle>UI System</CardTitle>
            <CardDescription>
              Test Tailwind CSS and Shadcn/UI component rendering
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              onClick={() => setUiTestActive(!uiTestActive)}
              variant={uiTestActive ? "default" : "outline"}
            >
              {uiTestActive ? "Active" : "Inactive"}
            </Button>
            <div className="flex items-center gap-2">
              <Badge variant={uiTestActive ? "success" : "secondary"}>
                {uiTestActive ? "✓ UI Working" : "Test UI"}
              </Badge>
              <span className="text-sm text-muted-foreground">
                Toggle button to verify styling
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Card 2: Database */}
        <Card>
          <CardHeader>
            <CardTitle>Database Connection</CardTitle>
            <CardDescription>
              Test Supabase database connectivity
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              onClick={handleDatabaseTest}
              disabled={dbLoading}
              variant="outline"
            >
              {dbLoading ? "Testing..." : "Ping DB"}
            </Button>
            {dbTest && (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Badge variant={dbTest.success ? "success" : "error"}>
                    {dbTest.success ? "✓ Connected" : "✗ Failed"}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    {dbTest.latency}ms
                  </span>
                </div>
                <p className="text-sm">{dbTest.message}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Card 3: AI Service */}
        <Card>
          <CardHeader>
            <CardTitle>AI Service</CardTitle>
            <CardDescription>
              Test OpenAI API via Vercel AI SDK
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              onClick={handleAITest}
              disabled={aiLoading}
              variant="outline"
            >
              {aiLoading ? "Testing..." : "Test LLM"}
            </Button>
            {aiTest && (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Badge variant={aiTest.success ? "success" : "error"}>
                    {aiTest.success ? "✓ Working" : "✗ Failed"}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    {aiTest.latency}ms
                  </span>
                </div>
                <p className="text-sm">{aiTest.message}</p>
                {aiTest.response && (
                  <div className="p-3 bg-muted rounded-md">
                    <p className="text-sm font-mono">{aiTest.response}</p>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Card 4: Storage (R2) */}
        <Card>
          <CardHeader>
            <CardTitle>Storage (R2/S3)</CardTitle>
            <CardDescription>
              Test Cloudflare R2 file upload functionality
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <input
                type="file"
                onChange={handleFileChange}
                disabled={storageLoading}
                className="block w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90 cursor-pointer disabled:opacity-50"
              />
              {storageLoading && (
                <p className="text-sm text-muted-foreground">Uploading...</p>
              )}
            </div>
            {storageTest && (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Badge variant={storageTest.success ? "success" : "error"}>
                    {storageTest.success ? "✓ Uploaded" : "✗ Failed"}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    {storageTest.latency}ms
                  </span>
                </div>
                <p className="text-sm">{storageTest.message}</p>
                {storageTest.url && (
                  <div className="p-3 bg-muted rounded-md">
                    <p className="text-sm font-mono break-all">
                      <a
                        href={storageTest.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        {storageTest.url}
                      </a>
                    </p>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Overall Status */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>System Status</CardTitle>
          <CardDescription>Overall health check summary</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <Badge
              variant={
                uiTestActive &&
                dbTest?.success &&
                aiTest?.success &&
                storageTest?.success
                  ? "success"
                  : "secondary"
              }
              className="text-lg px-4 py-2"
            >
              {uiTestActive &&
              dbTest?.success &&
              aiTest?.success &&
              storageTest?.success
                ? "✓ All Systems Operational"
                : "⚠ Tests Pending"}
            </Badge>
            <div className="text-sm text-muted-foreground">
              {[
                uiTestActive && "UI",
                dbTest?.success && "Database",
                aiTest?.success && "AI",
                storageTest?.success && "Storage",
              ]
                .filter(Boolean)
                .join(" • ") || "No tests completed"}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

