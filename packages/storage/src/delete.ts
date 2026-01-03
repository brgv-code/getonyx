import { DeleteObjectCommand } from "@aws-sdk/client-s3";
import type { StorageClient } from "./client";

export async function deleteFile(
  client: StorageClient,
  bucket: string,
  key: string
): Promise<void> {
  const command = new DeleteObjectCommand({
    Bucket: bucket,
    Key: key,
  });

  await client.send(command);
}

