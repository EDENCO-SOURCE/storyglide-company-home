import { Link } from "@tanstack/react-router";
import { useContent } from "@/lib/content";

export function Footer() {
  const c = useContent();
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-7xl px-5 pt-24 lg:px-8">
        <p className="max-w-4xl font-display text-4xl leading-tight md:text-6xl">{c.site.slogan}.</p>
        <div className="mt-20 grid gap-12 border-t border-ink-foreground/15 pt-12 md:grid-cols-4">
          <div>
            <p className="eyebrow text-accent">Company</p>
            <ul className="mt-5 space-y-3 text-sm text-ink-foreground/75">
              <li><Link to="/about" className="hover:text-accent">About us</Link></li>
              <li><Link to="/team" className="hover:text-accent">Our team</Link></li>
              <li><Link to="/clients" className="hover:text-accent">Clients</Link></li>
              <li><Link to="/careers" className="hover:text-accent">Careers</Link></li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className="eyebrow text-accent">Services</p>
            <ul className="mt-5 grid grid-cols-1 gap-3 text-sm text-ink-foreground/75 sm:grid-cols-2">
              {c.services.items.map((s) => (
                <li key={s.slug}><Link to="/services/$slug" params={{ slug: s.slug }} className="hover:text-accent">{s.title}</Link></li>
              ))}
            </ul>
          </div>
          <address className="not-italic">
            <p className="eyebrow text-accent">Contact</p>
            <ul className="mt-5 space-y-3 text-sm text-ink-foreground/75">
              <li><a href={`mailto:${c.site.email}`} className="hover:text-accent">{c.site.email}</a></li>
              <li><a href={`tel:${c.site.phone.replace(/\s/g, "")}`} className="hover:text-accent">{c.site.phone}</a></li>
              <li>{c.site.address}</li>
              <li>{c.site.hours}</li>
            </ul>
          </address>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-ink-foreground/15 py-8 text-xs text-ink-foreground/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {c.site.name}. Registered in Kenya under the Companies Act, 2015.</p>
          <Link to="/admin" className="hover:text-accent">Site editor</Link>
        </div>
      </div>
    </footer>
  );
}
