import { useChinese } from "@/lib/preferences";
import keyProject1 from "@/assets/key-project-1.png";
import keyProject2 from "@/assets/key-project-2.png";
import keyProject3 from "@/assets/key-project-3.png";
import keyProject4 from "@/assets/key-project-4.png";
import { LinkToDetail, ProjectCard, ThinkingCard } from "@/components/home";
import { BlackHoleHero } from "@/components/home/BlackHoleHero";
import { PortfolioShell } from "@/components/layout";
import { BODY_PRIMARY, TEXT_SECTION_TITLE, TEXT_STAT_LABEL, TEXT_STAT_NUMBER } from "@/lib/typography";
import { getTopicZh } from "@/lib/thinkingZh";
import { projectTitleZh } from "@/lib/projectTitles";
import { THINKING_TOPICS } from "@/lib/thinkingTopics";

const THINKING_CARDS = THINKING_TOPICS.map((t) => ({
  slug: t.slug,
  title: t.title,
  imageSrcs: t.imageSrcs ?? [],
  gradientFrom: "29.625%",
  blurb: t.blurb,
}));

const PROJECT_CARDS = [
  {
    href: "/detail?title=Shop%20framework%20revamp&from=projects",
    imageSrc: (keyProject1 as { src: string }).src,
    title: "Shop framework revamp",
    description:
      "As a domain for capturing public traffic, retaining user assets, and driving private domain conversion, the store is evolving from platform-driven operations to a co-managed model with merchants. However, the current store framework no longer meets the demands of rapid business growth. Therefore, a more efficient, flexible, and trustworthy framework is essential to support the next phase of development.",
    descriptionZh: "店铺既是平台为商家引流的入口，也是商家留住顾客、促进复购的阵地。随着经营方式从平台主导转向双方共建，我们重新设计了店铺框架，让顾客更容易找到商品，也让商家能灵活展示品牌。",
  },
  {
    href: "/detail?title=Shop%20decoration%20solutions&from=projects",
    imageSrc: (keyProject2 as { src: string }).src,
    title: "Shop decoration solutions",
    description:
      "To elevate customer satisfaction and engagement, we are focusing on optimizing the user journey. This involves refining navigation, improving load times, and personalizing content. By leveraging user feedback and analytics, we aim to create a seamless and intuitive shopping experience that caters to individual preferences.",
    descriptionZh: "从用户反馈和行为数据出发，改善店铺导航、加载速度和个性化推荐。商家可以灵活组织内容，顾客也能更顺畅地从浏览走到购买。",
  },
  {
    href: "/detail?title=Shop%20tiering%20system&from=projects",
    imageSrc: (keyProject3 as { src: string }).src,
    title: "Shop tiering system",
    description:
      "A tiered shop model maps merchant maturity to differentiated tools, exposure, and trust signals—so platform investment aligns with growth stage and sellers always know what to aim for next.",
    descriptionZh: "根据店铺成长阶段，匹配经营工具、曝光机会和信任标识，让商家清楚已有权益和下一步的目标。",
  },
  {
    href: "/detail?title=Campaign%20for%20shop&from=projects",
    imageSrc: (keyProject4 as { src: string }).src,
    title: "Campaign for shop",
    description:
      "End-to-end design for shop-facing campaigns: enrollment, assets, and in-store surfacing—balancing low friction for merchants with clear lift in traffic, participation, and conversion.",
    descriptionZh: "打通商家报名、素材准备和店内展示流程，简化活动配置，让顾客更容易发现优惠，同时关注活动参与率和购买转化。",
  },
] as const;

const STATS = [
  {
    number: "8",
    label: "Years",
    labelZh: "年",
    detail: "I have 8 years of UX design experience across consumer and enterprise products.",
    detailZh: "拥有 8 年用户体验设计经验，涵盖消费者产品和企业产品。",
  },
  {
    number: "3",
    label: "Companies",
    labelZh: "家公司",
    detail: "I have worked at 3 large internet companies in China.",
    detailZh: "曾在国内 3 家大型互联网公司工作。",
  },
  {
    number: "12+",
    label: "Projects",
    labelZh: "个项目",
    detail: "I have led over 12 key design projects from 0 to 1 or major upgrades.",
    detailZh: "主导过 12 个以上重点项目，涵盖从零到一的设计和大型改版。",
  },
] as const;

const EXPERIENCES = [
  {
    period: "2021.05 - 2035.05",
    company: "TikTok",
    role: "SENIOR UX DESIGNER",
    roleZh: "高级用户体验设计师",
    summary:
      "As the point of contact for the store and showcase domain, I spearheaded initiatives to enhance entrance traffic, optimize landing page conversion rates, and foster promotion and seller trust. I successfully elevated brand awareness through strategic projects, including a comprehensive revamp of the store's default homepage.",
    summaryZh: "负责店铺与橱窗的体验设计，带领团队提升进店流量与落地页转化，优化营销体验和商家信任信息的展示。主导店铺默认首页改版，让品牌更容易被顾客识别。",
  },
  {
    period: "2019.04 - 2021.01",
    company: "LIGHTINTHEBOX",
    role: "UX DESIGNER",
    roleZh: "用户体验设计师",
    summary:
      "Accountable for the specialized visual and interactive design of the ezbuy and LITB shopping platforms, focusing on the iterative enhancements of the homepage, shopping cart interface, login and registration pages, as well as daily operational functionalities.",
    summaryZh: "负责 ezbuy 和 LITB 购物平台的视觉与交互设计，持续优化首页、购物车、登录及注册流程，并支持日常电商运营。",
  },
  {
    period: "2018.07 - 2019.01",
    company: "IQIYI",
    role: "UI DESIGNER",
    roleZh: "界面设计师",
    summary:
      "Facilitate the daily iteration needs of the TVGO APP, ensuring thorough visual inspections and acceptance criteria are met for each version.",
    summaryZh: "参与 TVGO 应用的日常迭代，逐版本检查视觉还原度，完成设计验收。",
  },
] as const;

const CONTACTS = [
  { label: "WeChat", labelZh: "微信", value: "dongjun 239212", wrapClassName: "whitespace-nowrap" },
  { label: "Mobile", labelZh: "手机", value: "+86 150 7169 7874", wrapClassName: "whitespace-nowrap" },
  { label: "Email", labelZh: "邮箱", value: "dongjun239212@gmail.com", wrapClassName: "whitespace-normal break-all" },
] as const;

export function HomeMain() {
  const zh = useChinese();
  return (
    <main className="min-w-0 flex-1">
        <BlackHoleHero />

        {/* KEY PROJECTS */}
        <section id="projects" tabIndex={-1} className="border-b border-foreground focus:outline-none">
          <div className="flex items-center justify-start px-[var(--section-px)] pb-[var(--section-block-pb)] pt-[var(--section-title-pt)]">
            <h2 className={`${TEXT_SECTION_TITLE} text-left`}>
              {zh ? "精选作品" : "KEY PROJECTS"}
            </h2>
          </div>
          <div className="flex flex-col gap-10 px-[var(--section-px)] pb-[var(--section-block-pb)] pt-5">
            <div className="grid gap-10 md:grid-cols-2">
              {PROJECT_CARDS.map((project) => (
                <LinkToDetail
                  key={project.title}
                  href={project.href}
                  className="flex min-h-0 flex-1 no-underline text-inherit"
                >
                  <ProjectCard
                    imageSrc={project.imageSrc}
                    title={zh ? projectTitleZh(project.title) : project.title}
                    description={zh ? project.descriptionZh : project.description}
                  />
                </LinkToDetail>
              ))}
            </div>
          </div>
        </section>

        {/* DESIGN THINKING */}
        <section id="thinking" tabIndex={-1} className="border-b border-foreground focus:outline-none">
          <div className="flex items-center justify-start px-[var(--section-px)] pb-[var(--section-block-pb)] pt-16">
            <h2 className={`${TEXT_SECTION_TITLE} text-left`}>
              {zh ? "设计随笔" : "DESIGN THINKING"}
            </h2>
          </div>
          <div className="grid gap-10 px-[var(--section-px)] pb-16 pt-5 md:grid-cols-2 lg:grid-cols-3">
            {THINKING_CARDS.map((card) => (
              <LinkToDetail
                key={card.slug}
                href={`/detail?from=thinking&thinking=${encodeURIComponent(card.slug)}&title=${encodeURIComponent(card.title)}`}
                className="block no-underline text-inherit"
              >
                <ThinkingCard
                  title={zh ? getTopicZh(card.slug).title : card.title}
                  imageSrcs={card.imageSrcs}
                  gradientFrom={card.gradientFrom}
                  blurb={zh ? getTopicZh(card.slug).blurb : card.blurb}
                />
              </LinkToDetail>
            ))}
          </div>
        </section>

        {/* ABOUT ME */}
        <section id="about" tabIndex={-1} className="border-b border-foreground focus:outline-none">
          <div className="flex items-center justify-start px-[var(--section-px)] pb-[var(--section-block-pb)] pt-[var(--section-title-pt)]">
            <h2 className={`${TEXT_SECTION_TITLE} text-left`}>
              {zh ? "关于我" : "ABOUT ME"}
            </h2>
          </div>
          <div className="flex flex-col px-[var(--section-px)] pb-10 pt-5 md:pb-12 lg:pb-[60px]">
            <div className="bg-[var(--surface-muted)] p-4 md:p-6 lg:p-10 xl:p-[60px]">
              <div className="flex w-full flex-col gap-10 md:gap-12 lg:gap-[48px] xl:gap-[60px] lg:max-w-none">
                {/* 简介 + 数据：Figma 同一块，仅一条底边 */}
                <div className="flex flex-col gap-10 border-b border-foreground pb-[48px] md:pb-[60px]">
                  <div className="flex flex-col gap-4 md:gap-5">
                    <p className="max-w-[14ch] text-3xl font-bold leading-[1.25] sm:text-4xl md:text-5xl lg:text-[56px]">
                      {zh ? "你好，我是 Jun Dong。" : "Hey, I'm Jun Dong."}
                    </p>
                    <p className="max-w-[18ch] text-2xl font-medium leading-[1.25] sm:text-3xl md:text-[32px]">
                      {zh ? "很高兴认识你！" : "Nice to meet you!"}
                    </p>
                  </div>
                  <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {STATS.map((item) => (
                      <StatBlock
                        key={item.label}
                        number={item.number}
                        label={zh ? item.labelZh : item.label}
                        detail={zh ? item.detailZh : item.detail}
                      />
                    ))}
                  </div>
                </div>

                {/* 经历：一块一条底边，无左侧竖线 */}
                <div className="flex flex-col gap-10 border-b border-foreground pb-[60px] md:gap-10">
                  {EXPERIENCES.map((experience) => (
                    <ExperienceBlock key={experience.period} {...experience}
                      role={zh ? experience.roleZh : experience.role}
                      summary={zh ? experience.summaryZh : experience.summary} />
                  ))}
                </div>

                {/* 联系方式：在小屏上拆行，大屏保持一行 */}
                <div className="flex flex-col flex-wrap gap-4 text-lg font-bold sm:flex-row sm:items-center sm:gap-8 md:text-2xl">
                  {CONTACTS.map((contact) => (
                    <span key={contact.label} className={contact.wrapClassName}>
                      <span className="text-foreground/65">{zh ? contact.labelZh : contact.label}</span>{" "}
                      <span className="break-all">{contact.value}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="flex items-center justify-center px-[var(--section-px)] py-16">
          <p className="font-playfair text-center text-2xl font-bold italic leading-[1.2]">
            {zh ? "我不需要思想钢印，我是自己信念的主人。" : "I don't need a Thought Stamp—I am the master of my own convictions."}
          </p>
        </footer>
      </main>
  );
}

export default function HomePage() {
  return (
    <PortfolioShell isDetail={false} detailFromSection={null}>
      <HomeMain />
    </PortfolioShell>
  );
}

function StatBlock({
  number,
  label,
  detail,
}: {
  number: string;
  label: string;
  detail: string;
}) {
  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-baseline gap-2.5">
        <span className={TEXT_STAT_NUMBER}>
          {number}
        </span>
        <span className={TEXT_STAT_LABEL}>{label}</span>
      </div>
      <p className={`max-w-[34ch] ${BODY_PRIMARY}`}>
        {detail}
      </p>
    </div>
  );
}

type ExperienceBlockProps = {
  period: string;
  company: string;
  role: string;
  summary: string;
};

function ExperienceBlock({ period, company, role, summary }: ExperienceBlockProps) {
  return (
    <div className="flex gap-6 md:gap-8">
      <div className="flex min-w-0 flex-1 flex-col pl-0">
        <div className="flex flex-wrap items-baseline gap-10 text-2xl font-bold">
          <span className="font-semibold tabular-nums text-foreground/60">{period}</span>
          <span>{company}</span>
          <span className="font-semibold text-foreground/90">{role}</span>
        </div>
        <p className="mt-3 text-base leading-[1.3] text-foreground/70 md:mt-4">{summary}</p>
      </div>
    </div>
  );
}
