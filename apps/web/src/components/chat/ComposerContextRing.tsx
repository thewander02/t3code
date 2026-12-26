import type { ContextWindowSnapshot } from "@t3tools/client-runtime/state/context-window";
import { useGT } from "gt-react";
import { useFormattingLocale } from "~/i18n/I18nProvider";
import { formatContextWindowTokens } from "~/lib/contextWindow";
import { cn } from "~/lib/utils";
import { SharedTooltipTrigger } from "../ui/shared-tooltip";

const RING_RADIUS = 5.25;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

/**
 * Compact circular context-window meter for the composer status strip (BoardUI pattern).
 */
export function ComposerContextRing({
  usage,
  className,
}: {
  readonly usage: ContextWindowSnapshot;
  readonly className?: string;
}) {
  const gt = useGT();
  const locale = useFormattingLocale();
  const maxTokens = usage.maxTokens != null && usage.maxTokens > 0 ? usage.maxTokens : null;
  const percent =
    maxTokens !== null && usage.usedPercentage !== null
      ? Math.round(Math.max(0, Math.min(100, usage.usedPercentage)))
      : null;
  if (percent === null || maxTokens === null) return null;

  const tone = percent >= 90 ? "error" : percent >= 80 ? "warning" : "default";
  const dashOffset = RING_CIRCUMFERENCE * (1 - percent / 100);
  const usedFormatted = formatContextWindowTokens(usage.usedTokens, locale);
  const maxFormatted = formatContextWindowTokens(maxTokens, locale);

  return (
    <SharedTooltipTrigger
      render={
        <span
          data-composer-context-ring
          data-composer-context-control
          tabIndex={0}
          className={cn(
            "inline-flex h-6 shrink-0 cursor-default items-center gap-1.5 rounded-full px-2 text-2xs font-medium tabular-nums transition-colors hover:bg-accent/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
            tone === "error"
              ? "text-error-foreground"
              : tone === "warning"
                ? "text-warning-foreground"
                : "text-muted-foreground hover:text-foreground",
            className,
          )}
          aria-label={gt`Context window: ${{ percent }}% (${{ used: usedFormatted }} of ${{ max: maxFormatted }} tokens)`}
        />
      }
      label={
        <span className="flex flex-col gap-0.5 tabular-nums">
          <span className="font-medium text-foreground">
            {gt`Context window · ${{ percent }}%`}
          </span>
          <span className="text-muted-foreground">
            {gt`${{ used: usedFormatted }} / ${{ max: maxFormatted }} tokens`}
          </span>
        </span>
      }
    >
      <svg
        width={14}
        height={14}
        viewBox="0 0 14 14"
        fill="none"
        aria-hidden="true"
        className="-rotate-90 shrink-0"
      >
        <circle
          cx={7}
          cy={7}
          r={RING_RADIUS}
          stroke="currentColor"
          strokeWidth={1.6}
          className="opacity-20"
        />
        <circle
          cx={7}
          cy={7}
          r={RING_RADIUS}
          stroke="currentColor"
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeDasharray={RING_CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
          className={cn(
            "transition-[stroke-dashoffset] duration-300 ease-standard motion-reduce:transition-none",
            tone === "error"
              ? "text-error"
              : tone === "warning"
                ? "text-warning"
                : "text-foreground/75",
          )}
        />
      </svg>
      <span>{percent}%</span>
    </SharedTooltipTrigger>
  );
}
