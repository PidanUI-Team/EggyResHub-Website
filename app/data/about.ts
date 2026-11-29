import type { AboutItem } from '#shared/types/resource';

export const ABOUT_INTRO = '蛋仔资源站是由《蛋仔派对》爱好者打造的一个蛋仔相关资源站点。';

export const ABOUT_ITEMS: AboutItem[] = [
  {
    title: '技术栈',
    content: '本网站基于Nuxt 4 + Vuetify 4 + TypeScript + Sass构建。',
  },
  {
    title: '开源许可',
    content: '本网站源代码采用 AGPL v3 许可证开源，禁止商业用途。',
  },
  {
    title: '版权声明',
    content:
      '本项目为《蛋仔派对》相关资源收集站，由《蛋仔派对》爱好者打造，非《蛋仔派对》官方站点，禁止将本网站及其衍生作品用于商业用途。《蛋仔派对》是网易游戏的注册商标，本网站与网易无任何隶属或赞助关系。',
  },
];
