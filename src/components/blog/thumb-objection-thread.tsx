import { useEffect, useRef, useState } from "react";
import { PhoneCall, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Thumbnail for "Objection handling in sales: how to answer what B2B buyers
 * push back on". A short call transcript laid out as a two-sided thread. On
 * scroll-in, the buyer's price objection sits on the left, the rep pauses
 * (three dots), then asks a question instead of offering a discount, the
 * buyer's real concern (a late delivery) arrives, and the call summary
 * beneath the thread names it. Loops every ~7s; shows the final state when
 * reduced motion is preferred. All names are fictional.
 */
export function ThumbObjectionThread({ tone = "light" }: { tone?: "light" | "dark" } = {}) {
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
        window.setTimeout(() => active && setStep(1), 900),
        window.setTimeout(() => active && setStep(2), 2100),
        window.setTimeout(() => active && setStep(3), 3100),
        window.setTimeout(() => active && setStep(4), 4200),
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

  const pausing = step === 1;
  const asked = step >= 2;
  const revealed = step >= 3;
  const summarised = step >= 4;

  return (
    <div
      ref={ref}
      className="flex h-full w-full items-center justify-center overflow-hidden p-4"
      data-tone={tone}
    >
      <div className="w-full max-w-[290px] rounded-xl border border-border bg-surface p-3 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.3)]">
        <div className="flex items-center gap-2 text-[10.5px]">
          <span className="flex size-5 items-center justify-center rounded-md bg-info-soft-bg text-info-ink">
            <PhoneCall size={11} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="font-semibold tracking-tight text-foreground">Sundaram Mills</span>
          <span className="ml-auto rounded-full bg-background px-1.5 py-0.5 text-[9.5px] font-medium text-muted-foreground">
            Call transcript
          </span>
        </div>

        <div className="mt-2 flex flex-col gap-1">
          {/* Buyer: the stated objection */}
          <div className="flex items-end gap-1.5">
            <span className="w-8 shrink-0 text-[9.5px] text-faint">Buyer</span>
            <p className="rounded-lg rounded-bl-sm bg-danger-soft-bg px-2 py-1 text-[11px] leading-snug text-danger-ink">
              “Rate thoda zyada hai.”
            </p>
          </div>

          {/* Rep: pause, then a question */}
          <div className="flex items-end justify-end gap-1.5">
            <div className="relative flex h-[22px] items-center justify-end">
              <span
                aria-hidden="true"
                className={cn(
                  "absolute right-0 flex items-center gap-0.5 rounded-lg rounded-br-sm bg-background px-2 py-1.5 transition-opacity duration-300",
                  pausing ? "opacity-100" : "opacity-0",
                )}
              >
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="size-1 rounded-full bg-muted-foreground motion-safe:animate-pulse"
                    style={{ animationDelay: `${i * 180}ms` }}
                  />
                ))}
              </span>
              <p
                className={cn(
                  "rounded-lg rounded-br-sm bg-info-soft-bg px-2 py-1 text-[11px] leading-snug text-info-ink transition-all duration-300",
                  asked ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
                )}
              >
                “Kiske comparison mein?”
              </p>
            </div>
            <span className="w-6 shrink-0 text-right text-[9.5px] text-faint">Rep</span>
          </div>

          {/* Buyer: the real concern */}
          <div className="flex items-end gap-1.5">
            <span className="w-8 shrink-0 text-[9.5px] text-faint">Buyer</span>
            <p
              className={cn(
                "rounded-lg rounded-bl-sm px-2 py-1 text-[11px] leading-snug transition-all duration-300",
                revealed
                  ? "translate-y-0 bg-warning-soft-bg text-foreground opacity-100"
                  : "translate-y-1 bg-background text-faint opacity-0",
              )}
            >
              “Last order 9 din late aaya tha.”
            </p>
          </div>
        </div>

        <div className="mt-2 flex items-center gap-1.5 border-t border-dashed border-border pt-1.5 text-[9.5px] text-muted-foreground">
          <Sparkles
            size={10}
            strokeWidth={1.8}
            className={summarised ? "text-info-ink" : "text-faint"}
            aria-hidden="true"
          />
          <span>Summary</span>
          <span
            className={cn(
              "ml-auto rounded-full px-1.5 py-0.5 font-medium transition-colors duration-300",
              summarised ? "bg-warning-soft-bg text-warning" : "bg-background text-faint",
            )}
          >
            {summarised ? "Delivery, not rate" : "Listening"}
          </span>
        </div>
      </div>
    </div>
  );
}
