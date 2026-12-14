import Button from "@/components/ui/Button";
import HeroSlides from "./HeroSlides";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-brown">
      <HeroSlides />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/75" />

      <svg
        aria-hidden="true"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="fade-up absolute inset-x-0 bottom-0 z-10 h-14 w-full md:h-28"
        style={{ animationDelay: "700ms" }}
      >
        <path
          fill="#e5541b"
          d="M0,50 C140,95 260,35 420,60 C560,82 660,30 820,50 C960,68 1060,100 1200,70 C1300,48 1380,80 1440,55 L1440,120 L0,120 Z"
        />
        <path
          fill="#3b2314"
          d="M0,70 C120,30 240,100 380,70 C520,40 600,95 760,75 C900,55 1010,20 1150,60 C1260,90 1360,50 1440,65 L1440,120 L0,120 Z"
        />
      </svg>

      <div className="relative z-20 mx-auto w-full max-w-4xl px-6 pb-24 pt-20 text-center md:pb-32">
        <p className="fade-up text-sm font-semibold uppercase tracking-[0.3em] text-white/80">
          Matabeleland North, Zimbabwe
        </p>
        <span className="grow-line mx-auto mt-4 block h-0.5 bg-rust-light" />

        <h1
          className="fade-up mt-6 text-5xl leading-tight text-white md:text-7xl"
          style={{ animationDelay: "150ms" }}
        >
          Protecting painted dogs,
          <span
            className="fade-up block italic text-rust-light"
            style={{ animationDelay: "450ms" }}
          >
            and the wild they roam.
          </span>
        </h1>

        <p
          className="fade-up mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/85"
          style={{ animationDelay: "650ms" }}
        >
          Painted dogs are among Africa&apos;s most endangered carnivores.
          Discover the people and the work giving them a future.
        </p>

        <div
          className="fade-up mt-10 flex flex-wrap justify-center gap-4"
          style={{ animationDelay: "850ms" }}
        >
          <Button href={site.donateUrl} external>
            Donate
          </Button>
          <Button href="/signup" variant="outline">
            Join the pack
          </Button>
        </div>
      </div>
    </section>
  );
}