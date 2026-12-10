import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight, CheckCircle2, Scale } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Thumbnail for "Discount approval process: how to stop discounts eating
 * your margin". A give-and-get balance for one discount request: a beam
 * with what the seller gives on the left and what the buyer gives back on
 * the right. On scroll-in, the beam starts tipped towards the discount,
 * then the buyer's two return concessions drop in and the beam levels out
 * as the chip turns from "Discount ask" to "Balanced". Loops every ~6.4s;
 * shows the balanced state when reduced motion is preferred. All names and
 * figures are fictional.
 */

type Step = 0 | 1 | 2 | 3;

const GETS = ["30% advance", "12-month order"];

export function ThumbGiveGetBalance({ tone = "light" }: { tone?: "light" | "dark" } = {}) {
  // 0 = discount only, 1 = first return item, 2 = second return item, 3 = balanced
  const [step, setStep] = useState<Step>(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setStep(3);
      return;
    }
    let active = true;
    let timers: number[] = [];
    const schedule = () => {
      if (!active) return;
      timers.forEach(clearTimeout);
      setStep(0);
      timers = [
        window.setTimeout(() => active && setStep(1), 1300),
        window.setTimeout(() => active && setStep(2), 2200),
        window.setTimeout(() => active && setStep(3), 3000),
        window.setTimeout(schedule, 6400),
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

  const balanced = step >= 3;
  // Beam tilt in degrees: negative tips the left (give) side down.
  const tilt = step === 0 ? -9 : step === 1 ? -5 : step === 2 ? -1.5 : 0;

  return (
    <div
      ref={ref}
      className="flex h-full w-full items-center justify-center overflow-hidden p-4"
      data-tone={tone}
    >
      <div className="w-full max-w-[290px] rounded-xl border border-border bg-surface p-3 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.3)]">
        {/* Header */}
        <div className="flex items-center gap-2">
          <span className="flex size-5 items-center justify-center rounded-md bg-info-soft-bg text-info-ink">
            <Scale size={11} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="truncate text-[11.5px] font-semibold tracking-tight text-foreground">
            Kaveri Textiles
          </span>
          <span className="truncate text-[9.5px] text-faint">Quote v3</span>
          <span
            className={cn(
              "ml-auto inline-flex flex-none items-center gap-1 rounded-full px-1.5 py-0.5 text-[9.5px] font-medium transition-colors duration-500",
              balanced ? "bg-success-soft-bg text-success-ink" : "bg-warning-soft-bg text-warning",
            )}
          >
            {balanced ? (
              <>
                <CheckCircle2 size={9} strokeWidth={1.8} aria-hidden="true" />
                Balanced
              </>
            ) : (
              "Discount ask"
            )}
          </span>
        </div>

        {/* Beam */}
        <div className="relative mt-1.5 h-4" aria-hidden="true">
          <div
            className={cn(
              "absolute left-[8%] right-[8%] top-[4px] h-[3px] rounded-full transition-[transform,background-color] duration-700 ease-out",
              balanced ? "bg-success-ink" : "bg-muted-foreground",
            )}
            style={{ transform: `rotate(${tilt}deg)` }}
          />
          <div className="absolute left-1/2 top-[2px] size-[7px] -translate-x-1/2 rounded-full border border-border bg-surface" />
          <div className="absolute left-1/2 top-[7px] h-0 w-0 -translate-x-1/2 border-x-[6px] border-b-[9px] border-x-transparent border-b-border" />
        </div>

        {/* Give / get columns */}
        <div className="mt-1 grid grid-cols-2 gap-1.5">
          <div className="rounded-md border border-border bg-background px-2 py-1.5">
            <div className="flex items-center gap-1 text-[9.5px] font-medium text-muted-foreground">
              <ArrowUpRight size={10} strokeWidth={1.8} aria-hidden="true" />
              We give
            </div>
            <div className="mt-1 flex items-center justify-between rounded bg-warning-soft-bg px-1.5 py-1">
              <span className="text-[10.5px] font-semibold text-warning">6% off</span>
              <span className="text-[9.5px] tabular-nums text-warning">₹38,400</span>
            </div>
            <div className="mt-1 truncate px-0.5 text-[9.5px] text-faint">On 2,000 m</div>
          </div>
          <div className="rounded-md border border-border bg-background px-2 py-1.5">
            <div className="flex items-center gap-1 text-[9.5px] font-medium text-muted-foreground">
              <ArrowDownRight size={10} strokeWidth={1.8} aria-hidden="true" />
              We get
            </div>
            <div className="mt-1 flex flex-col gap-1">
              {GETS.map((label, i) => {
                const shown = step >= i + 1;
                return (
                  <div
                    key={label}
                    className={cn(
                      "truncate rounded px-1.5 py-[3px] text-[10.5px] font-medium transition-all duration-500 ease-out",
                      shown
                        ? "translate-y-0 bg-success-soft-bg text-success-ink opacity-100"
                        : "-translate-y-1 bg-background text-faint opacity-0",
                    )}
                  >
                    {label}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-1.5 flex items-center gap-1 border-t border-dashed border-border pt-1.5 text-[9.5px] text-muted-foreground">
          <span className={cn("truncate transition-colors", balanced && "text-success-ink")}>
            {balanced
              ? "Trade noted on the deal · sent for approval"
              : "Buyer asked for 6% off · nothing in return yet"}
          </span>
        </div>
      </div>
    </div>
  );
}
