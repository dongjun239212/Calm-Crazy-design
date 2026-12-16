"use client";

import { useChinese } from "@/lib/preferences";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CARD_BUTTON_LIGHT } from "@/lib/cardButtonStyles";
import { TEXT_SECTION_TITLE } from "@/lib/typography";
import { Icon } from "@/components/layout";
import { getTopicZh } from "@/lib/thinkingZh";
import { projectTitleZh } from "@/lib/projectTitles";
import { THINKING_TOPICS } from "@/lib/thinkingTopics";

const DEFAULT_TITLE = "Shop framework revamp";

/** 详情页主标题区：无滚动时显示「Back to homepage」按钮 + 主标题；主标题 section 完全滚出视口后显示吸顶栏（返回 icon + 32px 标题）。用 Link 做客户端导航，不整页跳转，避免 404。 */
export function DetailTitleSection({
  maxWidthClass = "max-w-[1680px]",
  innerMaxWidthClass,
}: {
  maxWidthClass?: string;
  /** Optionally constrain inner content for reading pages (e.g. max-w-[96ch]). */
  innerMaxWidthClass?: string;
}) {
  const zh = useChinese();
  const params = useSearchParams();

  const { title, readingTimeHint } = useMemo(() => {
    const thinking = params.get("thinking");
    const from = params.get("from");
    const titleParam = params.get("title") ?? DEFAULT_TITLE;

    if (from === "thinking" && thinking) {
      const topic = THINKING_TOPICS.find((t) => t.slug === thinking);
      if (zh && topic) {
        return { title: getTopicZh(topic.slug).title, readingTimeHint: "中文精读版 · 切换至 EN 阅读英文原文" };
      }
      return {
        title: topic?.title ?? titleParam,
        readingTimeHint: topic?.article.readingTimeHint ?? null,
      };
    }

    return { title: zh ? projectTitleZh(titleParam) : titleParam, readingTimeHint: null };
  }, [params, zh]);
  const sectionRef = useRef<HTMLElement>(null);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const stickyInnerClass = innerMaxWidthClass ?? "max-w-[96ch]";

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof window === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // 期望行为：
        // 1) 主标题在视口“下方”（首屏时常见）=> 不显示吸顶条
        // 2) 主标题已从视口顶部“往上滚出”（越过顶部）=> 显示吸顶条
        // 3) 主标题重新回到视口 => 隐藏吸顶条
        //
        // IntersectionObserver 的 isIntersecting 为 false 仅表示“不相交/完全离开”；
        // 还需要 boundingClientRect.top 来区分“在下方”还是“在上方”。
        if (entry.isIntersecting) {
          setShowStickyBar(false);
          return;
        }

        const isAboveViewport = entry.boundingClientRect.top < 0;
        setShowStickyBar(isAboveViewport);
      },
      {
        root: null,
        threshold: 0.01,
      },
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* 吸顶栏：仅当主标题 section 完全滚出视口时显示 */}
      {showStickyBar && (
        <div className="fixed inset-x-0 top-[var(--nav-height)] z-10 border-b border-foreground/10 bg-background px-[var(--section-px)] sticky-bar-animated">
          <div className={`mx-auto w-full ${maxWidthClass}`}>
            <div className={`mx-auto flex h-14 items-center gap-4 ${stickyInnerClass}`}>
              <Link
                href="/"
                className="inline-flex min-h-11 shrink-0 items-center gap-1 text-sm font-medium hover:text-red-600"
                aria-label={zh ? "返回首页" : "Back to homepage"}
              >
                <Icon name="arrow_back" size={18} aria-hidden />
                {zh ? "返回" : "Back"}
              </Link>
              <p className="truncate border-l border-foreground/15 pl-4 text-base font-semibold md:text-lg">
                {title}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 主标题 section：无滚动时展示；随页面滚动可完全离开视口 */}
      <section
        ref={sectionRef}
        className="flex flex-col bg-background px-5 pt-[60px] pb-[40px] md:px-[60px]"
      >
        <div className={`mx-auto w-full ${maxWidthClass}`}>
          <div className={innerMaxWidthClass ? `mx-auto w-full ${innerMaxWidthClass}` : "w-full"}>
            <Link
              href="/"
              className={`${CARD_BUTTON_LIGHT} mb-5 inline-flex items-center gap-1.5 no-underline text-foreground px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm`}
              aria-label={zh ? "返回首页" : "Back to homepage"}
            >
              <Icon name="arrow_back" size={18} className="shrink-0 text-foreground" aria-hidden />
              <span className="sm:hidden">{zh ? "返回" : "Back"}</span>
              <span className="max-sm:hidden">{zh ? "返回首页" : "Back to homepage"}</span>
            </Link>
            <h1 className={`min-w-0 ${TEXT_SECTION_TITLE}`}>
              {title}
            </h1>
            {readingTimeHint && (
              <p className="mt-2 text-sm leading-relaxed text-foreground/60">
                {readingTimeHint}
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
