"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signIn, signUp, type AuthState } from "@/lib/actions/auth";
import { useI18n } from "@/components/I18nProvider";

type AuthFormProps = {
  type: "login" | "register";
};

const initialState: AuthState = {};

export default function AuthForm({ type }: AuthFormProps) {
  const { dict } = useI18n();
  const action = type === "login" ? signIn : signUp;
  const [state, formAction, isPending] = useActionState(action, initialState);

  const title = type === "login" ? dict.auth.signIn : dict.auth.signUp;

  return (
    <div className="flex flex-col items-center justify-center flex-1 p-4">
      <div className="w-full max-w-sm bg-white border border-gray-200 rounded-xl p-6">
        <h1 className="text-2xl font-bold mb-6 text-center">{title}</h1>
        <form action={formAction}>
          {type === "register" && (
            <div className="mb-4">
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="username"
              >
                {dict.auth.username}
              </label>
              <input
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                id="username"
                name="username"
                type="text"
                required
                placeholder={dict.auth.username}
              />
            </div>
          )}
          <div className="mb-4">
            <label
              className="block text-gray-700 text-sm font-bold mb-2"
              htmlFor="email"
            >
              {dict.auth.email}
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="email"
              name="email"
              type="email"
              required
              placeholder={dict.auth.email}
            />
          </div>
          <div className="mb-2">
            <label
              className="block text-gray-700 text-sm font-bold mb-2"
              htmlFor="password"
            >
              {dict.auth.password}
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="password"
              name="password"
              type="password"
              required
              minLength={type === "register" ? 8 : undefined}
              placeholder="••••••••"
            />
            {type === "register" && (
              <p className="text-xs text-gray-500 mt-1">{dict.auth.passwordHint}</p>
            )}
          </div>

          {state.error && (
            <p className="text-sm text-red-600 mt-2" role="alert">
              {dict.auth.errors[state.error] ?? state.error}
            </p>
          )}

          <button
            className="mt-4 w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            type="submit"
            disabled={isPending}
          >
            {isPending ? dict.auth.submitting : title}
          </button>
        </form>

        <p className="mt-4 text-sm text-center text-gray-600">
          {type === "login" ? (
            <>
              {dict.auth.noAccount}{" "}
              <Link href="/auth/signup" className="text-blue-700 hover:underline">
                {dict.auth.signUp}
              </Link>
            </>
          ) : (
            <>
              {dict.auth.haveAccount}{" "}
              <Link href="/auth/signin" className="text-blue-700 hover:underline">
                {dict.auth.signIn}
              </Link>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
