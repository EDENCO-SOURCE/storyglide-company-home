import { createFileRoute } from "@tanstack/react-router";
import { BlurText } from "@/components/reactbits/BlurText";
import { FadeContent } from "@/components/reactbits/FadeContent";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { useContent } from "@/lib/content";
import { defaultContent } from "@/lib/content-defaults";
import { pageHead, shareImage } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      title: "About JaySur — Vision, Mission & Values | HR Consultancy Kenya",
      description: "JaySur Cognitive Management Ltd is a Kenyan HR consultancy registered under the Companies Act, 2015, with a vision to be East Africa's leading HR consulting partner.",
      path: "/about",
      image: shareImage(defaultContent.about.image),
    }),
  component: About,
});

function About() {
  const a = useContent().about;
  return (
    <>
      <PageHero eyebrow="About us" title={a.headline} intro={a.intro} image={a.image} />
      <section className="mx-auto grid max-w-7xl gap-px bg-border px-0 md:grid-cols-2">
        {[
          { k: "Our vision", v: a.vision },
          { k: "Our mission", v: a.mission },
        ].map((x, i) => (
          <FadeContent key={x.k} delay={i * 0.15} className="bg-background p-10 lg:p-16">
            <p className="eyebrow text-ember">{x.k}</p>
            <p className="mt-6 font-display text-3xl leading-snug md:text-4xl">{x.v}</p>
          </FadeContent>
        ))}
      </section>
      <section className="mx-auto max-w-7xl px-5 py-28 lg:px-8">
        <p className="eyebrow text-ember">Our values</p>
        <BlurText text="Four commitments we keep with every client." className="mt-6 max-w-3xl text-4xl md:text-6xl" />
        <ol className="mt-16 divide-y divide-border border-y border-border">
          {a.values.map((v, i) => (
            <FadeContent key={v.title} delay={i * 0.08}>
              <li className="group grid gap-4 py-10 md:grid-cols-12">
                <span className="font-display text-xl text-muted-foreground md:col-span-1">0{i + 1}</span>
                <h3 className="text-4xl transition-colors group-hover:text-ember md:col-span-4">{v.title}</h3>
                <p className="text-lg leading-relaxed text-muted-foreground md:col-span-7">{v.text}</p>
              </li>
            </FadeContent>
          ))}
        </ol>
      </section>
      <CtaBand />
    </>
  );
}
