"use client";

import { setLanguage, setTheme, useChinese, useDark } from "@/lib/preferences";
import styles from "./TopNav.module.css";

export function Preferences({ showLabels = false }: { showLabels?: boolean }) {
  const zh = useChinese();
  const dark = useDark();
  const language = zh ? "语言" : "Language";
  const appearance = zh ? "外观" : "Appearance";
  return (
    <div className={styles.preferences}>
      {showLabels && <span aria-hidden>{language}</span>}
      <div className={styles.track} role="group" aria-label={language}>
        <button type="button" lang="zh-CN" aria-label="中文" aria-pressed={zh} onClick={() => !zh && setLanguage(true)}>
          中
        </button>
        <button type="button" lang="en" aria-label="English" aria-pressed={!zh} onClick={() => zh && setLanguage(false)}>
          EN
        </button>
      </div>
      {showLabels && <span aria-hidden>{appearance}</span>}
      <div className={styles.track} role="group" aria-label={appearance}>
        <button type="button" aria-label={zh ? "浅色模式" : "Light mode"} aria-pressed={!dark} onClick={() => dark && setTheme(false)}>
          <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
          </svg>
        </button>
        <button type="button" aria-label={zh ? "深色模式" : "Dark mode"} aria-pressed={dark} onClick={() => !dark && setTheme(true)}>
          <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
            <path d="M21 14.3A9.4 9.4 0 0 1 9.7 3a9.2 9.2 0 1 0 11.3 11.3Z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
