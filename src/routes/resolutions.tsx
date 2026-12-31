import { createFileRoute } from "@tanstack/react-router";

import { Heart, PageHeading, PageNav, PaperClip, ScrapbookPage } from "@/components/scrapbook";
import { useUnlocked } from "@/hooks/use-unlocked";
import { RESOLUTIONS } from "@/lib/content";

export const Route = createFileRoute("/resolutions")({
  head: () => ({
    meta: [
      { title: "2027 – A New Chapter of Us ❤️" },
      { name: "description", content: "Our New Year resolutions, written in our little diary." },
      { property: "og:title", content: "2027 – A New Chapter of Us ❤️" },
      { property: "og:description", content: "Our New Year resolutions, written in our little diary." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Resolutions,
});

function Resolutions() {
  const unlocked = useUnlocked();
  if (!unlocked) return null;

  return (
    <ScrapbookPage page={6}>
      <PageHeading>2027 – A New Chapter of Us ❤️</PageHeading>

      <div className="relative mt-14 w-full max-w-2xl animate-rise">
        {/* diary cover behind the page */}
        <div
          aria-hidden="true"
          className="absolute -inset-y-3 -left-3 -right-3 rounded-md bg-coffee shadow-polaroid sm:-left-5 sm:-right-5"
        />
        <PaperClip className="absolute -top-8 right-10 z-10 h-16 w-7 rotate-6 text-kraft" />

        <article className="relative rounded-sm bg-paper py-10 pl-14 pr-6 sm:pl-24 sm:pr-12">
          {/* binder holes + margin line */}
          <div aria-hidden="true" className="absolute inset-y-0 left-3 flex flex-col justify-around py-10 sm:left-6">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span key={i} className="h-4 w-4 rounded-full bg-coffee/80 shadow-inner" />
            ))}
          </div>
          <div aria-hidden="true" className="absolute inset-y-0 left-10 w-px bg-dusty-pink sm:left-18" />

          <header className="flex flex-wrap items-baseline justify-between gap-2 border-b border-dashed border-coffee/30 pb-3">
            <p className="font-script text-4xl text-burgundy">Dear Diary,</p>
            <p className="font-hand text-xl text-muted-foreground">1st January 2027</p>
          </header>

          <p className="mt-5 font-hand text-2xl text-coffee">This year, you &amp; I promise to...</p>

          <ol className="lined-paper mt-2 font-hand text-2xl leading-[2.1rem] text-coffee sm:text-[1.7rem]">
            {RESOLUTIONS.map((resolution, i) => (
              <li
                key={resolution}
                className="flex animate-rise items-start gap-3 pb-[2.1rem]"
                style={{ animationDelay: `${0.5 + i * 0.3}s` }}
              >
                <Heart className="mt-2 h-4 w-4 shrink-0 text-dusty-pink" />
                <span className="min-w-0">{resolution}</span>
              </li>
            ))}
          </ol>

          <p className="text-right font-script text-3xl text-burgundy">— us, always</p>
        </article>
      </div>

      <PageNav back="/memories" next="/forever" nextLabel="One last thing" />
    </ScrapbookPage>
  );
}
