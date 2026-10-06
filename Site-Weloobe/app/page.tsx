import { Hero } from "@/components/sections/Hero";
import { MarketStats } from "@/components/sections/MarketStats";
import { Problem } from "@/components/sections/Problem";
import { Pillars } from "@/components/sections/Pillars";
import { Agents } from "@/components/sections/Agents";
import { Pricing } from "@/components/sections/Pricing";
import { Team } from "@/components/sections/Team";
import { WhyUs } from "@/components/sections/WhyUs";
import { Roadmap } from "@/components/sections/Roadmap";
import { CtaBand } from "@/components/sections/CtaBand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <MarketStats />
      <Problem />
      <Pillars />
      <Agents />
      <Pricing />
      <Team />
      <WhyUs />
      <Roadmap />
      <CtaBand />
    </>
  );
}
