"use client";

import Link from "next/link";
import { useEffect } from "react";
import { mainLinks, moreLinks } from "./links";
import SocialLinks from "@/components/ui/SocialLinks";
import { site } from "@/lib/site";

export default function MobileMenu({
  open,
  onClose,
  user,
}: {
  open: boolean;
  onClose: () => void;
  user: { name: string } | null;
}) {
  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <>
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 z-50 bg-black/50 transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        aria-label="Menu"
        inert={!open}
        className={`fixed right-0 top-0 z-50 flex h-full w-80 max-w-[85%] flex-col overflow-y-auto bg-brown p-8 text-white shadow-2xl transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button
          onClick={onClose}
          aria-label="Close menu"
          className="mb-8 self-end text-3xl leading-none transition hover:text-rust-light"
        >
          ×
        </button>

        <nav className="flex flex-col gap-1">
          {[...mainLinks, ...moreLinks].map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={onClose}
              className="border-b border-white/10 py-3 font-serif text-xl transition hover:pl-2 hover:text-rust-light"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <a
          href={site.donateUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 block rounded-full bg-rust py-3 text-center text-sm font-semibold transition hover:bg-rust-dark"
        >
          Donate
        </a>

        <div className="mt-3 flex flex-col gap-3">
          {user ? (
            <Link
              href="/home"
              onClick={onClose}
              className="rounded-full border border-white/40 py-3 text-center text-sm font-semibold transition hover:bg-white hover:text-charcoal"
            >
              Go to my home
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                onClick={onClose}
                className="rounded-full border border-white/40 py-3 text-center text-sm font-semibold transition hover:bg-white hover:text-charcoal"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                onClick={onClose}
                className="rounded-full border border-white/40 py-3 text-center text-sm font-semibold transition hover:bg-white hover:text-charcoal"
              >
                Sign up
              </Link>
            </>
          )}
        </div>

        <div className="mt-auto pt-10">
          <SocialLinks />
          <p className="mt-4 text-sm text-white/70">{site.email}</p>
        </div>
      </aside>
    </>
  );
}