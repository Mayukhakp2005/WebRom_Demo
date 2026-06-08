import { siteContent } from "@/data/site-content";
import { MotionSection } from "@/components/MotionSection";

export function MusicMoment() {
  return (
    <MotionSection className="py-10">
      <div className="rounded-[1.6rem] border border-[#fff8f3]/10 bg-[#fff8f3]/7 p-5 backdrop-blur-xl sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#d79ca1]">
          Soundtrack ready
        </p>
        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-serif text-4xl text-[#fff8f3]">
              {siteContent.assets.music.title}
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#fff8f3]/66">
              Music is configured from the content file and can be swapped per client.
            </p>
          </div>
          <code className="rounded-full bg-[#151218] px-4 py-3 text-xs text-[#fff8f3]/72">
            {siteContent.assets.music.primaryTrack}
          </code>
        </div>
      </div>
    </MotionSection>
  );
}
