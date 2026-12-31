import { useGT } from "gt-react";
import { memo } from "react";
import { useFormattingLocale } from "~/i18n/I18nProvider";
import { cn } from "~/lib/utils";

let compactFormat: { locale: string | undefined; format: Intl.NumberFormat } | undefined;
function compactDiffFormat(locale: string | undefined): Intl.NumberFormat {
  if (compactFormat === undefined || compactFormat.locale !== locale) {
    compactFormat = { locale, format: new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }) };
  }
  return compactFormat.format;
}

function formatCompactDiffCount(value: number, decimal: Intl.NumberFormat): string {
  if (value < 1000) return decimal.format(value);
  if (value < 999_500) {
    const k = value / 1000;
    return `${decimal.format(k < 10 ? Math.round(value / 100) / 10 : Math.round(k))}k`;
  }
  if (value < 999_500_000) {
    const m = value / 1_000_000;
    return `${decimal.format(m < 10 ? Math.round(value / 100_000) / 10 : Math.round(m))}m`;
  }
  const b = value / 1_000_000_000;
  return `${decimal.format(b < 10 ? Math.round(value / 100_000_000) / 10 : Math.round(b))}b`;
}

/** Keep four-digit totals exact while leaving room for the label beside them. */
export function useDiffTotalFormat(): (count: number) => string {
  const decimal = compactDiffFormat(useFormattingLocale());
  return (count) =>
    count < 10_000 ? decimal.format(count) : formatCompactDiffCount(count, decimal);
}

const DIFF_BLOCK_COUNT = 5;

/** Five-block visual proportion bar for diff stats (Philip Pitus checkpoints / PR pill pattern). */
export function DiffStatBlocks({
  additions,
  deletions,
  className,
}: {
  readonly additions: number;
  readonly deletions: number;
  readonly className?: string;
}) {
  const total = additions + deletions;
  if (total <= 0) return null;
  let addBlocks = Math.round((additions / total) * DIFF_BLOCK_COUNT);
  let delBlocks = Math.round((deletions / total) * DIFF_BLOCK_COUNT);
  if (additions > 0 && addBlocks === 0) addBlocks = 1;
  if (deletions > 0 && delBlocks === 0) delBlocks = 1;
  while (addBlocks + delBlocks > DIFF_BLOCK_COUNT) {
    if (addBlocks >= delBlocks) addBlocks -= 1;
    else delBlocks -= 1;
  }
  const neutralBlocks = Math.max(0, DIFF_BLOCK_COUNT - addBlocks - delBlocks);
  return (
    <span aria-hidden="true" className={cn("inline-flex shrink-0 items-center gap-0.5", className)}>
      {Array.from({ length: addBlocks }, (_, index) => (
        <span key={`add-${index}`} className="size-1.5 rounded-xs bg-diff-addition-foreground/85" />
      ))}
      {Array.from({ length: delBlocks }, (_, index) => (
        <span key={`del-${index}`} className="size-1.5 rounded-xs bg-diff-deletion-foreground/85" />
      ))}
      {Array.from({ length: neutralBlocks }, (_, index) => (
        <span key={`neutral-${index}`} className="size-1.5 rounded-xs bg-muted-foreground/25" />
      ))}
    </span>
  );
}

export const DiffStatLabel = memo(function DiffStatLabel(props: {
  additions: number;
  deletions: number;
  className?: string;
  layout?: "aligned" | "inline";
  showBlocks?: boolean;
}) {
  const { additions, deletions, className, layout = "aligned", showBlocks = false } = props;
  const gt = useGT();
  const decimal = compactDiffFormat(useFormattingLocale());
  return (
    <span
      role="group"
      aria-label={gt`${{ additions }} additions, ${{ deletions }} deletions`}
      className={cn(
        layout === "inline"
          ? "inline-flex items-center gap-1 tabular-nums align-middle"
          : "inline-grid grid-cols-[4ch_4ch] gap-2 text-right tabular-nums align-middle",
        className,
      )}
    >
      <span aria-hidden="true" className="font-mono text-diff-addition-foreground">
        +{formatCompactDiffCount(additions, decimal)}
      </span>
      <span aria-hidden="true" className="font-mono text-diff-deletion-foreground">
        -{formatCompactDiffCount(deletions, decimal)}
      </span>
      {showBlocks ? <DiffStatBlocks additions={additions} deletions={deletions} /> : null}
    </span>
  );
});
