import type { ContextMenuItem } from "@t3tools/contracts/ipc";
import { msg, useMessages } from "gt-react";
import { useEffect } from "react";

import { contextMenuSourceOf } from "../contextMenuSource";
import { showContextMenuFallback } from "../contextMenuFallback";
import { readLocalApi } from "../localApi";

type GlobalContextMenuAction =
  | "cut"
  | "copy"
  | "paste"
  | "select-all"
  | "open-link"
  | "copy-link"
  | "back"
  | "forward"
  | "reload";

function findEditableTarget(target: EventTarget | null): HTMLElement | null {
  if (!(target instanceof Element)) return null;
  const input = target.closest("input, textarea");
  if (input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement) {
    if (
      input instanceof HTMLInputElement &&
      [
        "button",
        "checkbox",
        "color",
        "file",
        "hidden",
        "image",
        "radio",
        "range",
        "reset",
        "submit",
      ].includes(input.type)
    ) {
      return null;
    }
    return input;
  }
  const editable = target.closest<HTMLElement>('[contenteditable="true"], [contenteditable=""]');
  return editable?.isContentEditable ? editable : null;
}

function isEditableReadOnly(el: HTMLElement): boolean {
  if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
    return el.readOnly || el.disabled;
  }
  return el.getAttribute("aria-readonly") === "true" || !el.isContentEditable;
}

function readEditableSelection(el: HTMLElement): {
  text: string;
  inputStart: number | null;
  inputEnd: number | null;
  range: Range | null;
} {
  if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const text = start !== null && end !== null && end > start ? el.value.slice(start, end) : "";
    return { text, inputStart: start, inputEnd: end, range: null };
  }
  const selection = el.ownerDocument.defaultView?.getSelection();
  const range = selection && selection.rangeCount > 0 ? selection.getRangeAt(0).cloneRange() : null;
  return {
    text: selection?.toString() ?? "",
    inputStart: null,
    inputEnd: null,
    range,
  };
}

function restoreEditableSelection(
  el: HTMLElement,
  saved: {
    inputStart: number | null;
    inputEnd: number | null;
    range: Range | null;
  },
) {
  el.focus({ preventScroll: true });
  if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
    if (saved.inputStart !== null && saved.inputEnd !== null) {
      el.setSelectionRange(saved.inputStart, saved.inputEnd);
    }
    return;
  }
  if (saved.range) {
    const selection = el.ownerDocument.defaultView?.getSelection();
    if (selection) {
      selection.removeAllRanges();
      selection.addRange(saved.range);
    }
  }
}

async function copyText(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    document.execCommand("copy");
  }
}

async function pasteIntoEditable(
  el: HTMLElement,
  saved: {
    inputStart: number | null;
    inputEnd: number | null;
    range: Range | null;
  },
): Promise<void> {
  restoreEditableSelection(el, saved);
  if (window.desktopBridge?.pasteAsText) {
    await window.desktopBridge.pasteAsText();
    return;
  }
  try {
    const text = await navigator.clipboard.readText();
    if (!text) return;
    if (!document.execCommand("insertText", false, text)) {
      if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
        const start = el.selectionStart ?? el.value.length;
        const end = el.selectionEnd ?? el.value.length;
        el.setRangeText(text, start, end, "end");
        el.dispatchEvent(new Event("input", { bubbles: true }));
      }
    }
  } catch {
    document.execCommand("paste");
  }
}

/**
 * Replaces unhandled native browser/OS context menus with the custom Grike menu.
 * Shift+Right-Click stays unintercepted as an escape hatch for DevTools inspection.
 */
export function GlobalContextMenuHost() {
  const m = useMessages();

  // oxlint-disable-next-line t3code/no-unreasoned-state-sync -- subscribes to unhandled DOM contextmenu events
  useEffect(() => {
    const handleContextMenu = (event: MouseEvent) => {
      if (event.defaultPrevented || event.shiftKey) return;
      const target = event.target;
      if (target instanceof Element && target.closest('[data-context-menu="true"]')) return;

      const editable = findEditableTarget(target);
      const anchor =
        target instanceof Element ? target.closest<HTMLAnchorElement>("a[href]") : null;
      const rawHref = anchor?.href?.trim() || null;

      const selectionText = editable
        ? readEditableSelection(editable).text
        : (window.getSelection()?.toString() ?? "");

      const items: ContextMenuItem<GlobalContextMenuAction>[] = [];

      if (editable) {
        const readOnly = isEditableReadOnly(editable);
        const hasSelection = selectionText.length > 0;
        items.push(
          {
            id: "cut",
            label: m(msg("Cut")),
            icon: "scissors",
            disabled: readOnly || !hasSelection,
          },
          {
            id: "copy",
            label: m(msg("Copy")),
            icon: "copy",
            disabled: !hasSelection,
          },
          {
            id: "paste",
            label: m(msg("Paste")),
            icon: "clipboard",
            disabled: readOnly,
          },
          {
            id: "select-all",
            label: m(msg("Select All")),
            icon: "select-all",
            separatorBefore: true,
          },
        );
      } else {
        if (rawHref) {
          items.push(
            { id: "open-link", label: m(msg("Open Link")), icon: "external-link" },
            { id: "copy-link", label: m(msg("Copy Link Address")), icon: "copy" },
          );
        }
        if (selectionText.length > 0) {
          items.push({
            id: "copy",
            label: m(msg("Copy")),
            icon: "copy",
            ...(items.length > 0 ? { separatorBefore: true } : {}),
          });
        }
        if (items.length === 0) {
          items.push(
            { id: "back", label: m(msg("Back")), icon: "arrow-left" },
            { id: "forward", label: m(msg("Forward")), icon: "arrow-right" },
            {
              id: "reload",
              label: m(msg("Reload")),
              icon: "refresh-cw",
              separatorBefore: true,
            },
          );
        } else {
          items.push({
            id: "select-all",
            label: m(msg("Select All")),
            icon: "select-all",
            separatorBefore: true,
          });
        }
      }

      if (items.length === 0) return;

      event.preventDefault();
      const savedEditableSelection = editable ? readEditableSelection(editable) : null;
      const source = contextMenuSourceOf(event);

      void showContextMenuFallback(items, { x: event.clientX, y: event.clientY }, source, m).then(
        async (action) => {
          if (!action) return;
          switch (action) {
            case "cut": {
              if (!editable || !savedEditableSelection) return;
              restoreEditableSelection(editable, savedEditableSelection);
              if (!document.execCommand("cut") && selectionText) {
                await copyText(selectionText);
              }
              return;
            }
            case "copy": {
              if (editable && savedEditableSelection) {
                restoreEditableSelection(editable, savedEditableSelection);
              }
              if (selectionText) {
                await copyText(selectionText);
              }
              return;
            }
            case "paste": {
              if (!editable || !savedEditableSelection) return;
              await pasteIntoEditable(editable, savedEditableSelection);
              return;
            }
            case "select-all": {
              if (editable instanceof HTMLInputElement || editable instanceof HTMLTextAreaElement) {
                editable.focus({ preventScroll: true });
                editable.select();
                return;
              }
              if (editable) {
                editable.focus({ preventScroll: true });
              }
              document.execCommand("selectAll");
              return;
            }
            case "open-link": {
              if (!rawHref) return;
              const localApi = readLocalApi();
              if (localApi) {
                await localApi.shell.openExternal(rawHref);
              } else {
                window.open(rawHref, "_blank", "noopener,noreferrer");
              }
              return;
            }
            case "copy-link": {
              if (rawHref) await copyText(rawHref);
              return;
            }
            case "back":
              window.history.back();
              return;
            case "forward":
              window.history.forward();
              return;
            case "reload":
              window.location.reload();
              return;
          }
        },
      );
    };

    document.addEventListener("contextmenu", handleContextMenu);
    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
    };
  }, [m]);

  return null;
}
