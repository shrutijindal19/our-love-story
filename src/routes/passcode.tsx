import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";

import { PageHeading, ScrapbookPage } from "@/components/scrapbook";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { PHOTOS } from "@/lib/media";
import { isCorrectPasscode, UNLOCK_KEY } from "@/lib/passcode";

export const Route = createFileRoute("/passcode")({
  head: () => ({
    meta: [
      { title: "A little secret before we begin..." },
      { name: "description", content: "Enter our secret code to open the scrapbook." },
      { property: "og:title", content: "A little secret before we begin..." },
      { property: "og:description", content: "Enter our secret code to open the scrapbook." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Passcode,
});

const ERRORS = [
  "Oops, that's not our little secret 🙈 Try again, my love.",
  "Hmm, not quite... think of us ❤️",
  "Nope! Have you forgotten already? 🥺",
];

function VintageCamera({ photo }: { photo: string }) {
  return (
    <div className="relative mx-auto w-72 sm:w-80" aria-label="Vintage camera with our photo">
      {/* top plate */}
      <div className="mx-6 flex items-end justify-between">
        <span className="h-5 w-14 rounded-t-md bg-coffee" />
        <span className="h-9 w-24 rounded-t-lg border-2 border-b-0 border-coffee bg-beige" />
        <span className="h-4 w-8 rounded-t-full bg-burgundy" />
      </div>
      {/* body */}
      <div className="relative rounded-2xl bg-coffee p-4 shadow-polaroid">
        <div className="absolute inset-x-0 top-0 h-5 rounded-t-2xl bg-beige/90" />
        <div className="absolute inset-x-0 bottom-0 h-4 rounded-b-2xl bg-beige/90" />
        <span className="absolute left-5 top-8 h-5 w-9 rounded-sm border-2 border-beige/70 bg-foreground/60" />
        <span className="absolute right-5 top-8 h-4 w-4 rounded-full bg-burgundy ring-2 ring-beige/70" />
        {/* lens */}
        <div className="relative mx-auto my-6 aspect-square w-52 rounded-full bg-foreground p-2.5 ring-4 ring-beige/80 sm:w-60">
          <div className="h-full w-full overflow-hidden rounded-full ring-2 ring-kraft">
            <img
              src={photo}
              alt="The two of us, seen through the camera lens"
              className="h-full w-full object-cover sepia-[0.3]"
            />
          </div>
          <span className="pointer-events-none absolute left-8 top-8 h-10 w-16 -rotate-45 rounded-full bg-paper/25 blur-md" />
        </div>
        <p className="relative text-center font-hand text-xl text-beige">smile, baby ♡</p>
      </div>
    </div>
  );
}

function Passcode() {
  const navigate = useNavigate();
  const [code, setCode] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [wrong, setWrong] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  const check = (value: string) => {
    if (isCorrectPasscode(value)) {
      window.sessionStorage.setItem(UNLOCK_KEY, "1");
      setWrong(false);
      setUnlocked(true);
      window.setTimeout(() => void navigate({ to: "/letter" }), 1100);
    } else {
      setAttempts((n) => n + 1);
      setWrong(true);
      setCode("");
    }
  };

  const slotClass =
    "h-13 w-10 border-coffee/40 bg-paper font-serif text-2xl text-burgundy shadow-none sm:h-16 sm:w-13 sm:text-3xl";

  return (
    <ScrapbookPage page={3}>
      <PageHeading>A little secret before we begin...</PageHeading>
      <p className="mt-3 font-hand text-2xl text-coffee">six little numbers only we know</p>

      <div className="mt-10 animate-rise">
        <VintageCamera photo={PHOTOS.passcodeCamera} />
      </div>

      <form
        className="mt-10 flex flex-col items-center"
        onSubmit={(event) => {
          event.preventDefault();
          if (code.length === 6) check(code);
        }}
      >
        <div key={attempts} className={wrong ? "animate-shake" : ""}>
          <InputOTP
            maxLength={6}
            value={code}
            onChange={(value) => {
              setCode(value);
              if (value.length > 0) setWrong(false);
            }}
            onComplete={check}
            inputMode="numeric"
            pattern="^[0-9]*$"
            aria-label="Six-digit passcode"
            disabled={unlocked}
          >
            <InputOTPGroup>
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <InputOTPSlot key={i} index={i} className={slotClass} />
              ))}
            </InputOTPGroup>
          </InputOTP>
        </div>

        <p role="status" aria-live="polite" className="mt-5 min-h-9 text-center font-hand text-2xl">
          {unlocked ? (
            <span className="text-burgundy">Yay, you remembered! ❤️ Opening...</span>
          ) : wrong ? (
            <span className="text-destructive">{ERRORS[(attempts - 1) % ERRORS.length]}</span>
          ) : null}
        </p>

        <button type="submit" className="btn-vintage mt-3" disabled={unlocked}>
          Unlock our story
        </button>
      </form>
    </ScrapbookPage>
  );
}
