"use client";

import { createBrowserClient } from "@saas-template/database";

export function getSupabaseBrowserClient() {
  return createBrowserClient();
}

