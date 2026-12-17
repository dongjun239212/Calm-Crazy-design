export const FEED_CARD_TITLE = "Product cards in the For You feed";

const titles: Record<string, string> = {
  [FEED_CARD_TITLE]: "TikTok 推荐流商品卡设计",
  "Shop framework revamp": "店铺框架改版",
  "Shop decoration solutions": "店铺装修方案",
  "Shop tiering system": "店铺分层体系",
  "Campaign for shop": "店铺营销活动"
};

export function projectTitleZh(title: string) {
  return titles[title] ?? title;
}
