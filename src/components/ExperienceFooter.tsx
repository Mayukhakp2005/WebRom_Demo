import { siteContent } from "@/data/site-content";

export function ExperienceFooter() {
  return (
    <footer className="mx-auto w-full max-w-6xl px-5 pb-10 pt-4 text-[#fff8f3]/62 sm:px-8">
      <div className="border-t border-[#fff8f3]/10 pt-8">
        <p className="font-serif text-3xl text-[#fff8f3]">{siteContent.closing.title}</p>
        <p className="mt-3 max-w-2xl text-sm leading-6">{siteContent.closing.body}</p>
      </div>
    </footer>
  );
}
