import type { WorkEntryIconName } from "@t3tools/client-runtime/work-log/entry-icon";
import { cn } from "~/lib/utils";

export type AgentActivityKind =
  | "thinking"
  | "searching"
  | "reading"
  | "writing"
  | "running"
  | "browsing"
  | "delegating"
  | "compacting"
  | "asking"
  | "failed";

/** Maps a work-log icon name to a semantic pixel-matrix activity kind. */
export function resolveAgentActivityKind(
  iconName: WorkEntryIconName | undefined,
  options?: { readonly failed?: boolean | undefined; readonly compacting?: boolean | undefined },
): AgentActivityKind {
  if (options?.failed) return "failed";
  if (options?.compacting) return "compacting";
  switch (iconName) {
    case "search":
      return "searching";
    case "eye":
      return "reading";
    case "square-pen":
    case "code":
    case "hammer":
      return "writing";
    case "terminal":
    case "wrench":
    case "zap":
      return "running";
    case "globe":
    case "browser":
    case "computer":
    case "device":
      return "browsing";
    case "bot":
    case "t3-code":
    case "pull-request":
      return "delegating";
    case "message-circle":
    case "circle-alert":
      return "asking";
    case "x":
      return "failed";
    case "brain":
    case "check":
    case "list-todo":
    case undefined:
      return "thinking";
  }
}

interface MatrixCell {
  readonly x: number;
  readonly y: number;
  readonly delay?: string;
  readonly dim?: boolean;
}

const MATRIX_CELLS: Record<AgentActivityKind, ReadonlyArray<MatrixCell>> = {
  // Morphing 5x5 diamond/cross cluster
  thinking: [
    { x: 2, y: 0, delay: "0ms" },
    { x: 1, y: 1, delay: "120ms" },
    { x: 3, y: 1, delay: "240ms" },
    { x: 0, y: 2, delay: "360ms" },
    { x: 2, y: 2, delay: "60ms" },
    { x: 4, y: 2, delay: "180ms" },
    { x: 1, y: 3, delay: "300ms" },
    { x: 3, y: 3, delay: "420ms" },
    { x: 2, y: 4, delay: "240ms" },
  ],
  // Scanning magnifying sweep
  searching: [
    { x: 1, y: 0, delay: "0ms" },
    { x: 2, y: 0, delay: "90ms" },
    { x: 0, y: 1, delay: "180ms" },
    { x: 3, y: 1, delay: "270ms" },
    { x: 0, y: 2, delay: "360ms" },
    { x: 3, y: 2, delay: "180ms" },
    { x: 1, y: 3, delay: "270ms" },
    { x: 2, y: 3, delay: "360ms" },
    { x: 3, y: 3, delay: "450ms" },
    { x: 4, y: 4, delay: "540ms" },
  ],
  // Left-to-right reading scan lines
  reading: [
    { x: 0, y: 0, delay: "0ms" },
    { x: 1, y: 0, delay: "70ms" },
    { x: 2, y: 0, delay: "140ms" },
    { x: 3, y: 0, delay: "210ms" },
    { x: 0, y: 2, delay: "280ms" },
    { x: 1, y: 2, delay: "350ms" },
    { x: 2, y: 2, delay: "420ms" },
    { x: 4, y: 2, delay: "490ms" },
    { x: 0, y: 4, delay: "560ms" },
    { x: 1, y: 4, delay: "630ms" },
    { x: 2, y: 4, delay: "700ms" },
  ],
  // Staggered horizontal code/prose lines being written
  writing: [
    { x: 0, y: 0, delay: "0ms" },
    { x: 1, y: 0, delay: "80ms" },
    { x: 2, y: 0, delay: "160ms" },
    { x: 3, y: 0, delay: "240ms" },
    { x: 4, y: 0, delay: "320ms" },
    { x: 0, y: 2, delay: "200ms" },
    { x: 1, y: 2, delay: "280ms" },
    { x: 2, y: 2, delay: "360ms" },
    { x: 0, y: 4, delay: "400ms" },
    { x: 1, y: 4, delay: "480ms" },
    { x: 2, y: 4, delay: "560ms" },
    { x: 3, y: 4, delay: "640ms" },
  ],
  // Terminal prompt chevron + blinking cursor bar
  running: [
    { x: 0, y: 0, dim: true },
    { x: 1, y: 1, dim: true },
    { x: 2, y: 2, delay: "0ms" },
    { x: 1, y: 3, dim: true },
    { x: 0, y: 4, dim: true },
    { x: 3, y: 4, delay: "180ms" },
    { x: 4, y: 4, delay: "360ms" },
  ],
  // Orbiting 5x5 web ring
  browsing: [
    { x: 1, y: 0, delay: "0ms" },
    { x: 2, y: 0, delay: "80ms" },
    { x: 3, y: 0, delay: "160ms" },
    { x: 4, y: 1, delay: "240ms" },
    { x: 4, y: 2, delay: "320ms" },
    { x: 4, y: 3, delay: "400ms" },
    { x: 3, y: 4, delay: "480ms" },
    { x: 2, y: 4, delay: "560ms" },
    { x: 1, y: 4, delay: "640ms" },
    { x: 0, y: 3, delay: "720ms" },
    { x: 0, y: 2, delay: "800ms" },
    { x: 0, y: 1, delay: "880ms" },
    { x: 2, y: 2, dim: true },
  ],
  // Branching parallel multi-agent nodes
  delegating: [
    { x: 2, y: 0, delay: "0ms" },
    { x: 1, y: 1, delay: "140ms" },
    { x: 3, y: 1, delay: "140ms" },
    { x: 0, y: 2, delay: "280ms" },
    { x: 2, y: 2, delay: "280ms" },
    { x: 4, y: 2, delay: "280ms" },
    { x: 1, y: 3, delay: "420ms" },
    { x: 3, y: 3, delay: "420ms" },
    { x: 0, y: 4, delay: "560ms" },
    { x: 4, y: 4, delay: "560ms" },
  ],
  // Converging compaction blocks
  compacting: [
    { x: 0, y: 0, delay: "0ms" },
    { x: 4, y: 0, delay: "0ms" },
    { x: 1, y: 1, delay: "180ms" },
    { x: 3, y: 1, delay: "180ms" },
    { x: 2, y: 2, delay: "360ms" },
    { x: 1, y: 3, delay: "180ms" },
    { x: 3, y: 3, delay: "180ms" },
    { x: 0, y: 4, delay: "0ms" },
    { x: 4, y: 4, delay: "0ms" },
  ],
  // Question mark matrix
  asking: [
    { x: 1, y: 0, delay: "0ms" },
    { x: 2, y: 0, delay: "80ms" },
    { x: 3, y: 0, delay: "160ms" },
    { x: 3, y: 1, delay: "240ms" },
    { x: 2, y: 2, delay: "320ms" },
    { x: 2, y: 4, delay: "480ms" },
  ],
  // Crisp static X
  failed: [
    { x: 0, y: 0 },
    { x: 4, y: 0 },
    { x: 1, y: 1 },
    { x: 3, y: 1 },
    { x: 2, y: 2 },
    { x: 1, y: 3 },
    { x: 3, y: 3 },
    { x: 0, y: 4 },
    { x: 4, y: 4 },
  ],
};

/**
 * Semantic 5x5 pixel-matrix activity glyph. Only animates when `active` is true, and respects
 * `--visible-animation-state` (paused offscreen) and `prefers-reduced-motion`.
 */
export function AgentActivityGlyph({
  kind,
  active = true,
  className,
}: {
  readonly kind: AgentActivityKind;
  readonly active?: boolean;
  readonly className?: string;
}) {
  const cells = MATRIX_CELLS[kind];
  const animate = active && kind !== "failed";
  return (
    <svg
      viewBox="0 0 15 15"
      fill="currentColor"
      aria-hidden="true"
      data-activity-glyph={kind}
      data-active={animate ? "true" : undefined}
      className={cn("size-3.5 shrink-0", className)}
    >
      {cells.map((cell) => (
        <rect
          key={`${cell.x}-${cell.y}`}
          x={cell.x * 3 + 0.35}
          y={cell.y * 3 + 0.35}
          width={2.3}
          height={2.3}
          rx={0.55}
          className={cn(animate && !cell.dim && "agent-matrix-cell", cell.dim && "opacity-45")}
          style={animate && cell.delay ? { animationDelay: cell.delay } : undefined}
        />
      ))}
    </svg>
  );
}
