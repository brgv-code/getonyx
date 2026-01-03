import { createServerClient } from "@saas-template/database";
import { NextResponse, type NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");

  if (code) {
    const supabase = createServerClient({
      get: (name: string) => {
        return request.cookies.get(name)
          ? { value: request.cookies.get(name)!.value }
          : undefined;
      },
      set: (name: string, value: string, options?: any) => {
        request.cookies.set({
          name,
          value,
          ...options,
        });
      },
    });

    await supabase.auth.exchangeCodeForSession(code);
  }

  // URL to redirect to after sign in process completes
  return NextResponse.redirect(requestUrl.origin);
}

