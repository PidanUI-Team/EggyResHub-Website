import { SITE } from '../site';

// 页面标题后缀工具：统一给各页 <title> 补上「· 蛋仔资源站」。
// app.vue 注册为全局 titleTemplate，兜底 error.vue 等未显式设标题的页面。

/** 标题后缀（与品牌名之间用中点分隔） */
const SUFFIX = `· ${SITE.brand}`;

/**
 * 给页面标题补上站点后缀。
 *
 * 标题里已经出现品牌名的直接原样返回，避免
 * 「蛋仔资源站 · 一站式获取蛋仔派对相关资源 · 蛋仔资源站」这种重复。
 */
export function withSiteSuffix(title?: string | null): string {
  const text = String(title ?? '').trim();
  if (!text) return SITE.brand;
  if (text.includes(SITE.brand)) return text;
  return `${text} ${SUFFIX}`;
}
