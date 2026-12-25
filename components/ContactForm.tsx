"use client";
import { useState } from "react";

// No server is needed: this opens the visitor's email app with the message filled in.
export default function ContactForm({ email }: { email: string }) {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [message, setMessage] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Message from ${name || "your portfolio"}`;
    const body = `${message}\n\nFrom: ${name}${from ? ` (${from})` : ""}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form className="form" onSubmit={submit}>
      <label>
        Your name
        <input value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" />
      </label>
      <label>
        Your email
        <input type="email" value={from} onChange={(e) => setFrom(e.target.value)} autoComplete="email" />
      </label>
      <label>
        Message
        <textarea rows={5} value={message} onChange={(e) => setMessage(e.target.value)} required />
      </label>
      <button type="submit" className="btn primary">Open in my email app</button>
    </form>
  );
}
