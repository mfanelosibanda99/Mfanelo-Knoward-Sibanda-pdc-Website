import Counter from "@/components/ui/Counter";
import Reveal from "@/components/ui/Reveal";
import LogoWatermark from "@/components/ui/LogoWatermark";

const stats = [
  {
    end: 500000,
    suffix: "",
    label: "painted dogs roamed Africa about a century ago",
  },
  {
    end: 67,
    suffix: "%",
    label: "of the countries they once lived in have lost them entirely",
  },
  {
    end: 20,
    suffix: "+",
    label: "years of conservation work in Zimbabwe",
  },
  {
    end: 14000,
    suffix: "+",
    label: "children have attended the Bush Camp since it began",
  },
];

export default function Stats() {
  return (
    <section className="relative isolate -mt-px overflow-hidden bg-brown py-10 text-white md:py-12">
      <LogoWatermark light className="-right-24 -top-24 h-[26rem] w-[26rem]" />
      <div className="mx-auto grid max-w-6xl gap-8 px-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 120} className="text-center">
            <p className="font-serif text-4xl md:text-5xl">
              <Counter end={s.end} suffix={s.suffix} />
            </p>
            <span className="mx-auto mt-3 block h-0.5 w-8 bg-rust" />
            <p className="mx-auto mt-3 max-w-[15rem] text-sm leading-snug text-white/70">
              {s.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}