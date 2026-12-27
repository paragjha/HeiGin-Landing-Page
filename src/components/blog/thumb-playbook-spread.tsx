import { useEffect, useRef, useState } from "react";
import { Ban, BookOpen, MessageSquareQuote } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Thumbnail for "Sales playbook: how to write one a small B2B team will
 * actually use". An open playbook drawn as a two-page spread: the left page
 * names the play and when to run it, the right page gives the line to say
 * and the one thing to avoid. On scroll-in, the right page turns over like a
 * real page and the spread moves to the next play, while the footer chip
 * counts "Play 6 of 10", "Play 7 of 10", "Play 8 of 10". Loops every ~3.2s
 * per page; shows a single still spread when reduced motion is preferred.
 * All content is illustrative.
 */

interface Play {
  n: number;
  stage: string;
  title: string;
  when: string;
  say: string;
  avoid: string;
}

const plays: Play[] = [
  {
    n: 6,
    stage: "Quote",
    title: "Quote sent, no reply",
    when: "3 working days quiet",
    say: "Did the quote cover everything?",
    avoid: "A discount on this call",
  },
  {
    n: 7,
    stage: "Negotiate",
    title: "Buyer asks for a discount",
    when: "After the quote",
    say: "What would change on your side?",
    avoid: "A cut without approval",
  },
  {
    n: 8,
    stage: "Negotiate",
    title: "Rival quotes lower",
    when: "Buyer names a price",
    say: "Can we compare like for like?",
    avoid: "Matching it on the spot",
  },
];

function LeftPage({ play }: { play: Play }) {
  return (
    <div className="flex h-full flex-col justify-center gap-1 px-2.5">
      <span className="text-[9.5px] font-semibold uppercase tracking-[0.08em] text-info-ink">
        Play {play.n}
      </span>
      <span className="text-[11.5px] font-semibold leading-tight tracking-tight text-foreground">
        {play.title}
      </span>
      <span className="text-[9.5px] text-faint">When</span>
      <span className="-mt-0.5 text-[10px] leading-tight text-muted-foreground">{play.when}</span>
    </div>
  );
}

function RightPage({ play }: { play: Play }) {
  return (
    <div className="flex h-full flex-col justify-center gap-1.5 px-2.5">
      <span className="flex items-start gap-1 rounded-md bg-success-soft-bg px-1.5 py-1 text-[10px] leading-tight text-success-ink">
        <MessageSquareQuote
          size={10}
          strokeWidth={1.9}
          className="mt-px shrink-0"
          aria-hidden="true"
        />
        <span>{play.say}</span>
      </span>
      <span className="flex items-start gap-1 rounded-md bg-danger-soft-bg px-1.5 py-1 text-[10px] leading-tight text-danger-ink">
        <Ban size={10} strokeWidth={1.9} className="mt-px shrink-0" aria-hidden="true" />
        <span>{play.avoid}</span>
      </span>
    </div>
  );
}

export function ThumbPlaybookSpread({ tone = "light" }: { tone?: "light" | "dark" } = {}) {
  const [cur, setCur] = useState(0);
  const [flipping, setFlipping] = useState(false);
  const [animate, setAnimate] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    let active = true;
    let timers: number[] = [];
    let index = 0;
    const turn = () => {
      if (!active) return;
      setAnimate(true);
      setFlipping(true);
      timers.push(
        window.setTimeout(() => {
          if (!active) return;
          index = (index + 1) % plays.length;
          setAnimate(false);
          setFlipping(false);
          setCur(index);
        }, 800),
        window.setTimeout(turn, 3200),
      );
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          timers.push(window.setTimeout(turn, 1400));
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => {
      active = false;
      timers.forEach(clearTimeout);
      timers = [];
      io.disconnect();
    };
  }, []);

  const play = plays[cur]!;
  const next = plays[(cur + 1) % plays.length]!;
  const shown = flipping ? next : play;

  return (
    <div
      ref={ref}
      className="flex h-full w-full items-center justify-center overflow-hidden p-4"
      data-tone={tone}
    >
      <div className="w-full max-w-[290px] rounded-xl border border-border bg-surface p-3 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.3)]">
        <div className="mb-2 flex items-center gap-1.5">
          <span className="flex size-5 items-center justify-center rounded-md bg-info-soft-bg text-info-ink">
            <BookOpen size={11} strokeWidth={1.9} aria-hidden="true" />
          </span>
          <span className="text-[12px] font-semibold tracking-tight text-foreground">
            Sales playbook
          </span>
          <span className="ml-auto text-[9.5px] text-faint">10 plays</span>
        </div>

        {/* Two-page spread. The right page turns over to reveal the next play. */}
        <div
          className="relative grid h-[96px] grid-cols-2 rounded-lg border border-border bg-background"
          style={{ perspective: "700px" }}
        >
          <div className="h-full border-r border-border">
            <LeftPage play={play} />
          </div>
          <div className="h-full">
            <RightPage play={next} />
          </div>

          <div
            className={cn(
              "absolute inset-y-0 right-0 w-1/2",
              animate ? "transition-transform duration-700 ease-in-out" : "transition-none",
            )}
            style={{
              transformOrigin: "left center",
              transformStyle: "preserve-3d",
              transform: flipping ? "rotateY(-180deg)" : "rotateY(0deg)",
            }}
            aria-hidden="true"
          >
            <div
              className="absolute inset-0 rounded-r-lg bg-background"
              style={{ backfaceVisibility: "hidden" }}
            >
              <RightPage play={play} />
            </div>
            <div
              className="absolute inset-0 rounded-l-lg border-r border-border bg-background"
              style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
            >
              <LeftPage play={next} />
            </div>
          </div>
        </div>

        <div className="mt-2 flex items-center gap-1.5 border-t border-dashed border-border pt-1.5 text-[9.5px] text-muted-foreground">
          <span>Stage:</span>
          <span className="font-medium text-foreground">{shown.stage}</span>
          <span
            className={cn(
              "ml-auto rounded-full px-1.5 py-0.5 font-medium transition-colors duration-300",
              shown.stage === "Negotiate"
                ? "bg-warning-soft-bg text-warning-ink"
                : "bg-info-soft-bg text-info-ink",
            )}
          >
            Play {shown.n} of 10
          </span>
        </div>
      </div>
    </div>
  );
}
