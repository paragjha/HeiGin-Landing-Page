import { useEffect, useRef, useState } from "react";
import { FileText, Mail, PhoneCall, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Thumbnail for "Gmail CRM integration: how to get sales emails into your
 * CRM without copy-paste". A customer timeline for one account, drawn as a
 * vertical rail with a call and a quote already on it. On scroll-in, a
 * buyer's Gmail reply drops onto the top of the rail with a "From Gmail"
 * tag, then the footer moves from "Reading thread" to a follow-up draft
 * ready for review. Loops every ~6.5s; shows the final state when reduced
 * motion is preferred. All names are fictional.
 */
export function ThumbEmailTimeline({ tone = "light" }: { tone?: "light" | "dark" } = {}) {
  const [step, setStep] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setStep(2);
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
        window.setTimeout(() => active && setStep(2), 2800),
        window.setTimeout(schedule, 6500),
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

  const synced = step >= 1;
  const drafted = step >= 2;

  const history = [
    { icon: FileText, title: "Quote Q-118 sent", meta: "Tue" },
    { icon: PhoneCall, title: "Call: wants bulk rate", meta: "Mon" },
  ];

  return (
    <div
      ref={ref}
      className="flex h-full w-full items-center justify-center overflow-hidden p-4"
      data-tone={tone}
    >
      <div className="w-full max-w-[290px] rounded-xl border border-border bg-surface p-3 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.3)]">
        <div className="flex items-center gap-2 text-[10.5px]">
          <span className="flex size-5 items-center justify-center rounded-md bg-background text-[9.5px] font-semibold text-muted-foreground">
            KT
          </span>
          <span className="font-semibold tracking-tight text-foreground">Kaveri Textiles</span>
          <span className="ml-auto rounded-full bg-background px-1.5 py-0.5 text-[9.5px] font-medium text-muted-foreground">
            Timeline
          </span>
        </div>

        <ol className="relative mt-2.5 flex flex-col gap-1.5 pl-6">
          <span
            aria-hidden="true"
            className="absolute bottom-2.5 left-[9px] top-2.5 w-px bg-border"
          />

          {/* The new Gmail reply */}
          <li
            className={cn(
              "relative transition-all duration-500",
              synced ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0",
            )}
          >
            <span className="absolute -left-6 top-1 flex size-[19px] items-center justify-center rounded-full bg-info-soft-bg text-info-ink ring-2 ring-surface">
              <Mail size={10} strokeWidth={1.9} aria-hidden="true" />
            </span>
            <div className="rounded-lg bg-info-soft-bg px-2 py-1.5">
              <div className="flex items-center gap-1.5 text-[9.5px]">
                <span className="font-medium text-info-ink">From Gmail</span>
                <span className="ml-auto text-faint">now</span>
              </div>
              <p className="mt-0.5 text-[11px] leading-snug text-foreground">
                Re: Q-118 · “Is freight included?”
              </p>
            </div>
          </li>

          {history.map(({ icon: Icon, title, meta }) => (
            <li key={title} className="relative">
              <span className="absolute -left-6 top-0.5 flex size-[19px] items-center justify-center rounded-full bg-background text-muted-foreground ring-2 ring-surface">
                <Icon size={10} strokeWidth={1.9} aria-hidden="true" />
              </span>
              <div className="flex items-center gap-1.5 px-2 py-1 text-[11px]">
                <span className="text-muted-foreground">{title}</span>
                <span className="ml-auto text-[9.5px] text-faint">{meta}</span>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-2 flex items-center gap-1.5 border-t border-dashed border-border pt-1.5 text-[9.5px] text-muted-foreground">
          <Sparkles
            size={10}
            strokeWidth={1.8}
            className={drafted ? "text-info-ink" : "text-faint"}
            aria-hidden="true"
          />
          <span>Follow-up</span>
          <span
            className={cn(
              "ml-auto rounded-full px-1.5 py-0.5 font-medium transition-colors duration-300",
              drafted ? "bg-success-soft-bg text-success-ink" : "bg-background text-faint",
            )}
          >
            {drafted ? "Draft ready to review" : synced ? "Reading thread" : "Waiting"}
          </span>
        </div>
      </div>
    </div>
  );
}
