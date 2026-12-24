"use client";

import { useState, type FormEvent } from "react";
import { ChevronDown } from "lucide-react";
import { services } from "@/data/services";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm({
  intent = "consultation",
}: {
  intent?: "consultation" | "quotation" | "enquiry";
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    if (String(formData.get("botcheck") || "")) {
      return;
    }

    if (!accessKey) {
      setStatus("error");
      setMessage(
        "The enquiry form is not connected yet. Add a Web3Forms access key before launch, or email us directly.",
      );
      return;
    }

    setStatus("submitting");
    setMessage("");
    formData.append("access_key", accessKey);
    formData.append("from_name", "Earthscape Saudia IT Solutions website");
    formData.append("subject", `Website ${intent} request`);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const result = (await response.json()) as { success?: boolean; message?: string };

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to send the enquiry.");
      }

      form.reset();
      setStatus("success");
      setMessage("Thank you. Your enquiry has been sent. We will reply using the contact details you provided.");
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "The enquiry could not be sent. Please try again or email us directly.",
      );
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-8">
      <input type="hidden" name="intent" value={intent} />
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" name="name" required />
        <Field label="Company" name="company" required />
        <Field label="Work email" name="email" type="email" required />
        <Field label="Phone" name="phone" type="tel" />
      </div>
      <label className="block text-sm font-medium text-navy">
        Service of interest
        <span className="relative mt-2 block">
          <select
            name="service"
            className="w-full appearance-none rounded-xl border border-line bg-cream py-3 pl-3 pr-10 text-sm text-ink outline-none ring-gold focus:ring-2"
            defaultValue=""
          >
            <option value="">Select a service</option>
            {services.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
            <option value="Multiple services">Multiple services</option>
            <option value="Not sure yet">Not sure yet</option>
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
        </span>
      </label>
      <label className="block text-sm font-medium text-navy">
        City
        <input
          name="city"
          className="mt-2 w-full rounded-xl border border-line bg-cream px-3 py-3 text-sm text-ink outline-none ring-gold focus:ring-2"
          placeholder="City or country"
        />
      </label>
      <label className="block text-sm font-medium text-navy">
        Project details
        <textarea
          name="message"
          required
          rows={5}
          className="mt-2 w-full rounded-xl border border-line bg-cream px-3 py-3 text-sm text-ink outline-none ring-gold focus:ring-2"
          placeholder="Tell us about the business need, timeline, and any systems already in use."
        />
      </label>
      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-navy-mid disabled:opacity-70 sm:w-auto"
      >
        {status === "submitting" ? "Sending..." : "Send enquiry"}
      </button>
      {message ? (
        <p
          className={`text-sm ${status === "success" ? "text-emerald-700" : "text-red-700"}`}
          role="status"
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block text-sm font-medium text-navy">
      {label}
      <input
        name={name}
        type={type}
        required={required}
        className="mt-2 w-full rounded-xl border border-line bg-cream px-3 py-3 text-sm text-ink outline-none ring-gold focus:ring-2"
      />
    </label>
  );
}
