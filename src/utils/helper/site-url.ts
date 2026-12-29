export function siteUrl(path: string, request: Request): URL {
  return new URL(path, process.env.NEXT_PUBLIC_SITE_URL || request.url);
}
