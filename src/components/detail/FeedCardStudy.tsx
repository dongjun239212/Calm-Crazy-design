import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";
import boots from "@/assets/feed-boots.webp";
import look from "@/assets/feed-look.webp";
import current from "@/assets/feed-current.webp";
import shop from "@/assets/feed-shop.webp";
import local from "@/assets/feed-local.webp";
import { useChinese } from "@/lib/preferences";
import { FEED_CARD_GOAL_ZH } from "@/lib/projectTitles";
import styles from "./FeedCardStudy.module.css";

const issues = [
  [
    "The recommendations lack relevance to users, the core benefits aren't highlighted clearly enough, and they aren't compelling enough.",
    "推荐语仅提示购物入口，未结合用户需求突出商品卖点，难以激发购买兴趣。",
  ],
  [
    "The background color lacks a connection to the main product, and the content doesn’t blend naturally into the surrounding context; this can create a jarring transition when users switch from other content to e-commerce content.",
    "背景色与商品主体缺乏视觉关联，白色卡片进一步强化了画面边界。从全屏视频切换至静态商品卡时，浏览体验出现明显断层。",
  ],
  [
    "The priority of information is inconsistent and somewhat scattered. There is redundant wording among the reasons for recommendation, marketing tags, coupons, and price discounts.",
    "推荐语、营销标签与优惠券重复传达促销信息。商品价格与优惠条件分散在不同区域，增加了用户判断到手价的成本。",
  ],
];

const comparisons = [
  [
    "01 / FEED FIT",
    "Product imagery leads; commerce details sit below it, so users first see what the offer is about.",
    "两类卡片均以商品或使用场景为视觉主体，交易信息集中在画面下方。美国市场的异形卡可延续这一构图，减少从视频切入商品卡时的视觉跳变。",
  ],
  [
    "02 / PRICE & COUPONS",
    "The commerce card surfaces coupon eligibility and the final price. The local-services card leads with one low-price claim.",
    "电商卡突出用券门槛与券后价，本地生活卡强调近期价格优势。可将重复的促销信息整合为一项明确的优惠，降低用户比价成本。",
  ],
  [
    "03 / CONTEXT & TRUST",
    "Local services add distance, eligible stores and purchase signals. Commerce uses product and service assurances.",
    "本地生活卡通过适用门店、距离与销量辅助到店决策。电商卡则突出正品保障与运费险，降低用户对商品品质和退换货成本的顾虑。",
  ],
  [
    "04 / NEXT ACTION",
    "Both cards keep “Not interested” available and make the next step explicit: buy now or view details.",
    "电商卡以「立即购买」缩短下单路径，本地生活卡以「查看商品详情」引导用户确认适用条件。两者均保留「不感兴趣」入口。",
  ],
];

const tags = ["Design analysis", "Strategy breakdown", "Design execution", "Data review"];

function Mockup({ image, caption, priority = false }: {
  image: StaticImageData;
  caption: string;
  priority?: boolean;
}) {
  const zh = useChinese();
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button className={styles.mockup} type="button" aria-haspopup="dialog"
        aria-label={(zh ? "放大查看：" : "Enlarge ") + caption}
        onClick={() => dialog.current?.showModal()}>
        <Image src={image} alt={caption} priority={priority} draggable={false} />
      </button>
      <dialog className={styles.zoom} ref={dialog} aria-label={caption} onClick={() => dialog.current?.close()}>
        <Image src={image} alt={caption} />
        <button type="button" aria-label={zh ? "关闭" : "Close"}>×</button>
      </dialog>
    </>
  );
}

function Cover() {
  return (
    <section className={styles.cover} aria-labelledby="feed-title" lang="en">
      <div className={styles.coverText}>
        <div>
          <h1 id="feed-title">FYP EC -<br />RECOMMENDED<br />CARDS<br />OPTIMIZATION</h1>
          <ul>{tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        </div>
        <p className={styles.credit}>2026 KEY PROJECT · CONTENT SCENARIOS</p>
      </div>
      <div className={styles.devices}>
        <Mockup image={boots} caption="For You · Timberland" priority />
        <Mockup image={look} caption="For You · Zara" priority />
      </div>
    </section>
  );
}

// Keep the actual figures out of the client bundle and exported markup.
function WithheldValue({ zh }: { zh: boolean }) {
  return (
    <>
      <span aria-hidden>•••</span>
      <span className="sr-only">{zh ? "已隐藏" : "Withheld"}</span>
    </>
  );
}

function MarketComparison({ zh }: { zh: boolean }) {
  const markets = zh ? ["美国", "东南亚", "抖音（中国）"] : ["US", "Southeast Asia", "Douyin (China)"];
  return (
    <div className={styles.comparison}>
      <p>{zh ? "核心指标对比" : "Market comparison"}</p>
      <dl className={styles.values}>
        {["CTR", "GPM"].map((metric) =>
          markets.map((market) => (
            <div key={market + metric}>
              <dt>{market} {metric}</dt>
              <dd><WithheldValue zh={zh} /></dd>
            </div>
          ))
        )}
      </dl>
    </div>
  );
}

export function FeedCardStudy() {
  const zh = useChinese();
  const t = (en: string, cn: string) => zh ? cn : en;
  return (
    <main className={styles.study} id="feed-cards">
      <div className={styles.deck}>
        <Cover />
        <hr />
        <section className={styles.slide}>
          <h2>BACKGROUND</h2>
          <div className={styles.background}>
            <p lang="en">
              In 2026, TikTok Shop aims to unlock the e-commerce potential of content-driven discovery and accelerate interest-based commerce. However, <em>FYP EC-Card&apos;s GPM contribution in the US significantly lags behind SEA and DouYin</em>, indicating substantial growth potential. To close this gap and drive GMV growth, the Content team will focus on distribution strategy and user experience optimization.
            </p>
            <p lang="zh-CN">2026 年，TikTok Shop 将提升内容场景下的交易转化效率列为战略重点。电商异形卡是连接推荐流（FYP）内容消费与商品交易的重要载体。美国市场异形卡对每千次曝光成交额（GPM）的贡献占比显著低于东南亚市场及国内抖音。为缩小这一差距，内容团队将同步优化分发策略与卡片体验，提升商品触达的精准度和购买转化效率，推动成交总额（GMV）增长。</p>
          </div>
        </section>
        <hr />
        <section className={styles.slide} id="card-opportunities">
          <h2>{t("OPPORTUNITIES AND CHALLENGES", "机会与挑战")}</h2>
          <div className={styles.panels}>
            <div>
              <div className={styles.intro}>
                <h3>{t("Business opportunity", "业务机会")}</h3>
                <p>{t("US product cards trail Southeast Asia and Douyin in China on CTR. US GPM exceeds Southeast Asia’s but trails Douyin’s. These gaps point to room to attract more shoppers and generate more sales per impression.", "美国市场的商品卡点击率（CTR）低于东南亚市场及国内抖音。每千次曝光成交额（GPM）高于东南亚市场，但仍低于国内抖音。提升商品点击率和点击后的购买转化率，是提高单位曝光交易价值的两个切入点。")}</p>
              </div>
              <MarketComparison zh={zh} />
            </div>
            <div>
              <div className={styles.intro}>
                <h3>{t("Design challenges", "设计挑战")}</h3>
                <p>{t("People open TikTok to watch videos. When a product card appears, they can swipe past it in an instant. With just a static image and a few lines of text, the card has seconds to spark interest, show value and encourage a purchase.", "在以短视频消费为主的推荐流中，用户可以随时滑过商品卡。静态异形卡需要在有限的浏览时间内，通过主图与精简文案传达核心卖点，激发购买兴趣，同时保持内容消费体验的连贯性。")}</p>
              </div>
              <div className={styles.challenge}>
                <b>{t("Challenge 01", "挑战 01")}</b>
                <h4>{t("How can a product stand out without interrupting the feed?", "如何兼顾商品辨识度与浏览连贯性？")}</h4>
                <p>{t("A static card can break the rhythm of a video feed. The design needs to draw attention to the product while feeling like a natural part of the viewing experience.", "从动态视频切换到静态卡片容易打断浏览节奏。需要通过构图与色彩突出商品主体，减弱不同内容形态之间的视觉跳变。")}</p>
              </div>
              <div className={styles.challenge}>
                <b>{t("Challenge 02", "挑战 02")}</b>
                <h4>{t("What gives people a reason to buy at a glance?", "如何在首屏突出核心购买理由？")}</h4>
                <p>{t("People browsing the For You feed rarely have a specific purchase in mind. Which details make the product’s value clear enough for them to consider buying it?", "推荐流用户通常没有明确的购物意图。需要围绕用户需求梳理卖点、价格与优惠条件的优先级，降低购买决策成本。")}</p>
              </div>
            </div>
          </div>
        </section>
        <hr />
        <section className={styles.slide} id="card-analysis">
          <h2>DESIGN RESEARCH - Current State Analysis</h2>
          <div className={styles.analysis}>
            <Mockup image={current} caption={t("Current product card in the For You feed", "推荐流商品卡现状")} />
            {issues.map(([en, cn]) => (
              <div key={cn}>
                <p lang="en">{en}</p>
                <p lang="zh-CN">{cn}</p>
              </div>
            ))}
          </div>
        </section>
        <hr />
        <section className={styles.slide}>
          <h2>DESIGN RESEARCH - Competitor Analysis</h2>
          <div className={styles.examples}>
            <figure>
              <Mockup image={shop} caption={t("Product offer", "抖音电商商品卡")} />
              <figcaption>Douyin E-commerce</figcaption>
              <span aria-hidden>01</span><span aria-hidden>02</span>
            </figure>
            <figure>
              <Mockup image={local} caption={t("Local deal", "抖音本地生活团购卡")} />
              <figcaption>Douyin local service</figcaption>
              <span aria-hidden>03</span><span aria-hidden>04</span>
            </figure>
          </div>
          <div className={styles.notes}>
            {comparisons.map(([topic, en, cn]) => (
              <div key={topic}>
                <h3>{topic}</h3>
                <p lang="en">{en}</p>
                <p lang="zh-CN">{cn}</p>
              </div>
            ))}
            <div>
              <h3>US FYP / DESIGN IMPLICATION</h3>
              <p lang="zh-CN">美国市场的异形卡应延续推荐流的视觉节奏，突出核心购买理由，并按购买意图区分继续浏览与直达商品详情页两条路径。</p>
            </div>
          </div>
        </section>
        <hr />
        <section className={styles.slide} id="card-goal">
          <h2>{t("DESIGN GOAL & SUCCESS METRICS", "设计目标与衡量指标")}</h2>
          <p className={styles.goal}>{t("Help people move from product discovery to purchase without disrupting the For You feed. Improve how cards showcase products, explain why they’re worth buying and help shoppers explore more options.", FEED_CARD_GOAL_ZH)}</p>
          <div className={styles.panels + " " + styles.metrics}>
            <div>
              <h3>{t("Interest · Product card CTR", "兴趣激发 · 商品卡点击率（CTR）")}</h3>
              <div className={styles.baseline}>
                <strong><WithheldValue zh={zh} /></strong>
                <span>{t("US baseline", "美国市场基线")}<br />{t("Target: higher CTR than the control group", "目标：点击率高于对照组")}</span>
              </div>
              <p>{t("How often does a card impression lead to a product click?", "商品点击次数占商品卡曝光次数的比例，反映商品对用户的吸引力。")}</p>
              <h4>{t("Feed experience guardrails", "推荐流体验护栏指标")}</h4>
              <p>{t("Compared with the control group, the “Not interested” rate should stay flat or fall, and the swipe rate on multi-product cards should stay flat or rise.", "与对照组相比，「不感兴趣」反馈率应持平或下降，多商品卡滑动率应持平或上升。")}</p>
            </div>
            <div>
              <h3>{t("Conversion · GMV per 1,000 impressions (GPM)", "交易转化 · 千次曝光成交额")}</h3>
              <div className={styles.baseline}>
                <strong><WithheldValue zh={zh} /></strong>
                <span>{t("US baseline", "美国市场基线")}<br />{t("Target: higher GPM than the control group", "目标：GPM 高于对照组")}</span>
              </div>
              <p>{t("How much do shoppers spend per 1,000 card impressions?", "每千次商品卡曝光产生的成交金额（GPM），反映单位曝光的交易价值。")}</p>
              <h4>{t("Purchase conversion", "购买转化分析")}</h4>
              <p>{t("Check whether paid orders per 1,000 impressions also rise. Compare new and returning shoppers to see which group drives the change.", "结合每千次曝光的支付订单数，判断 GPM 与订单量是否同步增长。按新老用户拆分指标，分析不同客群对增长的贡献。")}</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
