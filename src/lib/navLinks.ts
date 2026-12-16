import type { MouseEvent } from "react";

// Same-page navigation must also work after scrolling away from the current hash.
// Jump by default so intermediate sections never become active on a nav click.
export function followHomeAnchor(
  event: MouseEvent<HTMLAnchorElement>,
  behavior: ScrollBehavior = "instant",
) {
  const { hash, pathname, search } = event.currentTarget;
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
      event.shiftKey || event.altKey || pathname !== location.pathname || search !== location.search) return;

  const target = document.getElementById(hash.slice(1));
  if (!target) return;
  event.preventDefault();
  event.currentTarget.closest("dialog")?.close();
  if (location.hash !== hash) history.pushState(null, "", hash);
  target.focus({ preventScroll: true });
  target.scrollIntoView({
    block: "start",
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : behavior,
  });
}

export const NAV_LINKS = [
  { id: "projects", label: "Projects", labelZh: "作品", icon: "apps" },
  { id: "thinking", label: "Thinking", labelZh: "随笔", icon: "psychology" },
  { id: "about", label: "About me", labelZh: "关于我", icon: "person" },
] as const;
