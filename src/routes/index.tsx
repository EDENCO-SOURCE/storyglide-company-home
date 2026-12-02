import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { BlurText } from "@/components/reactbits/BlurText";
import { CountUp } from "@/components/reactbits/CountUp";
import { FadeContent } from "@/components/reactbits/FadeContent";
import { LogoLoop } from "@/components/reactbits/LogoLoop";
import { ServiceCarousel } from "@/components/reactbits/Carousel";
import { CtaBand } from "@/components/site/CtaBand";
import { ChallengeExplorer } from "@/components/site/ChallengeExplorer";
import { ScrollReveal } from "@/components/reactbits/ScrollReveal";
import { useContent } from "@/lib/content";
import { defaultContent } from "@/lib/content-defaults";
import { clientLogos } from "@/lib/clients";
import { photoSrcSet, photoUrl } from "@/lib/images";
import { pageHead, shareImage } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: "JaySur Cognitive Management — HR Consulting Firm in Nairobi, Kenya",
      description: defaultContent.site.description,
      path: "/",
      image: shareImage(defaultContent.home.heroImage),
    }),
  component: Home,
});

function Home() {
  const c = useContent();
  const h = c.home;
  const heroRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);

  return (
    <>
      {/* Hero — full-bleed background video (hot-linked from Pexels, never stored) */}
      <section ref={heroRef} className="relative isolate overflow-hidden bg-ink text-ink-foreground">
        <motion.div style={{ y: imgY }} className="absolute inset-0 -z-10 scale-110">
          {h.heroVideo && !reduce ? (
            <video
              key={h.heroVideo}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster={photoUrl(h.heroImage, 1920)}
              aria-hidden="true"
              className="h-full w-full object-cover"
            >
              <source src={h.heroVideo} type="video/mp4" />
            </video>
          ) : (
            <img src={photoUrl(h.heroImage, 2560)} srcSet={photoSrcSet(h.heroImage)} sizes="100vw" alt="" fetchPriority="high" className="h-full w-full object-cover" />
          )}
        </motion.div>
        <div className="absolute inset-0 -z-10 bg-ink/70" />
        <div className="mx-auto flex min-h-[calc(100svh-5rem)] max-w-7xl flex-col justify-end px-5 pb-20 pt-24 lg:px-8 lg:pb-28">
          <div className="max-w-4xl">
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} className="eyebrow flex items-center gap-3 text-accent">
              <span className="h-px w-10 bg-accent" /> {h.eyebrow}
            </motion.p>
            <BlurText as="h1" text={h.headline} delay={0.08} className="mt-8 text-[clamp(2.9rem,7vw,6.4rem)] leading-[0.98]" />
            <FadeContent delay={0.6}>
              <p className="mt-10 max-w-xl text-lg leading-relaxed text-ink-foreground/80">{h.intro}</p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-ink-foreground hover:text-ink"><Link to="/contact">{h.primaryCta} <ArrowUpRight /></Link></Button>
                <Button asChild size="lg" variant="outline" className="border-ink-foreground/60 bg-transparent text-ink-foreground hover:bg-ink-foreground hover:text-ink"><Link to="/services">{h.secondaryCta}</Link></Button>
              </div>
            </FadeContent>
          </div>
          <FadeContent delay={0.9} className="mt-14 hidden self-end border-l-2 border-accent pl-6 md:block">
            <p className="eyebrow text-accent">Our slogan</p>
            <p className="mt-2 max-w-xs font-display text-xl leading-snug">{c.site.slogan}</p>
          </FadeContent>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 px-5 lg:grid-cols-4 lg:px-8">
          {h.stats.map((s, i) => (
            <div key={s.label} className={`py-12 ${i > 0 ? "lg:border-l" : ""} ${i % 2 ? "border-l pl-6" : ""} border-border lg:pl-8`}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-6xl md:text-7xl">
                <CountUp to={Number(s.value) || 0} />
                <span className="text-ember">{s.suffix}</span>
              </dd>
              <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </dl>
      </section>

      {/* Statement — words light up on scroll */}
      <section className="bg-ink py-32 text-ink-foreground md:py-44">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <p className="eyebrow flex items-center gap-3 text-accent"><span className="h-px w-10 bg-accent" /> Our belief</p>
          <ScrollReveal text="The impact we create reaches every corner of your organisation — but it always begins with one thing: people." className="mt-10 font-display text-[clamp(2.2rem,5.5vw,5rem)] leading-[1.05]" />
        </div>
      </section>

      {/* Manifesto */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-28 lg:grid-cols-12 lg:px-8">
        <FadeContent className="lg:col-span-5">
          <div className="aspect-[3/4] overflow-hidden">
            <img src={photoUrl(h.manifestoImage, 1600)} srcSet={photoSrcSet(h.manifestoImage)} sizes="(min-width: 1024px) 40vw, 100vw" alt="A collaborative team at work" loading="lazy" className="h-full w-full object-cover" />
          </div>
        </FadeContent>
        <div className="flex flex-col justify-center lg:col-span-6 lg:col-start-7">
          <p className="eyebrow text-ember">Why JaySur</p>
          <BlurText text={h.manifestoTitle} className="mt-6 text-5xl md:text-7xl" />
          <FadeContent delay={0.2}>
            <p className="mt-8 text-xl leading-relaxed text-muted-foreground">{h.manifesto}</p>
            <ul className="mt-10 grid gap-px bg-border sm:grid-cols-2">
              {c.about.values.map((v) => (
                <li key={v.title} className="bg-background p-6">
                  <p className="font-display text-2xl">{v.title}</p>
                  <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{v.text}</p>
                </li>
              ))}
            </ul>
          </FadeContent>
        </div>
      </section>

      {/* Services carousel */}
      <section className="overflow-hidden bg-secondary py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-ember">Services</p>
              <BlurText text={h.servicesTitle} className="mt-6 max-w-3xl text-4xl md:text-6xl" />
            </div>
            <Link to="/services" className="eyebrow inline-flex items-center gap-2 hover:text-ember">All services <ArrowDownRight className="size-4" /></Link>
          </div>
          <ServiceCarousel items={c.services.items} />
        </div>
      </section>

      {/* How can we help — interactive challenge list */}
      <section className="mx-auto max-w-7xl px-5 py-28 lg:px-8">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-ember">How can we help you?</p>
            <BlurText text="Pick the challenge in front of you." className="mt-6 max-w-3xl text-4xl md:text-6xl" />
          </div>
          <p className="max-w-sm text-muted-foreground">Every engagement starts with a real problem. Choose yours and see how we solve it.</p>
        </div>
        <ChallengeExplorer items={c.services.items} />
      </section>

      {/* Process */}
      <section className="bg-ink py-28 text-ink-foreground">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="eyebrow text-accent">Process</p>
          <BlurText text={h.processTitle} className="mt-6 text-4xl md:text-6xl" />
          <ol className="mt-16 grid gap-px bg-ink-foreground/15 md:grid-cols-4">
            {h.process.map((p, i) => (
              <FadeContent key={p.title} delay={i * 0.12} className="group bg-ink p-8 transition-colors duration-500 hover:bg-accent hover:text-accent-foreground">
                <li className="list-none">
                  <span className="font-display text-7xl text-accent transition-colors group-hover:text-accent-foreground">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-10 text-3xl">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed opacity-75">{p.text}</p>
                </li>
              </FadeContent>
            ))}
          </ol>
        </div>
      </section>

      {/* Clients */}
      <section className="mx-auto max-w-7xl px-5 py-28 lg:px-8">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <BlurText text={c.clients.headline} className="max-w-2xl text-4xl md:text-5xl" />
          <Link to="/clients" className="eyebrow inline-flex items-center gap-2 hover:text-ember">See all clients <ArrowDownRight className="size-4" /></Link>
        </div>
        <LogoLoop logos={clientLogos} />
      </section>

      <CtaBand />
    </>
  );
}
