"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Github,
  Globe,
  Linkedin,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { RESUME } from "@/data/resume";

interface FormState {
  status: "idle" | "submitting" | "success" | "error";
  feedback: string;
}

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Data / Business Analyst Role");
  const [message, setMessage] = useState("");
  const [formState, setFormState] = useState<FormState>({
    status: "idle",
    feedback: "",
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormState({ status: "submitting", feedback: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, topic, message }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setFormState({
          status: "error",
          feedback:
            data.error ?? "Unable to send your message right now. Please email directly.",
        });
        return;
      }

      setFormState({
        status: "success",
        feedback: data.message ?? "Message received!",
      });
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setFormState({
        status: "error",
        feedback:
          "Network error while sending message. Please reach out via email or LinkedIn.",
      });
    }
  }

  return (
    <section
      id="contact"
      className="py-20 sm:py-24"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Editorial Let's Talk Column */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
              06 / Let&apos;s Talk
            </p>
            <h2
              id="contact-heading"
              className="mt-3 font-display text-[length:var(--step-4)] font-bold text-text"
            >
              Let&apos;s build something{" "}
              <span className="font-serif font-normal italic text-text">
                data-driven.
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Seeking full-time <strong className="text-text">Data Analyst</strong> or{" "}
              <strong className="text-text">Business Analyst</strong> roles, BI dashboard
              collaborations, and analytics consulting opportunities.
            </p>

            <div className="mt-8 space-y-3">
              <a
                href={`mailto:${RESUME.contact.email}`}
                className="flex items-center justify-between rounded-2xl border border-border bg-surface/85 px-4 py-3 text-sm text-text transition hover:border-accent/55"
              >
                <span className="inline-flex items-center gap-3">
                  <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                  {RESUME.contact.email}
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted" aria-hidden="true" />
              </a>

              <a
                href={`tel:${RESUME.contact.phone.replace(/\s+/g, "")}`}
                className="flex items-center justify-between rounded-2xl border border-border bg-surface/85 px-4 py-3 text-sm text-text transition hover:border-accent/55"
              >
                <span className="inline-flex items-center gap-3">
                  <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                  {RESUME.contact.phone}
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted" aria-hidden="true" />
              </a>

              <a
                href={RESUME.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-border bg-surface/85 px-4 py-3 text-sm text-text transition hover:border-accent/55"
              >
                <span className="inline-flex items-center gap-3">
                  <Linkedin className="h-4 w-4 text-accent" aria-hidden="true" />
                  {RESUME.contact.linkedinDisplay}
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted" aria-hidden="true" />
              </a>

              <a
                href={RESUME.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-border bg-surface/85 px-4 py-3 text-sm text-text transition hover:border-accent/55"
              >
                <span className="inline-flex items-center gap-3">
                  <Github className="h-4 w-4 text-accent" aria-hidden="true" />
                  {RESUME.contact.githubDisplay}
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted" aria-hidden="true" />
              </a>

              <a
                href={RESUME.contact.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-border bg-surface/85 px-4 py-3 text-sm text-text transition hover:border-accent/55"
              >
                <span className="inline-flex items-center gap-3">
                  <Globe className="h-4 w-4 text-accent" aria-hidden="true" />
                  {RESUME.contact.portfolioDisplay}
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Node.js API-backed Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-card border border-border bg-surface/90 p-6 shadow-float sm:p-8"
              noValidate
            >
              <h3 className="font-display text-xl font-semibold text-text">
                Start a conversation
              </h3>
              <p className="mt-1 text-sm text-muted">
                Send a note about an analyst opening, dashboard project, or data
                consulting brief.
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium uppercase tracking-wider text-muted"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Priya Sharma"
                    className="mt-2 w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text placeholder:text-muted/60 focus:border-accent"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium uppercase tracking-wider text-muted"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-2 w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text placeholder:text-muted/60 focus:border-accent"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-topic"
                  className="block text-xs font-medium uppercase tracking-wider text-muted"
                >
                  Topic
                </label>
                <select
                  id="contact-topic"
                  name="topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text focus:border-accent"
                >
                  <option value="Data / Business Analyst Role">
                    Data / Business Analyst Role
                  </option>
                  <option value="Power BI / Dashboard Collaboration">
                    Power BI / Dashboard Collaboration
                  </option>
                  <option value="AI Workflow Automation Inquiry">
                    AI Workflow Automation Inquiry
                  </option>
                  <option value="General Networking">General Networking</option>
                </select>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium uppercase tracking-wider text-muted"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a brief overview of the role, dataset, or business problem..."
                  className="mt-2 w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text placeholder:text-muted/60 focus:border-accent"
                />
              </div>

              {formState.status !== "idle" && formState.feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-5 flex items-center gap-2 rounded-xl border px-4 py-3 text-sm ${
                    formState.status === "success"
                      ? "border-accent/45 bg-accent-soft text-text"
                      : "border-red-400/40 bg-red-950/40 text-red-200"
                  }`}
                >
                  {formState.status === "success" && (
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                  )}
                  <span>{formState.feedback}</span>
                </div>
              )}

              <div className="mt-6">
                <button
                  type="submit"
                  disabled={formState.status === "submitting"}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-text px-6 py-3 text-sm font-semibold text-bg shadow-float transition duration-200 ease-settle hover:opacity-90 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {formState.status === "submitting"
                    ? "Sending..."
                    : "Send Message"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

