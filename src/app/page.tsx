import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { EngineeringPrinciples } from "@/components/sections/EngineeringPrinciples";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { TechnicalExpertise } from "@/components/sections/TechnicalExpertise";
import { AboutTrajectory } from "@/components/sections/AboutTrajectory";
import { CallToAction } from "@/components/sections/CallToAction";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <EngineeringPrinciples />
      <FeaturedProjects />
      <TechnicalExpertise />
      <AboutTrajectory />
      <CallToAction />
    </>
  );
}
