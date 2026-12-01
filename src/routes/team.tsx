import { createFileRoute } from "@tanstack/react-router";
import { FadeContent } from "@/components/reactbits/FadeContent";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { useContent } from "@/lib/content";
import { defaultContent } from "@/lib/content-defaults";
import { jsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/team")({
  head: () => ({
    ...pageHead({
      title: "Our Team — HR, Legal, Immigration & Tax Consultants | JaySur",
      description: "Meet JaySur's consultants: Lead Consultant Judith Irukan, legal advisor Nicholas Okapu Etyang, immigration consultant Susan Ariong and tax consultant CPA Fredrick Tito.",
      path: "/team",
    }),
    scripts: [
      jsonLd({
        "@context": "https://schema.org",
        "@graph": defaultContent.team.members.map((m) => ({
          "@type": "Person",
          name: m.name,
          jobTitle: m.role,
          description: m.bio,
          worksFor: { "@type": "Organization", name: defaultContent.site.name },
        })),
      }),
    ],
  }),
  component: Team,
});

function Team() {
  const t = useContent().team;
  return (
    <>
      <PageHero eyebrow="Our team" title={t.headline} intro={t.intro} />
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="grid gap-px bg-border md:grid-cols-2">
          {t.members.map((m, i) => (
            <FadeContent key={m.name} delay={(i % 2) * 0.12} className="group bg-background p-8 transition-colors duration-500 hover:bg-secondary lg:p-12">
              <article>
                <div className="flex items-start justify-between gap-6">
                  <span aria-hidden className="grid size-20 shrink-0 place-items-center bg-ink font-display text-3xl text-accent transition-colors duration-500 group-hover:bg-accent group-hover:text-accent-foreground">
                    {m.name.replace("CPA ", "").split(" ").map((p) => p[0]).slice(0, 2).join("")}
                  </span>
                  <span className="eyebrow text-muted-foreground">0{i + 1}</span>
                </div>
                <h2 className="mt-10 text-4xl">{m.name}</h2>
                <p className="eyebrow mt-3 text-ember">{m.role}</p>
                <p className="mt-4 text-sm font-medium">{m.credentials}</p>
                <p className="mt-6 leading-relaxed text-muted-foreground">{m.bio}</p>
              </article>
            </FadeContent>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
