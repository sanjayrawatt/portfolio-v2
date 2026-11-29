import { useEffect, useState, type ChangeEvent, type SubmitEvent } from "react";
import { site } from "../data/site";
import { useDelhiTime } from "../hooks/useDelhiTime";
import { container, external, pill, sectionLede, sectionTitle } from "../lib/ui";
import { IconCheck, IconCopy, IconGithub, IconLeetcode, IconLinkedin } from "./Icons";

interface Form {
  name: string;
  email: string;
  message: string;
}

type SendState = { state: "idle" } | { state: "sending" } | { state: "sent" } | { state: "error"; message: string };
type CopyState = "idle" | "copied" | "failed";

const emptyForm: Form = { name: "", email: "", message: "" };

const { VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY } = import.meta.env;

const profiles = [
  { href: site.links.linkedin, label: "LinkedIn", Icon: IconLinkedin },
  { href: site.links.github, label: "GitHub", Icon: IconGithub },
  { href: site.links.leetcode, label: "LeetCode", Icon: IconLeetcode },
] as const;

function isRateLimited(err: unknown): boolean {
  return typeof err === "object" && err !== null && "status" in err && err.status === 429;
}

const field =
  "w-full rounded-2xl border border-line bg-bg px-4 py-3.5 text-[17px] text-ink placeholder:text-muted transition-colors focus:border-accent focus:outline-none";

export function Contact() {
  const [form, setForm] = useState<Form>(emptyForm);
  const [send, setSend] = useState<SendState>({ state: "idle" });
  const [copy, setCopy] = useState<CopyState>("idle");
  const time = useDelhiTime();

  useEffect(() => {
    if (copy === "idle") return;
    const id = window.setTimeout(() => setCopy("idle"), 1800);
    return () => window.clearTimeout(id);
  }, [copy]);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopy("copied");
    } catch {
      setCopy("failed");
    }
  };

  const onSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (send.state === "sending") return;
    const fallback = `Couldn’t send your message. Please email me at ${site.email}.`;

    if (!VITE_EMAILJS_SERVICE_ID || !VITE_EMAILJS_TEMPLATE_ID || !VITE_EMAILJS_PUBLIC_KEY) {
      console.error("EmailJS env vars are missing (VITE_EMAILJS_*).");
      setSend({ state: "error", message: fallback });
      return;
    }

    setSend({ state: "sending" });
    try {
      const { send: sendEmail } = await import("@emailjs/browser");
      await sendEmail(
        VITE_EMAILJS_SERVICE_ID,
        VITE_EMAILJS_TEMPLATE_ID,
        { name: form.name.trim(), email: form.email, message: form.message, time: new Date().toLocaleString() },
        { publicKey: VITE_EMAILJS_PUBLIC_KEY },
      );
      setSend({ state: "sent" });
      setForm(emptyForm);
    } catch (err) {
      console.error(err);
      setSend({ state: "error", message: isRateLimited(err) ? "Too many messages right now. Please try again in a minute." : fallback });
    }
  };

  const sending = send.state === "sending";

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-bg py-28 md:py-36">
      <div className={`${container} grid gap-12 md:grid-cols-[1fr_1.05fr] md:gap-16`}>
        <div>
          <h2 id="contact-title" className={sectionTitle}>
            Let’s build something.
          </h2>
          <p className={sectionLede}>Write to me about a role, a project or anything I’ve built.</p>
          <p className="mt-4 text-[15px] text-muted">
            {site.location}
            {time ? `, where it’s ${time} right now` : ""}.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href={`mailto:${site.email}`} className="text-[clamp(19px,2.2vw,24px)] font-semibold tracking-[-0.015em] text-accent hover:underline">
              {site.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className={`inline-flex items-center gap-1.5 rounded-full border border-line bg-bg px-3.5 py-1.5 text-sm font-medium ${copy === "copied" ? "copy-done" : ""}`}
            >
              {copy === "copied" ? <IconCheck className="size-4 text-ok" /> : <IconCopy className="size-4" />}
              {copy === "copied" ? "Copied" : copy === "failed" ? "Copy failed" : "Copy email"}
            </button>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2.5">
            {profiles.map(({ href, label, Icon }) => (
              <li key={label}>
                <a href={href} {...external} className="inline-flex items-center gap-2 rounded-full border border-line bg-bg px-4 py-2 font-medium transition-colors hover:border-ink">
                  <Icon className="size-4" /> {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={onSubmit} className="grid gap-3 rounded-[28px] bg-alt p-6 md:p-8">
          <label className="grid gap-1.5">
            <span className="text-sm font-medium text-muted">Name</span>
            <input name="name" value={form.name} onChange={onChange} autoComplete="name" maxLength={80} required className={field} />
          </label>
          <label className="grid gap-1.5">
            <span className="text-sm font-medium text-muted">Email</span>
            <input name="email" type="email" value={form.email} onChange={onChange} autoComplete="email" maxLength={120} required className={field} />
          </label>
          <label className="grid gap-1.5">
            <span className="text-sm font-medium text-muted">Message</span>
            <textarea name="message" value={form.message} onChange={onChange} rows={5} maxLength={2000} required className={`${field} resize-y`} />
          </label>
          <button type="submit" disabled={sending} className={`${pill} mt-2 justify-self-start bg-accent text-accent-ink hover:opacity-90 disabled:cursor-progress disabled:opacity-70`}>
            {sending ? "Sending…" : "Send message"}
          </button>
          <p role="status" aria-live="polite" className={`min-h-6 text-[15px] font-medium ${send.state === "sent" ? "text-ok" : "text-warn"}`}>
            {send.state === "sent" && "Message sent. I’ll reply soon."}
            {send.state === "error" && send.message}
          </p>
        </form>
      </div>
    </section>
  );
}
