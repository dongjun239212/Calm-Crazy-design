"use client";

import { useChinese } from "@/lib/preferences";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { NAV_LINKS } from "@/lib/navLinks";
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

  useEffect(() => {
    const bar = header.current;
    if (!bar || isDetail) return;
    const sections = NAV_LINKS.map(({ id }) => document.getElementById(id));
    let offsets: number[] = [];
    let height = 0;
    let end = 0;
    let previous = -1;
    let active: string | null | undefined;

    const update = () => {
      const y = window.scrollY;
      // Fade across the last two header heights before the Projects anchor.
      const t = Math.max(0, Math.min(1, 1 - (offsets[0] - y - height) / (2 * height)));
      if (t !== previous) {
        const opacity = t * t * (3 - 2 * t);
        bar.style.setProperty("--surface-opacity", opacity.toFixed(4));
        bar.toggleAttribute("data-on-surface", opacity >= 0.4);
        previous = t;
      }

      const line = y + height + Math.min(window.innerHeight * 0.22, 180);
      let current = null;
      for (const [index, link] of NAV_LINKS.entries()) {
        if (y >= end || (offsets[index] <= line && (index > 0 || t >= 0.75))) current = link.id;
      }
      if (active !== current) {
        active = current;
        setSection(current);
      }
    };

    // Keep layout reads out of the scroll handler, including on language changes.
    const measure = () => {
      height = bar.offsetHeight;
      end = document.documentElement.scrollHeight - window.innerHeight - 2;
      offsets = sections.map(el => el ? el.getBoundingClientRect().top + window.scrollY : Infinity);
      update();
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    observer.observe(bar);
    for (const el of sections) if (el) observer.observe(el);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
      bar.style.removeProperty("--surface-opacity");
      bar.removeAttribute("data-on-surface");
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
      aria-current={current === id ? "location" : undefined}
      className={styles.link}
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
      <header ref={header} className={styles.bar} data-home={!isDetail}>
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
