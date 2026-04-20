"use client";

import { useState } from "react";
import { Send, Loader2, CheckCircle } from "lucide-react";

type FormState = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    service: "",
    message: "",
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState("submitting");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Submission failed");
      setState("success");
      setForm({ name: "", email: "", company: "", phone: "", service: "", message: "" });
    } catch {
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <CheckCircle className="h-16 w-16 text-green-400 mb-4" />
        <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
        <p className="text-muted max-w-md">
          We&apos;ve received your message and will get back to you within 24–48 hours.
        </p>
        <button
          onClick={() => setState("idle")}
          className="mt-6 text-sm text-primary hover:text-primary-light transition-colors"
        >
          Send another message
        </button>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-xl bg-surface border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-primary/50 transition-colors";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1.5">Full Name *</label>
          <input id="name" name="name" required value={form.name} onChange={handleChange} className={inputClass} placeholder="John Doe" />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1.5">Email *</label>
          <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} className={inputClass} placeholder="john@company.com" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="company" className="block text-sm font-medium mb-1.5">Company</label>
          <input id="company" name="company" value={form.company} onChange={handleChange} className={inputClass} placeholder="Acme Corp" />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium mb-1.5">Phone</label>
          <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} className={inputClass} placeholder="+1 (555) 000-0000" />
        </div>
      </div>

      <div>
        <label htmlFor="service" className="block text-sm font-medium mb-1.5">Interested In</label>
        <select id="service" name="service" value={form.service} onChange={handleChange} className={inputClass}>
          <option value="">Select a service...</option>
          <option value="lead-generation">Lead Generation and Qualification</option>
          <option value="email-automation">Email Automation</option>
          <option value="content-generation">Content Generation</option>
          <option value="voice-agents">Voice Agents</option>
          <option value="personal-agents">AI Personal Agents</option>
          <option value="workflow-automation">Workflow & Process Automation</option>
          <option value="custom-integration">Custom AI Integration</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium mb-1.5">Message *</label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={handleChange}
          className={`${inputClass} resize-none`}
          placeholder="Tell us about your project or what you'd like to automate..."
        />
      </div>

      {state === "error" && (
        <p className="text-sm text-red-400">Something went wrong. Please try again or email us directly.</p>
      )}

      <button
        type="submit"
        disabled={state === "submitting"}
        className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 rounded-full bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors disabled:opacity-50"
      >
        {state === "submitting" ? (
          <><Loader2 className="h-4 w-4 animate-spin" /> Sending...</>
        ) : (
          <><Send className="h-4 w-4" /> Send Message</>
        )}
      </button>
    </form>
  );
}
