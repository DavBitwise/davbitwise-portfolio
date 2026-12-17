"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, Eye, EyeOff, LoaderCircle, AlertCircle } from "lucide-react";

export function AdminLoginForm() {
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok) throw new Error(response.status === 429
        ? "Too many sign-in attempts. Wait a moment before trying again."
        : result?.error || "Unable to sign in. Please try again.");
      if (!result?.ok) throw new Error("Unexpected sign-in response. Please try again.");
      setPassword("");
      window.location.href = "/admin";
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="ws-login-form" onSubmit={handleSubmit}>
      <label htmlFor="admin-password">Admin password</label>
      <div className="ws-password">
        <input id="admin-password" type={visible ? "text" : "password"} value={password}
          onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password"
          required maxLength={500} autoComplete="current-password" disabled={pending}
          aria-invalid={!!error} aria-describedby={error ? "ws-login-error" : undefined} />
        <button type="button" className="ws-icon-btn" onClick={() => setVisible(!visible)}
          aria-label={visible ? "Hide password" : "Show password"} aria-pressed={visible}>
          {visible ? <EyeOff size={19} /> : <Eye size={19} />}
        </button>
      </div>
      {error && <p className="ws-alert ws-alert-error" id="ws-login-error" role="alert"><AlertCircle size={17} />{error}</p>}
      <button className="ws-btn ws-primary ws-signin" type="submit" disabled={pending}>
        {pending ? <><LoaderCircle className="ws-spin" size={18} /> Signing in…</> : <>Sign in <ArrowRight size={18} /></>}
      </button>
    </form>
  );
}
