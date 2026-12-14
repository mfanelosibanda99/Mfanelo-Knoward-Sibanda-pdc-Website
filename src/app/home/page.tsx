import { Suspense } from "react";
import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { logout } from "@/app/(auth)/actions";
import Card from "@/components/ui/Card";

export const metadata = { title: "Home | Painted Dog Conservation" };

async function HomeContent() {
  const user = await requireUser();
  const firstName = user.name.split(" ")[0];

  return (
    <main className="min-h-screen bg-cream">
      <header className="bg-brown text-white">
        <div className="mx-auto flex h-20 max-w-5xl items-center justify-between px-6">
          <Link href="/" className="font-serif text-lg">
            Painted Dog Conservation
          </Link>
          <form action={logout}>
            <button
              type="submit"
              className="rounded-full border border-white/40 px-5 py-2 text-sm font-semibold transition hover:bg-white hover:text-charcoal"
            >
              Log out
            </button>
          </form>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-rust">
          Members area
        </p>
        <h1 className="mt-3 text-4xl text-charcoal md:text-5xl">
          Welcome, {firstName}
        </h1>
        <p className="mt-4 max-w-xl text-charcoal/75">
          Thank you for standing with painted dogs. This is where you will
          find updates and ways to help.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <Card>
            <h2 className="text-xl text-charcoal">Latest updates</h2>
            <p className="mt-2 text-sm text-charcoal/70">
              News from the field will appear here soon.
            </p>
          </Card>
          <Card>
            <h2 className="text-xl text-charcoal">Ways to help</h2>
            <p className="mt-2 text-sm text-charcoal/70">
              Discover how you can protect painted dogs.
            </p>
            <Link
              href="/get-involved"
              className="mt-4 inline-block text-sm font-semibold text-rust hover:underline"
            >
              Get involved →
            </Link>
          </Card>
          <Card>
            <h2 className="text-xl text-charcoal">Your account</h2>
            <p className="mt-2 break-all text-sm text-charcoal/70">
              {user.email}
            </p>
          </Card>
        </div>
      </section>
    </main>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-cream" />}>
      <HomeContent />
    </Suspense>
  );
}