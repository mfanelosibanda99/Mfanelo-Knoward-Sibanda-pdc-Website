import Link from "next/link";
import { mainLinks, moreLinks } from "./links";
import SocialLinks from "@/components/ui/SocialLinks";
import LogoWatermark from "@/components/ui/LogoWatermark";
import Button from "@/components/ui/Button";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-brown text-white">
      <LogoWatermark light className="-right-24 -top-24 h-[28rem] w-[28rem]" />

      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-serif text-2xl">{site.name}</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
            Protecting painted dogs and the wild places they roam in
            Matabeleland North, Zimbabwe.
          </p>
          <div className="mt-6">
            <SocialLinks />
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-white/50">
            Explore
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {[...mainLinks, ...moreLinks].map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-white/80 transition hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-white/50">
            Contact
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li>{site.address[0]}</li>
            <li>{site.address[1]}</li>
            <li>
              <a href={site.phoneHref} className="transition hover:text-white">
                {site.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="transition hover:text-white"
              >
                {site.email}
              </a>
            </li>
            <li className="text-white/60">{site.visitorCentre}</li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-white/50">
            Support the dogs
          </p>
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            Every gift helps keep scouts on patrol and children learning.
          </p>
          <Button href={site.donateUrl} external className="mt-5">
            Donate
          </Button>
          <div className="mt-6 space-y-2 text-sm">
            <p>
              <Link
                href="/signup"
                className="text-white/80 transition hover:text-white"
              >
                Create an account
              </Link>
            </p>
            <p>
              <Link
                href="/login"
                className="text-white/80 transition hover:text-white"
              >
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-6 text-center text-xs text-white/50">
        © 2026 Student project. Photos and logo courtesy of Painted Dog
        Conservation.
      </div>
    </footer>
  );
}