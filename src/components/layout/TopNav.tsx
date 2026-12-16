"use client";

import { useChinese } from "@/lib/preferences";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { followHomeAnchor, NAV_LINKS } from "@/lib/navLinks";
import { Icon } from "./Icons";
import { DjunLogo } from "./DjunLogo";
import { Preferences } from "./Preferences";
import styles from "./TopNav.module.css";

type Props = { isDetail: boolean; detailFromSection: string | null };

export function TopNav({ isDetail, detailFromSection }: Props) {
  const zh = useChinese();
  const header = useRef<HTMLElement>(null);
  const drawer = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<string | null>(null);

  useLayoutEffect(() => {
    const bar = header.current;
    if (!bar || isDetail) return;
    // On a detail → home navigation, land at the anchor before measuring the
    // bar. Both the background and active link must be ready for first paint.
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ behavior: "instant", block: "start" });
    }

    const sections = NAV_LINKS.map(({ id }) => document.getElementById(id));
    let offsets: number[] = [];
    let height = 0;
    let end = 0;
    const hero = document.querySelector("[data-home-hero]");
    let heroBottom = 0;
    let active: string | null | undefined;

    const update = () => {
      const y = window.scrollY;
      // Switch the entire bar when its bottom reaches the end of the hero.
      const remaining = heroBottom - y - height;
      const onSurface = remaining <= 0.5; // Allow for subpixel anchor rounding.
      bar.toggleAttribute("data-over-hero", !onSurface);
      hero?.toggleAttribute("data-ending", remaining <= 60);

      const line = y + height + Math.min(window.innerHeight * 0.22, 180);
      let current = null;
      for (const [index, link] of NAV_LINKS.entries()) {
        if (y >= end || (onSurface && offsets[index] <= line)) current = link.id;
      }
      if (active !== current) {
        active = current;
        setSection(current);
      }
    };

    // Keep layout reads out of the scroll handler, including on language changes.
    const measure = () => {
      height = bar.offsetHeight;
      heroBottom = hero ? hero.getBoundingClientRect().bottom + window.scrollY : 0;
      end = document.documentElement.scrollHeight - window.innerHeight - 2;
      offsets = sections.map(el => el ? el.getBoundingClientRect().top + window.scrollY : Infinity);
      update();
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    observer.observe(bar);
    if (hero) observer.observe(hero);
    for (const el of sections) if (el) observer.observe(el);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
      hero?.removeAttribute("data-ending");
      bar.removeAttribute("data-over-hero");
    };
  }, [isDetail]);

  useEffect(() => {
    if (!open) return;
    const panel = drawer.current;
    const desktop = window.matchMedia("(min-width: 56rem)");
    const close = () => panel?.close();
    desktop.addEventListener("change", close);
    window.addEventListener("popstate", close);
    return () => {
      desktop.removeEventListener("change", close);
      window.removeEventListener("popstate", close);
    };
  }, [open]);

  const current = isDetail ? detailFromSection : section;
  const links = NAV_LINKS.map(({ id, label, labelZh, icon }) => (
    <Link
      key={id}
      href={`/#${id}`}
      scroll={false}
      aria-current={current === id ? "location" : undefined}
      className={styles.link}
      onClick={followHomeAnchor}
      onNavigate={() => drawer.current?.close()}
    >
      <Icon name={icon} className={styles.icon} size={18} aria-hidden />
      {zh ? labelZh : label}
      <svg className={styles.star} viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden>
        <path d="M8 0Q8 8 16 8Q8 8 8 16Q8 8 0 8Q8 8 8 0" />
      </svg>
    </Link>
  ));

  return (
    <>
      <header ref={header} className={styles.bar}>
        <DjunLogo />
        <nav aria-label={zh ? "主导航" : "Main"} className={styles.links}>{links}</nav>
        <Preferences />
        <button
          type="button"
          className={styles.trigger}
          aria-label={zh ? "打开菜单" : "Open menu"}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => {
            drawer.current?.showModal();
            setOpen(true);
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75" aria-hidden>
            <path d="M2 6h20M2 12h20M2 18h20" />
          </svg>
        </button>
      </header>
      <dialog
        id="site-menu"
        ref={drawer}
        className={styles.drawer}
        aria-label={zh ? "网站导航" : "Site navigation"}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <span>{zh ? "菜单" : "Menu"}</span>
            <button
              type="button"
              className={styles.close}
              aria-label={zh ? "关闭菜单" : "Close menu"}
              onClick={() => drawer.current?.close()}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75" aria-hidden>
                <path d="m5 5 14 14M5 19 19 5" />
              </svg>
            </button>
          </div>
          <nav aria-label={zh ? "主导航" : "Main"}>{links}</nav>
          <Preferences showLabels />
        </div>
      </dialog>
    </>
  );
}
