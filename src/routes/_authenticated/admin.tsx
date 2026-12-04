import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ExternalLink, LogOut, Plus, Trash2, Upload } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
const logo = { url: "/logos/jaysur-logo.jpg" };
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";
import { contentQueryOptions, mergeContent } from "@/lib/content";
import { contentKeys, type ContentKey } from "@/lib/content-defaults";
import { photoUrl } from "@/lib/images";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({ meta: [{ title: "Site editor — JaySur" }, { name: "robots", content: "noindex" }] }),
  component: Admin,
});

const labels: Record<ContentKey, string> = {
  site: "Company details", home: "Home page", about: "About page", services: "Services",
  team: "Team", clients: "Clients page", careers: "Careers", faq: "FAQ", contact: "Contact page",
};

function humanize(k: string) {
  return k.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());
}

function Admin() {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [tab, setTab] = useState<ContentKey | "messages">("site");
  const [draft, setDraft] = useState<unknown>(null);
  const [saving, setSaving] = useState(false);

  const role = useQuery({
    queryKey: ["is-admin"],
    queryFn: async () => {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) return false;
      const { data } = await supabase.rpc("has_role", { _user_id: u.user.id, _role: "admin" });
      return Boolean(data);
    },
  });
  const content = useQuery(contentQueryOptions);
  const messages = useQuery({
    queryKey: ["contact-messages"],
    enabled: role.data === true,
    queryFn: async () => {
      const { data, error } = await supabase.from("contact_messages").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  useEffect(() => {
    if (tab !== "messages" && content.data) setDraft(structuredClone(mergeContent(content.data)[tab]));
  }, [tab, content.data]);

  async function save() {
    if (tab === "messages") return;
    setSaving(true);
    const { error } = await supabase.from("site_content").upsert({ key: tab, data: draft as { [k: string]: Json }, updated_at: new Date().toISOString() });
    setSaving(false);
    if (error) return void toast.error("Couldn't save: " + error.message);
    await qc.invalidateQueries({ queryKey: contentQueryOptions.queryKey });
    toast.success(`${labels[tab]} saved and live on the website.`);
  }

  async function signOut() {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  if (role.isLoading) return <div className="p-10 text-muted-foreground">Loading…</div>;
  if (!role.data)
    return (
      <div className="grid min-h-screen place-items-center p-6 text-center">
        <div>
          <h1 className="text-4xl">No editor access</h1>
          <p className="mt-3 text-muted-foreground">This account isn't an administrator of the site.</p>
          <Button className="mt-8" onClick={signOut}>Sign out</Button>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-secondary">
      <header className="sticky top-0 z-40 border-b border-border bg-background">
        <div className="flex h-16 items-center justify-between gap-4 px-5">
          <div className="flex items-center gap-4">
            <img src={logo.url} alt="JaySur" className="h-8 w-auto mix-blend-multiply" />
            <span className="eyebrow hidden text-muted-foreground sm:inline">Site editor</span>
          </div>
          <div className="flex gap-2">
            <Button asChild variant="outline" size="sm"><Link to="/" target="_blank">View site <ExternalLink /></Link></Button>
            <Button variant="outline" size="sm" onClick={signOut}><LogOut /> Sign out</Button>
          </div>
        </div>
      </header>
      <div className="grid lg:grid-cols-[260px_minmax(0,1fr)]">
        <nav className="border-b border-border bg-background p-4 lg:min-h-[calc(100vh-4rem)] lg:border-b-0 lg:border-r">
          <ul className="flex gap-1 overflow-x-auto lg:flex-col">
            {[...contentKeys, "messages" as const].map((k) => (
              <li key={k}>
                <button type="button" onClick={() => setTab(k)} className={`w-full whitespace-nowrap px-4 py-3 text-left text-sm font-medium ${tab === k ? "bg-ink text-ink-foreground" : "hover:bg-secondary"}`}>
                  {k === "messages" ? `Messages${messages.data ? ` (${messages.data.length})` : ""}` : labels[k]}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <main className="p-5 lg:p-10">
          {tab === "messages" ? (
            <section className="max-w-4xl space-y-4">
              <h1 className="text-4xl">Messages</h1>
              {messages.data?.length === 0 && <p className="text-muted-foreground">No messages yet.</p>}
              {messages.data?.map((m) => (
                <article key={m.id} className="border border-border bg-background p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold">{m.name} <a href={`mailto:${m.email}`} className="font-normal text-ember">{m.email}</a></p>
                    <time className="text-xs text-muted-foreground">{new Date(m.created_at).toLocaleString()}</time>
                  </div>
                  {m.company && <p className="text-sm text-muted-foreground">{m.company}</p>}
                  <p className="mt-3 whitespace-pre-wrap">{m.message}</p>
                  <button type="button" className="mt-4 inline-flex items-center gap-1 text-xs text-destructive" onClick={async () => {
                    await supabase.from("contact_messages").delete().eq("id", m.id);
                    void messages.refetch();
                  }}><Trash2 className="size-3" /> Delete</button>
                </article>
              ))}
            </section>
          ) : (
            <section className="max-w-4xl">
              <div className="sticky top-16 z-30 -mx-5 mb-8 flex items-center justify-between gap-4 border-b border-border bg-secondary px-5 py-4 lg:-mx-10 lg:px-10">
                <h1 className="text-3xl">{labels[tab]}</h1>
                <Button onClick={save} disabled={saving || draft === null}>{saving ? "Saving…" : "Save & publish"}</Button>
              </div>
              <p className="mb-6 text-sm text-muted-foreground">To change a picture, click "Upload image" and choose a file from your computer.</p>
              {draft !== null && <Field label="" value={draft} onChange={setDraft} root />}
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

function blankLike(v: unknown): unknown {
  if (typeof v === "string") return "";
  if (typeof v === "number") return 0;
  if (Array.isArray(v)) return [];
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, blankLike(x)]));
  return "";
}

function Field({ label, value, onChange, root }: { label: string; value: unknown; onChange: (v: unknown) => void; root?: boolean }) {
  if (Array.isArray(value)) {
    return (
      <fieldset className="border border-border bg-background p-5">
        <legend className="eyebrow px-2 text-ember">{humanize(label)}</legend>
        <div className="space-y-4">
          {value.map((item, i) => (
            <div key={i} className="relative border border-border p-4 pt-10">
              <span className="eyebrow absolute left-4 top-3 text-muted-foreground">#{i + 1}</span>
              <button type="button" aria-label="Remove item" className="absolute right-3 top-2 p-1 text-destructive" onClick={() => onChange(value.filter((_, j) => j !== i))}>
                <Trash2 className="size-4" />
              </button>
              <Field label="" value={item} onChange={(nv) => onChange(value.map((x, j) => (j === i ? nv : x)))} />
            </div>
          ))}
        </div>
        <Button type="button" variant="outline" size="sm" className="mt-4" onClick={() => onChange([...value, blankLike(value[0] ?? "")])}><Plus /> Add item</Button>
      </fieldset>
    );
  }
  if (value && typeof value === "object") {
    const obj = value as Record<string, unknown>;
    return (
      <div className={root ? "space-y-6" : "space-y-4"}>
        {Object.entries(obj).map(([k, v]) => (
          <Field key={k} label={k} value={v} onChange={(nv) => onChange({ ...obj, [k]: nv })} />
        ))}
      </div>
    );
  }
  const str = String(value ?? "");
  const isImage = /image$/i.test(label);
  const long = str.length > 90 || /(body|bio|intro|text|manifesto|mission|description|a)$/.test(label);
  const cls = "mt-2 w-full border border-input bg-background px-3 py-2 text-sm outline-hidden focus:border-ember";
  return (
    <label className="block">
      {label && <span className="text-sm font-semibold">{humanize(label)}</span>}
      {long ? (
        <textarea value={str} rows={Math.min(10, Math.max(3, Math.ceil(str.length / 90)))} onChange={(e) => onChange(e.target.value)} className={cls} />
      ) : (
        <input value={str} onChange={(e) => onChange(typeof value === "number" ? Number(e.target.value) : e.target.value)} className={cls} />
      )}
      {isImage && <ImageUpload onUploaded={onChange} />}
      {isImage && str && <img src={photoUrl(str, 480)} alt="" className="mt-2 h-28 w-48 object-cover" />}
    </label>
  );
}

function ImageUpload({ onUploaded }: { onUploaded: (url: string) => void }) {
  const [busy, setBusy] = useState(false);
  const ref = useRef<HTMLInputElement>(null);
  async function handle(file: File) {
    setBusy(true);
    const ext = file.name.split(".").pop() ?? "jpg";
    const path = `${crypto.randomUUID()}.${ext}`;
    const up = await supabase.storage.from("site-images").upload(path, file, { contentType: file.type });
    if (up.error) { setBusy(false); return void toast.error("Upload failed: " + up.error.message); }
    const { data, error } = await supabase.storage.from("site-images").createSignedUrl(path, 60 * 60 * 24 * 365 * 10);
    setBusy(false);
    if (error || !data) return void toast.error("Upload failed.");
    onUploaded(data.signedUrl);
    toast.success("Image uploaded — click Save & publish to put it live.");
  }
  return (
    <button type="button" onClick={(e) => { e.preventDefault(); ref.current?.click(); }} disabled={busy} className="mt-2 inline-flex cursor-pointer items-center gap-2 border border-input bg-background px-3 py-2 text-xs font-semibold uppercase tracking-wide hover:border-ember">
      <Upload className="size-4" /> {busy ? "Uploading…" : "Upload image"}
      <input ref={ref} type="file" accept="image/*" className="hidden" onClick={(e) => e.stopPropagation()} onChange={(e) => { const f = e.target.files?.[0]; if (f) void handle(f); e.target.value = ""; }} />
    </button>
  );
}
