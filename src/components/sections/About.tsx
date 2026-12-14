import Image from "next/image";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";

export default function About() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-rust">
            Who we are
          </p>
          <h2 className="mt-4 text-4xl leading-tight text-charcoal md:text-5xl">
            A home-grown effort for one of Africa&apos;s rarest hunters
          </h2>
          <p className="mt-6 leading-relaxed text-charcoal/80">
            Painted dogs, also called African wild dogs, once ranged across
            most of the continent. Today they have vanished from much of
            their old territory, and Zimbabwe is one of the places where
            they still hold on.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal/80">
            For more than twenty years, our teams have worked beside Hwange
            National Park in Matabeleland North: patrolling for snares,
            caring for injured dogs, and teaching the next generation why
            wildlife matters.
          </p>
          <Button href="/about" className="mt-8">
            Read our story
          </Button>
        </Reveal>

        <Reveal delay={150}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-cream">
            <Image
              src="/images/about3.jpg"
              alt="A painted dog resting in the Zimbabwean bush"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}