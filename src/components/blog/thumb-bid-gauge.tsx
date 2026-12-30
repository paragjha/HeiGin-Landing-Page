import { useEffect, useRef, useState } from "react";
import { Check, CheckCircle2, FileText, X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Thumbnail for "RFP response: how a small B2B team answers RFPs and RFQs
 * faster, without wrong answers". A go/no-go call for one incoming RFP,
 * drawn as a half-dial gauge with a needle. On scroll-in, five checks under
 * the dial are scored one by one (fit, spec, time, buyer, margin); each pass
 * swings the needle further towards Bid, the one miss leaves it where it is.
 * After the fifth check the verdict chip turns green: Bid, 4 of 5. Loops
 * every ~7.2s; shows the final state when reduced motion is preferred. All
 * names are fictional.
 */
const checks = [
  { label: "Fit", pass: true },
  { label: "Spec", pass: true },
  { label: "Time", pass: true },
  { label: "Buyer", pass: false },
  { label: "Margin", pass: true },
];

// Semicircle from (14,62) to (110,62), centre (62,62), radius 48.
const ARC = "M 14 62 A 48 48 0 0 1 110 62";

export function ThumbBidGauge({ tone = "light" }: { tone?: "light" | "dark" } = {}) {
  // 0 = new request, 1..5 = checks scored, 6 = verdict shown
  const [step, setStep] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setStep(6);
      return;
    }
    let active = true;
    let timers: number[] = [];
    const schedule = () => {
      if (!active) return;
      timers.forEach(clearTimeout);
      setStep(0);
      timers = [
        ...[1, 2, 3, 4, 5].map((s) => window.setTimeout(() => active && setStep(s), 300 + s * 700)),
        window.setTimeout(() => active && setStep(6), 4400),
        window.setTimeout(schedule, 7200),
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

  const scored = Math.min(step, checks.length);
  const passes = checks.slice(0, scored).filter((c) => c.pass).length;
  const verdict = step >= 6;
  // Needle: -90deg points at No bid, +90deg at Bid.
  const angle = -90 + (passes / checks.length) * 180;

  return (
    <div
      ref={ref}
      className="flex h-full w-full items-center justify-center overflow-hidden p-4"
      data-tone={tone}
    >
      <div className="w-full max-w-[290px] rounded-xl border border-border bg-surface p-3 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.3)]">
        {/* Request header */}
        <div className="flex items-center gap-2">
          <span className="flex size-5 items-center justify-center rounded-md bg-info-soft-bg text-info-ink">
            <FileText size={11} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="truncate text-[11.5px] font-semibold tracking-tight text-foreground">
            Northwind Traders
          </span>
          <span className="truncate text-[9.5px] text-faint">RFP</span>
          <span
            className={cn(
              "ml-auto inline-flex flex-none items-center gap-1 rounded-full px-1.5 py-0.5 text-[9.5px] font-medium transition-colors duration-500",
              verdict ? "bg-success-soft-bg text-success-ink" : "bg-info-soft-bg text-info-ink",
            )}
          >
            {verdict ? (
              <>
                <CheckCircle2 size={9} strokeWidth={1.8} aria-hidden="true" />
                Bid
              </>
            ) : (
              "Go / no-go"
            )}
          </span>
        </div>

        {/* Gauge */}
        <div className="mt-2 flex items-end gap-3 rounded-md border border-border bg-background px-2.5 pt-1.5 pb-1">
          <div className="relative h-[72px] w-[124px] flex-none">
            <svg viewBox="0 0 124 66" className="h-[62px] w-full" aria-hidden="true">
              <path
                d={ARC}
                fill="none"
                stroke="currentColor"
                strokeWidth={8}
                pathLength={100}
                strokeDasharray="32 100"
                className="text-danger-ink opacity-30"
              />
              <path
                d={ARC}
                fill="none"
                stroke="currentColor"
                strokeWidth={8}
                pathLength={100}
                strokeDasharray="0 34 32 100"
                className="text-warning opacity-30"
              />
              <path
                d={ARC}
                fill="none"
                stroke="currentColor"
                strokeWidth={8}
                pathLength={100}
                strokeDasharray="0 68 32 100"
                className="text-success-ink opacity-30"
              />
              <g
                className={cn(
                  "transition-transform duration-700 ease-out",
                  verdict ? "text-success-ink" : "text-foreground",
                )}
                style={{
                  transform: `rotate(${angle}deg)`,
                  transformOrigin: "62px 62px",
                  transitionDuration: step === 0 ? "0ms" : "700ms",
                }}
              >
                <line
                  x1="62"
                  y1="62"
                  x2="62"
                  y2="22"
                  stroke="currentColor"
                  strokeWidth={2.4}
                  strokeLinecap="round"
                />
              </g>
              <circle cx="62" cy="62" r="4" fill="currentColor" className="text-foreground" />
            </svg>
            <span className="absolute bottom-0 left-0 text-[9.5px] leading-none text-faint">
              No bid
            </span>
            <span className="absolute right-0 bottom-0 text-[9.5px] leading-none text-faint">
              Bid
            </span>
          </div>
          <div className="min-w-0 flex-1 pb-1">
            <div className="text-[9.5px] text-muted-foreground">Checks met</div>
            <div className="text-[12.5px] font-semibold tabular-nums tracking-tight text-foreground">
              {passes} of {checks.length}
            </div>
            <div className="mt-0.5 truncate text-[9.5px] text-faint">
              {verdict ? "Worth the hours" : "Due in 9 days"}
            </div>
          </div>
        </div>

        {/* Checks */}
        <div className="mt-1.5 grid grid-cols-5 gap-1">
          {checks.map((c, i) => {
            const done = i < scored;
            return (
              <span
                key={c.label}
                className={cn(
                  "flex items-center justify-center gap-0.5 rounded-md border px-1 py-1 text-[9.5px] font-medium transition-colors duration-300",
                  !done
                    ? "border-border bg-background text-faint"
                    : c.pass
                      ? "border-success-soft-bg bg-success-soft-bg text-success-ink"
                      : "border-danger-soft-bg bg-danger-soft-bg text-danger-ink",
                )}
              >
                {done &&
                  (c.pass ? (
                    <Check size={9} strokeWidth={2.4} aria-hidden="true" />
                  ) : (
                    <X size={9} strokeWidth={2.4} aria-hidden="true" />
                  ))}
                {c.label}
              </span>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-1.5 flex items-center gap-1 border-t border-dashed border-border pt-1.5 text-[9.5px] text-muted-foreground">
          <span className={cn("truncate transition-colors", verdict && "text-success-ink")}>
            {verdict
              ? "Bid: decided before anyone writes"
              : "New request · score it before you write"}
          </span>
        </div>
      </div>
    </div>
  );
}
