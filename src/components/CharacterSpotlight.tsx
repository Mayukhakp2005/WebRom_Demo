import Image from "next/image";
import { siteContent } from "@/data/site-content";
import { MotionSection } from "@/components/MotionSection";

export function CharacterSpotlight() {
  return (
    <MotionSection className="py-12">
      <div className="grid gap-4 sm:grid-cols-2">
        {siteContent.characters.map((character) => (
          <article
            key={character.name}
            className="grid grid-cols-[5.5rem_1fr] items-center gap-4 rounded-2xl border border-[#fff8f3]/10 bg-[#fff8f3]/7 p-4 backdrop-blur-xl"
          >
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#f0d5ce]">
              <Image
                src={character.image}
                alt={`${character.name} placeholder character`}
                fill
                sizes="88px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#d79ca1]">
                {character.role}
              </p>
              <h3 className="mt-1 font-serif text-3xl text-[#fff8f3]">{character.name}</h3>
              <p className="mt-2 text-sm leading-6 text-[#fff8f3]/66">{character.note}</p>
            </div>
          </article>
        ))}
      </div>
    </MotionSection>
  );
}
