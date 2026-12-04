import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
const logo = { url: "/logos/jaysur-logo-transparent.png" };
import { Button } from "@/components/ui/button";
import { useContent } from "@/lib/content";

type NavChild = { label: string; to: string; params?: { slug: string }; note?: string };

export function Header() {
  const c = useContent();
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = useRouterState({ select: (st) => st.location.pathname === "/" });
  const overHero = isHome && !scrolled && !open;

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const groups: Array<{ label: string; children: NavChild[] }> = [
    {
      label: "Company",
      children: [
        { label: "About us", to: "/about", note: "Vision, mission & values" },
        { label: "Our team", to: "/team", note: "The specialists behind JaySur" },
        { label: "Clients", to: "/clients", note: "Organisations we serve" },
      ],
    },
    {
      label: "Services",
      children: [
        { label: "All services", to: "/services", note: "Overview" },
        ...c.services.items.map((s) => ({ label: s.title, to: "/services/$slug", params: { slug: s.slug } })),
      ],
    },
  ];

  return (
    <header className={`${isHome ? "fixed inset-x-0" : "sticky"} top-0 z-50 border-b transition-colors duration-500 ${overHero ? "border-ink-foreground/15 bg-transparent text-ink-foreground" : scrolled ? "border-border bg-background/95 backdrop-blur" : "border-transparent bg-background"}`}>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 lg:px-8">
        <Link to="/" className="shrink-0" aria-label={`${c.site.name} — home`}>
          <img src={logo.url} alt={c.site.name} width={508} height={136} className={`h-11 w-auto transition-[filter] duration-500 ${overHero ? "brightness-0 invert" : ""}`} />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex" onMouseLeave={() => setOpen(null)}>
          {groups.map((g) => (
            <div key={g.label} className="relative" onMouseEnter={() => setOpen(g.label)}>
              <button
                type="button"
                aria-expanded={open === g.label}
                onClick={() => setOpen(open === g.label ? null : g.label)}
                className="inline-flex items-center gap-1 px-4 py-3 text-sm font-medium hover:text-ember"
              >
                {g.label}
                <ChevronDown className={`size-4 transition-transform duration-300 ${open === g.label ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {open === g.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, clipPath: "inset(0 0 100% 0)" }}
                    animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
                    exit={{ opacity: 0, y: 8, clipPath: "inset(0 0 100% 0)" }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className={`absolute left-0 top-full border border-border border-t-2 border-t-accent bg-popover p-3 shadow-xl ${g.children.length > 5 ? "grid w-[560px] grid-cols-2" : "w-72"}`}
                  >
                    {g.children.map((ch) => (
                      <Link
                        key={ch.label}
                        to={ch.to}
                        params={ch.params as never}
                        onClick={() => setOpen(null)}
                        className="group block px-4 py-3 hover:bg-secondary"
                      >
                        <span className="block text-sm font-semibold group-hover:text-ember">{ch.label}</span>
                        {ch.note && <span className="block text-xs text-muted-foreground">{ch.note}</span>}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
          <Link to="/careers" className="px-4 py-3 text-sm font-medium hover:text-ember" activeProps={{ className: "text-ember" }}>Careers</Link>
          <Link to="/contact" className="px-4 py-3 text-sm font-medium hover:text-ember" activeProps={{ className: "text-ember" }}>Contact</Link>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant={overHero ? "accent" : "default"} className="hidden sm:inline-flex">
            <Link to="/contact">{c.home.primaryCta}</Link>
          </Button>
          <button type="button" className={`grid size-11 place-items-center border lg:hidden ${overHero ? "border-ink-foreground/60" : "border-foreground"}`} aria-label="Open menu" onClick={() => setMobile(true)}>
            <Menu className="size-5" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 overflow-y-auto bg-ink text-ink-foreground lg:hidden"
          >
            <div className="flex h-20 items-center justify-between px-5">
              <span className="font-display text-2xl">{c.site.shortName}</span>
              <button type="button" aria-label="Close menu" className="grid size-11 place-items-center border border-ink-foreground/40" onClick={() => setMobile(false)}>
                <X className="size-5" />
              </button>
            </div>
            <nav aria-label="Mobile" className="px-5 pb-12">
              <Link to="/" onClick={() => setMobile(false)} className="block border-b border-ink-foreground/15 py-4 font-display text-3xl">Home</Link>
              {groups.map((g) => (
                <details key={g.label} className="group border-b border-ink-foreground/15">
                  <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-display text-3xl">
                    {g.label}
                    <ChevronDown className="size-5 transition group-open:rotate-180" />
                  </summary>
                  <div className="pb-4">
                    {g.children.map((ch) => (
                      <Link key={ch.label} to={ch.to} params={ch.params as never} onClick={() => setMobile(false)} className="block py-2 text-ink-foreground/80 hover:text-accent">
                        {ch.label}
                      </Link>
                    ))}
                  </div>
                </details>
              ))}
              <Link to="/careers" onClick={() => setMobile(false)} className="block border-b border-ink-foreground/15 py-4 font-display text-3xl">Careers</Link>
              <Link to="/contact" onClick={() => setMobile(false)} className="block border-b border-ink-foreground/15 py-4 font-display text-3xl">Contact</Link>
              <Button asChild variant="accent" size="lg" className="mt-10 w-full">
                <Link to="/contact" onClick={() => setMobile(false)}>{c.home.primaryCta}</Link>
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
