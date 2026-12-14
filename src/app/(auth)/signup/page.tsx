import { Suspense } from "react";
import { redirect } from "next/navigation";
import AuthForm from "@/components/auth/AuthForm";
import { getCurrentUser } from "@/lib/auth";

export const metadata = { title: "Sign up | Painted Dog Conservation" };

async function RedirectIfLoggedIn() {
  if (await getCurrentUser()) redirect("/home");
  return null;
}

export default function SignupPage() {
  return (
    <>
      <Suspense fallback={null}>
        <RedirectIfLoggedIn />
      </Suspense>
      <AuthForm mode="signup" />
    </>
  );
}