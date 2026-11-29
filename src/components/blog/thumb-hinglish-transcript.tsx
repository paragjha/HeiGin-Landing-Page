import { useEffect, useRef, useState } from "react";
import { AudioLines, Languages } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Thumbnail for "Hinglish call transcription: why English-first AI misses
 * what buyers say". One fictional buyer line shown as two word-by-word
 * transcripts. The English-only row has dashed gaps where the Hindi words
 * were dropped. On scroll-in, the code-mixed row fills word by word, the
 * recovered Hindi words light up, and the footer moves
 * from 1 of 3 details kept to 3 of 3. Loops every ~6.5s; shows the final
 * state when reduced motion is preferred. All names are fictional.
 */
interface Word {
  id: string;
  text: string;
  /** Hindi word an English-only tool drops. */
  hindi?: boolean;
}

const words: Word[] = [
  { id: "qty", text: "2,000 metre" },
  { id: "rate", text: "rate" },
  { id: "kam", text: "thoda kam", hindi: true },
  { id: "fri", text: "Friday" },
  { id: "tak", text: "tak", hindi: true },
];

const fillStep = 380;

export function ThumbHinglishTranscript({ tone = "light" }: { tone?: "light" | "dark" } = {}) {
  const [shown, setShown] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(words.length + 1);
      return;
    }
    let active = true;
    let timers: number[] = [];
    const schedule = () => {
      if (!active) return;
      timers.forEach(clearTimeout);
      setShown(0);
      timers = [
        ...words.map((_, i) =>
          window.setTimeout(() => active && setShown(i + 1), 1200 + i * fillStep),
        ),
        window.setTimeout(
          () => active && setShown(words.length + 1),
          1200 + words.length * fillStep + 500,
        ),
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

  const done = shown > words.length;

  return (
    <div
      ref={ref}
      className="flex h-full w-full items-center justify-center overflow-hidden p-4"
      data-tone={tone}
    >
      <div className="w-full max-w-[290px] rounded-xl border border-border bg-surface p-3 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.3)]">
        <div className="flex items-center gap-2 text-[10.5px]">
          <span className="flex size-5 items-center justify-center rounded-md bg-info-soft-bg text-info-ink">
            <AudioLines size={11} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="font-semibold tracking-tight text-foreground">
            Kaveri Textiles · call
          </span>
          <span className="ml-auto flex items-center gap-1 rounded-full bg-background px-1.5 py-0.5 text-[9.5px] font-medium text-muted-foreground">
            <Languages size={9} strokeWidth={1.8} aria-hidden="true" />
            Hindi + English
          </span>
        </div>

        {/* English-only transcript: Hindi words dropped */}
        <div className="mt-2 rounded-lg border border-border bg-background px-2 py-1.5">
          <div className="text-[9.5px] text-faint">English-only</div>
          <div className="mt-1 flex flex-wrap gap-[3px]">
            {words.map((w) =>
              w.hindi ? (
                <span
                  key={w.id}
                  className="inline-block h-[17px] rounded border border-dashed border-danger-ink/40 bg-danger-soft-bg/50"
                  style={{ width: `${Math.max(20, w.text.length * 5.5)}px` }}
                  aria-hidden="true"
                />
              ) : (
                <span
                  key={w.id}
                  className="rounded bg-surface px-1 py-px text-[10.5px] leading-[15px] text-muted-foreground"
                >
                  {w.text}
                </span>
              ),
            )}
          </div>
        </div>

        {/* Code-mixed transcript: fills word by word */}
        <div className="mt-1.5 rounded-lg border border-border bg-background px-2 py-1.5">
          <div className="text-[9.5px] text-faint">Code-mixed</div>
          <div className="mt-1 flex flex-wrap gap-[3px]">
            {words.map((w, i) => {
              const on = i < shown;
              return (
                <span
                  key={w.id}
                  className={cn(
                    "rounded px-1 py-px text-[10.5px] leading-[15px] transition-all duration-300",
                    !on && "bg-surface text-transparent",
                    on &&
                      (done && w.hindi
                        ? "bg-success-soft-bg font-medium text-success-ink"
                        : "bg-surface text-foreground"),
                  )}
                >
                  {w.text}
                </span>
              );
            })}
          </div>
        </div>

        <div className="mt-1.5 flex items-center gap-1.5 border-t border-dashed border-border pt-1.5 text-[9.5px] text-muted-foreground">
          <span>Quantity, rate ask, deadline</span>
          <span
            className={cn(
              "ml-auto rounded-full px-1.5 py-0.5 font-medium transition-colors duration-300",
              done ? "bg-success-soft-bg text-success-ink" : "bg-danger-soft-bg text-danger-ink",
            )}
          >
            {done ? "3 of 3 kept" : "1 of 3 kept"}
          </span>
        </div>
      </div>
    </div>
  );
}
