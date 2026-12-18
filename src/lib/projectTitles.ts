export const FEED_CARD_TITLE = "FYP EC - Recommended Cards Optimization";
export const LEGACY_FEED_CARD_TITLE = "Product cards in the For You feed";

export const FEED_CARD_GOAL_ZH = "在保障 FYP 内容消费体验的前提下，通过重构商品展示框架、优化购买决策信息及探索链路，提升异形卡从兴趣激发到交易转化的整体效率。";

const titles: Record<string, string> = {
  [FEED_CARD_TITLE]: "推荐流电商商品卡优化",
  "Shop framework revamp": "店铺框架改版",
  "Shop decoration solutions": "店铺装修方案",
  "Shop tiering system": "店铺分层体系",
  "Campaign for shop": "店铺营销活动"
};

export function projectTitleZh(title: string) {
  return titles[title] ?? title;
}
