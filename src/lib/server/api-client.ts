import "server-only";
import { cookies } from "next/headers";
import { backendFetch } from "./backend-fetch";
import { openSession, SESSION_COOKIE } from "./session";
import type { APIBaseResponse } from "@/interface/global/api.interface";

const FALLBACK_ERROR =
  "Terjadi kesalahan, silahkan coba beberapa saat lagi!";

export interface ApiRequestOptions {
  method: "GET" | "POST" | "PUT" | "DELETE";
  path: string;
  query?: Record<string, string | number | undefined>;
  json?: unknown;
  form?: FormData;
  withSession?: boolean;
}

export async function apiRequest<T>({
  method,
  path,
  query,
  json,
  form,
  withSession,
}: ApiRequestOptions): Promise<APIBaseResponse<T>> {
  let accessToken: string | undefined;
  if (withSession) {
    const cookieStore = await cookies();
    const session = openSession(cookieStore.get(SESSION_COOKIE)?.value);
    if (!session) {
      return { status: "error", message: "unauthorized" };
    }
    accessToken = session.accessToken;
  }

  let body: Uint8Array | undefined;
  let contentType: string | undefined;
  if (json !== undefined) {
    body = new TextEncoder().encode(JSON.stringify(json));
    contentType = "application/json";
  } else if (form) {
    const encoded = new Response(form);
    body = new Uint8Array(await encoded.arrayBuffer());
    contentType = encoded.headers.get("content-type") ?? undefined;
  }

  try {
    const response = await backendFetch({
      method,
      path,
      query,
      body,
      contentType,
      accessToken,
    });
    if (response.status === 204) {
      return { status: "success" };
    }
    return (await response.json()) as APIBaseResponse<T>;
  } catch {
    return { status: "error", message: FALLBACK_ERROR };
  }
}
