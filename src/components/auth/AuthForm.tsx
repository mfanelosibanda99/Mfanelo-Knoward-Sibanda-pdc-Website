"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { login, signup, type AuthState } from "@/app/(auth)/actions";

const inputClass =
  "mt-2 w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-charcoal outline-none transition focus:border-rust focus:ring-2 focus:ring-rust/20";

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const isSignup = mode === "signup";
  const [state, formAction, pending] = useActionState<AuthState, FormData>(
    isSignup ? signup : login,
    {}
  );
  const [show, setShow] = useState(false);

  return (
    <form action={formAction} className="w-full max-w-md">
      <h1 className="text-4xl text-charcoal">
        {isSignup ? "Join the pack" : "Welcome back"}
      </h1>
      <p className="mt-2 text-charcoal/70">
        {isSignup
          ? "Create your free account to follow our work."
          : "Log in to reach your members area."}
      </p>

      {state.error && (
        <p
          role="alert"
          className="mt-6 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {state.error}
        </p>
      )}

      <div className="mt-8 space-y-5">
        {isSignup && (
          <div>
            <label htmlFor="name" className="text-sm font-medium text-charcoal">
              Full name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              defaultValue={state.name}
              className={inputClass}
            />
          </div>
        )}

        <div>
          <label htmlFor="email" className="text-sm font-medium text-charcoal">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            defaultValue={state.email}
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="text-sm font-medium text-charcoal"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={show ? "text" : "password"}
              required
              minLength={isSignup ? 8 : undefined}
              autoComplete={isSignup ? "new-password" : "current-password"}
              className={`${inputClass} pr-12`}
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              aria-label={show ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 mt-1 -translate-y-1/2 text-charcoal/60 transition hover:text-charcoal"
            >
              {show ? (
                <EyeOff className="h-5 w-5" />
              ) : (
                <Eye className="h-5 w-5" />
              )}
            </button>
          </div>
          {isSignup && (
            <p className="mt-1.5 text-xs text-charcoal/60">
              At least 8 characters.
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="mt-8 w-full rounded-full bg-rust py-3.5 font-semibold text-white transition hover:bg-rust-dark disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending
          ? "Please wait..."
          : isSignup
          ? "Create account"
          : "Log in"}
      </button>

      <p className="mt-6 text-center text-sm text-charcoal/70">
        {isSignup ? "Already have an account?" : "New here?"}{" "}
        <Link
          href={isSignup ? "/login" : "/signup"}
          className="font-semibold text-rust hover:underline"
        >
          {isSignup ? "Log in" : "Sign up"}
        </Link>
      </p>
    </form>
  );
}