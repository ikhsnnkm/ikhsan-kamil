import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { TechnicalExpertise } from "@/components/sections/TechnicalExpertise";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <FeaturedProjects />
      <TechnicalExpertise />
    </>
  );
}
