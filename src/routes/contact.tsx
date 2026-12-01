import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { FadeContent } from "@/components/reactbits/FadeContent";
import { PageHero } from "@/components/site/PageHero";
import { supabase } from "@/integrations/supabase/client";
import { useContent } from "@/lib/content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead({
      title: "Contact JaySur — Book an HR Consultation in Nairobi, Kenya",
      description: "Get in touch with JaySur Cognitive Management for recruitment, payroll, work permits, HR audits and compliance support. We reply within one business day.",
      path: "/contact",
    }),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(120),
  email: z.string().trim().email("Please enter a valid email").max(200),
  company: z.string().trim().max(200).optional(),
  message: z.string().trim().min(1, "Please write a message").max(5000),
});

const field = "w-full border-0 border-b border-foreground/30 bg-transparent px-0 py-4 text-lg outline-hidden transition-colors focus:border-ember placeholder:text-muted-foreground/60";

function Contact() {
  const c = useContent();
  const [sending, setSending] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const parsed = schema.safeParse(Object.fromEntries(new FormData(form)));
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }
    setSending(true);
    const { error } = await supabase.from("contact_messages").insert({
      name: parsed.data.name,
      email: parsed.data.email,
      company: parsed.data.company || null,
      message: parsed.data.message,
    });
    setSending(false);
    if (error) {
      toast.error("Your message couldn't be sent. Please email us instead.");
      return;
    }
    form.reset();
    toast.success("Thank you — a consultant will be in touch shortly.");
  }

  return (
    <>
      <PageHero eyebrow="Contact" title={c.contact.headline} intro={c.contact.intro} />
      <section className="mx-auto grid max-w-7xl gap-16 px-5 py-20 lg:grid-cols-12 lg:px-8">
        <FadeContent className="lg:col-span-7">
          <form onSubmit={onSubmit} className="space-y-6" noValidate>
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block"><span className="eyebrow text-muted-foreground">Name</span><input name="name" required autoComplete="name" className={field} placeholder="Your full name" /></label>
              <label className="block"><span className="eyebrow text-muted-foreground">Email</span><input name="email" type="email" required autoComplete="email" className={field} placeholder="you@company.com" /></label>
            </div>
            <label className="block"><span className="eyebrow text-muted-foreground">Company</span><input name="company" autoComplete="organization" className={field} placeholder="Organisation (optional)" /></label>
            <label className="block"><span className="eyebrow text-muted-foreground">How can we help?</span><textarea name="message" required rows={5} className={`${field} resize-none`} placeholder="Tell us about your HR needs" /></label>
            <Button type="submit" size="lg" disabled={sending}>{sending ? "Sending…" : "Send message"}</Button>
          </form>
        </FadeContent>
        <FadeContent delay={0.15} className="lg:col-span-4 lg:col-start-9">
          <address className="not-italic bg-ink p-10 text-ink-foreground">
            <p className="eyebrow text-accent">Reach us directly</p>
            <dl className="mt-8 space-y-6">
              <div><dt className="text-xs text-ink-foreground/60">Email</dt><dd className="mt-1 font-display text-xl"><a href={`mailto:${c.site.email}`} className="hover:text-accent">{c.site.email}</a></dd></div>
              <div><dt className="text-xs text-ink-foreground/60">Phone</dt><dd className="mt-1 font-display text-xl"><a href={`tel:${c.site.phone.replace(/\s/g, "")}`} className="hover:text-accent">{c.site.phone}</a></dd></div>
              <div><dt className="text-xs text-ink-foreground/60">Office</dt><dd className="mt-1 font-display text-xl">{c.site.address}</dd></div>
              <div><dt className="text-xs text-ink-foreground/60">Hours</dt><dd className="mt-1">{c.site.hours}</dd></div>
            </dl>
          </address>
        </FadeContent>
      </section>
    </>
  );
}
