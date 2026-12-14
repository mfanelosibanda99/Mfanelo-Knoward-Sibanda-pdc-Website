import { Heart } from "lucide-react";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import LogoWatermark from "@/components/ui/LogoWatermark";
import { site } from "@/lib/site";

const impacts = [
  "Keeps anti-poaching scouts on patrol and snares out of the bush",
  "Cares for sick, injured and orphaned painted dogs",
  "Sends local children to the Bush Camp, free of charge",
];

export default function DonateBand() {
  return (
    <section
      id="donate"
      className="relative isolate overflow-hidden bg-brown py-24 text-white"
    >
      <LogoWatermark light className="-left-24 -top-20 h-[30rem] w-[30rem]" />

      <Reveal className="mx-auto max-w-4xl px-6 text-center">
        <Heart
          className="mx-auto h-9 w-9 text-rust-light"
          aria-hidden="true"
        />
        <h2 className="mt-4 text-4xl leading-tight md:text-5xl">
          This work runs on donations
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/80">
          Painted Dog Conservation relies on the generosity of people who care.
          Whatever you can give goes straight into protecting dogs and
          supporting the communities beside them.
        </p>

        <ul className="mx-auto mt-10 grid gap-4 text-left sm:grid-cols-3">
          {impacts.map((text) => (
            <li
              key={text}
              className="rounded-2xl bg-white/10 p-5 text-sm leading-relaxed ring-1 ring-white/10"
            >
              {text}
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <Button href={site.donateUrl} external>
            Donate on the PDC website
          </Button>
        </div>
        <p className="mt-3 text-xs text-white/50">
          You&apos;ll be taken to Painted Dog Conservation&apos;s own donation
          page.
        </p>
      </Reveal>
    </section>
  );
}