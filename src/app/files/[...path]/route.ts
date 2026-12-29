import { backendFetch } from "@/lib/server/backend-fetch";
import { isStorageKey } from "@/utils/helper/storage";

const IMAGE_CONTENT_TYPES: Record<string, true> = {
  "image/jpeg": true,
  "image/png": true,
  "image/webp": true,
  "image/gif": true,
};

function safeImageContentType(header: string | null): string {
  if (!header) return "application/octet-stream";
  const normalized = header.split(";")[0].trim().toLowerCase();
  return IMAGE_CONTENT_TYPES[normalized]
    ? header
    : "application/octet-stream";
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path } = await params;
  const key = path.join("/");
  if (!isStorageKey(key)) {
    return new Response("Not found", { status: 404 });
  }

  let upstream: Response;
  try {
    const encodedSegments = path.map((segment) => encodeURIComponent(segment));
    upstream = await backendFetch({
      method: "GET",
      path: `/api/storage/${encodedSegments.join("/")}`,
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }

  if (!upstream.ok || !upstream.body) {
    return new Response("Not found", { status: 404 });
  }

  return new Response(upstream.body, {
    status: 200,
    headers: {
      "Content-Type": safeImageContentType(
        upstream.headers.get("content-type"),
      ),
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; sandbox",
    },
  });
}
