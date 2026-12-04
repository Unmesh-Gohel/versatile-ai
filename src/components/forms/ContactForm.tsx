"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle, Loader2, Send } from "lucide-react";
import { SERVICES, OFFERS } from "@/content/services";
import { PROJECTS } from "@/content/projects";
import { SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

type FormState = "idle" | "submitting" | "success" | "error";

const empty = { name: "", email: "", phone: "", smsConsent: false, bottleneck: "", hours: "", teamSize: "", message: "", hp: "" };

/** Shown next to the SMS box and saved with the lead as proof of consent. Keep in sync with Privacy section 5 and Terms section 4. */
const SMS_CONSENT_TEXT =
  "Yes, Versatile AI can text me about my request, appointments and projects. Msg frequency varies. Msg & data rates may apply. Reply STOP to opt out, HELP for help. Consent is not a condition of purchase.";

const QUESTIONS = [
  {
    key: "bottleneck",
    label: "Where are you stuck the most?",
    options: ["Getting leads", "Following up and closing", "Delivering the work", "Content and paperwork", "Not sure"],
  },
  { key: "hours", label: "Hours a week your team loses to it", options: ["Under 5", "5 to 10", "10 to 20", "20+"] },
  { key: "teamSize", label: "How big is your team?", options: ["Just me", "2 to 5", "6 to 20", "21 to 50", "50+"] },
] as const;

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
  const [state, setState] = useState<FormState>("idle");
  const [error, setError] = useState("");
  const [form, setForm] = useState(empty);
  // Context from the link the visitor clicked (not shown as fields, just sent along)
  const [context, setContext] = useState<{ service?: string; budget?: string; offer?: string }>({});

  // Prefill from links like /contact?service=voice-agents, ?plan=workflow, ?project=..., ?offer=audit
  useEffect(() => {
    const service = params.get("service");
    const plan = params.get("plan");
    const project = params.get("project");
    const offer = params.get("offer");
    const yearly = params.get("yearly");
    const pillars = params.get("pillars");
    setContext({
      service: SERVICES.find((s) => s.id === service)?.name,
      budget: OFFERS.find((o) => o.id === plan)?.name,
      offer: offer ?? undefined,
    });
    const notes: string[] = [];
    if (offer === "audit") notes.push("I'd like the free automation audit.");
    if (project) {
      const p = PROJECTS.find((x) => x.slug === project);
      if (p) notes.push(`I saw your "${p.title}" build and want something like it.`);
    }
    if (yearly && Number(yearly) > 0) notes.push(`The leak calculator says I could save about $${Number(yearly).toLocaleString()} a year.`);
    if (pillars) notes.push(`My task scored ${pillars}/4 on the 4 Pillars Test.`);
    if (notes.length) setForm((f) => (f.message ? f : { ...f, message: notes.join(" ") }));
  }, [params]);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState("submitting");
    setError("");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, ...context, source: "contact-form", smsConsentText: form.smsConsent ? SMS_CONSENT_TEXT : undefined, page: window.location.href }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error || "Submission failed");
      }
      setState("success");
      setForm(empty);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <CheckCircle className="h-16 w-16 text-emerald-500 mb-4" />
        <h3 className="text-2xl font-bold mb-2">Got it. Talk soon.</h3>
        <p className="text-muted max-w-md">
          We read every one of these ourselves. Expect a reply within 1 business day.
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
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* honeypot */}
      <input type="text" name="hp" value={form.hp} onChange={onChange} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1.5">Name</label>
          <input id="name" name="name" required autoComplete="name" value={form.name} onChange={onChange} className={input} placeholder="Jane Smith" />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1.5">Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" value={form.email} onChange={onChange} className={input} placeholder="jane@company.com" />
        </div>
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-medium mb-1.5">
          Phone <span className="text-muted font-normal">(optional)</span>
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required={form.smsConsent}
          value={form.phone}
          onChange={onChange}
          className={input}
          placeholder="(732) 555-0123"
        />
        <label htmlFor="smsConsent" className="mt-3 flex items-start gap-2.5 text-xs text-muted leading-relaxed cursor-pointer">
          <input
            id="smsConsent"
            name="smsConsent"
            type="checkbox"
            checked={form.smsConsent}
            onChange={(e) => setForm((f) => ({ ...f, smsConsent: e.target.checked }))}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--color-primary)]"
          />
          <span>
            {SMS_CONSENT_TEXT} See our{" "}
            <Link href="/privacy#sms" className="underline underline-offset-2 hover:text-primary">Privacy Policy</Link> and{" "}
            <Link href="/terms#sms" className="underline underline-offset-2 hover:text-primary">Terms</Link>.
          </span>
        </label>
      </div>
      {QUESTIONS.map((q) => (
        <div key={q.key}>
          <div className="text-sm font-medium mb-2">{q.label}</div>
          <div className="flex flex-wrap gap-2">
            {q.options.map((o) => (
              <Chip key={o} on={form[q.key] === o} onClick={() => setForm((f) => ({ ...f, [q.key]: f[q.key] === o ? "" : o }))}>
                {o}
              </Chip>
            ))}
          </div>
        </div>
      ))}
      <div>
        <label htmlFor="message" className="block text-sm font-medium mb-1.5">
          Anything else we should know? <span className="text-muted font-normal">(optional)</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={form.message}
          onChange={onChange}
          className={cn(input, "resize-none")}
          placeholder="Example: Leads sit in an inbox until someone calls back the next day."
        />
      </div>

      {state === "error" && (
        <p className="text-sm text-rose-600">
          {error}. Please try again or email{" "}
          <a href={`mailto:${SITE_CONFIG.email}`} className="underline underline-offset-2">{SITE_CONFIG.email}</a>.
        </p>
      )}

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
      <p className="text-xs text-muted">
        No spam. We only use this to reply to you. By sending, you agree to our{" "}
        <Link href="/privacy" className="underline underline-offset-2 hover:text-primary">Privacy Policy</Link> and{" "}
        <Link href="/terms" className="underline underline-offset-2 hover:text-primary">Terms</Link>.
      </p>
    </form>
  );
}
