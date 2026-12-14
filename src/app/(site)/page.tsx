import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import About from "@/components/sections/About";
import Story from "@/components/sections/Story";
import Programs from "@/components/sections/Programs";
import BushCamp from "@/components/sections/BushCamp";
import DonateBand from "@/components/sections/DonateBand";
import CallToAction from "@/components/sections/CallToAction";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Story />
      <Programs />
      <BushCamp />
      <DonateBand />
      <CallToAction />
    </>
  );
}