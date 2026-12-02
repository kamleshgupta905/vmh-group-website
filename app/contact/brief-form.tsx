"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { services } from "../content";

export function BriefForm({
  initialService,
  canSend,
}: {
  initialService?: string;
  canSend: boolean;
}) {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const fields = {
      name: data.name,
      email: data.email,
      company: data.company ?? "",
      service: data.service,
      message: data.message,
    };
    setStatus("");
    if (!canSend) {
      const service =
        services.find(({ slug }) => slug === fields.service)?.name ||
        "General enquiry";
      const content = [
        "VMH Groups Market Research — Research brief",
        "",
        `Name: ${fields.name}`,
        `Email: ${fields.email}`,
        `Company: ${fields.company}`,
        `Topic: ${service}`,
        "",
        fields.message,
      ].join("\n");
      const url = URL.createObjectURL(
        new Blob([content], { type: "text/plain;charset=utf-8" }),
      );
      const download = document.createElement("a");
      download.href = url;
      download.download = "vmhgroupsmr-research-brief.txt";
      download.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setStatus("Your file is ready to share.");
      return;
    }
    setPending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, consent: data.consent === "on" }),
      });
      setStatus(
        response.ok
          ? "Thank you. Your enquiry has been sent."
          : "Your enquiry could not be sent. Please try again.",
      );
    } catch {
      setStatus(
        "Your enquiry could not be sent. Check your connection and try again.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="brief-form" onSubmit={submit}>
      <div className="form-row">
        <label>
          Full name
          <input name="name" autoComplete="name" required maxLength={100} />
        </label>
        <label>
          Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
          />
        </label>
      </div>
      {
        <div className="form-row">
          <label>
            Company <span>(optional)</span>
            <input name="company" autoComplete="organization" maxLength={150} />
          </label>
          <label>
            Research service
            <select name="service" defaultValue={initialService || ""}>
              <option value="">Help me choose</option>
              {services.map(({ slug, name }) => (
                <option key={slug} value={slug}>
                  {name}
                </option>
              ))}
            </select>
          </label>
        </div>
      }
      <label>
        What would you like to learn?
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={4000}
          rows={5}
        />
      </label>
      {canSend ? (
        <label className="consent">
          <input name="consent" type="checkbox" required />
          <span>
            I agree to be contacted about this enquiry.{" "}
            <Link href="/privacy-policy">Privacy</Link>
          </span>
        </label>
      ) : (
        <p className="form-note">
          Online delivery is unavailable. Download your details to share
          directly.
        </p>
      )}
      <button className="button primary" type="submit" disabled={pending}>
        {pending
          ? "Sending…"
          : canSend
            ? "Send Enquiry"
            : "Download Project Brief"}
      </button>
      <p className="form-status" role="status">
        {status}
      </p>
    </form>
  );
}
