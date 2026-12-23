import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  FileText,
  GitBranch,
  HelpCircle,
  MessageSquareReply,
  Moon,
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Thumbnail for "Quotation follow-up: how to follow up after sending a
 * quote". A sent quote with a 2x2 reply sorter beneath it: Accepted, Change
 * asked, Question and No reply. On scroll-in, three buyer replies arrive one
 * after another in a speech bubble and each lights up the tile it belongs
 * to. The last reply asks for freight to be included, so the Change tile
 * lights amber and the footer shows a new version waiting for review. Loops
 * every ~7.2s; shows the final state when reduced motion is preferred. All
 * names and figures are fictional.
 */

type Bucket = "accepted" | "change" | "question" | "silent";

const REPLIES: { text: string; bucket: Bucket }[] = [
  { text: "Does the price cover installation?", bucket: "question" },
  { text: "No reply for 4 days", bucket: "silent" },
  { text: "Yes, if freight is included.", bucket: "change" },
];

const TILES: {
  id: Bucket;
  label: string;
  next: string;
  icon: typeof CheckCircle2;
  on: string;
}[] = [
  {
    id: "accepted",
    label: "Accepted",
    next: "ask for the PO",
    icon: CheckCircle2,
    on: "border-success-ink/40 bg-success-soft-bg text-success-ink",
  },
  {
    id: "change",
    label: "Change asked",
    next: "send a new version",
    icon: GitBranch,
    on: "border-warning/40 bg-warning-soft-bg text-warning",
  },
  {
    id: "question",
    label: "Question",
    next: "answer on v1, price unchanged",
    icon: HelpCircle,
    on: "border-info-ink/40 bg-info-soft-bg text-info-ink",
  },
  {
    id: "silent",
    label: "No reply",
    next: "next touch on your Today list",
    icon: Moon,
    on: "border-danger-ink/40 bg-danger-soft-bg text-danger-ink",
  },
];

export function ThumbReplySorter({ tone = "light" }: { tone?: "light" | "dark" } = {}) {
  // -1 = waiting, 0..2 = reply index shown and sorted
  const [step, setStep] = useState(-1);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setStep(REPLIES.length - 1);
      return;
    }
    let active = true;
    let timers: number[] = [];
    const schedule = () => {
      if (!active) return;
      timers.forEach(clearTimeout);
      setStep(-1);
      timers = [
        window.setTimeout(() => active && setStep(0), 500),
        window.setTimeout(() => active && setStep(1), 2100),
        window.setTimeout(() => active && setStep(2), 3700),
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

  const reply = step >= 0 ? REPLIES[step] : null;
  const activeBucket = reply?.bucket ?? null;
  const done = step === REPLIES.length - 1;

  return (
    <div
      ref={ref}
      className="flex h-full w-full items-center justify-center overflow-hidden p-4"
      data-tone={tone}
    >
      <div className="w-full max-w-[290px] rounded-xl border border-border bg-surface p-3 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.3)]">
        {/* Quote header */}
        <div className="flex items-center gap-2">
          <span className="flex size-5 items-center justify-center rounded-md bg-info-soft-bg text-info-ink">
            <FileText size={11} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="truncate text-[11.5px] font-semibold tracking-tight text-foreground">
            Kaveri Textiles
          </span>
          <span className="truncate text-[9.5px] text-faint">Q-0218 v1</span>
          <span className="ml-auto flex-none rounded-full bg-background px-1.5 py-0.5 text-[9.5px] font-medium text-muted-foreground">
            Valid till 30 Dec
          </span>
        </div>

        {/* Incoming reply */}
        <div className="mt-2 flex min-h-[26px] items-center gap-1.5 rounded-md border border-border bg-background px-2 py-1">
          <MessageSquareReply
            size={10}
            strokeWidth={1.8}
            aria-hidden="true"
            className="shrink-0 text-muted-foreground"
          />
          <span
            key={step}
            className={cn(
              "min-w-0 flex-1 truncate text-[10.5px] transition-opacity duration-500",
              reply ? "opacity-100" : "opacity-0",
              reply?.bucket === "silent" ? "italic text-muted-foreground" : "text-foreground",
            )}
          >
            {reply
              ? reply.bucket === "silent"
                ? reply.text
                : `Meera S: "${reply.text}"`
              : "\u00a0"}
          </span>
        </div>

        {/* 2x2 sorter */}
        <div className="mt-1.5 grid grid-cols-2 gap-1.5">
          {TILES.map((tile) => {
            const Icon = tile.icon;
            const on = activeBucket === tile.id;
            return (
              <div
                key={tile.id}
                className={cn(
                  "rounded-md border px-2 py-1.5 transition-colors duration-500",
                  on ? tile.on : "border-border bg-background text-muted-foreground",
                )}
              >
                <div className="flex items-center gap-1">
                  <Icon size={10} strokeWidth={1.8} aria-hidden="true" className="shrink-0" />
                  <span className="truncate text-[10.5px] font-medium">{tile.label}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-1.5 flex items-center gap-1 border-t border-dashed border-border pt-1.5 text-[9.5px] text-muted-foreground">
          <span className={cn("truncate transition-colors", done && "text-warning")}>
            {done
              ? "Q-0218 v2 drafted with freight · waiting for review"
              : reply
                ? `${TILES.find((tile) => tile.id === reply.bucket)?.label} · ${TILES.find((tile) => tile.id === reply.bucket)?.next}`
                : "Quote sent · waiting for the buyer"}
          </span>
        </div>
      </div>
    </div>
  );
}
