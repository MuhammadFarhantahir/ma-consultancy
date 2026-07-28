"use client";

import Link from "next/link";
import { useActionState } from "react";
import {
  changePasswordAction,
  loginAction,
  registerAction,
} from "@/app/actions/auth";
import { redeemInviteAction } from "@/app/actions/invites";
import type { FormState } from "@/lib/form";

const inputClass =
  "mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-navy-900 outline-none transition focus:border-navy-900";

function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
  defaultValue,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  defaultValue?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-navy-900">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        defaultValue={defaultValue}
        className={inputClass}
      />
    </label>
  );
}

function ErrorBox({ error }: { error?: string }) {
  if (!error) return null;
  return (
    <p className="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
      {error}
    </p>
  );
}

function Submit({ pending, label }: { pending: boolean; label: string }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-full bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-navy-700 disabled:opacity-60"
    >
      {pending ? "Please wait…" : label}
    </button>
  );
}

const initial: FormState = {};

export function LoginForm({ showRegister = true }: { showRegister?: boolean }) {
  const [state, action, pending] = useActionState(loginAction, initial);
  return (
    <form action={action} className="space-y-4">
      <ErrorBox error={state.error} />
      <Field label="Email" name="email" type="email" required autoComplete="email" />
      <Field
        label="Password"
        name="password"
        type="password"
        required
        autoComplete="current-password"
      />
      <Submit pending={pending} label="Sign in" />
      {showRegister && (
        <p className="text-center text-sm text-slate-600">
          New client?{" "}
          <Link
            href="/portal/register/"
            className="font-semibold text-red-600 hover:text-red-700"
          >
            Create an account
          </Link>
        </p>
      )}
    </form>
  );
}

export function RegisterForm() {
  const [state, action, pending] = useActionState(registerAction, initial);
  return (
    <form action={action} className="space-y-4">
      <ErrorBox error={state.error} />
      <Field label="Full name" name="name" required autoComplete="name" />
      <Field label="Email" name="email" type="email" required autoComplete="email" />
      <Field label="Phone (optional)" name="phone" type="tel" autoComplete="tel" />
      <Field
        label="Password"
        name="password"
        type="password"
        required
        autoComplete="new-password"
      />
      <Field
        label="Confirm password"
        name="confirm"
        type="password"
        required
        autoComplete="new-password"
      />
      <Submit pending={pending} label="Create account" />
      <p className="text-center text-sm text-slate-600">
        Already have an account?{" "}
        <Link
          href="/portal/login/"
          className="font-semibold text-red-600 hover:text-red-700"
        >
          Sign in
        </Link>
      </p>
    </form>
  );
}

// Redeeming a personalised onboarding link: same fields as RegisterForm, but
// prefilled from the invite and carrying the token.
export function StartForm({
  token,
  name,
  email,
  phone,
}: {
  token: string;
  name: string;
  email?: string;
  phone?: string;
}) {
  const [state, action, pending] = useActionState(redeemInviteAction, initial);
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="token" value={token} />
      <ErrorBox error={state.error} />
      <Field label="Full name" name="name" required autoComplete="name" defaultValue={name} />
      <Field
        label="Email"
        name="email"
        type="email"
        required
        autoComplete="email"
        defaultValue={email}
      />
      <Field
        label="Phone (optional)"
        name="phone"
        type="tel"
        autoComplete="tel"
        defaultValue={phone}
      />
      <Field
        label="Create a password"
        name="password"
        type="password"
        required
        autoComplete="new-password"
      />
      <Field
        label="Confirm password"
        name="confirm"
        type="password"
        required
        autoComplete="new-password"
      />
      <Submit pending={pending} label="Start my application" />
      <p className="text-center text-xs text-slate-500">
        Already have an account with us? Use the same email and your existing
        password.
      </p>
    </form>
  );
}

export function ChangePasswordForm() {
  const [state, action, pending] = useActionState(changePasswordAction, initial);
  return (
    <form action={action} className="space-y-4">
      {state.ok && (
        <p className="rounded-lg bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
          Password updated.
        </p>
      )}
      <ErrorBox error={state.error} />
      <Field
        label="Current password"
        name="current"
        type="password"
        required
        autoComplete="current-password"
      />
      <Field
        label="New password"
        name="next"
        type="password"
        required
        autoComplete="new-password"
      />
      <Field
        label="Confirm new password"
        name="confirm"
        type="password"
        required
        autoComplete="new-password"
      />
      <Submit pending={pending} label="Update password" />
    </form>
  );
}
