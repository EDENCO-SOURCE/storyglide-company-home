import { FadeContent } from "@/components/reactbits/FadeContent";
import { photoSrcSet, photoUrl } from "@/lib/images";

export function PageHero({ eyebrow, title, intro, image }: { eyebrow: string; title: string; intro?: string; image?: string }) {
  return (
    <section className="border-b border-border">
      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-12 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
        <div className="min-w-0 lg:col-span-7">
          <p className="eyebrow text-ember">{eyebrow}</p>
          <h1 className="mt-5 break-words text-4xl leading-[1.2] sm:text-5xl">{title}</h1>
        </div>
        {intro && (
          <FadeContent delay={0.15} className="min-w-0 self-end lg:col-span-5">
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground lg:text-lg">{intro}</p>
          </FadeContent>
        )}
      </div>
      {image && (
        <div className="mx-auto max-w-5xl px-5 pb-12 lg:px-8">
          <div className="h-[clamp(210px,32vw,360px)] overflow-hidden">
            <img src={photoUrl(image, 1600)} srcSet={photoSrcSet(image)} sizes="(min-width: 1280px) 960px, 100vw" alt="" fetchPriority="high" className="h-full w-full object-cover" />
          </div>
        </div>
      )}
    </section>
  );
}
