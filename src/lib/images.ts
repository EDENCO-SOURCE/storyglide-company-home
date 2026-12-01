// Stock photos are served straight from Unsplash's CDN (not stored in the project).
// The CMS stores either a full URL or an Unsplash photo id like "1522071820081-009f0129c71c".
export function photoUrl(src: string, width = 3840): string {
  if (/^https?:\/\//.test(src)) return src;
  return `https://images.unsplash.com/photo-${src}?auto=format&fit=crop&w=${width}&q=80`;
}

export function photoSrcSet(src: string): string | undefined {
  if (/^https?:\/\//.test(src)) return undefined;
  return [960, 1600, 2560, 3840].map((w) => `${photoUrl(src, w)} ${w}w`).join(", ");
}
