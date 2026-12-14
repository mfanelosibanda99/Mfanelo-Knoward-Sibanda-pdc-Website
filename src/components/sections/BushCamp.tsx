import Image from "next/image";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import Counter from "@/components/ui/Counter";
import LogoWatermark from "@/components/ui/LogoWatermark";

export default function BushCamp() {
  return (
    <section
      id="bush-camp"
      className="relative isolate overflow-hidden bg-cream py-24"
    >
      <LogoWatermark className="-right-32 -top-20 h-[30rem] w-[30rem]" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
        <Reveal>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-white">
            <Image
              src="/images/bushcamp.jpg"
              alt="Local primary school children at the Wilton Nsimango Children's Bush Camp"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={150}>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-rust">
            Wilton Nsimango Children&apos;s Bush Camp
          </p>
          <h2 className="mt-4 text-4xl leading-tight text-charcoal md:text-5xl">
            Where the next protectors begin
          </h2>
          <p className="mt-6 leading-relaxed text-charcoal/80">
            Every year, almost a thousand grade-six children from local
            primary schools spend four days at the bush camp, set in teak
            woodland beside Hwange National Park. For many, it is the first
            time they see painted dogs up close, at the rehabilitation
            facility. Attendance is free for local children.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal/80">
            Time in the wild turns into action at home. One young camper,
            Belinda, found a kudu caught in a snare after her visit, and
            persuaded her family to free it and report the poacher. Today she
            leads a team of anti-poaching scouts.
          </p>

          <ul className="mt-6 space-y-2 text-sm text-charcoal/80">
            <li>• Time with painted dogs at the rehabilitation centre</li>
            <li>• A computer lab and hands-on lessons about nature</li>
            <li>• Quiz and performing arts competitions with local schools</li>
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-8">
            <div>
              <p className="font-serif text-4xl text-rust">
                <Counter end={14000} suffix="+" />
              </p>
              <p className="mt-1 text-xs text-charcoal/60">
                children since it began (as of 2024)
              </p>
            </div>
            <Button href="/our-work#bush-camp">Learn more</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}