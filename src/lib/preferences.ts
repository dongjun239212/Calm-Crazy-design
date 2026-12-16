"use client";

import { useSyncExternalStore } from "react";

const change = "djun:preferences";

function subscribe(listener: () => void) {
  window.addEventListener(change, listener);
  return () => window.removeEventListener(change, listener);
}

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The in-page preference still works if storage is disabled.
  }
  window.dispatchEvent(new Event(change));
}

export function setLanguage(zh: boolean) {
  // Keep the current section in view when translated paragraphs reflow.
  const bar = document.querySelector("header")?.offsetHeight ?? 0;
  const anchors = document.querySelectorAll<HTMLElement>(
    "main > section[id], #thinking-article h2[id]"
  );
  const anchor = Array.from(anchors).reverse().find(el =>
    el.getClientRects().length && el.getBoundingClientRect().top <= bar + 100
  );
  const before = anchor?.getBoundingClientRect().top;
  const article = anchor?.closest("#thinking-article");
  document.documentElement.lang = zh ? "zh-CN" : "en";
  save("djun.language", document.documentElement.lang);
  if (anchor && before !== undefined && (article || Math.abs(before - bar) < 4)) {
    requestAnimationFrame(() => {
      if (!anchor.isConnected) return;
      const target = article ? bar + 68 : bar;
      window.scrollBy({ top: anchor.getBoundingClientRect().top - target, behavior: "instant" });
    });
  }
}

export function setTheme(dark: boolean) {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  save("djun.theme", document.documentElement.dataset.theme);
}

const initial = () => false;
const chinese = () => document.documentElement.lang === "zh-CN";
const darkMode = () => document.documentElement.dataset.theme === "dark";

export function useChinese() {
  return useSyncExternalStore(subscribe, chinese, initial);
}

export function useDark() {
  return useSyncExternalStore(subscribe, darkMode, initial);
}
