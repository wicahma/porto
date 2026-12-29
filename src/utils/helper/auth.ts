export function loginErrorMessage(error?: string): string | undefined {
  if (!error) return undefined;
  switch (error) {
    case "state_mismatch":
      return "Sign-in expired. Try again.";
    case "unauthorized":
      return "This GitHub account is not allowed.";
    case "oauth_failed":
      return "GitHub sign-in failed. Try again.";
    default:
      return "Authentication failed";
  }
}
