import { createServerClient } from "@getonyx/database";
import { cookies } from "next/headers";

export async function getSupabaseServerClient() {
  const cookieStore = await cookies();
  return createServerClient(cookieStore);
}

