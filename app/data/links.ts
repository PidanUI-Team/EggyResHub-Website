import type { LinkItem } from '#shared/types/resource';

// 友情链接：内容目前先从 PidanUI 官网复制（app/data/socialLinks.ts 的 FRIEND_LINKS），
// 图标统一换成 MDI / Simple Icons（本项目只装这两个集合）。
// 后续按本站实际合作站点调整，只改数据文件、不动版式。
export const FRIEND_LINKS: LinkItem[] = [
  {
    title: 'PidanUI 官网',
    description: 'PidanUI 蛋仔风格桌面美化项目的官方站点',
    href: 'https://pidanui.eggycore.top',
    icon: 'mdi:palette-outline',
  },
  {
    title: 'EggyHub',
    description: '由水杨酸酸开发的蛋码非官方社区网站',
    href: 'https://eggyhub.top',
    icon: 'mdi:tools',
  },
  {
    title: '蛋仔资源站（WordPress旧站）',
    description: '蛋仔资源站的旧站点',
    href: 'https://eggyreshub.wordpress.com',
    icon: 'simple-icons:wordpress',
  },
  {
    title: 'EggyUI / PidanUI 文档站',
    description: '项目使用文档与常见问题汇总',
    href: 'https://eggyuidocs.wordpress.com',
    icon: 'mdi:text-box-outline',
  },
  {
    title: '晨溪部落格',
    description: '一名技术爱好者高中生的博客',
    href: 'https://www.chenxiy.top',
    icon: 'mdi:blog-outline',
  },
  {
    title: 'BSOD-MEMZ的个人基地',
    description: '个人技术站，分享桌面美化与折腾记录',
    href: 'https://xxtsoft.top',
    icon: 'simple-icons:windows',
  },
  {
    title: '红蓝灯的秘密基地',
    description: '个人博客，记录各类小项目与想法',
    href: 'https://cn-rbl.github.io',
    icon: 'mdi:lightbulb-outline',
  },
  {
    title: '冷域观者的个人网站',
    description: '数字身份与创作档案站点',
    href: 'https://coldfield.skystarlight.top',
    icon: 'mdi:image-outline',
  },
];
