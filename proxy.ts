import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

const PUBLIC_PATHS = ["/login", "/register"];

const ROLE_ROUTES: Record<string, string[]> = {
  customer: ["/menu", "/orders", "/checkout", "/order-confirmed"],
  chef: ["/kitchen"],
  delivery: ["/delivery"],
  admin: ["/dashboard"],
};

const ROLE_HOME: Record<string, string> = {
  customer: "/menu",
  chef: "/kitchen",
  delivery: "/delivery",
  admin: "/dashboard",
};

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow public paths
  if (PUBLIC_PATHS.some((p) => pathname.startsWith(p))) {
    return NextResponse.next();
  }

  // Check for session cookie (optimistic check)
  const sessionCookie = getSessionCookie(request);
  if (!sessionCookie) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Validate session against backend
  try {
    const res = await fetch(`${API_URL}/api/auth/get-session`, {
      headers: {
        cookie: request.headers.get("cookie") || "",
      },
    });

    if (!res.ok) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    const data = await res.json();
    if (!data?.user) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    const role: string = data.user.role;

    // Root redirect to role home
    if (pathname === "/") {
      return NextResponse.redirect(
        new URL(ROLE_HOME[role] ?? "/login", request.url),
      );
    }

    // Check role-based access
    const allowedPaths = ROLE_ROUTES[role] ?? [];
    const hasAccess = allowedPaths.some((p) => pathname.startsWith(p));

    if (!hasAccess) {
      return NextResponse.redirect(
        new URL(ROLE_HOME[role] ?? "/login", request.url),
      );
    }

    // Pass user info downstream via headers
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-user-id", data.user.id);
    requestHeaders.set("x-user-role", role);
    requestHeaders.set("x-user-email", data.user.email);
    requestHeaders.set("x-user-name", data.user.name ?? "");

    return NextResponse.next({
      request: { headers: requestHeaders },
    });
  } catch {
    return NextResponse.redirect(new URL("/login", request.url));
  }
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon\\.ico|.*\\.(?:png|svg|jpg|jpeg|gif|webp)$|api/).*)",
  ],
};
