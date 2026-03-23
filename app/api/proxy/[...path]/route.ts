import { cookies } from "next/headers";
import type { NextRequest } from "next/server";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

async function handler(request: NextRequest) {
  const pathname = request.nextUrl.pathname.replace(/^\/api\/proxy\//, "");
  const url = new URL(`${API_URL}/${pathname}`);

  // Forward query params
  request.nextUrl.searchParams.forEach((v, k) => url.searchParams.set(k, v));

  // Forward auth cookies
  const cookieStore = await cookies();
  const cookieHeader = cookieStore
    .getAll()
    .map((c) => `${c.name}=${c.value}`)
    .join("; ");

  const headers = new Headers();
  const contentType = request.headers.get("Content-Type");
  if (contentType) headers.set("Content-Type", contentType);
  if (cookieHeader) headers.set("cookie", cookieHeader);

  const body = ["GET", "HEAD"].includes(request.method)
    ? undefined
    : await request.text();

  const res = await fetch(url.toString(), {
    method: request.method,
    headers,
    body,
  });

  const data = await res.text();
  const responseHeaders = new Headers({
    "Content-Type": res.headers.get("Content-Type") ?? "application/json",
  });

  // Forward session cookies so the browser persists the auth session
  const setCookie = res.headers.getSetCookie?.() ?? [];
  for (const cookie of setCookie) {
    responseHeaders.append("Set-Cookie", cookie);
  }

  return new Response(data, {
    status: res.status,
    headers: responseHeaders,
  });
}

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const PUT = handler;
export const DELETE = handler;
