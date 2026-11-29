import type { Tip } from '#shared/types/resource';

export const ANNOUNCEMENTS: string[] = [
  '2026/11/30：本站完成架构升级，正式焕新，欢迎大家访问。',
  '新站基于Nuxt 4 + Vuetify 4 + TypeScript + Sass构建，终于不用博客主题了（）',
  'WordPress上的旧站还会作为备用站继续开放。',
];

// 首页「蛋仔小技巧」列表内容。
export const HOME_TIPS: Tip[] = [
  {
    icon: 'mdi:run-fast',
    title: '跳滚组合增加跳远距离',
    description: '开启滚动瞬间按下跳跃，跳远距离比普通跳跃更远，跨大坑、过悬崖关卡非常实用。',
  },
  {
    icon: 'mdi:jump',
    title: '跳扑实现远距离弹射',
    description: '空中跳跃后立刻点扑倒，同时推动方向键，可以打出更远的弹射位移，跨越缺口关卡必备。',
  },
  {
    icon: 'mdi:sword',
    title: '咸鱼加扑延长攻击距离',
    description: '使用咸鱼道具同时按下扑，可以有效增加攻击距离，决赛圈更容易将对手打出场外。',
  },
  {
    icon: 'mdi:bomb',
    title: '炸弹可主动把控引爆时机',
    description: '手持炸弹不要立刻抛出，可掐好引爆时间再丢出，避免把自己一并炸下深渊。',
  },
  {
    icon: 'mdi:cube-outline',
    title: '善用弹球借力实现高跳',
    description: '向地面投掷弹球，弹球弹起瞬间踩上去，借助反弹力完成二次跳高，快速登上高台。',
  },
  {
    icon: 'mdi:transit-connection-variant',
    title: '传送门用来干扰对手走位',
    description:
      '一个门放在脚下，另一个丢向对手落点，对手踩中就会被传送回来，用来制裁追击你的敌人。',
  },
  {
    icon: 'mdi:shield-outline',
    title: '生存赛尽量贴边缘走位',
    description: '生存决赛不要扎堆人群，贴地图边缘移动，减少被多人道具同时命中、撞出场外的风险。',
  },
  {
    icon: 'mdi:timer-outline',
    title: '记住道具箱刷新时间',
    description:
      '生存模式道具箱存在固定刷新节奏，掐时间蹲守刷新点，可以优先抢夺冰冻、烟雾弹这类强势道具。',
  },
  {
    icon: 'mdi:map-marker-path',
    title: '多熟悉地图捷径与存档点',
    description: '竞速关卡多练习熟悉近路，注意存档点位，失误复位后可以快速回到关键位置追回时间。',
  },
  {
    icon: 'mdi:hand-wave',
    title: '举人可以打断对手动作',
    description: '靠近对手按下抓取举起，能够打断对方扑跳、使用道具的动作，打乱对手进攻节奏。',
  },
  {
    icon: 'mdi:weather-snowy',
    title: '冰冻道具预判释放更有效',
    description: '不要对着当前位置释放冰冻，预判对手下一步走位再丢，大幅提升冰冻命中成功率。',
  },
  {
    icon: 'mdi:alert-circle-outline',
    title: '躲避滚筒注意观察旋转方向',
    description: '滚筒类机关不要盲目硬冲，看清滚筒转向，顺着转动方向通过，防止被直接撞飞出局。',
  },
];
