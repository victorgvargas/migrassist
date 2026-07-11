"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signIn, signUp, type AuthState } from "@/lib/actions/auth";
import { useI18n } from "@/components/I18nProvider";

type AuthFormProps = {
  type: "login" | "register";
};

const initialState: AuthState = {};

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white py-2.5 px-3.5 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent";

export default function AuthForm({ type }: AuthFormProps) {
  const { dict } = useI18n();
  const action = type === "login" ? signIn : signUp;
  const [state, formAction, isPending] = useActionState(action, initialState);

  const title = type === "login" ? dict.auth.signIn : dict.auth.signUp;

  return (
    <div className="flex flex-col items-center justify-center flex-1 p-4 py-12">
      <div className="w-full max-w-sm bg-white border border-slate-200/70 rounded-2xl p-7 shadow-sm">
        <h1 className="text-2xl font-bold mb-6 text-center tracking-tight">{title}</h1>
        <form action={formAction} className="space-y-4">
          {type === "register" && (
            <div>
              <label
                className="block text-sm font-medium text-slate-700 mb-1.5"
                htmlFor="username"
              >
                {dict.auth.username}
              </label>
              <input
                className={inputClass}
                id="username"
                name="username"
                type="text"
                required
                placeholder={dict.auth.username}
              />
            </div>
          )}
          <div>
            <label
              className="block text-sm font-medium text-slate-700 mb-1.5"
              htmlFor="email"
            >
              {dict.auth.email}
            </label>
            <input
              className={inputClass}
              id="email"
              name="email"
              type="email"
              required
              placeholder={dict.auth.email}
            />
          </div>
          <div>
            <label
              className="block text-sm font-medium text-slate-700 mb-1.5"
              htmlFor="password"
            >
              {dict.auth.password}
            </label>
            <input
              className={inputClass}
              id="password"
              name="password"
              type="password"
              required
              minLength={type === "register" ? 8 : undefined}
              placeholder="••••••••"
            />
            {type === "register" && (
              <p className="text-xs text-slate-500 mt-1.5">{dict.auth.passwordHint}</p>
            )}
          </div>

          {state.error && (
            <p className="text-sm text-red-600" role="alert">
              {dict.auth.errors[state.error] ?? state.error}
            </p>
          )}

          <button
            className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white font-semibold py-2.5 px-4 rounded-xl shadow-sm transition-colors"
            type="submit"
            disabled={isPending}
          >
            {isPending ? dict.auth.submitting : title}
          </button>
        </form>

        <p className="mt-5 text-sm text-center text-slate-600">
          {type === "login" ? (
            <>
              {dict.auth.noAccount}{" "}
              <Link href="/auth/signup" className="font-semibold text-indigo-600 hover:text-indigo-500">
                {dict.auth.signUp}
              </Link>
            </>
          ) : (
            <>
              {dict.auth.haveAccount}{" "}
              <Link href="/auth/signin" className="font-semibold text-indigo-600 hover:text-indigo-500">
                {dict.auth.signIn}
              </Link>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
