"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { SMS_CONSENT } from "@/lib/constants";
import { track } from "@/lib/analytics";

// Form delivery: Web3Forms, same access key as the previous site.
const WEB3FORMS_KEY = "1c622b54-d498-48ed-ae76-708c3288eecc";

const TOPICS = ["Project inquiry", "Prequalification / references", "Bid invitation", "Careers", "Other"];
const SOURCES = ["Select (optional)", "General contractor referral", "Search engine", "LinkedIn", "Job site", "Other"];

const initial = {
  name: "",
  company: "",
  email: "",
  mobilePhone: "",
  topic: TOPICS[0],
  source: SOURCES[0],
  message: "",
  smsConsent: false,
};

const field =
  "rounded-lg mt-1 block w-full border border-mg-line bg-white px-3 py-3 text-base text-mg-ink placeholder-gray-400 md:text-sm focus:border-mg-teal focus:outline-none focus:ring-2 focus:ring-mg-teal/20";

export function ContactForm() {
  const [data, setData] = useState(initial);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, type, value } = e.target;
    setData({ ...data, [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value });
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("access_key", WEB3FORMS_KEY);
      fd.append("subject", `New ${data.topic.toLowerCase()} from Mega Glass website`);
      fd.append("from_name", "Mega Glass Website");
      fd.append("name", data.name);
      fd.append("Company", data.company || "Not provided");
      fd.append("email", data.email);
      fd.append("Mobile Phone Number", data.mobilePhone || "Not provided");
      fd.append("Topic", data.topic);
      fd.append("How did you hear about us", data.source === SOURCES[0] ? "Not provided" : data.source);
      fd.append("message", data.message);
      fd.append("SMS Consent", data.smsConsent ? "Yes - opted in" : "No - not opted in");
      fd.append("Submission Date and Time", new Date().toISOString());
      fd.append("Form URL", window.location.href);
      fd.append("SMS Consent Text Version", SMS_CONSENT.version);
      fd.append("SMS Consent Text", SMS_CONSENT.text);

      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: fd });
      const json = await res.json();
      if (res.ok && json.success) {
        track("generate_lead", { form_topic: data.topic });
        setSent(true);
        setData(initial);
      } else {
        setError(json.message || "We could not send your message. Please try again.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div className="rounded-xl border border-mg-line bg-mg-mist p-8" role="status" aria-live="polite">
        <p className="text-lg font-semibold text-mg-ink">Thank you. Your message has been sent.</p>
        <p className="mt-2 text-sm text-mg-muted">We will get back to you as soon as possible.</p>
        <button type="button" onClick={() => setSent(false)} className="mt-6 text-sm font-semibold text-mg-teal">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-800" role="alert">
          {error}
        </div>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm text-mg-ink">
          Name
          <input name="name" required value={data.name} onChange={onChange} className={field} autoComplete="name" />
        </label>
        <label className="text-sm text-mg-ink">
          Company
          <input name="company" value={data.company} onChange={onChange} className={field} autoComplete="organization" />
        </label>
        <label className="text-sm text-mg-ink">
          Email
          <input type="email" name="email" required value={data.email} onChange={onChange} className={field} autoComplete="email" />
        </label>
        <label className="text-sm text-mg-ink">
          Phone <span className="text-mg-muted">(optional)</span>
          <input
            type="tel"
            name="mobilePhone"
            value={data.mobilePhone}
            onChange={onChange}
            className={field}
            autoComplete="tel"
            inputMode="tel"
          />
        </label>
        <label className="text-sm text-mg-ink">
          Topic
          <select name="topic" value={data.topic} onChange={onChange} className={field}>
            {TOPICS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className="text-sm text-mg-ink">
          How did you hear about us?
          <select name="source" value={data.source} onChange={onChange} className={field}>
            {SOURCES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="block text-sm text-mg-ink">
        Message
        <textarea name="message" required rows={6} value={data.message} onChange={onChange} className={field} />
      </label>

      <div className="flex items-start gap-3 rounded-xl border border-mg-line bg-mg-mist p-4">
        <input
          type="checkbox"
          id="smsConsent"
          name="smsConsent"
          checked={data.smsConsent}
          onChange={onChange}
          aria-describedby="smsConsentLinks"
          className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-mg-teal"
        />
        <p className="text-xs leading-5 text-mg-ink/80">
          <label htmlFor="smsConsent" className="cursor-pointer">
            By checking this box, I agree to receive conversational and informational text messages from Mega Glass
            LLC regarding estimates, scheduling, project updates, and customer support. Message frequency varies.
            Message and data rates may apply. Reply STOP to opt out or HELP for assistance. Consent is not a condition
            of purchase.
          </label>{" "}
          <span id="smsConsentLinks">
            View our{" "}
            <Link href="/privacy-policy" className="font-medium text-mg-teal underline underline-offset-2">
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link href="/sms-terms" className="font-medium text-mg-teal underline underline-offset-2">
              SMS Terms and Conditions
            </Link>
            .
          </span>
        </p>
      </div>

      <button
        type="submit"
        disabled={sending}
        className="rounded-lg bg-mg-teal px-8 py-3.5 text-sm font-semibold text-white hover:bg-mg-orange disabled:opacity-60"
      >
        {sending ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
