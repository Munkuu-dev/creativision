import { HeroSection } from "@/components/home/HeroSection";
import { StatsSection } from "@/components/home/StatsSection";
import { AboutSnippet } from "@/components/home/AboutSnippet";
import { HomeNews } from "@/components/home/HomeNews";
import { HomeCta } from "@/components/home/HomeCta";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <AboutSnippet />
      <HomeNews />
      <HomeCta />
    </>
  );
}
