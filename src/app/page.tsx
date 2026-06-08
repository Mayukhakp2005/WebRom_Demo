import { CharacterSpotlight } from "@/components/CharacterSpotlight";
import { CinematicHero } from "@/components/CinematicHero";
import { ExperienceFooter } from "@/components/ExperienceFooter";
import { MusicMoment } from "@/components/MusicMoment";
import { MotionSection } from "@/components/MotionSection";
import { StoryChapter } from "@/components/StoryChapter";
import { siteContent } from "@/data/site-content";
import { DraggablePromise } from "@/mini-game/DraggablePromise";

export default function Home() {
  return (
    <main className="min-h-dvh overflow-x-hidden bg-[#121016] text-[#fff8f3]">
      <CinematicHero />

      <div className="relative">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#121016] to-transparent" />
        {siteContent.storySections.map((chapter, index) => (
          <StoryChapter key={chapter.id} chapter={chapter} index={index} />
        ))}
      </div>

      <CharacterSpotlight />
      <MusicMoment />

      <MotionSection id="promise" className="py-12">
        <DraggablePromise />
      </MotionSection>

      <ExperienceFooter />
    </main>
  );
}
