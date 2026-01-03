import { createServerClient } from "@saas-template/database";
import { cookies } from "next/headers";

export async function getSupabaseServerClient() {
  const cookieStore = await cookies();
  return createServerClient(cookieStore);
}

