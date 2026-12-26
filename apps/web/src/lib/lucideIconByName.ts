// Import lazily: one chunk avoids per-icon dynamic imports emitting thousands of chunks.
import * as Hugeicons from "@hugeicons-pro/core-stroke-rounded";
import type { IconSvgElement } from "@hugeicons/react";
import { createHugeicon, type AppIcon } from "./icons";

const hugeiconsExports: Record<string, unknown> = Hugeicons;

const LEGACY_ICON_ALIASES: Record<string, string> = {
  "alert-triangle": "TriangleAlertIcon",
  "arrow-down": "ArrowDown02Icon",
  "arrow-left": "ArrowLeft02Icon",
  "arrow-right": "ArrowRight02Icon",
  "arrow-up": "ArrowUp02Icon",
  "chart-pie": "PieChart01Icon",
  "circle-alert": "AlertCircleIcon",
  "circle-help": "HelpCircleIcon",
  "circle-stop": "StopCircleIcon",
  "clock-3": "Clock01Icon",
  "code-2": "CodeIcon",
  "columns-2": "Layout2ColumnIcon",
  "file-code-2": "FileCodeIcon",
  "file-json": "FileBracesIcon",
  "gamepad-2": "Gamepad01Icon",
  "globe-2": "Globe02Icon",
  "layers-3": "Layers01Icon",
  "link-2": "Link02Icon",
  "settings-2": "Settings02Icon",
  "trash-2": "Delete02Icon",
  "x-circle": "CircleXIcon",
};

function isIconSvgElement(value: unknown): value is IconSvgElement {
  return Array.isArray(value);
}

function toPascalName(name: string): string {
  return name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

function toKebabName(exportName: string): string {
  const base = exportName.endsWith("Icon") ? exportName.slice(0, -4) : exportName;
  return (base.match(/[A-Z][a-z]*|[0-9]+[a-z]*/g) ?? []).join("-").toLowerCase();
}

export const lucideIconNames: ReadonlyArray<string> = Object.entries(hugeiconsExports)
  .filter(([key, value]) => key.endsWith("Icon") && isIconSvgElement(value))
  .map(([key]) => toKebabName(key));

function resolveHugeiconData(name: string): { key: string; data: IconSvgElement } | undefined {
  const alias = LEGACY_ICON_ALIASES[name];
  if (alias) {
    const data = hugeiconsExports[alias];
    if (isIconSvgElement(data)) return { key: alias, data };
  }

  const pascal = toPascalName(name);
  const candidates = [`${pascal}Icon`, `${pascal}01Icon`, `${pascal}02Icon`];
  const stripped = name.replace(/-\d+$/, "");
  if (stripped !== name) {
    const strippedPascal = toPascalName(stripped);
    candidates.push(`${strippedPascal}Icon`, `${strippedPascal}01Icon`, `${strippedPascal}02Icon`);
  }

  for (const key of candidates) {
    const data = hugeiconsExports[key];
    if (isIconSvgElement(data)) return { key, data };
  }
  return undefined;
}

const componentCache = new Map<string, AppIcon>();

export function lucideIconByName(name: string): AppIcon | undefined {
  const resolved = resolveHugeiconData(name);
  if (!resolved) return undefined;
  let component = componentCache.get(resolved.key);
  if (!component) {
    component = createHugeicon(resolved.data, resolved.key);
    componentCache.set(resolved.key, component);
  }
  return component;
}
