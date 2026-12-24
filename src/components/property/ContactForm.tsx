"use client";

import { useActionState, useEffect, useRef, useState, startTransition } from "react";
import { CheckCircle2 } from "lucide-react";
import { submitEnquiry } from "@/app/actions/enquiry";
import { availabilityLabel } from "@/lib/constants";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import type { FormState, PropertyOption } from "@/types";
import { cn } from "@/lib/utils";

type Props = {
  properties: PropertyOption[];
  /** Property chosen before arriving (from "Make enquiry" / "Book this site") */
  selectedId?: string | null;
  intent?: "visit" | null;
  /** Shown when the link pointed at a property that is no longer listed */
  notice?: string | null;
};

const initialState: FormState = { ok: false, message: "" };
const WHATSAPP_DELAY_MS = 2000;

/** Wrapper so "Send another enquiry" can start a fresh form. */
export function ContactForm(props: Props) {
  const [round, setRound] = useState(0);
  return <EnquiryForm key={round} {...props} onReset={() => setRound((r) => r + 1)} />;
}

function EnquiryForm({ properties, selectedId, intent, notice, onReset }: Props & { onReset: () => void }) {
  const [state, formAction, pending] = useActionState(submitEnquiry, initialState);
  const plotRef = useRef<HTMLInputElement>(null);
  const lastAutoArea = useRef<string>(properties.find((p) => p.id === selectedId)?.area ?? "");
  const today = new Date().toISOString().slice(0, 10);

  // After the enquiry is saved, open WhatsApp with the details filled in.
  useEffect(() => {
    if (!state.ok || !state.whatsappUrl) return;
    const url = state.whatsappUrl;
    const timer = setTimeout(() => {
      window.location.href = url;
    }, WHATSAPP_DELAY_MS);
    return () => clearTimeout(timer);
  }, [state]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    // Dispatching manually keeps the typed values if validation fails.
    startTransition(() => formAction(data));
  }

  /** Fill "Plot preference" from the chosen property, unless the visitor typed their own. */
  function handlePropertyChange(id: string) {
    const area = properties.find((p) => p.id === id)?.area ?? "";
    const input = plotRef.current;
    if (input && (input.value === "" || input.value === lastAutoArea.current)) input.value = area;
    lastAutoArea.current = area;
  }

  if (state.ok) {
    return (
      <div role="status" className="flex min-h-80 flex-col items-start justify-center gap-5">
        <CheckCircle2 className="h-10 w-10 text-brand-600" aria-hidden />
        <div>
          <h2 className="text-2xl font-medium">Enquiry received</h2>
          <p className="mt-2 max-w-md text-muted">
            {state.whatsappUrl
              ? "Opening WhatsApp so you can send the details to our team. Just tap Send."
              : "Thanks! Our team will contact you shortly."}
          </p>
        </div>
        {state.whatsappUrl && (
          <a href={state.whatsappUrl} className="btn-primary py-3">
            <WhatsAppIcon className="h-5 w-5" /> Send on WhatsApp
          </a>
        )}
        <button type="button" onClick={onReset} className="text-sm text-brand-700 underline underline-offset-4">
          Send another enquiry
        </button>
      </div>
    );
  }

  const err = (name: string) => state.errors?.[name];
  const source = intent === "visit" ? "site_visit" : selectedId ? "property_page" : "contact_page";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      {notice && <p className="rounded-md bg-amber-50 px-4 py-2 text-sm text-amber-900">{notice}</p>}
      <input type="hidden" name="source" value={source} />
      {/* Honeypot — real visitors never see or fill this */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div>
        <label htmlFor="property_id" className="field-label">
          Property you’re interested in
        </label>
        <select
          id="property_id"
          name="property_id"
          defaultValue={selectedId ?? ""}
          onChange={(e) => handlePropertyChange(e.target.value)}
          aria-invalid={Boolean(err("property_id"))}
          className={cn("field-input", err("property_id") && "border-red-500")}
        >
          <option value="">General enquiry / not sure yet</option>
          {properties.map((p) => (
            <option key={p.id} value={p.id}>
              {p.title}
              {p.location ? `, ${p.location}` : ""}
              {p.availability !== "available" ? ` (${availabilityLabel(p.availability)})` : ""}
            </option>
          ))}
        </select>
        {err("property_id") && <p className="mt-1 text-xs text-red-600">{err("property_id")}</p>}
      </div>

      <div className="grid gap-8 sm:grid-cols-2 sm:gap-x-10">
        <Field label="First Name" name="first_name" error={err("first_name")} autoComplete="given-name" required />
        <Field label="Last Name" name="last_name" error={err("last_name")} autoComplete="family-name" placeholder="Doe" />
        <Field label="Email" name="email" type="email" error={err("email")} autoComplete="email" />
        <Field label="Phone Number" name="phone" type="tel" error={err("phone")} autoComplete="tel" placeholder="+91 98765 43210" required />
        <Field
          ref={plotRef}
          label="Plot Preference"
          name="plot_preference"
          error={err("plot_preference")}
          defaultValue={lastAutoArea.current}
          placeholder="11 Gunta (8,800 SQFT)"
        />
        <Field label="Preferred Visit Date" name="preferred_visit_date" type="date" min={today} error={err("preferred_visit_date")} />
      </div>

      <div>
        <label htmlFor="message" className="field-label">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={2}
          placeholder="Write your message.."
          defaultValue={intent === "visit" ? "I'd like to schedule a site visit." : ""}
          className="field-input resize-y"
        />
        {err("message") && <p className="mt-1 text-xs text-red-600">{err("message")}</p>}
      </div>

      <div className="flex flex-col-reverse items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p role="status" className="text-sm text-red-600">
          {state.message}
        </p>
        <button type="submit" disabled={pending} className="btn-primary min-w-48 py-3 text-lg">
          {pending ? "Sending…" : "Send enquiry"}
        </button>
      </div>
      <p className="-mt-4 text-xs text-muted">After sending, WhatsApp opens with your details so you can message our team directly.</p>
    </form>
  );
}

type FieldProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  name: string;
  error?: string;
  ref?: React.Ref<HTMLInputElement>;
};

function Field({ label, name, error, type = "text", ...rest }: FieldProps) {
  return (
    <div>
      <label htmlFor={name} className="field-label">
        {label}
        {rest.required && <span className="text-red-600"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={cn("field-input", error && "border-red-500")}
        {...rest}
      />
      {error && (
        <p id={`${name}-error`} className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
