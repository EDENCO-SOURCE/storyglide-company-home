// Adapted from React Bits "Carousel": a draggable card track with controls (no autoplay).
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, useMotionValue, animate, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { photoUrl } from "@/lib/images";

type Item = { slug: string; title: string; summary: string; image: string };

export function ServiceCarousel({ items }: { items: Item[] }) {
  const viewport = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(420);
  const x = useMotionValue(0);
  const reduce = useReducedMotion();
  const max = Math.max(0, items.length - 1);

  useEffect(() => {
    const measure = () => {
      const w = viewport.current?.clientWidth ?? 1200;
      setStep(w < 640 ? w * 0.85 + 24 : 420 + 24);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const c = animate(x, -index * step, reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 34 });
    return () => c.stop();
  }, [index, step, x, reduce]);

  const go = (d: number) => setIndex((i) => Math.min(max, Math.max(0, i + d)));

  return (
    <div>
      <div ref={viewport} className="overflow-hidden">
        <motion.ul
          className="flex cursor-grab gap-6 active:cursor-grabbing"
          style={{ x }}
          drag="x"
          dragConstraints={{ left: -max * step, right: 0 }}
          onDragEnd={(_, info) => {
            const moved = Math.round(-info.offset.x / step);
            setIndex((i) => Math.min(max, Math.max(0, i + (moved || (info.velocity.x < -300 ? 1 : info.velocity.x > 300 ? -1 : 0)))));
          }}
        >
          {items.map((s, i) => (
            <li key={s.slug} className="w-[85vw] shrink-0 sm:w-[420px]">
              <Link to="/services/$slug" params={{ slug: s.slug }} draggable={false} className="group block border border-border bg-card">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img src={photoUrl(s.image, 1200)} alt={s.title} loading="lazy" draggable={false} className="h-full w-full object-cover transition duration-[1.2s] group-hover:scale-105" />
                  <span className="absolute left-0 top-0 bg-background px-4 py-3 font-display text-2xl">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="p-7">
                  <h3 className="text-2xl">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.summary}</p>
                  <span className="mt-6 inline-flex items-center gap-2 eyebrow text-ember">Read more <ArrowRight className="size-3 transition group-hover:translate-x-1" /></span>
                </div>
              </Link>
            </li>
          ))}
        </motion.ul>
      </div>
      <div className="mt-10 flex items-center justify-between gap-6">
        <div className="flex flex-1 gap-1" aria-hidden>
          {items.map((_, i) => (
            <span key={i} className={`h-[2px] flex-1 transition-colors duration-500 ${i <= index ? "bg-foreground" : "bg-border"}`} />
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous service" onClick={() => go(-1)} disabled={index === 0} className="grid size-12 place-items-center border border-foreground transition hover:bg-foreground hover:text-background disabled:opacity-30">
            <ArrowLeft className="size-4" />
          </button>
          <button type="button" aria-label="Next service" onClick={() => go(1)} disabled={index === max} className="grid size-12 place-items-center border border-foreground bg-foreground text-background transition hover:bg-accent hover:text-accent-foreground disabled:opacity-30">
            <ArrowRight className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
