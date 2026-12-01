import { createFileRoute } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { useContent } from "@/lib/content";
import { defaultContent } from "@/lib/content-defaults";
import { jsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/faq")({
  head: () => ({
    ...pageHead({
      title: "HR Consulting FAQ — Work Permits, Payroll, HR Audits in Kenya | JaySur",
      description: "Direct answers about JaySur's HR services in Kenya: work permits for foreign employees, payroll outsourcing, HR audits, recruitment and how to get started.",
      path: "/faq",
    }),
    scripts: [
      jsonLd({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: defaultContent.faq.items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }),
    ],
  }),
  component: Faq,
});

function Faq() {
  const f = useContent().faq;
  return (
    <>
      <PageHero eyebrow="FAQ" title={f.headline} />
      <section className="mx-auto max-w-4xl px-5 py-20 lg:px-8">
        <div className="divide-y divide-border border-y border-border">
          {f.items.map((it, i) => (
            <details key={it.q} className="group py-2" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6">
                <h2 className="font-display text-2xl md:text-3xl">{it.q}</h2>
                <Plus className="mt-2 size-6 shrink-0 transition-transform duration-300 group-open:rotate-45" />
              </summary>
              <p className="pb-6 text-lg leading-relaxed text-muted-foreground">{it.a}</p>
            </details>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
