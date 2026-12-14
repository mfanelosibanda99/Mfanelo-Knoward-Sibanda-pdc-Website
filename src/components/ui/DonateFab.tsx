"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { site } from "@/lib/site";

export default function DonateFab() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={site.donateUrl}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={show ? 0 : -1}
      className={`fixed bottom-6 right-6 z-30 inline-flex items-center gap-2 rounded-full bg-rust px-5 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-rust-dark ${
        show
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <Heart className="h-4 w-4" aria-hidden="true" />
      Donate
    </a>
  );
}