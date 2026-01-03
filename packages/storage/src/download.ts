import { GetObjectCommand } from "@aws-sdk/client-s3";
import type { StorageClient } from "./client";

export async function getFile(
  client: StorageClient,
  bucket: string,
  key: string
): Promise<{ body: ReadableStream; contentType?: string }> {
  const command = new GetObjectCommand({
    Bucket: bucket,
    Key: key,
  });

  const response = await client.send(command);

  if (!response.Body) {
    throw new Error(`File not found: ${key}`);
  }

  return {
    body: response.Body as ReadableStream,
    contentType: response.ContentType,
  };
}

export async function getFileUrl(
  client: StorageClient,
  bucket: string,
  key: string,
  expiresIn: number = 3600
): Promise<string> {
  // For presigned URLs, you would use getSignedUrl
  // This is a simplified version - adjust based on your needs
  return `${client.config.endpoint}/${bucket}/${key}`;
}

