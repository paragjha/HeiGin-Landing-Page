import { useEffect, useRef, useState } from "react";
import { Check, CheckCircle2, IndianRupee, ListTodo } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Thumbnail for "Payment follow-up: how to chase overdue B2B payments
 * without losing the customer". An approved invoice with a credit-period
 * ring beside the amount. On scroll-in, the ring sweeps from day 0 towards
 * day 38 of 45 and the status chip turns amber, a Today task to check the
 * buyer's pay run appears and is ticked, then the ring closes in green and
 * the invoice is marked Paid before the due date. Loops every ~6.6s; shows
 * the final state when reduced motion is preferred. All names and figures
 * are fictional.
 */

const TERM_DAYS = 45;
const CHECK_DAY = 38;
const PAID_DAY = 41;

export function ThumbPaymentDueRing({ tone = "light" }: { tone?: "light" | "dark" } = {}) {
  // 0 = sent, 1 = ring at day 38 (due soon), 2 = task shown, 3 = task done, 4 = paid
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
        window.setTimeout(() => active && setStep(1), 500),
        window.setTimeout(() => active && setStep(2), 2100),
        window.setTimeout(() => active && setStep(3), 3100),
        window.setTimeout(() => active && setStep(4), 4000),
        window.setTimeout(schedule, 6600),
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

  const paid = step >= 4;
  const day = step === 0 ? 0 : paid ? PAID_DAY : CHECK_DAY;
  const fill = paid ? 100 : (day / TERM_DAYS) * 100;
  const taskShown = step >= 2;
  const taskDone = step >= 3;

  return (
    <div
      ref={ref}
      className="flex h-full w-full items-center justify-center overflow-hidden p-4"
      data-tone={tone}
    >
      <div className="w-full max-w-[290px] rounded-xl border border-border bg-surface p-3 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.3)]">
        {/* Invoice header */}
        <div className="flex items-center gap-2">
          <span className="flex size-5 items-center justify-center rounded-md bg-info-soft-bg text-info-ink">
            <IndianRupee size={11} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="truncate text-[11.5px] font-semibold tracking-tight text-foreground">
            Sundaram Mills
          </span>
          <span className="truncate text-[9.5px] text-faint">Quote v3</span>
          <span
            className={cn(
              "ml-auto inline-flex flex-none items-center gap-1 rounded-full px-1.5 py-0.5 text-[9.5px] font-medium transition-colors duration-500",
              paid
                ? "bg-success-soft-bg text-success-ink"
                : step >= 1
                  ? "bg-warning-soft-bg text-warning"
                  : "bg-info-soft-bg text-info-ink",
            )}
          >
            {paid ? (
              <>
                <CheckCircle2 size={9} strokeWidth={1.8} aria-hidden="true" />
                Paid
              </>
            ) : step >= 1 ? (
              "Due in 7 days"
            ) : (
              "Approved"
            )}
          </span>
        </div>

        {/* Amount with credit-period ring */}
        <div className="mt-2 flex items-center gap-3 rounded-md border border-border bg-background px-2.5 py-1">
          <div className="relative size-[48px] flex-none">
            <svg viewBox="0 0 54 54" className="size-full -rotate-90" aria-hidden="true">
              <circle
                cx="27"
                cy="27"
                r="22"
                fill="none"
                stroke="currentColor"
                strokeWidth={5}
                className="text-border"
              />
              <circle
                cx="27"
                cy="27"
                r="22"
                fill="none"
                stroke="currentColor"
                strokeWidth={5}
                strokeLinecap="round"
                pathLength={100}
                className={cn(
                  "transition-[stroke-dashoffset,color] ease-out",
                  paid ? "text-success-ink" : step >= 1 ? "text-warning" : "text-info-ink",
                )}
                style={{
                  strokeDasharray: 100,
                  strokeDashoffset: 100 - fill,
                  transitionDuration: step === 0 ? "0ms" : "1200ms",
                }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
              <span className="text-[12.5px] font-semibold tabular-nums text-foreground">
                {paid ? <Check size={14} strokeWidth={2.4} className="text-success-ink" /> : day}
              </span>
              <span className="mt-0.5 text-[9.5px] text-faint">
                {paid ? "paid" : `of ${TERM_DAYS}`}
              </span>
            </div>
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-[9.5px] text-muted-foreground">Invoice amount</div>
            <div className="text-[12.5px] font-semibold tabular-nums tracking-tight text-foreground">
              ₹4,82,000
            </div>
            <div className="mt-0.5 truncate text-[9.5px] text-faint">
              Net {TERM_DAYS} from acceptance
            </div>
          </div>
        </div>

        {/* Today task */}
        <div
          className={cn(
            "mt-1.5 flex items-center gap-1.5 rounded-md border border-border bg-background px-2 py-1 transition-all duration-500 ease-out",
            taskShown ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
          )}
        >
          <ListTodo
            size={10}
            strokeWidth={1.8}
            aria-hidden="true"
            className="shrink-0 text-info-ink"
          />
          <span
            className={cn(
              "min-w-0 flex-1 truncate text-[10.5px] transition-colors",
              taskDone ? "text-muted-foreground line-through" : "text-foreground",
            )}
          >
            Check pay run with accounts
          </span>
          <span
            aria-hidden="true"
            className={cn(
              "flex size-[14px] flex-none items-center justify-center rounded border transition-colors duration-300",
              taskDone
                ? "border-success-ink bg-success-ink text-surface"
                : "border-border bg-surface text-transparent",
            )}
          >
            <Check size={9} strokeWidth={2.4} />
          </span>
        </div>

        {/* Footer */}
        <div className="mt-1.5 flex items-center gap-1 border-t border-dashed border-border pt-1.5 text-[9.5px] text-muted-foreground">
          <span className={cn("truncate transition-colors", paid && "text-success-ink")}>
            {paid
              ? `Paid on day ${PAID_DAY}, before the due date`
              : step >= 1
                ? "On your Today list · payment due in 7 days"
                : "Invoice accepted · credit period running"}
          </span>
        </div>
      </div>
    </div>
  );
}
