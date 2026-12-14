import Reveal from "@/components/ui/Reveal";

const steps = [
  {
    n: "01",
    title: "A hidden threat",
    text: "Wire snares are set to catch bushmeat, but they trap painted dogs too. Hard economic times have pushed more people towards illegal hunting around Hwange National Park.",
  },
  {
    n: "02",
    title: "A fragile family",
    text: "Painted dogs live and hunt in close packs. Losing even one dog can decide whether a pack survives or falls apart.",
  },
  {
    n: "03",
    title: "A local response",
    text: "Scouts patrol the park borders every day and remove snares. Injured and orphaned dogs are cared for, and children learn why wildlife matters.",
  },
];

export default function Story() {
  return (
    <section className="bg-cream py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-rust">
            Why it matters
          </p>
          <h2 className="mt-4 text-4xl leading-tight text-charcoal md:text-5xl">
            Every single dog counts
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 150} className="h-full">
              <div className="h-full rounded-2xl bg-white p-8 ring-1 ring-black/5">
                <span className="font-serif text-5xl text-rust">{s.n}</span>
                <h3 className="mt-4 text-2xl text-charcoal">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-charcoal/75">
                  {s.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}