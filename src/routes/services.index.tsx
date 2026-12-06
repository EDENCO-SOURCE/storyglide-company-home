import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { FadeContent } from "@/components/reactbits/FadeContent";
import { CtaBand } from "@/components/site/CtaBand";
import { useContent } from "@/lib/content";
import { defaultContent } from "@/lib/content-defaults";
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
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-20">
          <p className="eyebrow text-ember">Our services</p>
          <h1 className="mt-5 max-w-3xl text-4xl leading-tight md:text-5xl">{s.headline}</h1>
          <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">{s.intro}</p>
        </div>
      </section>
      <section aria-label="HR consulting services" className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-16">
        <ul className="divide-y divide-border border-y border-border">
          {s.items.map((it, i) => (
            <li key={it.slug}>
              <FadeContent y={12}>
                <Link to="/services/$slug" params={{ slug: it.slug }} className="group grid grid-cols-[2rem_minmax(0,1fr)_1.5rem] items-start gap-x-4 gap-y-3 py-8 transition-colors hover:text-ember focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-4 md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1fr)_1.5rem] md:items-center md:gap-x-8 md:py-10">
                  <span className="pt-1 text-sm text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="text-2xl leading-snug md:text-3xl">{it.title}</h2>
                  <p className="col-start-2 row-start-2 text-sm leading-relaxed text-muted-foreground md:col-start-3 md:row-start-1 md:text-base">{it.summary}</p>
                  <ArrowUpRight aria-hidden="true" className="col-start-3 row-start-1 mt-1 size-5 md:col-start-4 md:mt-0" />
                </Link>
              </FadeContent>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
