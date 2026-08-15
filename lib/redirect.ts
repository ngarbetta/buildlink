export function appUrl(request: Request, path: string) {
  const origin = request.headers.get("origin");
  if (origin) return new URL(path, origin);

  const host = request.headers.get("host");
  const proto = request.headers.get("x-forwarded-proto") ?? "http";
  if (host) return new URL(path, `${proto}://${host}`);

  return new URL(path, request.url);
}
