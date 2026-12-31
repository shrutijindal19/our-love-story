import { createFileRoute, Link } from "@tanstack/react-router";

import { Polaroid, ScrapbookPage } from "@/components/scrapbook";
import { PHOTOS } from "@/lib/media";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Happy New Year Baby ❤️" },
      { name: "description", content: "Another year, another chapter of us." },
      { property: "og:title", content: "Happy New Year Baby ❤️" },
      { property: "og:description", content: "Another year, another chapter of us." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Welcome,
});

function Welcome() {
  return (
    <ScrapbookPage page={1}>
      <Polaroid
        src={PHOTOS.welcomeTop}
        alt="The two of us"
        caption="us ♡"
        rotate={-4}
        priority
        className="animate-rise sm:w-64"
      />

      <div className="my-10 text-center">
        <p className="font-script text-3xl text-coffee sm:text-4xl">with all my love</p>
        <h1 className="mt-2 text-balance text-5xl leading-tight text-burgundy sm:text-6xl md:text-7xl">
          Happy New Year Baby ❤️
        </h1>
        <p className="mt-4 font-hand text-3xl text-coffee sm:text-4xl">
          Another year, another chapter of us...
        </p>
      </div>

      <Polaroid
        src={PHOTOS.welcomeBottom}
        alt="Another memory of us"
        caption="always"
        rotate={5}
        decoration="clip"
        className="animate-rise sm:w-64"
        style={{ animationDelay: "0.25s" }}
      />

      <Link to="/surprise" className="btn-vintage mt-12">
        Open Your Surprise
      </Link>
    </ScrapbookPage>
  );
}
