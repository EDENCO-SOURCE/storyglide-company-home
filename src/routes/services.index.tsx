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
          <p className="eyebrow flex items-center gap-3 text-ember"><span className="h-px w-10 bg-ember" /> Our services</p>
          <h1 className="mt-6 max-w-4xl text-5xl leading-[1.02] md:text-6xl">{s.headline}</h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">{s.intro}</p>
        </div>
      </section>
      <section aria-label="HR consulting services" className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-20">
        <ul className="grid gap-px border border-border bg-border sm:grid-cols-2 xl:grid-cols-5">
          {s.items.map((it, i) => (
            <li key={it.slug} className="min-w-0">
              <FadeContent y={12} delay={i * 0.04} className="h-full">
                <Link to="/services/$slug" params={{ slug: it.slug }} className="group relative isolate flex h-full min-h-72 flex-col overflow-hidden bg-background p-7 transition-colors duration-300 hover:text-ink-foreground focus-visible:text-ink-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-[-4px] lg:p-8">
                  <span aria-hidden="true" className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100" />
                  <div className="relative z-10 flex flex-1 flex-col">
                    <span className="font-display text-6xl font-semibold leading-none text-ember transition-colors group-hover:text-accent group-focus-visible:text-accent">{String(i + 1).padStart(2, "0")}</span>
                    <h2 className="mt-12 break-words text-3xl font-semibold uppercase leading-[1.05]">{it.title}</h2>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground transition-colors group-hover:text-ink-foreground/70 group-focus-visible:text-ink-foreground/70">{it.summary}</p>
                    <ArrowUpRight aria-hidden="true" className="mt-auto size-5 self-end pt-1 text-muted-foreground transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent group-focus-visible:text-accent" />
                  </div>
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
