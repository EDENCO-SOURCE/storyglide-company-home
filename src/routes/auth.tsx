import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import logo from "@/assets/jaysur-logo.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{ title: "Site editor sign in — JaySur" }, { name: "robots", content: "noindex" }] }),
  component: AuthPage,
});

const field = "w-full border border-input bg-background px-4 py-3 outline-hidden focus:border-ember";

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") ?? "");
    const password = String(fd.get("password") ?? "");
    setBusy(true);
    if (mode === "in") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      setBusy(false);
      if (error) return void toast.error(error.message);
      navigate({ to: "/admin" });
    } else {
      const { data, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/admin` } });
      setBusy(false);
      if (error) return void toast.error(error.message);
      if (data.session) navigate({ to: "/admin" });
      else toast.success("Check your inbox to confirm your email, then sign in.");
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-secondary px-5">
      <div className="w-full max-w-md border border-border border-t-4 border-t-accent bg-background p-10">
        <Link to="/"><img src={logo.url} alt="JaySur Cognitive Management" className="h-10 w-auto mix-blend-multiply" /></Link>
        <h1 className="mt-8 text-4xl">{mode === "in" ? "Site editor" : "Create editor account"}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {mode === "in" ? "Sign in to edit the website's content." : "The first account created becomes the site administrator."}
        </p>
        <form onSubmit={onSubmit} className="mt-8 space-y-4">
          <input name="email" type="email" required placeholder="Email" autoComplete="email" className={field} />
          <input name="password" type="password" required minLength={8} placeholder="Password" autoComplete={mode === "in" ? "current-password" : "new-password"} className={field} />
          <Button type="submit" className="w-full" disabled={busy}>{busy ? "Please wait…" : mode === "in" ? "Sign in" : "Create account"}</Button>
        </form>
        <button type="button" onClick={() => setMode(mode === "in" ? "up" : "in")} className="mt-6 text-sm text-muted-foreground underline-offset-4 hover:underline">
          {mode === "in" ? "No account yet? Create one" : "Already have an account? Sign in"}
        </button>
      </div>
    </div>
  );
}
