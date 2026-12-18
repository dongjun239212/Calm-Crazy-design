/**
 * 项目详情页内容 - 供视图切换复用
 */

import { useSearchParams } from "next/navigation";
import { FEED_CARD_TITLE, LEGACY_FEED_CARD_TITLE } from "@/lib/projectTitles";
import { FeedCardStudy } from "./detail/FeedCardStudy";
import { useChinese } from "@/lib/preferences";
import { type ReactNode, Suspense } from "react";
import type { StaticImageData } from "next/image";
import { DetailImage, DetailTitleSection, ThinkingDetailContent, ThinkingDetailHero } from "@/components/detail";
import detailHero from "@/assets/detail/detail-hero.png";
import detailUserResearch from "@/assets/detail/detail-user-research.png";
import detailData1 from "@/assets/detail/detail-data-1.png";
import detailData2 from "@/assets/detail/detail-data-2.png";
import detailCompetitor1 from "@/assets/detail/detail-competitor-1.png";
import detailCompetitor2 from "@/assets/detail/detail-competitor-2.png";
import detailProposalMain from "@/assets/detail/detail-proposal-main.png";
import detailStrategy1a from "@/assets/detail/detail-strategy-1a.png";
import detailStrategy1b from "@/assets/detail/detail-strategy-1b.png";
import detailStrategy1c from "@/assets/detail/detail-strategy-1c.png";
import detailStrategy1d from "@/assets/detail/detail-strategy-1d.png";
import detailStrategy1e from "@/assets/detail/detail-strategy-1e.png";
import detailStrategy1f from "@/assets/detail/detail-strategy-1f.png";
import detailStrategy2a from "@/assets/detail/detail-strategy-2a.png";
import detailStrategy2b from "@/assets/detail/detail-strategy-2b.png";
import detailStrategy3a from "@/assets/detail/detail-strategy-3a.png";
import detailStrategy3b from "@/assets/detail/detail-strategy-3b.png";
import { BODY_PRIMARY, TEXT_LABEL, TEXT_SECTION_TITLE, TEXT_SUBTITLE } from "@/lib/typography";

type DetailPageContentProps = { detailFromSection?: string | null };

const GOAL_BLOCKS = [
  {
    title: "Business goals", titleZh: "业务目标",
    description:
      "Through the end-to-end experience upgrade of the store, strengthening entry perception and improving service efficiency, we can achieve precise matching between traffic intent and service scenarios, ultimately driving long-term and large-scale growth of GMV for key merchants.",
    descriptionZh: "改善整个进店和购物过程，让入口更醒目，服务更高效。根据顾客的目的匹配相应的服务，推动重点商家的成交额长期增长。",
  },
  {
    title: "Design goals", titleZh: "设计目标",
    description:
      "Through experience optimization from the store entrance to the store's service delivery and exploration of design opportunity points, we help upgrade the store's business model, ultimately achieving the win-win goal of business GMV growth and user experience optimization.",
    descriptionZh: "从进店入口到店内服务，寻找能够改善体验的设计机会，帮助商家升级经营模式，让成交额与顾客体验一起提升。",
  },
  {
    title: "Success metrics", titleZh: "成功指标",
    description:
      "Store GMV +X%, Store CO & IPO +X%, store NPSr (brand perception/aesthetics) +X%.",
    descriptionZh: "店铺 GMV +X%，店铺 CO 和 IPO +X%，店铺 NPSr（品牌感知与美观度）+X%。",
  },
] as const;

const IMPLEMENT_RHYTHM_BLOCKS = [
  {
    title: "Business goals", titleZh: "业务目标",
    description:
      "Through the end-to-end experience upgrade of the store, strengthening entry perception and improving service efficiency, we can achieve precise matching between traffic intent and service scenarios.",
    descriptionZh: "改善进店和购物体验，突出入口，提高服务效率，让顾客更快找到符合其需求的服务。",
  },
  {
    title: "Design goals", titleZh: "设计目标",
    description:
      "Through experience optimization from the store entrance to the store's service delivery, we help upgrade the store's business model.",
    descriptionZh: "优化从进店入口到店内服务的体验，帮助商家升级店铺经营模式。",
  },
  {
    title: "Success metrics", titleZh: "成功指标",
    description:
      "Store GMV +X%, Store CO & IPO +X%, store NPSr (brand perception/aesthetics) +X%.",
    descriptionZh: "店铺 GMV +X%，店铺 CO 和 IPO +X%，店铺 NPSr（品牌感知与美观度）+X%。",
  },
] as const;

type DetailSectionProps = {
  title: string;
  children: ReactNode;
  sectionClassName?: string;
  contentClassName?: string;
};

function DetailSection({
  title,
  children,
  sectionClassName = "gap-4",
  contentClassName = "gap-4",
}: DetailSectionProps) {
  return (
    <section className={`flex flex-col px-5 py-[16px] md:px-[60px] ${sectionClassName}`}>
      <div className="mx-auto w-full max-w-[1440px]">
        <div className={`mx-auto flex max-w-[96ch] flex-col ${contentClassName}`}>
          <h2 className={TEXT_SECTION_TITLE}>{title}</h2>
          {children}
        </div>
      </div>
    </section>
  );
}

function DetailTextBlock({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className={TEXT_SUBTITLE}>{title}</h3>
      <p className={BODY_PRIMARY}>{description}</p>
    </div>
  );
}

function DetailImageBlock({
  src,
  wrapperClassName = "relative w-full overflow-hidden rounded-none",
  aspectRatio = "540/300",
}: {
  src: StaticImageData;
  wrapperClassName?: string;
  aspectRatio?: string;
}) {
  return (
    <div className={wrapperClassName} style={{ aspectRatio }} aria-hidden>
      <DetailImage src={src} alt="" className="object-cover object-center" fill />
    </div>
  );
}

function DetailImagePair({
  leftSrc,
  rightSrc,
  rowClassName = "flex gap-3 md:gap-4",
  itemClassName = "relative min-w-0 flex-1 overflow-hidden",
  aspectRatio = "540/300",
}: {
  leftSrc: StaticImageData;
  rightSrc: StaticImageData;
  rowClassName?: string;
  itemClassName?: string;
  aspectRatio?: string;
}) {
  return (
    <div className={rowClassName}>
      <DetailImageBlock src={leftSrc} wrapperClassName={itemClassName} aspectRatio={aspectRatio} />
      <DetailImageBlock src={rightSrc} wrapperClassName={itemClassName} aspectRatio={aspectRatio} />
    </div>
  );
}

export function DetailMain({ detailFromSection = null }: DetailPageContentProps) {
  const zh = useChinese();
  const isThinkingDetail = detailFromSection === "thinking";
  const title = useSearchParams().get("title") ?? FEED_CARD_TITLE;
  const isFeedCard = !isThinkingDetail && (title === FEED_CARD_TITLE || title === LEGACY_FEED_CARD_TITLE);
  if (isFeedCard) return <FeedCardStudy />;
  return (
      <main className="min-w-0 flex-1 flex flex-col w-full">
        {isThinkingDetail ? (
          <ThinkingDetailHero />
        ) : (
          <section
            className="relative w-full shrink-0 overflow-hidden bg-[var(--surface-muted)] aspect-[6/1] max-md:aspect-[4/3]"
            aria-hidden
          >
            <DetailImage src={detailHero} alt="" className="object-cover object-center size-full" fill priority />
            <div className="absolute inset-0 bg-black/20" aria-hidden />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(0,0,0,0.20) 0%, rgba(0,0,0,0.12) 55%, rgba(255,255,255,0.00) 100%)",
              }}
              aria-hidden
            />
          </section>
        )}
        <div className="flex w-full max-w-[1680px] flex-1 flex-col mx-auto pb-[120px]">
          <Suspense
            fallback={
              <section className="flex flex-col bg-background px-5 pt-[60px] pb-[40px] md:px-[60px]">
                <div className="h-20 w-64 animate-pulse rounded bg-foreground/5" />
              </section>
            }
          >
            <DetailTitleSection
              maxWidthClass="max-w-[1440px]"
              innerMaxWidthClass="max-w-[96ch]"
            />
          </Suspense>
          {isThinkingDetail ? (
            <ThinkingDetailContent />
          ) : (
            <>
              <DetailSection title={zh ? "项目背景" : "Background"} contentClassName="gap-3">
                <p className={BODY_PRIMARY}>{zh ? "过去两年，我们拓展了进店渠道并补齐了基础功能。TikTok Shop 店铺成交额占平台整体成交额的 10.5%，已超过抖音店铺约 7% 的占比。下一步是让店铺更符合当地消费者的购物习惯。我们分析了顾客从站外、站内进店到购买的完整路径，希望帮助商家，尤其是重点商家，吸引新客并提高老客复购率。" : "Based on the extensive growth in the past two years through various measures to expand traffic and entry points and to complete basic functions, the overall data target of surpassing Douyin's share has been achieved (TTS store GMV accounts for 10.5% of the overall market, while Douyin store GMV accounts for about 7% of the overall market). In order to make the store's private domain mentality more in line with local user habits, further leverage the attractiveness of stores, especially strategic key merchants, to new customers and the stickiness to old customers' repeat purchases through refined experience design, systematic Data Analysis and thinking have been conducted on the internal and external links of the store to seek some new growth opportunities."}</p>
              </DetailSection>
              <DetailSection title={zh ? "项目目标" : "Goals"}>
                <div className="flex flex-col gap-6">
                  {GOAL_BLOCKS.map((block) => (
                    <DetailTextBlock key={block.title} title={zh ? block.titleZh : block.title} description={zh ? block.descriptionZh : block.description} />
                  ))}
                </div>
              </DetailSection>
              <section className="flex flex-col gap-10 px-5 py-[16px] md:px-[60px] text-left">
                <div className="mx-auto w-full max-w-[1440px]">
                  <div className="mx-auto max-w-[96ch] flex flex-col gap-10">
                    <div className="flex flex-col items-start gap-6">
                      <h2 className={TEXT_SECTION_TITLE}>{zh ? "设计分析" : "Design analysis"}</h2>
                      <p className={BODY_PRIMARY}>{zh ? "我们从用户研究、行为数据和海外品牌独立站三个角度，梳理现有体验中的问题和机会，为后续产品迭代提供依据。" : "We conduct systematic analysis and summary from three dimensions: User Research reports, User Data Analysis, and analysis of non-China DTC competing products. While extracting core highlights, we also sort out and form theoretical research basis to support the subsequent iteration of the product."}</p>
                    </div>
                    <div className="flex flex-col items-start gap-10">
                      <div className="flex w-full flex-col items-start gap-6">
                        <h3 className={TEXT_SUBTITLE}>{zh ? "用户研究" : "User research perspective"}</h3>
                        <div className="flex w-full flex-col items-start gap-3 text-left">
                          <p className={TEXT_LABEL}>{zh ? "关键发现" : "Insights"}</p>
                          <ol className="detail-list list-decimal space-y-3 text-left text-base leading-relaxed text-foreground/80">
                            <li>{zh ? "推荐页仍是吸引顾客进店的重要渠道。值得探索的是，怎样让用户浏览内容时也能注意到店铺。" : "The FYP scenario remains one of the most valuable channels for attracting customers into stores, and how to enhance store perception in content scenarios is worth exploring."}</li>
                            <li>{zh ? "店铺分级规则要清晰易懂，同时考虑当地市场，避免照搬国内的分级体系。" : "The store grading logic should be as clear and simple as possible, and should not blindly copy the Chinese grading system."}</li>
                            <li>{zh ? "店铺的结构、基本信息和品牌展示应尽量贴近用户熟悉的品牌独立站，降低理解成本。" : "The brand/basic perception and structure of the store should be as closely aligned with the DTC website as possible to reduce users' understanding costs."}</li>
                          </ol>
                        </div>
                        <DetailImageBlock src={detailUserResearch} />
                      </div>
                      <div className="flex w-full flex-col items-start gap-6">
                        <h3 className={TEXT_SUBTITLE}>{zh ? "数据表现" : "Data performance perspective"}</h3>
                        <div className="flex w-full flex-col items-start gap-6">
                          <div className="flex w-full flex-col items-start gap-3 text-left">
                            <p className={TEXT_LABEL}>{zh ? "进店入口" : "Insights- entrance"}</p>
                            <ol className="detail-list list-decimal space-y-3 text-left text-base leading-relaxed text-foreground/80">
                              <li>{zh ? "在曝光和转化都高的入口，突出顾客关心的信任信息和店铺优势，给出明确的进店理由。" : "The store entrance with high conversion and high exposure should provide more refined trust information and value points to attract users to enter the store."}</li>
                              <li>{zh ? "顾客下单后，可以在订单列表里看到常购店铺的最新动态，方便再次访问。" : "Post-purchase scenarios should provide more follow-up mental information, such as adding store updates to frequently shopped stores in the order list."}</li>
                              <li>{zh ? "内容和推荐场景的转化效率较高，可以增加进店方式，吸引更多用户访问店铺。" : "The content and recommendation fields have high conversion efficiency, can expand more store entry forms, and increase in-store traffic."}</li>
                            </ol>
                          </div>
                          <div className="flex w-full flex-col items-start gap-3 text-left">
                            <p className={TEXT_LABEL}>{zh ? "店铺落地页" : "Insights- landing page"}</p>
                            <ol className="detail-list list-decimal space-y-3 text-left text-base leading-relaxed text-foreground/70">
                              <li>{zh ? "突出店内搜索和分类入口，减少分类层级。即使商品很多，顾客也能轻松浏览，快速找到目标商品。" : "Strengthen in-store product search capabilities, increase the weight of in-store search and classification entry points, streamline classification levels, and enable stores with a large number of products to be \"more enjoyable to browse and quicker to find products\"."}</li>
                              <li>{zh ? "品牌店和非品牌店的差异越来越大。顾客判断两类店铺是否可信时关注的重点不同，页面应分别呈现对应的信息。" : "The distinction between branded and non-branded stores has increased, and users place different emphases on trust in branded and non-branded stores. Therefore, greater differentiation should be made in information presentation."}</li>
                              <li>{zh ? "让优惠更容易被发现。默认装修方案应包含限时抢购、多买多省等营销组件。" : "Strengthen the penetration of marketing promotion information. The default decoration components should include marketing components such as flash sales, BMSM, etc."}</li>
                              <li>{zh ? "为老顾客提供更短的回店路径，并根据历史行为提供快捷入口和相关推荐。" : "Provide returning customers with a shorter path back to the store, offer quick follow-up entry points and associated recommendations based on historical behavior."}</li>
                            </ol>
                          </div>
                        </div>
                        <DetailImagePair
                          leftSrc={detailData1}
                          rightSrc={detailData2}
                          rowClassName="flex w-full gap-5"
                          itemClassName="relative min-h-[200px] min-w-0 flex-1 shrink-0 overflow-hidden"
                        />
                      </div>
                      <div className="flex w-full flex-col items-start gap-6">
                        <h3 className={TEXT_SUBTITLE}>{zh ? "竞品分析" : "Competitor perspective"}</h3>
                        <div className="flex w-full flex-col items-start gap-3 text-left">
                          <p className={TEXT_LABEL}>{zh ? "进店入口" : "Insights- entrance"}</p>
                          <ol className="detail-list list-decimal space-y-3 text-left text-base leading-relaxed text-foreground/80">
                            <li>{zh ? "TikTok Shop 作为平台型产品，可以借鉴同类平台的整体结构和功能划分。" : "As a platform-based product, TTS can refer more to the framework of platform-based products in terms of large-scale structure and functional division."}</li>
                            <li>{zh ? "信任信息尤其重要。品牌店还需要展示品牌主张、故事和风格。" : "The display of trust-related information is particularly important. Brand stores need to showcase not only products but also brand propositions, stories, and styles."}</li>
                            <li>{zh ? "对于有装修能力的商家，应提供可灵活配置的页面结构，减少固定模板的限制。" : "For stores with renovation capabilities, TTS's renovation needs to break away from the existing templates and provide more flexible and configurable renovation structures."}</li>
                            <li>{zh ? "顾客处于不同的购物阶段，进店目的也不同。店铺提供的服务应随之调整。" : "For users at different stages and with different intentions when entering the store, more accurate and refined service capabilities need to be provided."}</li>
                          </ol>
                        </div>
                        <div className="flex w-full flex-col gap-6">
                          <DetailImageBlock
                            src={detailCompetitor1}
                            wrapperClassName="relative min-h-[200px] w-full shrink-0 overflow-hidden"
                          />
                          <DetailImageBlock
                            src={detailCompetitor2}
                            wrapperClassName="relative min-h-[200px] w-full shrink-0 overflow-hidden"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
          <section className="flex flex-col gap-10 px-5 py-[16px] md:px-[60px]">
            <div className="mx-auto w-full max-w-[1440px]">
              <div className="mx-auto max-w-[96ch] flex flex-col gap-10">
            <div className="flex flex-col gap-6">
              <h2 className={TEXT_SECTION_TITLE}>{zh ? "设计策略" : "Design Strategies"}</h2>
              <p className={BODY_PRIMARY}>{zh ? "结合用户研究、行为数据和竞品分析，我们将从进店到店内服务的体验分成三个设计方向。首先改善现有入口并拓展新入口，其次提高店内服务效率、增强信任，最后探索店铺装修能带来的价值。" : "Based on the above user research, data, and competing product analysis, in terms of design objectives, we mainly aim to help upgrade the business model of stores by optimizing the experience from the store entry point to the store's service reception and exploring design opportunities. Therefore, in terms of design strategy, we divide this end-to-end proposal into three major directions: optimization of the current store entrance and expansion of more store entrances; optimization of in-store service reception efficiency and strengthening trust perception; and exploration of the value of store decoration."}</p>
            </div>
            <div className="flex flex-col gap-10">
              <div className="flex flex-col gap-6">
                <h3 className={TEXT_SUBTITLE}>{zh ? "策略一｜改善现有入口，拓展进店渠道" : "Strategy 1: Optimization of the current store entrance and expansion of more store entrances"}</h3>
                <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-3">
                    <p className={TEXT_LABEL}>{zh ? "建立完整的店铺分级体系" : "Build a systematic and comprehensive store grading system:"}</p>
                    <p className={BODY_PRIMARY}>{zh ? "根据经营策略区分品牌商、经销商、大型独立站商家和普通商家。明确各类商家在不同购物环节如何呈现身份信息，尤其关注购买后的体验。" : "Based on the latest strategic decisions, make systematic distinctions among brands, distributors, large DTC merchants, and ordinary merchants. Meanwhile, establish the representation of merchants with different identity systems in the overall E2E link, especially in the post-purchase link."}</p>
                  </div>
                  <div className="flex flex-col gap-3">
                    <p className={TEXT_LABEL}>{zh ? "提高进店效率，拓展流量来源" : "Enhance entry efficiency, expand store entry traffic:"}</p>
                    <p className={BODY_PRIMARY}>{zh ? "优先改善高流量、高转化的进店入口，让老顾客更方便地回店复购。同时发掘更多有价值的进店渠道。" : "Optimize some store entrances with high traffic and high conversion rates, strengthen recall and repurchase, and improve store entry efficiency. Discover more valuable store entrances to further expand store entry traffic."}</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-6">
                <h3 className={TEXT_SUBTITLE}>{zh ? "策略二｜提升店内服务效率，增强顾客信任" : "Strategy 2: The store undertakes efficiency optimization and trust perception enhancement."}</h3>
                <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-3">
                    <p className={TEXT_LABEL}>{zh ? "重构店铺框架" : "Store framework structure reconstruction:"}</p>
                    <p className={BODY_PRIMARY}>{zh ? "按照功能特点重新划分店铺模块，让框架灵活、可靠，能够持续扩展，满足不同购物目的。" : "Adjust the overall store framework structure, reasonably divide store functions based on different functional characteristics, build a flexible, scalable, and reliable store framework to meet users' diverse shopping intentions."}</p>
                  </div>
                  <div className="flex flex-col gap-3">
                    <p className={TEXT_LABEL}>{zh ? "提高进店效率，拓展流量来源" : "Enhance entry efficiency, expand store entry traffic:"}</p>
                    <p className={BODY_PRIMARY}>{zh ? "改善高流量、高转化的入口，让顾客更方便地再次进店和复购。" : "Optimize some store entrances with high traffic and high conversion rates, strengthen recall and repurchase, and improve store entry efficiency."}</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-6">
                <h3 className={TEXT_SUBTITLE}>{zh ? "策略三｜探索店铺装修的价值" : "Strategy 3: Exploration of the value of store decoration"}</h3>
                <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-3">
                    <p className={TEXT_LABEL}>{zh ? "重构店铺框架" : "Store framework structure reconstruction:"}</p>
                    <p className={BODY_PRIMARY}>{zh ? "调整整体结构，合理划分各项功能，搭建灵活、可靠、可扩展的店铺框架。" : "Adjust the overall store framework structure, reasonably divide store functions based on different functional characteristics, build a flexible, scalable, and reliable store framework."}</p>
                  </div>
                  <div className="flex flex-col gap-3">
                    <p className={TEXT_LABEL}>{zh ? "提高进店效率，拓展流量来源" : "Enhance entry efficiency, expand store entry traffic:"}</p>
                    <p className={BODY_PRIMARY}>{zh ? "改善高流量、高转化的入口，让顾客更方便地再次进店和复购。" : "Optimize some store entrances with high traffic and high conversion rates, strengthen recall and repurchase, and improve store entry efficiency."}</p>
                  </div>
                </div>
              </div>
            </div>
              </div>
            </div>
          </section>
          <section className="flex flex-col gap-10 px-5 py-[16px] md:px-[60px]">
            <div className="mx-auto w-full max-w-[1440px]">
              <div className="mx-auto max-w-[96ch] flex flex-col gap-6">
                <h2 className={TEXT_SECTION_TITLE}>{zh ? "设计方案" : "Design proposal"}</h2>
            <DetailImageBlock src={detailProposalMain} />
            <div className="flex flex-col gap-10">
              <div className="flex flex-col gap-6">
                <h3 className={TEXT_SUBTITLE}>{zh ? "策略一｜改善现有入口，拓展进店渠道" : "Strategy 1: Optimization of the current store entrance and expansion of more store entrances"}</h3>
                <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-3">
                    <p className={TEXT_LABEL}>{zh ? "建立完整的店铺分级体系" : "Build a systematic and comprehensive store grading system:"}</p>
                    <p className={BODY_PRIMARY}>{zh ? "根据最新业务策略，系统区分品牌商、经销商、大型独立站商家和普通商家。" : "Based on the latest strategic decisions, make systematic distinctions among brands, distributors, large DTC merchants, and ordinary merchants."}</p>
                  </div>
                  <DetailImagePair leftSrc={detailStrategy1a} rightSrc={detailStrategy1b} />
                  <div className="flex flex-col gap-3">
                    <p className={TEXT_LABEL}>{zh ? "提高进店效率，拓展流量来源" : "Enhance entry efficiency, expand store entry traffic:"}</p>
                    <p className={BODY_PRIMARY}>{zh ? "优先改善流量大、转化率高的进店入口。" : "Optimize some store entrances with high traffic and high conversion rates."}</p>
                  </div>
                  <DetailImagePair leftSrc={detailStrategy1c} rightSrc={detailStrategy1d} />
                  <div className="flex flex-col gap-3">
                    <p className={TEXT_LABEL}>{zh ? "提高进店效率，拓展流量来源" : "Enhance entry efficiency, expand store entry traffic:"}</p>
                    <p className={BODY_PRIMARY}>{zh ? "优先改善流量大、转化率高的进店入口。" : "Optimize some store entrances with high traffic and high conversion rates."}</p>
                  </div>
                  <DetailImagePair leftSrc={detailStrategy1e} rightSrc={detailStrategy1f} />
                </div>
              </div>
              <div className="flex flex-col gap-6">
                <h3 className={TEXT_SUBTITLE}>{zh ? "策略二｜提升店内服务效率，增强顾客信任" : "Strategy 2: The store undertakes efficiency optimization and trust perception enhancement."}</h3>
                <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-3">
                    <p className={TEXT_LABEL}>{zh ? "重构店铺框架" : "Store framework structure reconstruction:"}</p>
                    <p className={BODY_PRIMARY}>{zh ? "调整店铺整体结构，合理划分各项功能。" : "Adjust the overall store framework structure, reasonably divide store functions."}</p>
                  </div>
                  <DetailImageBlock src={detailStrategy2a} wrapperClassName="relative w-full overflow-hidden" />
                  <div className="flex flex-col gap-3">
                    <p className={TEXT_LABEL}>{zh ? "提高进店效率，拓展流量来源" : "Enhance entry efficiency, expand store entry traffic:"}</p>
                    <p className={BODY_PRIMARY}>{zh ? "优先改善流量大、转化率高的进店入口。" : "Optimize some store entrances with high traffic and high conversion rates."}</p>
                  </div>
                  <DetailImageBlock src={detailStrategy2b} wrapperClassName="relative w-full overflow-hidden" />
                </div>
              </div>
              <div className="flex flex-col gap-6">
                <h3 className={TEXT_SUBTITLE}>{zh ? "策略三｜探索店铺装修的价值" : "Strategy 3: Exploration of the value of store decoration"}</h3>
                <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-3">
                    <p className={TEXT_LABEL}>{zh ? "重构店铺框架" : "Store framework structure reconstruction:"}</p>
                    <p className={BODY_PRIMARY}>{zh ? "调整店铺整体结构，构建灵活、可扩展的框架。" : "Adjust the overall store framework structure, build a flexible, scalable store framework."}</p>
                  </div>
                  <DetailImageBlock src={detailStrategy3a} wrapperClassName="relative w-full overflow-hidden" />
                  <div className="flex flex-col gap-3">
                    <p className={TEXT_LABEL}>{zh ? "提高进店效率，拓展流量来源" : "Enhance entry efficiency, expand store entry traffic:"}</p>
                    <p className={BODY_PRIMARY}>{zh ? "优先改善流量大、转化率高的进店入口。" : "Optimize some store entrances with high traffic and high conversion rates."}</p>
                  </div>
                  <DetailImageBlock src={detailStrategy3b} wrapperClassName="relative w-full overflow-hidden" />
                </div>
              </div>
            </div>
              </div>
            </div>
          </section>
          <DetailSection title={zh ? "实施节奏" : "Implement rhythm"}>
            <div className="flex flex-col gap-6">
              {IMPLEMENT_RHYTHM_BLOCKS.map((block) => (
                <DetailTextBlock key={block.title} title={zh ? block.titleZh : block.title} description={zh ? block.descriptionZh : block.description} />
              ))}
            </div>
          </DetailSection>
          <DetailSection title={zh ? "附录" : "Appendix"}>
            <ol className="detail-list list-decimal space-y-3 text-left text-base leading-relaxed text-foreground/80">
              <li>{zh ? "设计稿链接" : "design link"}</li>
              <li>{zh ? "设计稿链接" : "design link"}</li>
              <li>{zh ? "设计稿链接" : "design link"}</li>
            </ol>
          </DetailSection>
            </>
          )}
        </div>
        <footer className="flex w-full items-center justify-center border-t border-foreground px-10 py-16">
          <p className="font-playfair text-center text-2xl font-bold italic leading-[1.2]">{zh ? "我不需要思想钢印，我是自己信念的主人。" : "I don't need a Thought Stamp—I am the master of my own convictions."}</p>
        </footer>
      </main>
  );
}
