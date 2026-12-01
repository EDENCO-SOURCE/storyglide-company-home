import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BlurText } from "@/components/reactbits/BlurText";
import { useContent } from "@/lib/content";

export function CtaBand() {
  const c = useContent();
  return (
    <section className="bg-accent text-accent-foreground">
      <div className="mx-auto grid max-w-7xl items-end gap-10 px-5 py-24 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-8">
          <BlurText text={c.home.ctaTitle} className="text-4xl leading-tight md:text-6xl" />
          <p className="mt-6 max-w-xl text-lg">{c.home.ctaText}</p>
        </div>
        <div className="lg:col-span-4 lg:text-right">
          <Button asChild size="lg">
            <Link to="/contact">{c.home.primaryCta} <ArrowUpRight /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
