import Image from "next/image";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden bg-brown lg:block">
        <Image
          src="/images/auth.jpg"
          alt=""
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/40" />
        <div className="relative flex h-full flex-col justify-between p-12 text-white">
          <Link href="/" className="font-serif text-xl">
            Painted Dog Conservation
          </Link>
          <p className="max-w-md font-serif text-3xl leading-snug">
            Every dog saved is a pack that survives.
          </p>
        </div>
      </div>

      <div className="relative flex items-center justify-center px-6 py-20">
        <Link
          href="/"
          className="absolute left-6 top-6 text-sm font-medium text-charcoal/70 transition hover:text-rust"
        >
          ← Back to home
        </Link>
        {children}
      </div>
    </div>
  );
}