import { Suspense } from "react";
import { redirect } from "next/navigation";
import AuthForm from "@/components/auth/AuthForm";
import { getCurrentUser } from "@/lib/auth";

export const metadata = { title: "Log in | Painted Dog Conservation" };

async function RedirectIfLoggedIn() {
  if (await getCurrentUser()) redirect("/home");
  return null;
}

export default function LoginPage() {
  return (
    <>
      <Suspense fallback={null}>
        <RedirectIfLoggedIn />
      </Suspense>
      <AuthForm mode="login" />
    </>
  );
}