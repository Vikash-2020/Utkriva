"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { sendBrief, type ContactState } from "@/app/actions/contact";
import { budgets, packages, projectTypes, stages } from "@/content/studio";
import { services } from "@/content/services";
import { Arrow } from "@/components/ui/Arrow";

const initial: ContactState = { status: "idle" };

/* Map ?type= and ?package= links from around the site to a sensible preselection. */
function preselect(search: URLSearchParams | null): { types: string[]; context: string } {
  const type = search?.get("type") ?? "";
  const pkg = search?.get("package") ?? "";
  const map: Record<string, string> = {
    "android-apps": "Android / mobile app",
    websites: "Website",
    "custom-web-apps": "Custom web app (EMS, CRM…)",
    "ai-apps-agents": "AI feature or agent",
    "dashboards-data": "Dashboard & data",
    "datasets-model-engineering": "Datasets / model work",
    "applied-research": "AI feature or agent",
    contract: "Datasets / model work",
  };
  const types = map[type] ? [map[type]] : pkg === "ai" ? ["AI feature or agent"] : [];
  const svc = services.find((s) => s.slug === type)?.title;
  const p = packages.find((x) => x.id === pkg)?.name;
  return { types, context: p ? `Package: ${p}` : svc ? `Service: ${svc}` : type ? `Link: ${type}` : "" };
}

/** Reads ?type= and ?package= so links from around the site arrive preselected. */
export function ContactFormWithParams() {
  const search = useSearchParams();
  const pre = preselect(search);
  return <ContactForm initialTypes={pre.types} context={pre.context} />;
}

export function ContactForm({ initialTypes = [], context = "" }: { initialTypes?: string[]; context?: string }) {
  const [state, action, pending] = useActionState(sendBrief, initial);
  const [types, setTypes] = useState<string[]>(initialTypes);
  const started = useRef<HTMLInputElement>(null);
  const status = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (started.current) started.current.value = String(Date.now());
  }, []);

  useEffect(() => {
    if (state.status !== "idle") status.current?.focus();
  }, [state]);

  if (state.status === "ok") {
    return (
      <div ref={status} tabIndex={-1} role="status" className="rounded-[var(--radius)] bg-ink p-10 text-paper md:p-14">
        <p className="mono text-ember">Brief received</p>
        <p className="display h-md mt-6">
          Thank you. We will <span className="em">reply</span> within a day.
        </p>
        <p className="mt-6 max-w-[48ch] text-paper/70">{state.message}</p>
      </div>
    );
  }

  const toggle = (t: string) => setTypes((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));
  const err = state.errors ?? {};

  return (
    <form action={action} className="space-y-12" noValidate>
      <div ref={status} tabIndex={-1} aria-live="polite" className="outline-none">
        {state.status === "error" && state.message && (
          <p className="rounded-2xl border border-sanguine/40 bg-sanguine/10 px-5 py-4 font-semibold text-sanguine">{state.message}</p>
        )}
      </div>

      <fieldset>
        <legend className="mono mb-5 text-sanguine">01 · What should we build?</legend>
        <div className="flex flex-wrap gap-2.5">
          {projectTypes.map((t) => {
            const on = types.includes(t);
            return (
              <label
                key={t}
                className={`cursor-pointer rounded-full border px-4 py-2.5 transition-colors duration-200 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-terracotta ${
                  on ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"
                }`}
              >
                <input type="checkbox" name="types" value={t} checked={on} onChange={() => toggle(t)} className="sr-only" />
                {t}
              </label>
            );
          })}
        </div>
        {err.types && <p className="mt-3 text-sm font-semibold text-sanguine">{err.types}</p>}
      </fieldset>

      <fieldset className="grid gap-8 md:grid-cols-2">
        <legend className="mono mb-5 text-sanguine">02 · Where are you now?</legend>
        <Select name="stage" label="Stage" options={stages} />
        <Select name="budget" label="Budget (optional)" options={budgets} />
        <Field name="timeline" label="Ideal timeline (optional)" placeholder="e.g. live by March" />
      </fieldset>

      <fieldset className="grid gap-8 md:grid-cols-2">
        <legend className="mono mb-5 text-sanguine">03 · About you</legend>
        <Field name="name" label="Your name" autoComplete="name" required error={err.name} />
        <Field name="email" type="email" label="Email" autoComplete="email" required error={err.email} />
        <Field name="company" label="Company (optional)" autoComplete="organization" />
        <Field name="phone" type="tel" label="Phone (optional)" autoComplete="tel" />
      </fieldset>

      <fieldset>
        <legend className="mono mb-5 text-sanguine">04 · The idea</legend>
        <Field
          name="message"
          label="What should it do, and for whom?"
          textarea
          required
          error={err.message}
          placeholder="A few sentences is plenty. Sketches and links are welcome too."
        />
      </fieldset>

      {/* Spam protection and context, invisible to people. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input ref={started} type="hidden" name="started" defaultValue="" />
      <input type="hidden" name="context" value={context} readOnly />

      <div className="flex flex-col gap-5 border-t border-line pt-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[44ch] text-sm text-ink-soft">
          We use these details only to reply to you. See our{" "}
          <a href="/privacy" className="underline underline-offset-2">
            privacy notice
          </a>
          .
        </p>
        <button
          type="submit"
          disabled={pending}
          className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-ink px-8 py-4 text-base font-semibold text-paper disabled:opacity-60"
        >
          <span aria-hidden="true" className="absolute inset-0 translate-y-full rounded-full bg-terracotta transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0" />
          <span className="relative">{pending ? "Sending…" : "Send the brief"}</span>
          <Arrow className="relative transition-transform duration-500 group-hover:translate-x-1" />
        </button>
      </div>
    </form>
  );
}

function Field({
  name,
  label,
  type = "text",
  textarea,
  required,
  error,
  placeholder,
  autoComplete,
}: {
  name: string;
  label: string;
  type?: string;
  textarea?: boolean;
  required?: boolean;
  error?: string;
  placeholder?: string;
  autoComplete?: string;
}) {
  const id = `f-${name}`;
  const cls =
    "peer w-full border-0 border-b border-line bg-transparent px-0 py-3 text-lg outline-none transition-colors placeholder:text-ink-soft/50 focus:border-terracotta aria-[invalid=true]:border-sanguine";
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold">
        {label}
        {required && <span className="text-sanguine"> *</span>}
      </label>
      {textarea ? (
        <textarea id={id} name={name} rows={5} required={required} placeholder={placeholder} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} className={`${cls} resize-y`} />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          required={required}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : undefined}
          className={cls}
        />
      )}
      {error && (
        <p id={`${id}-err`} className="mt-2 text-sm font-semibold text-sanguine">
          {error}
        </p>
      )}
    </div>
  );
}

function Select({ name, label, options }: { name: string; label: string; options: readonly string[] }) {
  const id = `f-${name}`;
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold">
        {label}
      </label>
      <select id={id} name={name} defaultValue="" className="w-full border-0 border-b border-line bg-transparent px-0 py-3 text-lg outline-none focus:border-terracotta">
        <option value="">Choose…</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
