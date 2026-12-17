import Image from "next/image";
import cover from "@/assets/feed-cards.webp";
import { useChinese } from "@/lib/preferences";
import { BODY_PRIMARY, TEXT_SECTION_TITLE, TEXT_SUBTITLE } from "@/lib/typography";

const observations = [
  {
    title: "The switch from video to product",
    titleZh: "从视频切到商品，画面突然变了",
    body: "On the cards I reviewed, the background often had little in common with the product photo. The shift from a full-screen video to a block of unrelated color drew attention to the interruption before the product.",
    bodyZh: "我看到的部分卡片里，背景色和商品主图缺少联系。从全屏视频滑到一整块色底，最先引起注意的可能是画面的突变，商品本身反而退到了后面。",
  },
  {
    title: "Popularity leaves a question unanswered",
    titleZh: "大家都在买，和我有什么关系？",
    body: "A message about how many people bought a pair of boots tells me the boots are popular. If I’m looking for something to wear in the rain, I still need to know whether they keep my feet dry.",
    bodyZh: "一双靴子的销量能说明它受欢迎。可如果我想找一双雨天穿的鞋，我最想知道的是它防不防水。泛泛的推荐理由没有回答这个问题。",
  },
  {
    title: "Several labels, one offer",
    titleZh: "同一个优惠，出现了好几次",
    body: "A sale badge, a coupon and a crossed-out price could all describe the same saving. When they carried equal weight, shoppers had to work out which offers applied and what they would actually pay.",
    bodyZh: "促销标签、优惠券和划线价有时说的是同一笔优惠。几条信息同样醒目，用户就得自己判断哪些优惠能用、能否叠加，最后到底要付多少钱。",
  },
];

const checks = [
  {
    title: "Interest",
    titleZh: "商品是否引起兴趣",
    body: "When a card appears, do more people choose to open the product details or browse another item?",
    bodyZh: "看到商品卡后，用户是否更愿意点开商品详情，或继续浏览卡片里的其他商品？",
  },
  {
    title: "Purchase",
    titleZh: "兴趣能否延续到购买",
    body: "With similar exposure, do the cards lead to more paid orders and higher sales? I’d check first-time and returning shoppers separately.",
    bodyZh: "在曝光量相近时，商品卡能否带来更多支付订单和更高的销售额？我会分别看新客和老客的表现。",
  },
  {
    title: "Viewing experience",
    titleZh: "看视频的体验是否受影响",
    body: "Are people more likely to select “Not interested”? A rise in clicks would mean less if more viewers also wanted the card gone.",
    bodyZh: "选择「不感兴趣」的人是否也变多了？如果点击和反感同时增加，就需要重新判断这次改动的价值。",
  },
];

export function FeedCardStudy() {
  const zh = useChinese();
  return (
    <article id="feed-cards" className="px-5 md:px-[60px]">
      <div className="mx-auto flex max-w-[96ch] flex-col gap-12 md:gap-16">
        <div className="space-y-7">
          <p className="text-xl leading-relaxed text-pretty md:text-2xl">
            {zh
              ? "在 TikTok 推荐流里，一张商品卡夹在两段视频之间。用户随时可以划走。怎样让人一眼看出商品值不值得停留，又能顺畅地继续看视频？"
              : "On TikTok, a product card sits between two videos. The next video is a swipe away. How can a card give someone a reason to pause without getting in the way?"}
          </p>
          <figure>
            <Image
              src={cover}
              alt={zh ? "靴子的商品特写与上衣的穿搭场景并排展示" : "A close-up of boots alongside a top shown on a model"}
              className="h-auto w-full"
              priority
            />
            <figcaption className="mt-3 text-sm leading-relaxed text-foreground/65">
              {zh ? "商品卡示意图，文案仅作示例。项目数据已省略。" : "Illustrative cards with sample copy. Project figures are omitted."}
            </figcaption>
          </figure>
        </div>
        <section className="space-y-7">
          <h2 className={TEXT_SECTION_TITLE}>{zh ? "现有卡片的问题" : "Where the cards lost focus"}</h2>
          {observations.map((item) => (
            <div key={item.title} className="space-y-2">
              <h3 className={TEXT_SUBTITLE}>{zh ? item.titleZh : item.title}</h3>
              <p className={BODY_PRIMARY}>{zh ? item.bodyZh : item.body}</p>
            </div>
          ))}
        </section>
        <section className="space-y-5">
          <h2 className={TEXT_SECTION_TITLE}>{zh ? "商品卡与团购卡的差别" : "What changes with the offer?"}</h2>
          <p className={BODY_PRIMARY}>
            {zh
              ? "我对比了商品推荐卡和本地生活团购卡。两类卡片都先用图片让人看懂卖的是什么，接下来要回答的问题却不同。买衣服时，用户关心用券后要付多少钱、退货是否方便。买一张饮品券时，附近哪家店能用，可能比打几折更重要。"
              : "I compared shopping cards with local deals in the feed. Both led with a picture, but the next question depended on the offer. For a shirt, I might check the price after a coupon and the return policy. For a drink voucher, I need to know whether the café near me accepts it."}
          </p>
          <p className={BODY_PRIMARY}>
            {zh
              ? "这也是我给商品卡定下的设计目标：让用户先看清商品，再看懂一个与自己有关的购买理由。想了解的人能查看详情或继续挑选，没兴趣的人也能轻松跳过。"
              : "That comparison shaped my design goal. Let viewers recognize the product, understand one benefit that matters to them, then decide whether to see details, explore similar items or move on."}
          </p>
        </section>
        <section className="space-y-5">
          <h2 className={TEXT_SECTION_TITLE}>{zh ? "如何评估设计" : "How I’d evaluate the design"}</h2>
          <p className={BODY_PRIMARY}>
            {zh ? "我会对照现有卡片，从购物和观看两方面判断改动是否有效。" : "I’d compare a new card with the current one, looking at both shopping decisions and the experience of watching the feed."}
          </p>
          <dl>
            {checks.map((item) => (
              <div key={item.title} className="grid gap-2 border-t border-foreground/15 py-5 md:grid-cols-[30%_1fr] md:gap-6">
                <dt className="font-semibold leading-relaxed">{zh ? item.titleZh : item.title}</dt>
                <dd className={BODY_PRIMARY}>{zh ? item.bodyZh : item.body}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </article>
  );
}
