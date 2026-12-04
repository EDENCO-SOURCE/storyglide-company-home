// Client logos are plain files in public/logos/clients (not Lovable-hosted, per the owner).
const files = [
  "amsol.png", "ang.jpg", "anzenpro.png", "bo-advocates.png", "boss-credit.jpg", "brandske.jpg",
  "canaan-developers.png", "ecovest-capital.jpg", "evetec-security.jpg", "fetri-consulting.png",
  "genial-espouse.png", "herufi-figures.jpg", "ifss.png", "jirani-smart.png", "kenval-realtors.jpg",
  "lupat-cleaning.png", "matana-springs.png", "megatank.png", "neo-law-group.jpg", "nhom-lau.jpg",
  "sepcoll.jpg", "solar-energy.jpg", "the-plant-house.jpg", "thiopian-modern-tibs.png",
  "yara-designs.jpg", "yota-njema.jpg", "zeb-cleaning.png",
];

export const clientLogos = files.map((f) => ({
  url: `/logos/clients/${f}`,
  name: f
    .replace(/\.[a-z]+$/, "")
    .split("-")
    .map((w) => (w.length <= 3 && w !== "neo" ? w.toUpperCase() : w[0]!.toUpperCase() + w.slice(1)))
    .join(" "),
}));
