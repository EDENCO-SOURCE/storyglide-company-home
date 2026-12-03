// Stock photos are hot-linked from their CDN (never stored in the project).
// A field holds a full URL, an Unsplash id ("1522071820081-009f0129c71c")
// or a Pexels id (digits only, e.g. "30677714").
const isPexels = (src: string) => /^\d+$/.test(src);

export function photoUrl(src: string, width = 3840, height?: number): string {
  if (/^https?:\/\//.test(src)) return src;
  if (isPexels(src)) {
    const h = height ? `&h=${height}&fit=crop` : "";
    return `https://images.pexels.com/photos/${src}/pexels-photo-${src}.jpeg?auto=compress&cs=tinysrgb&w=${width}${h}`;
  }
  const h = height ? `&h=${height}` : "";
  return `https://images.unsplash.com/photo-${src}?auto=format&fit=crop&w=${width}${h}&q=80`;
}

export function photoSrcSet(src: string): string | undefined {
  if (/^https?:\/\//.test(src)) return undefined;
  return [960, 1600, 2560, 3840].map((w) => `${photoUrl(src, w)} ${w}w`).join(", ");
}
