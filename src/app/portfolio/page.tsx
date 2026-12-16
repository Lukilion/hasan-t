import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsTimeline } from "@/components/ProjectsTimeline";
import { AchievementsBento } from "@/components/AchievementsBento";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { SkillsSection } from "@/components/SkillsSection";
import { LeadershipCard } from "@/components/LeadershipCard";
import { FaqSection } from "@/components/FaqSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import {
  BOTTOM_ACHIEVEMENTS,
  CORE_SKILLS,
  EXPERIENCE_ENTRIES,
  FEATURED_PROJECTS,
  FRAMEWORKS_SKILLS,
  LANGUAGES_SKILLS,
  TOOLS_SKILLS,
  TOP_ACHIEVEMENTS,
} from "@/data/portfolio";

export default function PortfolioPage() {
  return (
    <div id="top" className="min-h-screen w-full flex flex-col items-center">
      <Navbar />
      <main className="w-full flex flex-col items-center gap-8 sm:gap-16">
        <HeroSection />
        <ProjectsTimeline projects={FEATURED_PROJECTS} />
        <AchievementsBento
          topCards={TOP_ACHIEVEMENTS}
          bottomCards={BOTTOM_ACHIEVEMENTS}
        />
        <ExperienceTimeline entries={EXPERIENCE_ENTRIES} />
        <SkillsSection
          coreSkills={CORE_SKILLS}
          languages={LANGUAGES_SKILLS}
          frameworks={FRAMEWORKS_SKILLS}
          tools={TOOLS_SKILLS}
        />
        <LeadershipCard />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
