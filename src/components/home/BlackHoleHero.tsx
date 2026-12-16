"use client";

import { useChinese } from "@/lib/preferences";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { HeroQuote } from "./HeroQuote";
import { mountBlackHole } from "./blackHole";
import styles from "./BlackHoleHero.module.css";

const base = `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/black-hole`;
const quote = "WEAKNESS AND IGNORANCE ARE NOT THE BARRIERS TO SURVIVAL, BUT ARROGANCE IS.";

export function BlackHoleHero() {
  const zh = useChinese();
  const [paused, setPaused] = useState(false);
  const cover = useRef<HTMLElement>(null);
  const sky = useRef<HTMLCanvasElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLCanvasElement>(null);
  const motion = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    return mountBlackHole(cover.current, sky.current, intro.current, logo.current, motion.current, base, setPaused);
  }, []);

  return (
    <section ref={cover} className={styles.cover} aria-label="DJUN">
      <canvas ref={sky} className={styles.sky} aria-hidden />
      <div ref={intro} className={styles.intro}>
        <h1 className={styles.brand}>
          <Image src={`${base}/studio-logo.svg`} alt="DJUN" width={1320} height={466} unoptimized preload />
          <canvas
            ref={logo}
            aria-hidden
            style={{ maskImage: `url("${base}/studio-logo.svg")` }}
          />
        </h1>
        <HeroQuote text={zh ? "弱小和无知不是生存的障碍，傲慢才是。" : quote} className={styles.quote} />
        <a
          href="#projects"
          className={styles.projects}
          onClick={(event) => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            const projects = document.getElementById("projects");
            if (!projects) return;
            event.preventDefault();
            if (location.hash !== "#projects") history.pushState(null, "", "#projects");
            projects.focus({ preventScroll: true });
            projects.scrollIntoView({
              behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
            });
          }}
        >
          {zh ? "查看我的作品" : "View my projects"}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M3 12h17M13 5l7 7-7 7" />
          </svg>
        </a>
      </div>
      <button ref={motion} className={styles.motion} type="button" hidden aria-label={paused ? (zh ? "播放动画" : "Play animation") : (zh ? "暂停动画" : "Pause animation")}>
        <svg viewBox="0 0 20 20" width="20" height="20" fill="currentColor" aria-hidden>
          <path d="M6 4h2.5v12H6zM11.5 4H14v12h-2.5z" />
          <path d="M6 3.5 16 10 6 16.5z" />
        </svg>
      </button>
    </section>
  );
}
