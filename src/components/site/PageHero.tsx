import { BlurText } from "@/components/reactbits/BlurText";
import { FadeContent } from "@/components/reactbits/FadeContent";
import { photoSrcSet, photoUrl } from "@/lib/images";

export function PageHero({ eyebrow, title, intro, image }: { eyebrow: string; title: string; intro?: string; image?: string }) {
  return (
    <section className="border-b border-border">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-16 lg:grid-cols-12 lg:px-8 lg:pt-24">
        <div className="lg:col-span-7">
          <p className="eyebrow text-ember">{eyebrow}</p>
          <BlurText as="h1" text={title} className="mt-6 text-5xl leading-[1.02] md:text-7xl" />
        </div>
        {intro && (
          <FadeContent delay={0.3} className="self-end lg:col-span-5">
            <p className="border-l-2 border-accent pl-6 text-lg leading-relaxed text-muted-foreground">{intro}</p>
          </FadeContent>
        )}
      </div>
      {image && (
        <div className="mx-auto max-w-7xl px-5 pb-16 lg:px-8">
          <div className="aspect-[21/9] overflow-hidden">
            <img src={photoUrl(image, 2560)} srcSet={photoSrcSet(image)} sizes="(min-width: 1280px) 1216px, 100vw" alt="" fetchPriority="high" className="h-full w-full object-cover" />
          </div>
        </div>
      )}
    </section>
  );
}
