import "server-only";
import { cookies } from "next/headers";
import type { User } from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

export async function getServerSession(): Promise<{
  user: User;
  token: string;
} | null> {
  const cookieStore = await cookies();
  const allCookies = cookieStore.getAll();

  // Forward all cookies to the backend for session validation
  const cookieHeader = allCookies
    .map((c) => `${c.name}=${c.value}`)
    .join("; ");

  if (!cookieHeader) return null;

  try {
    const res = await fetch(`${API_URL}/api/auth/get-session`, {
      headers: { cookie: cookieHeader },
      cache: "no-store",
    });

    if (!res.ok) return null;

    const data = await res.json();
    if (!data?.user) return null;

    return {
      user: data.user,
      token: data.session?.token ?? "",
    };
  } catch {
    return null;
  }
}

export async function getAuthCookieHeader(): Promise<string> {
  const cookieStore = await cookies();
  return cookieStore
    .getAll()
    .map((c) => `${c.name}=${c.value}`)
    .join("; ");
}
