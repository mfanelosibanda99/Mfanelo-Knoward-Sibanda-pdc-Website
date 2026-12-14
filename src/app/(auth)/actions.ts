"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { createSession, deleteSession } from "@/lib/session";

export type AuthState = { error?: string; name?: string; email?: string };

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function signup(
  _prev: AuthState,
  formData: FormData
): Promise<AuthState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (name.length < 2)
    return { error: "Please enter your name.", name, email };
  if (!emailPattern.test(email))
    return { error: "Please enter a valid email address.", name, email };
  if (password.length < 8)
    return { error: "Password must be at least 8 characters.", name, email };
  if (password.length > 72)
    return { error: "Password must be 72 characters or fewer.", name, email };

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing)
    return {
      error: "An account with that email already exists. Try logging in.",
      name,
      email,
    };

  const password_hash = await bcrypt.hash(password, 12);
  const user = await prisma.user.create({
    data: { name, email, password_hash },
  });

  await createSession(user.user_id);
  redirect("/home");
}

export async function login(
  _prev: AuthState,
  formData: FormData
): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  const user = await prisma.user.findUnique({ where: { email } });
  const valid = user ? await bcrypt.compare(password, user.password_hash) : false;

  if (!user || !valid) {
    return { error: "Incorrect email or password.", email };
  }

  await createSession(user.user_id);
  redirect("/home");
}

export async function logout() {
  await deleteSession();
  redirect("/login");
}