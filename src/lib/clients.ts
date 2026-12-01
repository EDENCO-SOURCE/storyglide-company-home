const modules = import.meta.glob<{ default: { url: string; original_filename: string } }>(
  "../assets/clients/*.asset.json",
  { eager: true },
);

export const clientLogos = Object.values(modules).map((m) => ({
  url: m.default.url,
  name: m.default.original_filename
    .replace(/\.[a-z]+$/, "")
    .split("-")
    .map((w) => (w.length <= 3 && w !== "neo" ? w.toUpperCase() : w[0]!.toUpperCase() + w.slice(1)))
    .join(" "),
}));
