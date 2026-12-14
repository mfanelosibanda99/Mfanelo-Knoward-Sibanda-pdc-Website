"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { ChevronDown, Heart } from "lucide-react";
import MobileMenu from "./MobileMenu";
import { mainLinks } from "./links";
import { site } from "@/lib/site";

export default function Navbar({
  user,
}: {
  user: { name: string } | null;
}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || pathname !== "/";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          solid
            ? "bg-white/95 text-charcoal shadow-sm backdrop-blur"
            : "bg-transparent text-white"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <Link href="/" aria-label="Painted Dog Conservation home">
            <Image
              src="/images/logo.png"
              alt="Painted Dog Conservation"
              width={96}
              height={96}
              priority
              className="h-12 w-auto rounded-full shadow-md ring-2 ring-white/70"
            />
          </Link>

          <nav
            className="hidden items-center gap-6 lg:flex xl:gap-8"
            aria-label="Main"
          >
            {mainLinks.map((link) => (
              <div key={link.label} className="group relative">
                <Link
                  href={link.href}
                  className={`flex items-center gap-1 py-6 text-sm font-medium transition ${
                    solid
                      ? "group-hover:text-rust"
                      : "group-hover:text-rust-light"
                  }`}
                >
                  {link.label}
                  {link.children && (
                    <ChevronDown
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-180"
                      aria-hidden="true"
                    />
                  )}
                </Link>

                {link.children && (
                  <div className="invisible absolute left-1/2 top-full w-72 -translate-x-1/2 translate-y-2 rounded-2xl bg-white p-2 text-charcoal opacity-0 shadow-xl ring-1 ring-black/5 transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    {link.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className="block rounded-xl px-4 py-3 transition hover:bg-cream"
                      >
                        <span className="block text-sm font-semibold">
                          {child.label}
                        </span>
                        <span className="mt-0.5 block text-xs text-charcoal/60">
                          {child.desc}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {user ? (
              <Link
                href="/home"
                className="hidden rounded-full border border-current px-4 py-2 text-sm font-semibold transition hover:opacity-70 sm:inline"
              >
                Hi, {user.name.split(" ")[0]}
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="hidden text-sm font-semibold transition hover:opacity-70 sm:inline"
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  className="hidden rounded-full border border-current px-4 py-2 text-sm font-semibold transition hover:opacity-70 sm:inline"
                >
                  Sign up
                </Link>
              </>
            )}

            <a
              href={site.donateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full bg-rust px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-rust-dark sm:inline-flex"
            >
              <Heart className="h-4 w-4" aria-hidden="true" />
              Donate
            </a>

            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className={`group flex h-10 w-10 flex-col items-end justify-center gap-[5px] rounded-full pr-2.5 transition ${
                solid ? "hover:bg-black/5" : "hover:bg-white/10"
              }`}
            >
              <span className="h-0.5 w-[12px] bg-current transition-all duration-300 group-hover:w-[24px]" />
              <span className="h-0.5 w-[18px] bg-current transition-all duration-300 group-hover:w-[24px]" />
              <span className="h-0.5 w-[24px] bg-current" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={open} onClose={close} user={ user }/>
    </>
  );
}