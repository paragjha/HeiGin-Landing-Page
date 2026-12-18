import { useEffect, useRef, useState } from "react";
import { FileText, Flame, Hourglass, MessageSquareReply, Truck, UserRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Thumbnail for "Lead nurturing: how to keep B2B leads warm until they are
 * ready to buy". One lead's nurture shown as a staircase climbing from the
 * bottom left to the top right: the buyer's "not now", two useful touches,
 * then the buyer's own reply asking for a price. On scroll-in, the steps
 * appear one at a time from the bottom, the top reply is rated Hot and the
 * status chip turns from Nurturing to Back in pipeline. Loops every ~6.4s;
 * shows the final state when reduced motion is preferred. All names and
 * figures are fictional.
 */

type Step = {
  id: string;
  month: string;
  label: string;
  icon: LucideIcon;
  kind: "start" | "touch" | "reply";
};

// Listed top to bottom; time runs upwards.
const steps: Step[] = [
  {
    id: "reply",
    month: "Apr",
    label: "\u201cPrice for 400 kg?\u201d",
    icon: MessageSquareReply,
    kind: "reply",
  },
  { id: "times", month: "Feb", label: "Lead times sent", icon: Truck, kind: "touch" },
  { id: "card", month: "Jan", label: "Shade card sent", icon: FileText, kind: "touch" },
  { id: "start", month: "Dec", label: "Not now: budget in April", icon: Hourglass, kind: "start" },
];

const STEP_COUNT = steps.length;
const HOT_STEP = STEP_COUNT + 1;

export function ThumbWarmingSteps({ tone = "light" }: { tone?: "light" | "dark" } = {}) {
  // 0 = empty, 1..4 = steps appear from the bottom, 5 = reply rated Hot
  const [step, setStep] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setStep(HOT_STEP);
      return;
    }
    let active = true;
    let timers: number[] = [];
    const schedule = () => {
      if (!active) return;
      timers.forEach(clearTimeout);
      setStep(0);
      timers = [];
      for (let i = 1; i <= STEP_COUNT; i++) {
        timers.push(window.setTimeout(() => active && setStep(i), 400 + i * 650));
      }
      timers.push(
        window.setTimeout(() => active && setStep(HOT_STEP), 400 + STEP_COUNT * 650 + 900),
        window.setTimeout(schedule, 6400),
      );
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

  const hot = step >= HOT_STEP;

  return (
    <div
      ref={ref}
      className="flex h-full w-full items-center justify-center overflow-hidden p-4"
      data-tone={tone}
    >
      <div className="w-full max-w-[290px] rounded-xl border border-border bg-surface p-3 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.3)]">
        {/* Lead header */}
        <div className="flex items-center gap-2">
          <span className="flex size-5 items-center justify-center rounded-md bg-info-soft-bg text-info-ink">
            <UserRound size={11} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="truncate text-[11.5px] font-semibold tracking-tight text-foreground">
            Meera S · Kaveri Textiles
          </span>
          <span
            className={cn(
              "ml-auto flex-none rounded-full px-1.5 py-0.5 text-[9.5px] font-medium transition-colors duration-500",
              hot ? "bg-success-soft-bg text-success-ink" : "bg-warning-soft-bg text-warning",
            )}
          >
            {hot ? "Back in pipeline" : "Nurturing"}
          </span>
        </div>

        {/* Staircase: each step sits higher and further right than the last */}
        <div className="relative mt-2 rounded-md border border-border bg-background px-2 py-1">
          <div className="flex flex-col gap-[2px]">
            {steps.map((s, i) => {
              const order = STEP_COUNT - i; // bottom step appears first
              const shown = step >= order;
              const Icon = s.icon;
              const isReply = s.kind === "reply";
              return (
                <div
                  key={s.id}
                  className={cn(
                    "flex items-center gap-1.5 transition-all duration-500 ease-out",
                    shown ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
                  )}
                  style={{ marginLeft: `${(order - 1) * 14}px` }}
                >
                  <span className="w-[20px] shrink-0 text-[9.5px] font-medium tabular-nums text-faint">
                    {s.month}
                  </span>
                  <span
                    className={cn(
                      "flex min-w-0 items-center gap-1 rounded-md border px-1.5 py-[3px] text-[10.5px] leading-tight transition-colors duration-500",
                      isReply
                        ? hot
                          ? "border-success-soft-bg bg-success-soft-bg font-medium text-success-ink"
                          : "border-border bg-surface font-medium text-foreground"
                        : s.kind === "start"
                          ? "border-dashed border-border bg-surface text-muted-foreground"
                          : "border-info-soft-bg bg-info-soft-bg text-info-ink",
                    )}
                  >
                    <Icon size={10} strokeWidth={1.8} aria-hidden="true" className="shrink-0" />
                    <span className="truncate">{s.label}</span>
                  </span>
                  {isReply && (
                    <span
                      className={cn(
                        "flex flex-none items-center gap-0.5 rounded-full bg-danger-soft-bg px-1.5 py-0.5 text-[9.5px] font-semibold text-danger-ink transition-all duration-500",
                        hot ? "scale-100 opacity-100" : "scale-75 opacity-0",
                      )}
                    >
                      <Flame size={9} strokeWidth={2} aria-hidden="true" />
                      Hot
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-2 flex items-center gap-1.5 rounded-md border border-dashed border-border bg-background px-2 py-1 text-[10px] text-muted-foreground">
          <Hourglass
            size={10}
            strokeWidth={1.8}
            aria-hidden="true"
            className={cn("shrink-0 transition-colors", hot ? "text-success-ink" : "text-faint")}
          />
          <span className="truncate">
            {hot ? "Buyer asked for a price · deal reopened" : "Two useful touches in four months"}
          </span>
        </div>
      </div>
    </div>
  );
}
