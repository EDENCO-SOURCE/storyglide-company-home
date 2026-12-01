import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeContent } from "@/components/reactbits/FadeContent";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { contentQueryOptions, mergeContent, useContent } from "@/lib/content";
import { jsonLd, pageHead, shareImage } from "@/lib/seo";

export const Route = createFileRoute("/services/$slug")({
  loader: async ({ context, params }) => {
    const data = await context.queryClient.ensureQueryData(contentQueryOptions);
    const item = mergeContent(data).services.items.find((s) => s.slug === params.slug);
    if (!item) throw notFound();
    return { title: item.title, summary: item.summary, body: item.body, image: item.image };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Service not found — JaySur" }, { name: "robots", content: "noindex" }] };
    const path = `/services/${params.slug}`;
    return {
      ...pageHead({
        title: `${loaderData.title} Services in Kenya | JaySur HR Consulting`,
        description: `${loaderData.summary} ${loaderData.body}`.slice(0, 158),
        path,
        image: shareImage(loaderData.image),
        type: "article",
      }),
      scripts: [
        jsonLd({
          "@context": "https://schema.org",
          "@type": "Service",
          name: loaderData.title,
          serviceType: loaderData.title,
          description: loaderData.body,
          areaServed: { "@type": "Country", name: "Kenya" },
          provider: { "@type": "ProfessionalService", name: "JaySur Cognitive Management Ltd" },
          url: path,
        }),
        jsonLd({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "/" },
            { "@type": "ListItem", position: 2, name: "Services", item: "/services" },
            { "@type": "ListItem", position: 3, name: loaderData.title, item: path },
          ],
        }),
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-5 py-32 text-center">
      <h1 className="text-5xl">Service not found</h1>
      <Button asChild className="mt-8"><Link to="/services">All services</Link></Button>
    </div>
  ),
  errorComponent: () => (
    <div className="mx-auto max-w-3xl px-5 py-32 text-center">
      <h1 className="text-4xl">This page didn't load</h1>
      <Button asChild className="mt-8"><Link to="/services">All services</Link></Button>
    </div>
  ),
  component: ServicePage,
});

function ServicePage() {
  const { slug } = Route.useParams();
  const c = useContent();
  const items = c.services.items;
  const idx = items.findIndex((s) => s.slug === slug);
  const s = items[idx];
  if (!s) return null;
  const next = items[(idx + 1) % items.length]!;
  return (
    <>
      <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-5 pt-10 lg:px-8">
        <Link to="/services" className="eyebrow inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"><ArrowLeft className="size-3" /> All services</Link>
      </nav>
      <PageHero eyebrow={`Service ${String(idx + 1).padStart(2, "0")}`} title={s.title} intro={s.summary} image={s.image} />
      <section className="mx-auto grid max-w-7xl gap-16 px-5 py-20 lg:grid-cols-12 lg:px-8">
        <FadeContent className="lg:col-span-7">
          <h2 className="text-3xl">What we do</h2>
          <p className="mt-6 text-xl leading-relaxed text-muted-foreground first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-foreground">{s.body}</p>
        </FadeContent>
        <FadeContent delay={0.15} className="lg:col-span-4 lg:col-start-9">
          <aside className="border-t-2 border-accent bg-secondary p-8">
            <p className="eyebrow text-ember">Talk to a consultant</p>
            <p className="mt-4 font-display text-2xl">Need help with {s.title.toLowerCase()}?</p>
            <p className="mt-3 text-sm text-muted-foreground">{c.site.email}<br />{c.site.phone}</p>
            <Button asChild className="mt-8 w-full"><Link to="/contact">{c.home.primaryCta}</Link></Button>
          </aside>
        </FadeContent>
      </section>
      <Link to="/services/$slug" params={{ slug: next.slug }} className="group block border-t border-border">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-16 lg:px-8">
          <div>
            <p className="eyebrow text-muted-foreground">Next service</p>
            <p className="mt-3 font-display text-4xl transition-colors group-hover:text-ember md:text-6xl">{next.title}</p>
          </div>
          <ArrowUpRight className="size-10 shrink-0 transition group-hover:rotate-45" />
        </div>
      </Link>
      <CtaBand />
    </>
  );
}
