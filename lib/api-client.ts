import "server-only";
import { getAuthCookieHeader } from "./auth-server";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

export class ApiResponseError extends Error {
  constructor(
    public status: number,
    public code: string,
    public description: string,
  ) {
    super(description);
    this.name = "ApiResponseError";
  }
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const cookieHeader = await getAuthCookieHeader();

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(cookieHeader ? { cookie: cookieHeader } : {}),
      ...options.headers,
    },
    cache: "no-store",
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({
      error: "UNKNOWN",
      message: "Error inesperado",
    }));

    throw new ApiResponseError(res.status, body.error, body.message);
  }

  return res.json();
}
