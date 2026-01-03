import { PutObjectCommand } from "@aws-sdk/client-s3";
import type { StorageClient } from "./client";

export interface UploadOptions {
  key: string;
  body: Buffer | Uint8Array | string;
  contentType?: string;
  metadata?: Record<string, string>;
}

export async function uploadFile(
  client: StorageClient,
  bucket: string,
  options: UploadOptions,
  endpoint?: string
): Promise<{ key: string; url: string }> {
  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: options.key,
    Body: options.body,
    ContentType: options.contentType,
    Metadata: options.metadata,
  });

  await client.send(command);

  // Construct public URL if endpoint is provided
  const url = endpoint
    ? `${endpoint}/${bucket}/${options.key}`
    : `https://${bucket}.s3.amazonaws.com/${options.key}`;

  return {
    key: options.key,
    url,
  };
}

export async function uploadBuffer(
  client: StorageClient,
  bucket: string,
  buffer: Buffer,
  key: string,
  contentType?: string,
  endpoint?: string
): Promise<{ key: string; url: string }> {
  return uploadFile(client, bucket, {
    key,
    body: buffer,
    contentType,
  }, endpoint);
}

