import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Briefcase, CalendarDays, MapPin } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { FadeContent } from "@/components/reactbits/FadeContent";
import { supabase } from "@/integrations/supabase/client";
import { useContent } from "@/lib/content";
import { defaultContent } from "@/lib/content-defaults";
import { jsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/careers/$slug")({
  loader: ({ params }) => {
    const job = defaultContent.careers.jobs.find((j) => j.slug === params.slug);
    if (!job) throw notFound();
    return { title: job.title, summary: job.summary, location: job.location, type: job.type, posted: job.posted, company: job.company };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Job not found | JaySur" }, { name: "robots", content: "noindex" }] };
    return {
      ...pageHead({ title: `${loaderData.title} — ${loaderData.location} | Careers at JaySur`, description: loaderData.summary, path: `/careers/${params.slug}` }),
      scripts: [
        jsonLd({
          "@context": "https://schema.org",
          "@type": "JobPosting",
          title: loaderData.title,
          description: loaderData.summary,
          datePosted: loaderData.posted,
          employmentType: loaderData.type.toUpperCase().replace(/\s/g, "_"),
          hiringOrganization: { "@type": "Organization", name: "JaySur Cognitive Management Ltd" },
          jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: loaderData.location, addressCountry: "KE" } },
        }),
      ],
    };
  },
  notFoundComponent: () => (
    <section className="mx-auto max-w-3xl px-5 py-32 text-center">
      <h1 className="font-display text-4xl">This position is no longer open.</h1>
      <Link to="/careers" className="eyebrow mt-6 inline-block text-ember hover:underline">See all open positions</Link>
    </section>
  ),
  errorComponent: () => (
    <section className="mx-auto max-w-3xl px-5 py-32 text-center">
      <h1 className="font-display text-4xl">Something went wrong loading this job.</h1>
      <Link to="/careers" className="eyebrow mt-6 inline-block text-ember hover:underline">Back to careers</Link>
    </section>
  ),
  component: Job,
});

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(120),
  email: z.string().trim().email("Please enter a valid email").max(200),
  phone: z.string().trim().max(40).optional(),
  cv: z.string().trim().max(500).optional(),
  message: z.string().trim().min(1, "Please tell us why you're a good fit").max(4000),
});

const field = "mt-2 h-12 w-full border border-border bg-background px-4 text-sm outline-hidden transition-colors focus:border-foreground";

function Job() {
  const { slug } = Route.useParams();
  const c = useContent();
  const job = c.careers.jobs.find((j) => j.slug === slug) ?? defaultContent.careers.jobs.find((j) => j.slug === slug)!;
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
    const d = parsed.data;
    const { error } = await supabase.from("contact_messages").insert({
      name: d.name,
      email: d.email,
      company: `Job application: ${job.title} (${job.location})`,
      message: [d.phone ? `Phone: ${d.phone}` : "", d.cv ? `CV / LinkedIn: ${d.cv}` : "", d.message].filter(Boolean).join("\n\n"),
    });
    setSending(false);
    if (error) {
      toast.error(`Your application couldn't be sent. Please email ${c.site.email} instead.`);
      return;
    }
    form.reset();
    toast.success("Application received. We'll be in touch if you're shortlisted.");
  }

  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-5 pb-14 pt-14 lg:px-8 lg:pt-20">
          <Link to="/careers" className="eyebrow inline-flex items-center gap-2 text-muted-foreground hover:text-ember"><ArrowLeft className="size-4" /> All positions</Link>
          <p className="eyebrow mt-10 text-ember">{job.category}</p>
          <h1 className="mt-4 font-display text-5xl leading-[1.02] md:text-6xl">{job.title}</h1>
          <p className="mt-3 text-lg text-muted-foreground">{job.company}</p>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <li className="flex items-center gap-2"><MapPin className="size-4 text-ember" /> {job.location}</li>
            <li className="flex items-center gap-2"><Briefcase className="size-4 text-ember" /> {job.type}</li>
            <li className="flex items-center gap-2"><CalendarDays className="size-4 text-ember" /> {new Date(job.posted).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</li>
          </ul>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-16 px-5 py-20 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <p className="text-xl leading-relaxed">{job.summary}</p>
          <h2 className="mt-12 font-display text-3xl">Responsibilities</h2>
          <ul className="mt-5 space-y-3">
            {job.responsibilities.map((r) => <li key={r} className="flex gap-4 text-muted-foreground"><span className="mt-2.5 h-px w-5 shrink-0 bg-ember" />{r}</li>)}
          </ul>
          <h2 className="mt-12 font-display text-3xl">Requirements</h2>
          <ul className="mt-5 space-y-3">
            {job.requirements.map((r) => <li key={r} className="flex gap-4 text-muted-foreground"><span className="mt-2.5 h-px w-5 shrink-0 bg-ember" />{r}</li>)}
          </ul>
        </div>

        <FadeContent className="lg:col-span-5">
          <form id="apply" onSubmit={onSubmit} noValidate className="border border-border bg-secondary p-8">
            <h2 className="font-display text-3xl">Apply for this role</h2>
            <div className="mt-6 space-y-5">
              <label className="block"><span className="eyebrow text-muted-foreground">Full name</span><input name="name" required autoComplete="name" className={field} /></label>
              <label className="block"><span className="eyebrow text-muted-foreground">Email</span><input name="email" type="email" required autoComplete="email" className={field} /></label>
              <label className="block"><span className="eyebrow text-muted-foreground">Phone</span><input name="phone" type="tel" autoComplete="tel" className={field} placeholder="+254 …" /></label>
              <label className="block"><span className="eyebrow text-muted-foreground">Link to CV or LinkedIn</span><input name="cv" type="url" className={field} placeholder="https://" /></label>
              <label className="block"><span className="eyebrow text-muted-foreground">Why are you a good fit?</span><textarea name="message" required rows={5} className={`${field} h-auto resize-none py-3`} /></label>
              <Button type="submit" size="lg" disabled={sending} className="w-full">{sending ? "Sending…" : "Submit application"}</Button>
            </div>
          </form>
        </FadeContent>
      </section>
    </>
  );
}
