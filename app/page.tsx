import { HeroSection } from "@/components/home/HeroSection";
import { StatsSection } from "@/components/home/StatsSection";
import { FeaturedDevices } from "@/components/home/FeaturedDevices";
import { AboutSnippet } from "@/components/home/AboutSnippet";
import { InstructionsShortcut } from "@/components/home/InstructionsShortcut";
import { HomeNews } from "@/components/home/HomeNews";
import { HomeCta } from "@/components/home/HomeCta";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <FeaturedDevices />
      <AboutSnippet />
      <InstructionsShortcut />
      <HomeNews />
      <HomeCta />
    </>
  );
}
