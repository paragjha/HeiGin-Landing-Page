import { useEffect, useRef, useState } from "react";
import { MessageSquareQuote, PhoneCall } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Thumbnail for "Lead qualification: BANT vs MEDDIC vs CHAMP, and which one
 * fits your team". A rep's call notes for one new enquiry: the buyer's own
 * line, then four BANT letter tiles. On scroll-in, Need, Timing and
 * Authority light up one by one from what the buyer said, Budget stays
 * dashed as "at quote", and a rotated "Qualified" stamp lands on the card.
 * Loops every ~7s; shows the stamped state when reduced motion is
 * preferred. All names are fictional.
 */
const letters = [
  { key: "B", word: "Budget", heardAt: 99 },
  { key: "A", word: "Authority", heardAt: 3 },
  { key: "N", word: "Need", heardAt: 1 },
  { key: "T", word: "Timing", heardAt: 2 },
] as const;

export function ThumbQualificationStamp({ tone = "light" }: { tone?: "light" | "dark" } = {}) {
  const [step, setStep] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setStep(4);
      return;
    }
    let active = true;
    let timers: number[] = [];
    const schedule = () => {
      if (!active) return;
      timers.forEach(clearTimeout);
      setStep(0);
      timers = [
        window.setTimeout(() => active && setStep(1), 1000),
        window.setTimeout(() => active && setStep(2), 1800),
        window.setTimeout(() => active && setStep(3), 2600),
        window.setTimeout(() => active && setStep(4), 3600),
        window.setTimeout(schedule, 7000),
      ];
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          schedule();
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => {
      active = false;
      timers.forEach(clearTimeout);
      io.disconnect();
    };
  }, []);

  const stamped = step >= 4;

  return (
    <div
      ref={ref}
      className="flex h-full w-full items-center justify-center overflow-hidden p-4"
      data-tone={tone}
    >
      <div className="relative w-full max-w-[290px] rounded-xl border border-border bg-surface p-3 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.3)]">
        <div className="flex items-center gap-2 text-[10.5px]">
          <span className="flex size-5 items-center justify-center rounded-md bg-info-soft-bg text-info-ink">
            <PhoneCall size={11} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="font-semibold tracking-tight text-foreground">Kaveri Textiles</span>
          <span className="ml-auto rounded-full bg-background px-1.5 py-0.5 text-[9.5px] font-medium text-muted-foreground">
            First call
          </span>
        </div>

        <p className="mt-2 flex items-start gap-1 rounded-lg bg-background px-2 py-1.5 text-[11px] leading-snug text-foreground">
          <MessageSquareQuote
            size={11}
            strokeWidth={1.8}
            className="mt-px shrink-0 text-muted-foreground"
            aria-hidden="true"
          />
          “Stock chahiye before Diwali. Partner signs off on big orders.”
        </p>

        <div className="mt-2 grid grid-cols-4 gap-1.5">
          {letters.map((l) => {
            const heard = step >= l.heardAt;
            const pending = l.heardAt > 4;
            return (
              <div
                key={l.key}
                className={cn(
                  "flex flex-col items-center rounded-lg border px-1 py-1.5 transition-colors duration-300",
                  heard
                    ? "border-transparent bg-success-soft-bg"
                    : pending && stamped
                      ? "border-dashed border-warning/50 bg-warning-soft-bg"
                      : "border-dashed border-border bg-background",
                )}
              >
                <span
                  className={cn(
                    "text-[12.5px] font-bold leading-none transition-colors duration-300",
                    heard ? "text-success-ink" : pending && stamped ? "text-warning" : "text-faint",
                  )}
                >
                  {l.key}
                </span>
                <span className="mt-1 text-[9.5px] leading-none text-muted-foreground">
                  {l.word}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-2 flex items-center gap-1.5 border-t border-dashed border-border pt-1.5 text-[9.5px] text-muted-foreground">
          <span className="tabular-nums">{Math.min(step, 3)} of 4 heard</span>
          <span className="text-faint">· Budget at quote</span>
        </div>

        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute bottom-2 right-3 rounded-md border-2 border-success-ink bg-surface px-1.5 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-success-ink transition-all duration-300",
            stamped ? "-rotate-6 scale-100 opacity-100" : "-rotate-6 scale-150 opacity-0",
          )}
        >
          Qualified
        </span>
      </div>
    </div>
  );
}
