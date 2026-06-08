import Image from "next/image";
import type { StorySection } from "@/data/site-content";
import { MotionSection } from "@/components/MotionSection";

type StoryChapterProps = {
  chapter: StorySection;
  index: number;
};

export function StoryChapter({ chapter, index }: StoryChapterProps) {
  const flip = index % 2 === 1;

  return (
    <MotionSection id={chapter.id}>
      <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
        <div className={flip ? "md:order-2" : undefined}>
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#a46567]">
            {chapter.label}
          </p>
          <h2 className="mt-4 text-balance font-serif text-4xl leading-[0.96] text-[#fff8f3] sm:text-5xl">
            {chapter.title}
          </h2>
          <p className="mt-5 text-pretty text-base leading-7 text-[#fff8f3]/70 sm:text-lg">
            {chapter.body}
          </p>
        </div>
        <div className="relative aspect-[0.86] overflow-hidden rounded-[1.6rem] bg-[#211b25] shadow-2xl shadow-black/30 md:aspect-[0.95]">
          <Image
            src={chapter.image}
            alt={`${chapter.title} placeholder scene`}
            fill
            sizes="(max-width: 768px) 90vw, 42vw"
            className="object-cover"
          />
        </div>
      </div>
    </MotionSection>
  );
}
