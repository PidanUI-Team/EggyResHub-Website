import { SITE } from '../site';

// 文章 / SEO 共用工具（对齐 PidanUI 官网的 shared/utils/post.ts）。

/** 绝对地址（用于 SEO 的 og:url / canonical） */
export function absoluteUrl(pathname: string): string {
  return new URL(pathname, SITE.mainUrl).href;
}
