"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { Check, Copy } from "lucide-react";
import { createClientAction } from "@/app/actions/admin-clients";
import type { ClientCreateState } from "@/lib/form";
import { SITE } from "@/lib/site";

const inputClass =
  "mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-navy-900 outline-none transition focus:border-navy-900";

const initial: ClientCreateState = {};

export default function NewClientForm({
  visaOptions,
}: {
  visaOptions: { id: string; label: string }[];
}) {
  const [state, action, pending] = useActionState(createClientAction, initial);
  const [copied, setCopied] = useState(false);

  if (state.ok) {
    const loginUrl = `${SITE.url}/portal/login/`;
    const creds = `Login: ${loginUrl}\nEmail: ${state.email}${
      state.tempPassword ? `\nTemporary password: ${state.tempPassword}` : ""
    }`;
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50/50 p-8">
        <h2 className="text-xl font-bold text-navy-900">
          Portal ready for {state.clientName}
        </h2>
        {state.existed ? (
          <p className="mt-2 text-sm text-slate-600">
            This client already had an account — a new application was added.
            They sign in with their existing password.
          </p>
        ) : (
          <p className="mt-2 text-sm text-slate-600">
            Share these one-time credentials with the client (e.g. on WhatsApp).
            They can change the password after signing in.
          </p>
        )}

        <pre className="mt-5 overflow-x-auto whitespace-pre-wrap rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-navy-900">
          {creds}
        </pre>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(creds);
            setCopied(true);
          }}
          className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-navy-900 transition hover:bg-ivory"
        >
          {copied ? (
            <Check className="size-4 text-emerald-600" aria-hidden />
          ) : (
            <Copy className="size-4" aria-hidden />
          )}
          {copied ? "Copied" : "Copy credentials"}
        </button>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={`/admin/applications/${state.applicationId}/`}
            className="rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-700"
          >
            Open application
          </Link>
          <Link
            href="/admin/clients/new/"
            className="rounded-full border border-navy-900/25 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 transition hover:bg-ivory"
          >
            Add another client
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-4">
      {state.error && (
        <p className="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {state.error}
        </p>
      )}
      <label className="block">
        <span className="text-sm font-semibold text-navy-900">Client name</span>
        <input name="name" required className={inputClass} />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-semibold text-navy-900">Email</span>
          <input name="email" type="email" required className={inputClass} />
        </label>
        <label className="block">
          <span className="text-sm font-semibold text-navy-900">
            Phone (optional)
          </span>
          <input name="phone" type="tel" className={inputClass} />
        </label>
      </div>
      <label className="block">
        <span className="text-sm font-semibold text-navy-900">Assign visa</span>
        <select name="visaId" required className={inputClass} defaultValue="">
          <option value="" disabled>
            Select a visa…
          </option>
          {visaOptions.map((v) => (
            <option key={v.id} value={v.id}>
              {v.label}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="text-sm font-semibold text-navy-900">
          Note (optional)
        </span>
        <textarea name="note" rows={2} className={inputClass} />
      </label>
      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy-700 disabled:opacity-60"
      >
        {pending ? "Creating…" : "Create client & assign visa"}
      </button>
    </form>
  );
}
