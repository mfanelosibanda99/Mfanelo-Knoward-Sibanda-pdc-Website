import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import prisma from "./prisma";
import { getSession } from "./session";

export const getCurrentUser = cache(async () => {
  const session = await getSession();
  if (!session) return null;

  return prisma.user.findUnique({
    where: { user_id: session.userId },
    select: { user_id: true, name: true, email: true },
  });
});

export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}