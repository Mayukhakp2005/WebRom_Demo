import Image from "next/image";
import { siteContent } from "@/data/site-content";

export function CinematicHero() {
  const { hero, assets, client } = siteContent;

  return (
    <section className="relative isolate min-h-[92svh] overflow-hidden px-5 pt-8 sm:px-8">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_8%,rgba(255,255,255,0.9),transparent_28%),linear-gradient(165deg,#f8efe9_0%,#e9c8bd_35%,#322b38_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-gradient-to-t from-[#121016] to-transparent" />

      <div className="mx-auto flex min-h-[92svh] w-full max-w-6xl flex-col justify-between pb-8 pt-4">
        <nav className="flex items-center justify-between text-[0.68rem] font-medium uppercase tracking-[0.28em] text-[#332a33]/70">
          <span>{client.projectName}</span>
          <span>{client.personA} + {client.personB}</span>
        </nav>

        <div className="grid flex-1 items-center gap-8 py-12 md:grid-cols-[1.02fr_0.98fr]">
          <div className="max-w-2xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.34em] text-[#6f3f4a]">
              {hero.eyebrow}
            </p>
            <h1 className="text-balance font-serif text-[clamp(3.2rem,14vw,7.4rem)] leading-[0.86] text-[#151218]">
              {hero.title}
            </h1>
            <p className="mt-7 max-w-xl text-pretty text-base leading-7 text-[#332a33]/78 sm:text-lg">
              {hero.body}
            </p>
            <a
              href="#prologue"
              className="mt-8 inline-flex min-h-12 items-center rounded-full bg-[#151218] px-6 text-sm font-semibold text-[#fff8f3] shadow-xl shadow-[#151218]/15 transition-transform duration-300 active:scale-[0.98]"
            >
              {hero.cta}
            </a>
          </div>

          <div className="relative mx-auto aspect-[0.76] w-full max-w-[19rem] sm:max-w-sm md:max-w-md">
            <div className="absolute inset-0 rounded-[2rem] bg-[#fff8f3]/52 p-3 shadow-2xl shadow-[#332a33]/20 backdrop-blur-xl">
              <div className="relative h-full overflow-hidden rounded-[1.5rem] bg-[#f5e1d8]">
                <Image
                  src={assets.characters.personA}
                  alt={`${client.personA} placeholder portrait`}
                  fill
                  priority
                  sizes="(max-width: 768px) 84vw, 38vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="absolute -bottom-5 -right-2 w-2/5 rounded-[1.35rem] bg-[#fffaf6]/82 p-2 shadow-2xl shadow-[#332a33]/18 backdrop-blur-xl sm:-right-8">
              <div className="relative aspect-[0.78] overflow-hidden rounded-[1rem] bg-[#d7c7d4]">
                <Image
                  src={assets.characters.personB}
                  alt={`${client.personB} placeholder portrait`}
                  fill
                  sizes="36vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <p className="max-w-sm text-sm leading-6 text-[#fff8f3]/72 md:text-[#2b2530]/70">
          {client.anniversaryLabel}
        </p>
      </div>
    </section>
  );
}
