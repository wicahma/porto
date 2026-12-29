"use server";

import { cookies } from "next/headers";
import { backendFetch } from "./backend-fetch";
import {
  openSession,
  SESSION_COOKIE,
  SESSION_COOKIE_OPTIONS,
} from "./session";

export async function logoutAction(): Promise<void> {
  const cookieStore = await cookies();
  const session = openSession(cookieStore.get(SESSION_COOKIE)?.value);
  if (session) {
    try {
      await backendFetch({
        method: "POST",
        path: "/api/auth/signout",
        body: new TextEncoder().encode(
          JSON.stringify({ refresh_token: session.refreshToken }),
        ),
        contentType: "application/json",
      });
    } catch (error) {
      console.error("Failed to revoke refresh token on sign out:", error);
    }
  }
  cookieStore.set(SESSION_COOKIE, "", {
    ...SESSION_COOKIE_OPTIONS,
    maxAge: 0,
  });
}
