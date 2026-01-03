import { createServerClient } from "@saas-template/database";
import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  // Skip middleware for test-health page and API routes
  if (
    request.nextUrl.pathname.startsWith("/test-health") ||
    request.nextUrl.pathname.startsWith("/api")
  ) {
    return NextResponse.next();
  }

  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  // Only initialize Supabase if env vars are available
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    // Skip auth if env vars are not configured (for testing)
    return response;
  }

  try {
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
        response = NextResponse.next({
          request: {
            headers: request.headers,
          },
        });
        response.cookies.set({
          name,
          value,
          ...options,
        });
      },
    });

    await supabase.auth.getUser();
  } catch (error) {
    // If Supabase initialization fails, continue without auth
    // This allows the app to work even if Supabase is not configured
    console.warn("Supabase middleware error (continuing without auth):", error);
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     * - test-health (testing page)
     * - api routes (handled separately)
     */
    "/((?!_next/static|_next/image|favicon.ico|test-health|api|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};

