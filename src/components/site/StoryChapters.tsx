import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { photoUrl } from "@/lib/images";

type Item = { slug: string; title: string; summary: string; image: string };

// Pinned horizontal story: vertical scroll drives a sideways track of full-screen chapters.
export function StoryChapters({ items }: { items: Item[] }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const chapters = items.slice(0, 6);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", `-${(chapters.length / (chapters.length + 1)) * 100}%`]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  if (reduce) {
    return (
      <section className="bg-ink py-24 text-ink-foreground">
        <div className="mx-auto grid max-w-7xl gap-px bg-ink-foreground/15 px-5 md:grid-cols-3 lg:px-8">
          {chapters.map((s) => (
            <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }} className="bg-ink p-8">
              <p className="font-display text-3xl">{s.title}</p>
              <p className="mt-2 text-sm opacity-75">{s.summary}</p>
            </Link>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} style={{ height: `${(chapters.length + 1) * 100}vh` }} className="relative bg-ink text-ink-foreground">
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.div style={{ x, width: `${(chapters.length + 1) * 100}vw` }} className="flex h-full">
          <div className="flex h-full w-screen shrink-0 flex-col justify-center px-5 lg:px-16">
            <p className="eyebrow flex items-center gap-3 text-accent"><span className="h-px w-10 bg-accent" /> The JaySur story, in chapters</p>
            <h2 className="mt-8 max-w-5xl font-display text-[clamp(3rem,9vw,9rem)] leading-[0.92]">
              Every great company is a <em className="text-accent">people</em> story.
            </h2>
            <p className="eyebrow mt-12 text-ink-foreground/60">Keep scrolling →</p>
          </div>
          {chapters.map((s, i) => (
            <article key={s.slug} className="relative grid h-full w-screen shrink-0 grid-cols-1 lg:grid-cols-2">
              <div className="relative order-2 flex flex-col justify-end p-6 pb-20 lg:order-1 lg:p-16">
                <span aria-hidden="true" className="pointer-events-none absolute -top-6 left-4 select-none font-display text-[32vh] leading-none text-ink-foreground/[0.06] lg:left-10">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="eyebrow text-accent">Chapter {String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-4 font-display text-[clamp(2.4rem,5vw,5rem)] leading-none">{s.title}</h3>
                <p className="mt-6 max-w-md text-lg text-ink-foreground/75">{s.summary}</p>
                <Link to="/services/$slug" params={{ slug: s.slug }} className="eyebrow mt-10 inline-flex w-fit items-center gap-3 border border-ink-foreground/40 px-6 py-4 transition-colors hover:bg-accent hover:text-accent-foreground">
                  Read the chapter <ArrowUpRight className="size-4" />
                </Link>
              </div>
              <div className="relative order-1 h-[40svh] overflow-hidden lg:order-2 lg:h-full">
                <img src={photoUrl(s.image, 1920)} alt={s.title} loading="lazy" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-ink/25" />
              </div>
            </article>
          ))}
        </motion.div>
        <div className="absolute inset-x-0 bottom-0 h-1 bg-ink-foreground/10">
          <motion.div style={{ width: bar }} className="h-full bg-accent" />
        </div>
      </div>
    </section>
  );
}
