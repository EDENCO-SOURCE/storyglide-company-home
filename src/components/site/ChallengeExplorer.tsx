import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { photoUrl } from "@/lib/images";

type Item = { slug: string; title: string; summary: string; image: string };

// "How can we help?" — hover or focus a challenge and the picture beside it changes.
export function ChallengeExplorer({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const current = items[active] ?? items[0];
  if (!current) return null;
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <ul className="border-t border-border lg:col-span-7">
        {items.map((s, i) => (
          <li key={s.slug} className="border-b border-border">
            <Link
              to="/services/$slug"
              params={{ slug: s.slug }}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group grid grid-cols-[3rem_minmax(0,1fr)_auto] items-center gap-4 py-5"
            >
              <span className={`font-display text-sm ${i === active ? "text-ember" : "text-muted-foreground"}`}>{String(i + 1).padStart(2, "0")}</span>
              <span className="min-w-0">
                <span className={`block font-display text-2xl transition-transform duration-500 md:text-4xl ${i === active ? "translate-x-3" : ""}`}>{s.title}</span>
                <span className={`block overflow-hidden text-sm text-muted-foreground transition-all duration-500 ${i === active ? "mt-2 max-h-10 opacity-100" : "max-h-0 opacity-0"}`}>{s.summary}</span>
              </span>
              <ArrowUpRight className={`size-6 shrink-0 transition-all duration-500 ${i === active ? "rotate-45 text-ember" : "text-muted-foreground"}`} />
            </Link>
          </li>
        ))}
      </ul>
      <div className="relative hidden lg:col-span-5 lg:block">
        <div className="sticky top-28 aspect-[4/5] overflow-hidden bg-ink">
          <AnimatePresence mode="popLayout">
            <motion.img
              key={current.image}
              src={photoUrl(current.image, 1600)}
              alt={current.title}
              loading="lazy"
              initial={reduce ? false : { opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-x-0 bottom-0 bg-ink/80 p-6 text-ink-foreground">
            <p className="eyebrow text-accent">Challenge {String(active + 1).padStart(2, "0")}</p>
            <p className="mt-2 font-display text-2xl">{current.title}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
