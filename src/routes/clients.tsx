import { createFileRoute } from "@tanstack/react-router";
import { FadeContent } from "@/components/reactbits/FadeContent";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { useContent } from "@/lib/content";
import { clientLogos } from "@/lib/clients";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/clients")({
  head: () =>
    pageHead({
      title: "Our Clients — Organisations Served by JaySur HR Consulting",
      description: "Kenyan organisations in real estate, security, finance, energy, hospitality and professional services trust JaySur Cognitive Management with their HR.",
      path: "/clients",
    }),
  component: Clients,
});

function Clients() {
  const c = useContent().clients;
  return (
    <>
      <PageHero eyebrow="Clients" title={c.headline} intro={c.intro} />
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <ul className="grid grid-cols-2 gap-px bg-border sm:grid-cols-3 lg:grid-cols-5">
          {clientLogos.map((l, i) => (
            <FadeContent key={l.url} delay={(i % 5) * 0.06} y={16} className="bg-background">
              <li className="group flex aspect-square flex-col items-center justify-center gap-4 p-6">
                <img src={l.url} alt={`${l.name} logo`} loading="lazy" className="max-h-20 max-w-[80%] object-contain mix-blend-multiply grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0" />
                <span className="text-center text-xs text-muted-foreground opacity-0 transition group-hover:opacity-100">{l.name}</span>
              </li>
            </FadeContent>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
