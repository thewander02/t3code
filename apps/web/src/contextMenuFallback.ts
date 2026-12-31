import AlarmClockOffIcon from "@hugeicons-pro/core-stroke-rounded/AlarmClockOffIcon";
import Archive01Icon from "@hugeicons-pro/core-stroke-rounded/Archive01Icon";
import ArrowDown02Icon from "@hugeicons-pro/core-stroke-rounded/ArrowDown02Icon";
import ArrowLeft02Icon from "@hugeicons-pro/core-stroke-rounded/ArrowLeft02Icon";
import ArrowLeftRightIcon from "@hugeicons-pro/core-stroke-rounded/ArrowLeftRightIcon";
import ArrowRight01Icon from "@hugeicons-pro/core-stroke-rounded/ArrowRight01Icon";
import ArrowRight02Icon from "@hugeicons-pro/core-stroke-rounded/ArrowRight02Icon";
import ArrowTurnBackwardIcon from "@hugeicons-pro/core-stroke-rounded/ArrowTurnBackwardIcon";
import AtIcon from "@hugeicons-pro/core-stroke-rounded/AtIcon";
import BubbleChatAddIcon from "@hugeicons-pro/core-stroke-rounded/BubbleChatAddIcon";
import BubbleChatIcon from "@hugeicons-pro/core-stroke-rounded/BubbleChatIcon";
import Cancel01Icon from "@hugeicons-pro/core-stroke-rounded/Cancel01Icon";
import CancelCircleIcon from "@hugeicons-pro/core-stroke-rounded/CancelCircleIcon";
import CheckmarkCircle02Icon from "@hugeicons-pro/core-stroke-rounded/CheckmarkCircle02Icon";
import ClipboardIcon from "@hugeicons-pro/core-stroke-rounded/ClipboardIcon";
import Clock01Icon from "@hugeicons-pro/core-stroke-rounded/Clock01Icon";
import ComputerArrowUpIcon from "@hugeicons-pro/core-stroke-rounded/ComputerArrowUpIcon";
import Copy01Icon from "@hugeicons-pro/core-stroke-rounded/Copy01Icon";
import Delete02Icon from "@hugeicons-pro/core-stroke-rounded/Delete02Icon";
import Download01Icon from "@hugeicons-pro/core-stroke-rounded/Download01Icon";
import EyeIcon from "@hugeicons-pro/core-stroke-rounded/EyeIcon";
import File02Icon from "@hugeicons-pro/core-stroke-rounded/File02Icon";
import Folder01Icon from "@hugeicons-pro/core-stroke-rounded/Folder01Icon";
import FolderAddIcon from "@hugeicons-pro/core-stroke-rounded/FolderAddIcon";
import FolderOpenIcon from "@hugeicons-pro/core-stroke-rounded/FolderOpenIcon";
import FolderTransferIcon from "@hugeicons-pro/core-stroke-rounded/FolderTransferIcon";
import FolderTreeIcon from "@hugeicons-pro/core-stroke-rounded/FolderTreeIcon";
import GitBranchIcon from "@hugeicons-pro/core-stroke-rounded/GitBranchIcon";
import GitCompareIcon from "@hugeicons-pro/core-stroke-rounded/GitCompareIcon";
import Globe02Icon from "@hugeicons-pro/core-stroke-rounded/Globe02Icon";
import HashtagIcon from "@hugeicons-pro/core-stroke-rounded/HashtagIcon";
import Image01Icon from "@hugeicons-pro/core-stroke-rounded/Image01Icon";
import Layers01Icon from "@hugeicons-pro/core-stroke-rounded/Layers01Icon";
import LeftToRightListBulletIcon from "@hugeicons-pro/core-stroke-rounded/LeftToRightListBulletIcon";
import Link04Icon from "@hugeicons-pro/core-stroke-rounded/Link04Icon";
import LinkSquare02Icon from "@hugeicons-pro/core-stroke-rounded/LinkSquare02Icon";
import MailOpenIcon from "@hugeicons-pro/core-stroke-rounded/MailOpenIcon";
import PanelLeftIcon from "@hugeicons-pro/core-stroke-rounded/PanelLeftIcon";
import PencilEdit01Icon from "@hugeicons-pro/core-stroke-rounded/PencilEdit01Icon";
import PinIcon from "@hugeicons-pro/core-stroke-rounded/PinIcon";
import PinOffIcon from "@hugeicons-pro/core-stroke-rounded/PinOffIcon";
import PlusSignIcon from "@hugeicons-pro/core-stroke-rounded/PlusSignIcon";
import RefreshIcon from "@hugeicons-pro/core-stroke-rounded/RefreshIcon";
import Scissor01Icon from "@hugeicons-pro/core-stroke-rounded/Scissor01Icon";
import SearchList01Icon from "@hugeicons-pro/core-stroke-rounded/SearchList01Icon";
import Select01Icon from "@hugeicons-pro/core-stroke-rounded/Select01Icon";
import Settings01Icon from "@hugeicons-pro/core-stroke-rounded/Settings01Icon";
import ShipWheelIcon from "@hugeicons-pro/core-stroke-rounded/ShipWheelIcon";
import SquareArrowDownLeftIcon from "@hugeicons-pro/core-stroke-rounded/SquareArrowDownLeftIcon";
import SquareArrowUpRightIcon from "@hugeicons-pro/core-stroke-rounded/SquareArrowUpRightIcon";
import Tick02Icon from "@hugeicons-pro/core-stroke-rounded/Tick02Icon";
import Timer01Icon from "@hugeicons-pro/core-stroke-rounded/Timer01Icon";
import UngroupIcon from "@hugeicons-pro/core-stroke-rounded/UngroupIcon";
import Unlink04Icon from "@hugeicons-pro/core-stroke-rounded/Unlink04Icon";
import UserAdd01Icon from "@hugeicons-pro/core-stroke-rounded/UserAdd01Icon";
import VolumeHighIcon from "@hugeicons-pro/core-stroke-rounded/VolumeHighIcon";
import VolumeOffIcon from "@hugeicons-pro/core-stroke-rounded/VolumeOffIcon";
import type { ContextMenuItem, ContextMenuSource } from "@t3tools/contracts/ipc";
import { type M, mSource, msg } from "gt-react";

import { watchBack } from "./components/ui/open-popups";
import { trackSafePolygon, type SafePolygonSide } from "./lib/safePolygon";
import { windowControlsOverlayHeight } from "./lib/windowControlsOverlay";
import { lastInputThreadPopout, onInputWindowChange } from "./threadPopoutStore";

const SVG_NS = "http://www.w3.org/2000/svg";

type HugeiconSvgData = ReadonlyArray<
  readonly [string, Record<string, string | number | undefined>]
>;

const HUGEICON_BY_NAME: Record<string, HugeiconSvgData> = {
  "alarm-clock-off": AlarmClockOffIcon,
  archive: Archive01Icon,
  "arrow-down": ArrowDown02Icon,
  "arrow-left": ArrowLeft02Icon,
  "arrow-right": ArrowRight02Icon,
  "arrow-right-left": ArrowLeftRightIcon,
  "at-sign": AtIcon,
  check: Tick02Icon,
  "chevron-right": ArrowRight01Icon,
  "circle-check": CheckmarkCircle02Icon,
  clipboard: ClipboardIcon,
  clock: Clock01Icon,
  copy: Copy01Icon,
  download: Download01Icon,
  "external-link": LinkSquare02Icon,
  eye: EyeIcon,
  "file-diff": GitCompareIcon,
  "file-text": File02Icon,
  folder: Folder01Icon,
  "folder-open": FolderOpenIcon,
  "folder-plus": FolderAddIcon,
  "folder-transfer": FolderTransferIcon,
  "folder-tree": FolderTreeIcon,
  "git-branch": GitBranchIcon,
  globe: Globe02Icon,
  hash: HashtagIcon,
  image: Image01Icon,
  layers: Layers01Icon,
  link: Link04Icon,
  "list-tree": LeftToRightListBulletIcon,
  "mail-open": MailOpenIcon,
  "message-square": BubbleChatIcon,
  "message-square-plus": BubbleChatAddIcon,
  "monitor-up": ComputerArrowUpIcon,
  "panel-left": PanelLeftIcon,
  pencil: PencilEdit01Icon,
  pin: PinIcon,
  "pin-off": PinOffIcon,
  plus: PlusSignIcon,
  "refresh-cw": RefreshIcon,
  scissors: Scissor01Icon,
  "select-all": Select01Icon,
  settings: Settings01Icon,
  "ship-wheel": ShipWheelIcon,
  "square-arrow-down-left": SquareArrowDownLeftIcon,
  "square-arrow-out-up-right": SquareArrowUpRightIcon,
  "text-search": SearchList01Icon,
  timer: Timer01Icon,
  trash: Delete02Icon,
  undo: ArrowTurnBackwardIcon,
  ungroup: UngroupIcon,
  unlink: Unlink04Icon,
  "user-plus": UserAdd01Icon,
  "volume-2": VolumeHighIcon,
  "volume-x": VolumeOffIcon,
  x: Cancel01Icon,
  "x-circle": CancelCircleIcon,
};

function createIconElement(name: string, tone: "neutral" | "destructive"): SVGSVGElement | null {
  const nodes = HUGEICON_BY_NAME[name];
  if (!nodes || typeof document.createElementNS !== "function") {
    return null;
  }
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("xmlns", SVG_NS);
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.5");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute(
    "class",
    tone === "destructive"
      ? "size-4 shrink-0 sm:size-3.5"
      : "size-4 shrink-0 text-muted-foreground sm:size-3.5",
  );
  for (const [tag, attrs] of nodes) {
    const child = document.createElementNS(SVG_NS, tag);
    for (const [rawKey, value] of Object.entries(attrs)) {
      if (rawKey === "key" || value === undefined) continue;
      const attrName = rawKey.replace(/[A-Z]/g, (match) => `-${match.toLowerCase()}`);
      child.setAttribute(attrName, String(value));
    }
    svg.appendChild(child);
  }
  return svg;
}

function clampMenuPosition(
  menu: HTMLDivElement,
  preferredLeft: number,
  preferredTop: number,
  view: Window,
) {
  const rect = menu.getBoundingClientRect();
  const left = Math.min(Math.max(4, preferredLeft), Math.max(4, view.innerWidth - rect.width - 4));
  // Windows and Linux draw the window buttons over the page, whatever the menu's z-index.
  const minTop = windowControlsOverlayHeight(view) + 4;
  const top = Math.min(
    Math.max(minTop, preferredTop),
    Math.max(minTop, view.innerHeight - rect.height - 4),
  );
  menu.style.left = `${left}px`;
  menu.style.top = `${top}px`;
}

function isNodeWithinMenuStack(target: EventTarget | null, menuStack: readonly HTMLDivElement[]) {
  // Not `instanceof Node`: a thread pop-out's own nodes belong to its window.
  if (typeof Node !== "undefined" && target !== null && "nodeType" in target) {
    return menuStack.some((menu) => menu.contains(target as Node));
  }
  if (!target || typeof target !== "object") {
    return false;
  }

  let current: unknown = target;
  while (current && typeof current === "object") {
    if (menuStack.includes(current as HTMLDivElement)) {
      return true;
    }
    current = (current as { parent?: unknown }).parent;
  }
  return false;
}

function resolveSubmenuSide(trigger: HTMLElement, submenu: HTMLElement): SafePolygonSide {
  const triggerRect = trigger.getBoundingClientRect();
  const submenuRect = submenu.getBoundingClientRect();
  return submenuRect.left + submenuRect.width / 2 < triggerRect.left + triggerRect.width / 2
    ? "left"
    : "right";
}

interface SubmenuSafePolygon {
  readonly trigger: HTMLButtonElement;
  pendingAction: (() => void) | null;
  stop: () => void;
}

let activeContextMenuDismiss: ((restoreFocus?: boolean) => void) | null = null;

export function isContextMenuOpen(): boolean {
  return activeContextMenuDismiss !== null;
}

export function dismissContextMenu(restoreFocus = true): void {
  activeContextMenuDismiss?.(restoreFocus);
  activeContextMenuDismiss = null;
}

export function showContextMenuFallback<T extends string>(
  items: readonly ContextMenuItem<T>[],
  position?: { x: number; y: number },
  source?: ContextMenuSource,
  m: M = mSource,
  minWidth?: number,
): Promise<T | null> {
  dismissContextMenu();
  return new Promise<T | null>((resolve) => {
    // A thread pop-out's chat runs in this page, so the globals name the main window.
    const popout = lastInputThreadPopout();
    const view = popout?.window ?? window;
    const ownerDocument = popout?.window.document ?? document;
    let focusedElement = ownerDocument.activeElement;
    while (focusedElement?.shadowRoot?.activeElement) {
      focusedElement = focusedElement.shadowRoot.activeElement;
    }
    // Not `instanceof HTMLElement`: markup parsed in a pop-out belongs to its window.
    const previouslyFocusedElement =
      focusedElement !== null && "focus" in focusedElement ? (focusedElement as HTMLElement) : null;
    // The button that opened this menu reports it open and names it, like the app's other menus.
    const menuButton =
      previouslyFocusedElement?.getAttribute("aria-haspopup") === "menu"
        ? previouslyFocusedElement
        : null;
    const menuStack: HTMLDivElement[] = [];
    const submenuTriggerStack: Array<HTMLButtonElement | undefined> = [];
    const backWatchStack: Array<() => void> = [];
    const safePolygonByLevel: Array<SubmenuSafePolygon | undefined> = [];
    let isDisposed = false;
    let canDismissFromPointer = false;

    const stopSafePolygonFromLevel = (minLevel: number) => {
      for (let index = minLevel; index < safePolygonByLevel.length; index += 1) {
        const guard = safePolygonByLevel[index];
        if (!guard) continue;
        safePolygonByLevel[index] = undefined;
        guard.stop();
      }
      safePolygonByLevel.length = Math.min(safePolygonByLevel.length, minLevel);
    };

    const dismiss = (restoreFocus = true) => cleanup(null, restoreFocus);

    const cleanup = (result: T | null, restoreFocus = true) => {
      if (isDisposed) {
        return;
      }
      isDisposed = true;
      for (const stopWatchingBack of backWatchStack) stopWatchingBack();
      stopSafePolygonFromLevel(0);
      if (activeContextMenuDismiss === dismiss) {
        activeContextMenuDismiss = null;
      }
      ownerDocument.removeEventListener("keydown", onKeyDown, true);
      ownerDocument.removeEventListener("pointerdown", onPointerDown, true);
      ownerDocument.removeEventListener("contextmenu", onContextMenu, true);
      ownerDocument.removeEventListener("focusin", onFocusIn);
      view.removeEventListener("blur", onWindowBlur);
      stopWatchingInputWindow();
      menuButton?.setAttribute("aria-expanded", "false");
      const shouldRestoreFocus =
        restoreFocus && isNodeWithinMenuStack(ownerDocument.activeElement, menuStack);
      for (const menu of menuStack) {
        menu.remove();
      }
      if (shouldRestoreFocus && previouslyFocusedElement?.isConnected) {
        previouslyFocusedElement.focus({ preventScroll: true });
      }
      resolve(result);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.isComposing ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey
      )
        return;
      const level = menuStack.findIndex((menu) =>
        isNodeWithinMenuStack(ownerDocument.activeElement, [menu]),
      );
      if (level < 0) return;
      const menu = menuStack[level]!;
      const buttons = [...menu.querySelectorAll<HTMLButtonElement>("button")].filter(
        (button) => !button.disabled,
      );
      const index = buttons.indexOf(ownerDocument.activeElement as HTMLButtonElement);
      let target: HTMLButtonElement | undefined;
      switch (event.key) {
        case "ArrowDown":
          target = buttons[(index + 1) % buttons.length];
          break;
        case "ArrowUp":
          target =
            buttons[(index < 0 ? buttons.length - 1 : index - 1 + buttons.length) % buttons.length];
          break;
        case "Home":
          target = buttons[0];
          break;
        case "End":
          target = buttons.at(-1);
          break;
        case "ArrowRight":
          if (buttons[index]?.getAttribute("aria-haspopup") !== "menu") return;
          buttons[index]?.click();
          break;
        case " ":
        case "Enter":
          // Keyboard activation must not depend on the opening pointer gesture's frame.
          canDismissFromPointer = true;
          buttons[index]?.click();
          break;
        case "ArrowLeft":
          if (level === 0) return;
        // Fall through to cancel this submenu only.
        case "Escape":
          closeMenu(level);
          break;
        case "Tab":
          // Tab closes the menu and continues from the element that opened it.
          cleanup(null);
          return;
        default:
          return;
      }
      stopSafePolygonFromLevel(0);
      event.preventDefault();
      event.stopPropagation();
      if (target && target !== submenuTriggerStack[level + 1]) closeMenusFromLevel(level + 1);
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ block: "nearest" });
    };

    const onFocusIn = (event: FocusEvent) => {
      if (!isNodeWithinMenuStack(event.target, menuStack)) cleanup(null, false);
    };
    const onWindowBlur = () => cleanup(null, false);

    const onPointerDown = (event: PointerEvent) => {
      if (!canDismissFromPointer || isNodeWithinMenuStack(event.target, menuStack)) {
        return;
      }
      cleanup(null);
    };

    const onContextMenu = (event: MouseEvent) => {
      if (isNodeWithinMenuStack(event.target, menuStack)) {
        // Windows sends this when the Applications key that opened the menu is released.
        event.preventDefault();
        return;
      }
      if (!canDismissFromPointer) return;
      event.preventDefault();
      cleanup(null);
    };

    const closeMenusFromLevel = (level: number) => {
      stopSafePolygonFromLevel(Math.max(0, level - 1));
      if (
        level > 0 &&
        menuStack.length > level &&
        isNodeWithinMenuStack(ownerDocument.activeElement, menuStack.slice(level))
      ) {
        menuStack[level - 1]?.focus({ preventScroll: true });
      }
      while (menuStack.length > level) {
        submenuTriggerStack.pop()?.setAttribute("aria-expanded", "false");
        backWatchStack.pop()?.();
        menuStack.pop()?.remove();
      }
    };

    const closeMenu = (level: number) => {
      const parent = submenuTriggerStack[level];
      if (parent) {
        parent.focus({ preventScroll: true });
        closeMenusFromLevel(level);
      } else cleanup(null);
    };

    const openMenu = (
      entries: readonly ContextMenuItem<T>[],
      preferredLeft: number,
      preferredTop: number,
      level: number,
      parentTrigger?: HTMLButtonElement,
    ) => {
      closeMenusFromLevel(level);

      const menu = document.createElement("div");
      menu.className =
        "dropdown-glass fixed z-[10000] min-w-44 max-w-sm overflow-hidden rounded-3xl bg-clip-padding text-popover-foreground outline-none [-webkit-app-region:no-drag]";
      menu.style.cssText =
        "position:fixed;z-index:10000;min-width:11rem;max-width:min(24rem, calc(100vw - 0.5rem));overflow:hidden;border-radius:var(--radius-3xl);background-clip:padding-box;color:var(--contrast-popover-foreground);outline:none;pointer-events:auto;";
      if (level === 0 && minWidth !== undefined) {
        menu.style.minWidth = `min(${minWidth}px, calc(100vw - 0.5rem))`;
      }
      menu.style.left = `${preferredLeft}px`;
      menu.style.top = `${preferredTop}px`;
      menu.dataset.level = String(level);
      menu.dataset.contextMenu = "true";
      menu.setAttribute("role", "menu");
      menu.setAttribute(
        "aria-label",
        parentTrigger?.textContent ??
          menuButton?.getAttribute("aria-label") ??
          m(msg("Context menu")),
      );
      menu.tabIndex = -1;

      const inner = document.createElement("div");
      inner.className = "min-w-0 max-w-sm overflow-y-auto overflow-x-hidden p-1";
      inner.style.cssText =
        "max-height:calc(100vh - 0.5rem - var(--native-titlebar-height, 0px));min-width:0;max-width:24rem;overflow-x:hidden;overflow-y:auto;padding:0.25rem;";

      for (const item of entries) {
        if (item.separatorBefore === true && inner.children.length > 0) {
          const separator = document.createElement("div");
          separator.className = "mx-1.5 my-1 h-px bg-border/50";
          separator.style.cssText =
            "height:1px;margin:0.25rem 0.375rem;background:color-mix(in oklab, var(--contrast-border) 50%, transparent);";
          separator.dataset.contextMenuSeparator = "true";
          separator.setAttribute("role", "separator");
          inner.appendChild(separator);
        }

        if (item.header === true) {
          const header = document.createElement("div");
          header.className = "px-2.5 py-1.5 font-medium text-muted-foreground text-xs";
          header.style.cssText =
            "padding:0.375rem 0.625rem;font-size:0.75rem;font-weight:500;color:var(--contrast-muted-foreground);";
          header.textContent = item.label;
          inner.appendChild(header);
          continue;
        }

        const hasChildren = Array.isArray(item.children) && item.children.length > 0;
        const isLeafDestructive =
          !hasChildren && (item.destructive === true || item.id === ("delete" as T));

        const button = document.createElement("button");
        button.type = "button";
        const isDisabled = item.disabled === true;
        button.disabled = isDisabled;
        button.tabIndex = -1;
        button.setAttribute("role", "menuitem");
        button.setAttribute("aria-disabled", String(isDisabled));
        const rowBase =
          "flex w-full cursor-pointer select-none items-center gap-2 rounded-2xl px-2.5 py-1 text-left font-medium tracking-[-0.012em] outline-none transition-[background-color,color] duration-100 sm:min-h-[30px] sm:text-[13px] min-h-8 text-base forced-colors:focus:outline-2 forced-colors:focus:outline-solid forced-colors:focus:-outline-offset-2";
        button.className = isDisabled
          ? `${rowBase} pointer-events-none cursor-not-allowed text-muted-foreground opacity-50`
          : isLeafDestructive
            ? `${rowBase} text-destructive-foreground hover:bg-destructive/10 hover:text-destructive-foreground`
            : `${rowBase} text-foreground hover:bg-accent hover:text-accent-foreground`;
        button.style.cssText =
          "display:flex;width:100%;min-height:1.875rem;align-items:center;gap:0.5rem;border:0;border-radius:var(--radius-2xl);background:transparent;padding:0.25rem 0.625rem;color:var(--contrast-foreground);font-family:var(--font-sans,system-ui,sans-serif);font-size:0.8125rem;font-weight:500;letter-spacing:-0.012em;line-height:1.25rem;text-align:left;cursor:pointer;transition:background-color 100ms ease,color 100ms ease;";
        if (isLeafDestructive) {
          button.style.color = "var(--destructive-foreground)";
        }
        if (isDisabled) {
          button.style.color = "var(--contrast-muted-foreground)";
          button.style.opacity = "0.5";
          button.style.pointerEvents = "none";
          button.style.cursor = "not-allowed";
        }

        if (typeof item.checked === "boolean") {
          button.setAttribute("role", "menuitemradio");
          button.setAttribute("aria-checked", item.checked ? "true" : "false");
          const check = item.checked ? createIconElement("check", "neutral") : null;
          if (check) {
            button.appendChild(check);
          } else {
            const spacer = document.createElement("span");
            spacer.className = "size-4 shrink-0 sm:size-3.5";
            spacer.style.cssText =
              "display:inline-block;width:0.875rem;height:0.875rem;flex-shrink:0;";
            spacer.setAttribute("aria-hidden", "true");
            button.appendChild(spacer);
          }
        } else if (typeof item.iconImage === "string") {
          const image = document.createElement("img");
          image.src = item.iconImage;
          image.alt = "";
          image.className = "size-4 shrink-0 sm:size-3.5";
          button.appendChild(image);
        } else if (typeof item.icon === "string") {
          const icon = createIconElement(item.icon, isLeafDestructive ? "destructive" : "neutral");
          if (icon) {
            button.appendChild(icon);
          }
        }

        const label = document.createElement("span");
        label.className = "min-w-0 flex-1 truncate";
        label.textContent = item.label;
        button.appendChild(label);

        if (item.detail) {
          // The comma gives screen readers a pause between label and detail.
          button.setAttribute("aria-label", `${item.label}, ${item.detail}`);
          const detail = document.createElement("span");
          detail.className = "ms-auto shrink-0 ps-4 text-muted-foreground text-xs";
          detail.style.cssText =
            "margin-inline-start:auto;flex-shrink:0;padding-inline-start:1rem;color:var(--contrast-muted-foreground);font-size:0.75rem;";
          detail.textContent = item.detail;
          button.appendChild(detail);
        }

        if (hasChildren) {
          button.setAttribute("aria-haspopup", "menu");
          button.setAttribute("aria-expanded", "false");
          const chevron = createIconElement("chevron-right", "neutral");
          if (chevron) {
            chevron.setAttribute(
              "class",
              "-me-0.5 ms-auto size-4 shrink-0 text-muted-foreground opacity-75 sm:size-3.5",
            );
            chevron.setAttribute("aria-hidden", "true");
            chevron.dataset.contextMenuChevron = "true";
            button.appendChild(chevron);
          }
        }

        if (!isDisabled) {
          let isHovered = false;
          let isFocused = false;
          const updateHighlight = () => {
            const isHighlighted = isHovered || isFocused;
            button.style.background = isHighlighted
              ? isLeafDestructive
                ? "color-mix(in oklab, var(--destructive) 12%, transparent)"
                : "var(--accent)"
              : "transparent";
            button.style.color = isHighlighted
              ? isLeafDestructive
                ? "var(--destructive-foreground)"
                : "var(--contrast-accent-foreground)"
              : isLeafDestructive
                ? "var(--destructive-foreground)"
                : "var(--contrast-foreground)";
          };
          const openSubmenu = (focusFirstItem = false) => {
            if (submenuTriggerStack[level + 1] !== button || !menuStack[level + 1]) {
              const rect = button.getBoundingClientRect();
              const nextLeft = rect.right + 4;
              const nextTop = rect.top;
              openMenu(item.children!, nextLeft, nextTop, level + 1, button);
              button.setAttribute("aria-expanded", "true");
            }

            const childMenu = menuStack[level + 1];
            if (!childMenu) {
              return;
            }
            if (focusFirstItem) {
              [...childMenu.querySelectorAll<HTMLButtonElement>("button")]
                .find((childButton) => !childButton.disabled)
                ?.focus();
            }
          };
          const activateHover = () => {
            button.focus({ preventScroll: true });
            isHovered = true;
            updateHighlight();
            if (hasChildren) {
              openSubmenu();
            } else {
              closeMenusFromLevel(level + 1);
            }
          };
          // Not mouseenter: Chromium also sends that when a menu opens under a still pointer, and
          // taking focus then would let Enter run an item the user never chose.
          button.addEventListener("mousemove", () => {
            if (isHovered && isFocused) return;
            const guard = safePolygonByLevel[level];
            if (guard) {
              if (guard.trigger === button) {
                stopSafePolygonFromLevel(level);
                button.focus({ preventScroll: true });
                isHovered = true;
                updateHighlight();
              } else {
                guard.pendingAction = activateHover;
              }
              return;
            }
            activateHover();
          });
          button.addEventListener("mouseleave", (event) => {
            isHovered = false;
            updateHighlight();
            const activeGuard = safePolygonByLevel[level];
            if (activeGuard) {
              if (activeGuard.pendingAction === activateHover) {
                activeGuard.pendingAction = isNodeWithinMenuStack(event.relatedTarget, [menu])
                  ? () => closeMenusFromLevel(level + 1)
                  : null;
              }
              return;
            }
            if (hasChildren && submenuTriggerStack[level + 1] === button) {
              const submenu = menuStack[level + 1];
              if (!submenu || isNodeWithinMenuStack(event.relatedTarget, [submenu])) {
                return;
              }
              const guard: SubmenuSafePolygon = {
                trigger: button,
                pendingAction: isNodeWithinMenuStack(event.relatedTarget, [menu])
                  ? () => closeMenusFromLevel(level + 1)
                  : null,
                stop: () => {},
              };
              safePolygonByLevel[level] = guard;
              const tracker = trackSafePolygon({
                reference: button,
                floating: submenu,
                side: resolveSubmenuSide(button, submenu),
                origin: { x: event.clientX, y: event.clientY },
                leaveEvent: {
                  type: event.type,
                  clientX: event.clientX,
                  clientY: event.clientY,
                  target: event.target,
                  relatedTarget: event.relatedTarget,
                },
                hasOpenChild: () => menuStack.length > level + 2,
                onLand() {
                  if (safePolygonByLevel[level] === guard) {
                    safePolygonByLevel[level] = undefined;
                  }
                },
                onClose() {
                  if (safePolygonByLevel[level] !== guard) return;
                  safePolygonByLevel[level] = undefined;
                  const nextAction = guard.pendingAction;
                  if (nextAction) {
                    nextAction();
                  } else {
                    closeMenusFromLevel(level + 1);
                  }
                },
              });
              if (tracker.active) {
                guard.stop = tracker.stop;
              } else if (safePolygonByLevel[level] === guard) {
                safePolygonByLevel[level] = undefined;
              }
            }
          });
          button.addEventListener("focus", () => {
            isFocused = true;
            updateHighlight();
          });
          button.addEventListener("blur", () => {
            isFocused = false;
            updateHighlight();
          });

          if (hasChildren) {
            button.addEventListener("click", (event) => {
              event.preventDefault();
              stopSafePolygonFromLevel(level);
              openSubmenu(true);
            });
          } else {
            button.addEventListener("click", () => {
              stopSafePolygonFromLevel(level);
              if (canDismissFromPointer) cleanup(item.id);
            });
          }
        }

        inner.appendChild(button);
      }

      menu.appendChild(inner);

      menu.addEventListener("mouseenter", () => {
        if (level > 0) {
          stopSafePolygonFromLevel(level - 1);
        }
        const guard = safePolygonByLevel[level];
        if (guard) {
          guard.pendingAction = () => closeMenusFromLevel(level + 1);
          return;
        }
        closeMenusFromLevel(level + 1);
      });
      // Like a native menu, take thumb Back/Forward presses instead of letting Chromium
      // run the app router's history underneath.
      const swallowThumbButton = (event: MouseEvent) => {
        if (event.button === 3 || event.button === 4) event.preventDefault();
      };
      menu.addEventListener("mousedown", swallowThumbButton);
      menu.addEventListener("mouseup", swallowThumbButton);

      ownerDocument.body.appendChild(menu);
      menuStack[level] = menu;
      submenuTriggerStack[level] = parentTrigger;
      backWatchStack[level] = watchBack(() => closeMenu(level));

      requestAnimationFrame(() => {
        if (!parentTrigger) {
          clampMenuPosition(menu, preferredLeft, preferredTop, view);
          return;
        }
        // A fixed menu near the right edge shrinks to the space left; measure its real width.
        menu.style.width = "max-content";
        const { width } = menu.getBoundingClientRect();
        const roomLeft = parentTrigger.getBoundingClientRect().left - 4;
        const roomRight = view.innerWidth - preferredLeft;
        const flipLeft = width > roomRight && roomLeft > roomRight;
        clampMenuPosition(menu, flipLeft ? roomLeft - width : preferredLeft, preferredTop, view);
      });
    };

    // An inactive window can hold the menu, and reports no blur when the user moves on.
    const stopWatchingInputWindow = onInputWindowChange(onWindowBlur);
    ownerDocument.addEventListener("keydown", onKeyDown, true);
    ownerDocument.addEventListener("pointerdown", onPointerDown, true);
    ownerDocument.addEventListener("contextmenu", onContextMenu, true);
    openMenu(items, position?.x ?? 0, position?.y ?? 0, 0);
    menuButton?.setAttribute("aria-expanded", "true");
    activeContextMenuDismiss = dismiss;
    // A keyboard-opened menu starts on its first action, a pointer-opened one on the menu itself.
    // Without a source, guess from :focus-visible, which screen reader browse mode does not set.
    // Text fields always match :focus-visible, so they say nothing about how the menu opened.
    const openedFromKeyboard =
      source === "keyboard" ||
      (previouslyFocusedElement?.matches(":focus-visible") &&
        !previouslyFocusedElement.matches('input, textarea, select, [contenteditable="true"]'));
    const firstAction = openedFromKeyboard
      ? menuStack[0]?.querySelector<HTMLButtonElement>("button:not(:disabled)")
      : null;
    (firstAction ?? menuStack[0])?.focus({ preventScroll: true });
    ownerDocument.addEventListener("focusin", onFocusIn);
    view.addEventListener("blur", onWindowBlur);

    requestAnimationFrame(() => {
      canDismissFromPointer = true;
    });
  });
}
