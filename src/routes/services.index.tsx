import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { FadeContent } from "@/components/reactbits/FadeContent";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { useContent } from "@/lib/content";
import { defaultContent } from "@/lib/content-defaults";
import { photoUrl } from "@/lib/images";
import { jsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/services/")({
  head: () => ({
    ...pageHead({
      title: "HR Consulting Services in Kenya — Recruitment, Payroll, Immigration | JaySur",
      description: "Recruitment, payroll management, work permits and expatriate services, benefits benchmarking, HR audits, compliance, training and labour relations for employers in Kenya.",
      path: "/services",
    }),
    scripts: [
      jsonLd({
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: defaultContent.services.items.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `/services/${s.slug}`,
          name: s.title,
        })),
      }),
    ],
  }),
  component: Services,
});

function Services() {
  const s = useContent().services;
  return (
    <>
      <PageHero eyebrow="Services" title={s.headline} intro={s.intro} />
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <ul className="divide-y divide-border border-y border-border">
          {s.items.map((it, i) => (
            <FadeContent key={it.slug} y={20}>
              <li>
                <Link to="/services/$slug" params={{ slug: it.slug }} className="group relative grid items-center gap-6 py-10 md:grid-cols-12">
                  <span className="font-display text-xl text-muted-foreground md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="text-3xl transition-all duration-500 group-hover:translate-x-3 group-hover:text-ember md:col-span-5 md:text-5xl">{it.title}</h2>
                  <p className="text-muted-foreground md:col-span-4">{it.summary}</p>
                  <span className="hidden justify-self-end md:col-span-2 md:block">
                    <span className="grid size-14 place-items-center border border-foreground transition-colors duration-300 group-hover:bg-foreground group-hover:text-background">
                      <ArrowUpRight className="size-5" />
                    </span>
                  </span>
                  <img src={photoUrl(it.image, 640)} alt="" loading="lazy" className="pointer-events-none absolute right-40 top-1/2 hidden h-44 w-64 -translate-y-1/2 rotate-3 object-cover opacity-0 transition duration-500 group-hover:rotate-0 group-hover:opacity-100 lg:block" />
                </Link>
              </li>
            </FadeContent>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
