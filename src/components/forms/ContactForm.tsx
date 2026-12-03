"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle, Loader2, Send } from "lucide-react";
import { SERVICES, OFFERS } from "@/content/services";
import { PROJECTS } from "@/content/projects";
import { cn } from "@/lib/utils";

type FormState = "idle" | "submitting" | "success" | "error";

const TEAM = ["Just me", "2 to 5", "6 to 20", "21 to 50", "50+"];
const HOURS = ["Under 5", "5 to 10", "10 to 20", "20+", "Not sure"];
const BUDGET = ["Quick Win (one task)", "Business Workflow", "Complete System", "Not sure yet"];

const empty = {
  service: "",
  hours: "",
  budget: "",
  teamSize: "",
  message: "",
  name: "",
  email: "",
  company: "",
  phone: "",
  website: "",
  source: "",
  hp: "", // honeypot
};

function Chip({ on, children, onClick }: { on: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={cn(
        "rounded-full border px-3.5 py-2 text-sm transition-colors",
        on ? "border-primary bg-primary/15 text-foreground" : "border-border text-muted hover:text-foreground hover:border-border-light"
      )}
    >
      {children}
    </button>
  );
}

export default function ContactForm() {
  const params = useSearchParams();
  const [step, setStep] = useState(0);
  const [state, setState] = useState<FormState>("idle");
  const [error, setError] = useState("");
  const [form, setForm] = useState(empty);

  // Prefill from links like /contact?service=voice-agents, ?plan=workflow, ?project=..., ?offer=audit
  useEffect(() => {
    const service = params.get("service");
    const plan = params.get("plan");
    const project = params.get("project");
    const offer = params.get("offer");
    const yearly = params.get("yearly");
    const pillars = params.get("pillars");
    setForm((f) => {
      const next = { ...f };
      if (service && SERVICES.some((s) => s.id === service)) next.service = SERVICES.find((s) => s.id === service)!.name;
      if (plan) {
        const o = OFFERS.find((x) => x.id === plan);
        if (o) next.budget = BUDGET.find((b) => b.startsWith(o.name)) ?? "";
      }
      const notes: string[] = [];
      if (offer === "audit") notes.push("I'd like the free automation audit.");
      if (project) {
        const p = PROJECTS.find((x) => x.slug === project);
        if (p) notes.push(`I saw your "${p.title}" build and want something like it.`);
      }
      if (yearly && Number(yearly) > 0) notes.push(`The leak calculator says I could save about $${Number(yearly).toLocaleString()} a year.`);
      if (pillars) notes.push(`My task scored ${pillars}/4 on the 4 Pillars Test.`);
      if (notes.length && !f.message) next.message = notes.join(" ") + "\n\n";
      return next;
    });
  }, [params]);

  const set = (k: keyof typeof empty, v: string) => setForm((f) => ({ ...f, [k]: v }));
  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => set(e.target.name as keyof typeof empty, e.target.value);

  const step1Ok = form.message.trim().length >= 10;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (step === 0) {
      if (step1Ok) setStep(1);
      return;
    }
    setState("submitting");
    setError("");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, offer: params.get("offer") ?? undefined }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error || "Submission failed");
      }
      setState("success");
      setForm(empty);
      setStep(0);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <CheckCircle className="h-16 w-16 text-emerald-500 mb-4" />
        <h3 className="text-2xl font-bold mb-2">Got it. You&apos;re on the list.</h3>
        <p className="text-muted max-w-md">
          Unmesh reads every one of these himself. Expect a reply within 1 business day with a link to book your call.
        </p>
        <button onClick={() => setState("idle")} className="mt-6 text-sm text-primary hover:text-primary-light transition-colors">
          Send another message
        </button>
      </div>
    );
  }

  const input =
    "w-full rounded-xl bg-background/60 border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-primary/60 transition-colors";

  return (
    <form onSubmit={handleSubmit} noValidate={step === 0}>
      {/* progress */}
      <div className="mb-8">
        <div className="flex justify-between text-xs text-muted mb-2">
          <span className={cn(step === 0 && "text-foreground font-semibold")}>1. What&apos;s eating your week</span>
          <span className={cn(step === 1 && "text-foreground font-semibold")}>2. How to reach you</span>
        </div>
        <div className="h-1.5 rounded-full bg-surface-light overflow-hidden">
          <motion.div className="h-full bg-gradient-to-r from-primary to-accent" animate={{ width: step === 0 ? "50%" : "100%" }} />
        </div>
      </div>

      {/* honeypot */}
      <input type="text" name="hp" value={form.hp} onChange={onChange} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <AnimatePresence mode="wait">
        {step === 0 ? (
          <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
            <div>
              <div className="text-sm font-medium mb-2">What do you want fixed first?</div>
              <div className="flex flex-wrap gap-2">
                {SERVICES.map((s) => (
                  <Chip key={s.id} on={form.service === s.name} onClick={() => set("service", form.service === s.name ? "" : s.name)}>{s.name}</Chip>
                ))}
                <Chip on={form.service === "Something else"} onClick={() => set("service", form.service === "Something else" ? "" : "Something else")}>Something else</Chip>
              </div>
            </div>
            <div>
              <div className="text-sm font-medium mb-2">Hours a week your team loses to it</div>
              <div className="flex flex-wrap gap-2">
                {HOURS.map((h) => <Chip key={h} on={form.hours === h} onClick={() => set("hours", h)}>{h}</Chip>)}
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="teamSize" className="block text-sm font-medium mb-1.5">Team size</label>
                <select id="teamSize" name="teamSize" value={form.teamSize} onChange={onChange} className={input}>
                  <option value="">Pick one</option>
                  {TEAM.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="budget" className="block text-sm font-medium mb-1.5">What size of build?</label>
                <select id="budget" name="budget" value={form.budget} onChange={onChange} className={input}>
                  <option value="">Pick one</option>
                  {BUDGET.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-1.5">Describe the work in a sentence or two *</label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={onChange}
                className={cn(input, "resize-none")}
                placeholder="Example: Leads from our website sit in an inbox until someone calls back the next day."
              />
              {!step1Ok && form.message.length > 0 && <p className="mt-1 text-xs text-muted">A little more detail helps us prep for the call.</p>}
            </div>
            <button
              type="submit"
              disabled={!step1Ok}
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 rounded-full bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Next <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        ) : (
          <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-1.5">Full name *</label>
                <input id="name" name="name" required autoComplete="name" value={form.name} onChange={onChange} className={input} placeholder="Jane Smith" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-1.5">Work email *</label>
                <input id="email" name="email" type="email" required autoComplete="email" value={form.email} onChange={onChange} className={input} placeholder="jane@company.com" />
              </div>
              <div>
                <label htmlFor="company" className="block text-sm font-medium mb-1.5">Company</label>
                <input id="company" name="company" autoComplete="organization" value={form.company} onChange={onChange} className={input} placeholder="Acme Co" />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium mb-1.5">Phone</label>
                <input id="phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={onChange} className={input} placeholder="+1 (555) 000-0000" />
              </div>
              <div>
                <label htmlFor="website" className="block text-sm font-medium mb-1.5">Website</label>
                <input id="website" name="website" autoComplete="url" value={form.website} onChange={onChange} className={input} placeholder="acme.com" />
              </div>
              <div>
                <label htmlFor="source" className="block text-sm font-medium mb-1.5">How did you find us?</label>
                <select id="source" name="source" value={form.source} onChange={onChange} className={input}>
                  <option value="">Pick one</option>
                  {["LinkedIn", "Google", "Referral", "YouTube", "Other"].map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
            </div>

            {state === "error" && (
              <p className="text-sm text-rose-600">{error}. Please try again or email us directly.</p>
            )}

            <div className="flex flex-col-reverse sm:flex-row gap-3 sm:items-center">
              <button type="button" onClick={() => setStep(0)} className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm text-muted hover:text-foreground">
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
              <button
                type="submit"
                disabled={state === "submitting"}
                className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 rounded-full bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors disabled:opacity-50"
              >
                {state === "submitting" ? (
                  <><Loader2 className="h-4 w-4 animate-spin" /> Sending...</>
                ) : (
                  <><Send className="h-4 w-4" /> Send it</>
                )}
              </button>
            </div>
            <p className="text-xs text-muted">No spam. No newsletter unless you ask. We only use this to reply to you.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
