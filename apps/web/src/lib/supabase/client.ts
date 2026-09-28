"use client";

import { createBrowserClient } from "@getonyx/database";

export function getSupabaseBrowserClient() {
  return createBrowserClient();
}

