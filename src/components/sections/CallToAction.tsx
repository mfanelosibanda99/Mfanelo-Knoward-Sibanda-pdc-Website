import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";

export default function CallToAction() {
  return (
    <section className="bg-rust py-24 text-white">
      <Reveal className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="text-4xl leading-tight md:text-5xl">
          Be part of the pack
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/90">
          Create a free account to follow our work, hear about new ways to
          help, and stand with the people protecting painted dogs.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Button href="/signup" variant="light">
            Create an account
          </Button>
          <Button href="/get-involved" variant="outline">
            Ways to help
          </Button>
        </div>
      </Reveal>
    </section>
  );
}