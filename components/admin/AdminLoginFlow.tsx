"use client";

import { useActionState, useEffect, useState } from "react";
import { loginAction } from "@/actions/auth";
import type { ActionState } from "@/types";

const SAVED_EMAIL_KEY = "devblog-admin-email";
const initialState: ActionState = {};

type Step = "welcome" | "account" | "security";

const inputClass =
  "mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500";

function getInitial(email: string) {
  return email.trim() ? email.trim()[0].toUpperCase() : "A";
}

export default function AdminLoginFlow() {
  const [step, setStep] = useState<Step>("welcome");
  const [email, setEmail] = useState("");
  const [savedEmail, setSavedEmail] = useState<string | null>(null);
  const [useAnotherAccount, setUseAnotherAccount] = useState(false);
  const [securityConfirmed, setSecurityConfirmed] = useState(false);
  const [mounted, setMounted] = useState(false);

  const [state, formAction, isPending] = useActionState(loginAction, initialState);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem(SAVED_EMAIL_KEY);
    if (stored) setSavedEmail(stored);
  }, []);

  const continueWithEmail = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) return;
    setEmail(trimmed);
    setSecurityConfirmed(false);
    setStep("security");
  };

  const handleAccountContinue = () => {
    continueWithEmail(email);
  };

  if (step === "welcome") {
    return (
      <div className="text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
          <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
        </div>
        <h1 className="mt-6 text-2xl font-bold text-gray-900">DevBlog Admin</h1>
        <p className="mt-2 text-sm text-gray-600">
          Secure content management portal. Sign in to manage posts, authors, categories, and tags.
        </p>
        <button
          type="button"
          onClick={() => {
            setUseAnotherAccount(!savedEmail);
            setStep("account");
          }}
          className="mt-8 w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          Sign in
        </button>
      </div>
    );
  }

  if (step === "account") {
    const showSavedAccount = mounted && savedEmail && !useAnotherAccount;

    return (
      <div>
        <button
          type="button"
          onClick={() => setStep("welcome")}
          className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
        >
          &larr; Back
        </button>
        <h2 className="mt-4 text-xl font-bold text-gray-900">Choose your account</h2>
        <p className="mt-1 text-sm text-gray-600">Select a saved account or enter your username.</p>

        <div className="mt-6 space-y-4">
          {showSavedAccount && (
            <button
              type="button"
              onClick={() => continueWithEmail(savedEmail)}
              className="flex w-full items-center gap-4 rounded-xl border border-gray-200 bg-gray-50 p-4 text-left transition hover:border-indigo-300 hover:bg-indigo-50/50"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-lg font-semibold text-white">
                {getInitial(savedEmail)}
              </span>
              <span>
                <span className="block text-sm font-medium text-gray-900">{savedEmail}</span>
                <span className="text-xs text-gray-500">Saved account — click to continue</span>
              </span>
            </button>
          )}

          {showSavedAccount && (
            <button
              type="button"
              onClick={() => {
                setUseAnotherAccount(true);
                setEmail("");
              }}
              className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
            >
              Use another account
            </button>
          )}

          {(!showSavedAccount || useAnotherAccount) && (
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Username / Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="username email"
                placeholder="admin@devblog.com"
                className={inputClass}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAccountContinue();
                  }
                }}
              />
              <button
                type="button"
                onClick={handleAccountContinue}
                disabled={!email.trim()}
                className="mt-4 w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
              >
                Continue
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => {
          setSecurityConfirmed(false);
          setStep("account");
        }}
        className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
      >
        &larr; Back
      </button>

      <h2 className="mt-4 text-xl font-bold text-gray-900">Security confirmation</h2>
      <p className="mt-1 text-sm text-gray-600">
        Verify your identity to access the admin panel.
      </p>

      <div className="mt-4 flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white">
          {getInitial(email)}
        </span>
        <span className="text-sm font-medium text-gray-900">{email}</span>
      </div>

      <form action={formAction} className="mt-6 space-y-5">
        <input type="hidden" name="email" value={email} />

        {state.error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {state.error}
          </div>
        )}

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className={inputClass}
          />
          {state.fieldErrors?.password && (
            <p className="mt-1 text-sm text-red-600">{state.fieldErrors.password[0]}</p>
          )}
        </div>

        <label className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          <input
            type="checkbox"
            checked={securityConfirmed}
            onChange={(e) => setSecurityConfirmed(e.target.checked)}
            className="mt-0.5 rounded border-amber-300 text-indigo-600 focus:ring-indigo-500"
          />
          <span>
            I confirm this is an authorized login attempt and I have permission to access the
            DevBlog admin panel.
          </span>
        </label>

        <button
          type="submit"
          disabled={isPending || !securityConfirmed}
          onClick={() => {
            if (email.trim()) localStorage.setItem(SAVED_EMAIL_KEY, email.trim());
          }}
          className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending ? "Verifying..." : "Confirm & Sign in"}
        </button>
      </form>
    </div>
  );
}
