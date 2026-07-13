/**
 * Prefix a public asset path (e.g. "/resume.pdf") with the configured base
 * path. Next automatically handles basePath for <Link> and next/image, but NOT
 * for plain <a href> or other raw URLs — use this for those.
 */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function assetPath(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${BASE_PATH}${path}`;
}
