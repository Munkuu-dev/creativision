import { HeroSection } from "@/components/home/HeroSection";
import { StatsSection } from "@/components/home/StatsSection";
import { AboutSnippet } from "@/components/home/AboutSnippet";
import { HomeNews } from "@/components/home/HomeNews";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <AboutSnippet />
      <HomeNews />
    </>
  );
}
