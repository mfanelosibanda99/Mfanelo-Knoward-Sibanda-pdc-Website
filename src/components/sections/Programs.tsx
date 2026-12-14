import { Shield, HeartPulse, GraduationCap, Droplets } from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Reveal from "@/components/ui/Reveal";

const programs = [
  {
    icon: Shield,
    title: "Anti-poaching",
    text: "Trained scouts patrol the land bordering Hwange National Park every day, working with the authorities to find and remove deadly snares.",
  },
  {
    icon: HeartPulse,
    title: "Rehabilitation",
    text: "A dedicated centre cares for sick, injured and orphaned dogs, and shelters packs in danger until a safe home is found.",
  },
  {
    icon: GraduationCap,
    title: "Education",
    text: "School visits, nature corners, conservation clubs and a residential bush camp help children grow up as protectors of wildlife.",
  },
  {
    icon: Droplets,
    title: "Community",
    text: "Boreholes, gardens and local craft work help families thrive, so living beside wildlife becomes a benefit and not a burden.",
  },
];

export default function Programs() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-rust">
            What we do
          </p>
          <h2 className="mt-4 text-4xl leading-tight text-charcoal md:text-5xl">
            Four ways we protect painted dogs
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((p, i) => (
            <Reveal key={p.title} delay={i * 120} className="h-full">
              <Card className="h-full">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-rust/10 text-rust">
                  <p.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl text-charcoal">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
                  {p.text}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button href="/our-work">See all our work</Button>
        </div>
      </div>
    </section>
  );
}