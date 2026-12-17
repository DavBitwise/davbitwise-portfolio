"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, CheckCircle2, LoaderCircle } from "lucide-react";

export function ContactForm() {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setStatus("idle");
    setMessage("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Something went wrong. Please try again.");
      form.reset();
      setStatus("success");
      setMessage("Message sent. Thanks for reaching out.");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Unable to send your message right now.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>Your name<input name="name" placeholder="Your name" autoComplete="name" required minLength={2} maxLength={80} /></label>
        <label>Email address<input name="email" type="email" placeholder="you@example.com" autoComplete="email" required maxLength={160} /></label>
      </div>
      <label>What&apos;s this about?<input name="subject" placeholder="What’s on your mind?" maxLength={140} /></label>
      <label>Your message<textarea name="message" placeholder="Your message…" rows={4} required minLength={10} maxLength={2000} /></label>
      <div className="hp-field" hidden aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="form-bottom">
        <p className="form-note">I’ll use your email to reply.</p>
        <button className="button button-primary glass-control glass-primary" type="submit" disabled={pending}>
          {pending ? <><LoaderCircle className="spin" size={17} /> Sending</> : <>Send message <ArrowUpRight size={17} /></>}
        </button>
      </div>
      {status !== "idle" && <p className={`form-status ${status}`} role="status">{status === "success" && <CheckCircle2 size={17} />}{message}</p>}
    </form>
  );
}
