"use client";

import { TopNav } from "./TopNav";

type Props = {
  isDetail: boolean;
  detailFromSection: string | null;
  children: React.ReactNode;
};

export function PortfolioShell({ isDetail, detailFromSection, children }: Props) {
  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <TopNav isDetail={isDetail} detailFromSection={detailFromSection} />
      <div className={isDetail ? "pt-[var(--nav-height)]" : undefined}>{children}</div>
    </div>
  );
}
