import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin, Search } from "lucide-react";
import { useMemo } from "react";
import { PageHero } from "@/components/site/PageHero";
import { FadeContent } from "@/components/reactbits/FadeContent";
import { useContent } from "@/lib/content";
import { defaultContent } from "@/lib/content-defaults";
import { jsonLd, pageHead, shareImage } from "@/lib/seo";

type Search = { q?: string | undefined; location?: string | undefined; category?: string | undefined; type?: string | undefined };

export const Route = createFileRoute("/careers/")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    q: typeof s["q"] === "string" ? s["q"] : undefined,
    location: typeof s["location"] === "string" ? s["location"] : undefined,
    category: typeof s["category"] === "string" ? s["category"] : undefined,
    type: typeof s["type"] === "string" ? s["type"] : undefined,
  }),
  head: () => ({
    ...pageHead({
      title: "Careers & Jobs in Kenya — Open Vacancies | JaySur Cognitive Management",
      description: "Browse current job vacancies in Nairobi, Mombasa, Kisumu and across East Africa, recruited by JaySur Cognitive Management. Apply online in minutes.",
      path: "/careers",
      image: shareImage(defaultContent.careers.image),
    }),
    scripts: [
      jsonLd({
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: defaultContent.careers.jobs.map((j, i) => ({ "@type": "ListItem", position: i + 1, url: `/careers/${j.slug}`, name: j.title })),
      }),
    ],
  }),
  component: Careers,
});

export function postedLabel(date: string) {
  const days = Math.max(0, Math.round((Date.now() - new Date(date).getTime()) / 86400000));
  if (days === 0) return "Posted today";
  if (days === 1) return "Posted yesterday";
  if (days < 30) return `Posted ${days} days ago`;
  return `Posted ${new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}`;
}

const input = "h-12 w-full border border-border bg-background px-4 text-sm outline-hidden transition-colors focus:border-foreground";

function Careers() {
  const c = useContent().careers;
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const set = (patch: Partial<Search>) => navigate({ to: ".", search: (prev) => ({ ...prev, ...patch }), replace: true });

  const categories = useMemo(() => [...new Set(c.jobs.map((j) => j.category))].sort(), [c.jobs]);
  const types = useMemo(() => [...new Set(c.jobs.map((j) => j.type))], [c.jobs]);

  const jobs = c.jobs.filter((j) => {
    const q = search.q?.toLowerCase().trim();
    const loc = search.location?.toLowerCase().trim();
    return (
      (!q || `${j.title} ${j.company} ${j.summary}`.toLowerCase().includes(q)) &&
      (!loc || j.location.toLowerCase().includes(loc)) &&
      (!search.category || j.category === search.category) &&
      (!search.type || j.type === search.type)
    );
  });

  return (
    <>
      <PageHero eyebrow="Careers" title={c.headline} intro={c.intro} />

      <section className="mx-auto max-w-6xl px-5 pb-28 pt-4 lg:px-8">
        <FadeContent>
          <form role="search" onSubmit={(e) => e.preventDefault()} className="grid gap-3 border border-border bg-secondary p-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1.3fr)_minmax(0,1.3fr)]">
            <label className="relative block">
              <span className="sr-only">Keywords</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input value={search.q ?? ""} onChange={(e) => set({ q: e.target.value || undefined })} placeholder="Job title or keyword" className={`${input} pl-11`} />
            </label>
            <label className="relative block">
              <span className="sr-only">Location</span>
              <MapPin className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input value={search.location ?? ""} onChange={(e) => set({ location: e.target.value || undefined })} placeholder="Location" className={`${input} pl-11`} />
            </label>
            <label className="block">
              <span className="sr-only">Category</span>
              <select value={search.category ?? ""} onChange={(e) => set({ category: e.target.value || undefined })} className={input}>
                <option value="">All categories</option>
                {categories.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </label>
          </form>

          <div className="flex flex-wrap items-center gap-2 border-x border-b border-border px-4 py-3">
            <span className="eyebrow mr-2 text-muted-foreground">Job type</span>
            {["", ...types].map((t) => {
              const active = (search.type ?? "") === t;
              return (
                <button key={t || "all"} type="button" aria-pressed={active} onClick={() => set({ type: t || undefined })}
                  className={`border px-3 py-1.5 text-xs font-medium transition-colors ${active ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground"}`}>
                  {t || "All"}
                </button>
              );
            })}
          </div>
        </FadeContent>

        <p className="mt-10 text-sm text-muted-foreground" aria-live="polite">{jobs.length} {jobs.length === 1 ? "open position" : "open positions"}</p>

        <ul className="mt-4 border-t border-border">
          {jobs.map((j) => (
            <li key={j.slug} className="border-b border-border">
              <Link to="/careers/$slug" params={{ slug: j.slug }} className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-2 py-6 transition-colors hover:bg-secondary md:grid-cols-[minmax(0,1.6fr)_minmax(0,0.8fr)_auto_auto] md:px-4">
                <div className="min-w-0">
                  <h2 className="font-display text-2xl leading-tight group-hover:text-ember">{j.title}</h2>
                  <p className="mt-1 truncate text-sm text-muted-foreground">{j.company}</p>
                </div>
                <p className="order-3 col-span-2 flex items-center gap-2 text-sm text-muted-foreground md:order-none md:col-span-1"><MapPin className="size-4 shrink-0" /> {j.location}</p>
                <div className="order-2 text-right md:order-none">
                  <p className="text-sm font-semibold text-ember">{j.type}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{postedLabel(j.posted)}</p>
                </div>
                <span className="hidden size-11 place-items-center border border-foreground transition-colors group-hover:bg-foreground group-hover:text-background md:grid"><ArrowUpRight className="size-4" /></span>
              </Link>
            </li>
          ))}
        </ul>

        {jobs.length === 0 && (
          <div className="border-b border-border py-16 text-center">
            <p className="font-display text-2xl">No positions match your search.</p>
            <button type="button" onClick={() => navigate({ to: ".", search: {}, replace: true })} className="eyebrow mt-4 text-ember hover:underline">Clear filters</button>
          </div>
        )}
      </section>
    </>
  );
}
