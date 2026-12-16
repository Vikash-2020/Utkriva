"use server";

import { z } from "zod";
import { Resend } from "resend";
import { budgets, projectTypes, stages } from "@/content/studio";

export type ContactState = {
  status: "idle" | "ok" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "email" | "message" | "types", string>>;
};

const schema = z.object({
  name: z.string().trim().min(2, "Please tell us your name.").max(120),
  email: z.email("That email address does not look right.").max(200),
  company: z.string().trim().max(160).optional().default(""),
  phone: z.string().trim().max(40).optional().default(""),
  types: z.array(z.enum(projectTypes)).min(1, "Pick at least one, or “Not sure yet”."),
  stage: z.enum(stages).optional(),
  budget: z.enum(budgets).optional(),
  timeline: z.string().trim().max(120).optional().default(""),
  message: z.string().trim().min(20, "A couple of sentences helps us reply usefully.").max(5000),
  context: z.string().trim().max(120).optional().default(""),
});

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function sendBrief(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Spam traps: a hidden field humans never fill, and a minimum time on the form.
  if (formData.get("website")) return { status: "ok", message: "Thanks, we will be in touch." };
  const started = Number(formData.get("started") || 0);
  if (started && Date.now() - started < 3000) {
    return { status: "error", message: "That was quick! Please take a moment and try again." };
  }

  const parsed = schema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    company: formData.get("company") || undefined,
    phone: formData.get("phone") || undefined,
    types: formData.getAll("types"),
    stage: formData.get("stage") || undefined,
    budget: formData.get("budget") || undefined,
    timeline: formData.get("timeline") || undefined,
    message: formData.get("message"),
    context: formData.get("context") || undefined,
  });

  if (!parsed.success) {
    const errors: ContactState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof NonNullable<ContactState["errors"]>;
      if (key && !errors[key]) errors[key] = issue.message;
    }
    return { status: "error", message: "A few details need another look.", errors };
  }

  const d = parsed.data;
  const rows: [string, string][] = [
    ["Name", d.name],
    ["Email", d.email],
    ["Company", d.company],
    ["Phone", d.phone],
    ["Project type", d.types.join(", ")],
    ["Stage", d.stage ?? ""],
    ["Budget", d.budget ?? ""],
    ["Timeline", d.timeline],
    ["Came from", d.context],
  ];
  const text = `${rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${d.message}`;

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !to || !from) {
    // Not configured yet: keep the lead in the server log rather than losing it.
    console.warn("[contact] Email is not configured (RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL). Brief received:\n" + text);
    return { status: "ok", message: "Thank you. Your brief is in, and we will reply within a day." };
  }

  try {
    const resend = new Resend(key);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: d.email,
      subject: `New brief: ${d.name}${d.company ? ` (${d.company})` : ""} · ${d.types.join(", ")}`,
      text,
      html: `<table cellpadding="6">${rows
        .filter(([, v]) => v)
        .map(([k, v]) => `<tr><td><b>${escape(k)}</b></td><td>${escape(v)}</td></tr>`)
        .join("")}</table><p style="white-space:pre-wrap">${escape(d.message)}</p>`,
    });
    if (error) throw new Error(error.message);
  } catch (e) {
    console.error("[contact] Sending failed", e);
    return { status: "error", message: "Something went wrong on our side. Please email connect@utkriva.com instead." };
  }

  return { status: "ok", message: "Thank you. Your brief is in, and we will reply within a day." };
}
