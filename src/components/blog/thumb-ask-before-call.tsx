import { useEffect, useRef, useState } from "react";
import { ArrowUp, Building2, PhoneCall, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Thumbnail for "Sales call preparation: what to check before every
 * customer call". A deal header with an Ask HeiGin composer at the bottom.
 * On scroll-in, the rep's question types itself into the composer, then
 * Copilot's answer builds above it as a small dated timeline: what the buyer
 * asked on the last call, the quote still waiting for a reply, and a new
 * contact on the thread. Loops every ~6.6s; shows the final state when
 * reduced motion is preferred. All names and figures are fictional.
 */

const QUESTION = "What's open before my call?";
const TYPE_STEPS = QUESTION.length;

const points = [
  { date: "2 Dec", source: "Call", text: "Asked for a rate on 2,000 kg" },
  { date: "4 Dec", source: "Quote", text: "Quote v2 sent, no reply yet" },
  { date: "5 Dec", source: "Email", text: "Accounts added to the thread" },
];

const SENT_STEP = TYPE_STEPS + 1;
const FINAL_STEP = SENT_STEP + points.length;

export function ThumbAskBeforeCall({ tone = "light" }: { tone?: "light" | "dark" } = {}) {
  // 0 = empty, 1..TYPE_STEPS = typing, SENT_STEP = sent, then one point per step
  const [step, setStep] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setStep(FINAL_STEP);
      return;
    }
    let active = true;
    let timers: number[] = [];
    const schedule = () => {
      if (!active) return;
      timers.forEach(clearTimeout);
      setStep(0);
      timers = [];
      for (let i = 1; i <= TYPE_STEPS; i++) {
        timers.push(window.setTimeout(() => active && setStep(i), 500 + i * 55));
      }
      const typed = 500 + TYPE_STEPS * 55;
      timers.push(window.setTimeout(() => active && setStep(SENT_STEP), typed + 450));
      points.forEach((_, i) => {
        timers.push(
          window.setTimeout(() => active && setStep(SENT_STEP + i + 1), typed + 1100 + i * 650),
        );
      });
      timers.push(window.setTimeout(schedule, 6600));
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

  const typedText = QUESTION.slice(0, Math.min(step, TYPE_STEPS));
  const typing = step > 0 && step < SENT_STEP;
  const sent = step >= SENT_STEP;
  const shown = Math.max(0, step - SENT_STEP);

  return (
    <div
      ref={ref}
      className="flex h-full w-full items-center justify-center overflow-hidden p-4"
      data-tone={tone}
    >
      <div className="w-full max-w-[290px] rounded-xl border border-border bg-surface p-3 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.3)]">
        {/* Deal header */}
        <div className="flex items-center gap-2">
          <span className="flex size-5 items-center justify-center rounded-md bg-info-soft-bg text-info-ink">
            <Building2 size={11} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="truncate text-[11.5px] font-semibold tracking-tight text-foreground">
            Kaveri Textiles
          </span>
          <span className="truncate text-[9.5px] text-faint">Renewal</span>
          <span className="ml-auto inline-flex flex-none items-center gap-1 rounded-full bg-info-soft-bg px-1.5 py-0.5 text-[9.5px] font-medium text-info-ink">
            <PhoneCall size={9} strokeWidth={1.8} aria-hidden="true" />
            Call today
          </span>
        </div>

        {/* Answer, built from the timeline */}
        <div className="mt-2 rounded-md border border-border bg-background px-2 py-1.5">
          <div className="flex items-center gap-1 text-[9.5px] text-muted-foreground">
            <Sparkles
              size={9}
              strokeWidth={1.8}
              aria-hidden="true"
              className={cn("transition-colors", sent ? "text-info-ink" : "text-faint")}
            />
            <span>{sent ? "Copilot · from the timeline" : "Copilot"}</span>
          </div>
          <ol className="relative mt-1 space-y-0.5">
            <span
              aria-hidden="true"
              className="absolute bottom-1 left-[40.5px] top-1 w-px bg-border"
            />
            {points.map((p, i) => {
              const visible = shown > i;
              return (
                <li
                  key={p.date}
                  className={cn(
                    "relative flex items-center gap-2 transition-all duration-500 ease-out",
                    visible ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
                  )}
                >
                  <span className="w-[30px] flex-none whitespace-nowrap text-right text-[9.5px] tabular-nums text-faint">
                    {p.date}
                  </span>
                  <span
                    aria-hidden="true"
                    className="relative z-10 size-[7px] flex-none rounded-full border border-info-ink bg-surface"
                  />
                  <span className="min-w-0 flex-1 truncate text-[10.5px] text-foreground">
                    {p.text}
                  </span>
                  <span className="flex-none rounded bg-surface px-1 text-[9.5px] text-muted-foreground">
                    {p.source}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Ask HeiGin composer */}
        <div className="mt-2 flex items-center gap-1.5 rounded-lg border border-border bg-background py-1 pl-2 pr-1">
          <Sparkles
            size={10}
            strokeWidth={1.8}
            aria-hidden="true"
            className="shrink-0 text-info-ink"
          />
          <span className="min-w-0 flex-1 truncate text-[10.5px] text-foreground">
            {typedText ? typedText : <span className="text-faint">Ask HeiGin about this deal</span>}
            <span
              aria-hidden="true"
              className={cn(
                "ml-px inline-block h-[10px] w-px translate-y-[1px] bg-foreground align-middle",
                typing ? "animate-pulse" : "opacity-0",
              )}
            />
          </span>
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            className={cn(
              "flex size-[18px] flex-none items-center justify-center rounded-md transition-colors duration-300",
              sent ? "bg-info-soft-bg text-info-ink" : "bg-surface text-faint",
            )}
          >
            <ArrowUp size={10} strokeWidth={2} />
          </button>
        </div>
      </div>
    </div>
  );
}
