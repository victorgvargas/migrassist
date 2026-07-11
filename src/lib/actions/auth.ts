"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { createSession, destroySession, getSession } from "@/lib/session";

export type AuthState = {
  error?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function signUp(
  _prev: AuthState,
  formData: FormData
): Promise<AuthState> {
  const username = String(formData.get("username") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!username) return { error: "username_required" };
  if (!EMAIL_RE.test(email)) return { error: "invalid_email" };
  if (password.length < 8) return { error: "password_too_short" };

  const existing = await db.user.findUnique({ where: { email } });
  if (existing) return { error: "email_taken" };

  const hash = await bcrypt.hash(password, 10);
  const user = await db.user.create({
    data: { username, email, password: hash },
  });

  await createSession({ userId: user.id, email: user.email });
  redirect("/onboarding");
}

export async function signIn(
  _prev: AuthState,
  formData: FormData
): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  const user = await db.user.findUnique({ where: { email } });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return { error: "invalid_credentials" };
  }

  await createSession({ userId: user.id, email: user.email });

  const profile = await db.profile.findUnique({ where: { userId: user.id } });
  redirect(profile ? "/dashboard" : "/onboarding");
}

export async function signOut() {
  await destroySession();
  redirect("/auth/signin");
}

export async function requireUser() {
  const session = await getSession();
  if (!session) redirect("/auth/signin");
  return session;
}
