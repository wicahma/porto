export const OAUTH_STATE_COOKIE = "porto_oauth_state";

export const OAUTH_STATE_COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/auth",
  maxAge: 600,
} as const;
