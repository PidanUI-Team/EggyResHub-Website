// ============================================================
// 主题色板（单一数据源）
//
// 色值取自 Vuetify 内置的 Material Design 调色板（vuetify/util/colors），
// 不再使用手写品牌色。新增色板：在 THEME_COLORS 里加一项即可，
// 下拉菜单、持久化、运行时换色都会自动包含它。
//
// 每个色板含：
//   key        存储与下拉 value（稳定标识，勿随意改）
//   label      下拉显示名
//   palette    对应 MD 色板名（仅注释用途，色值以 shades 为准）
//   shades     light/dark 两套主题的 primary 与 primary-soft
//   experimental 实验性颜色（下拉里标注）
// ============================================================

export interface ThemeColor {
  key: string;
  label: string;
  palette: string;
  shades: {
    light: { primary: string; soft: string };
    dark: { primary: string; soft: string };
  };
  experimental?: boolean;
}

/** 从 MD 色板生成一组深浅配色：浅色主题用 base，深色主题用 lighten1 */
function mdShades(base: string, light: string, soft: string, softDark: string) {
  return {
    light: { primary: base, soft },
    dark: { primary: light, soft: softDark },
  };
}

export const THEME_COLORS: ThemeColor[] = [
  {
    key: 'red',
    label: '红',
    palette: 'red',
    shades: mdShades('#f44336', '#ef5350', '#ffcdd2', '#b71c1c'),
  },
  {
    key: 'deep-orange',
    label: '橙红',
    palette: 'deepOrange',
    shades: mdShades('#ff5722', '#ff7043', '#ffe0b2', '#bf360c'),
  },
  {
    key: 'orange',
    label: '橙',
    palette: 'orange',
    experimental: true,
    shades: mdShades('#ff9800', '#ffa726', '#ffe0b2', '#e65100'),
  },
  {
    key: 'pink',
    label: '粉',
    palette: 'pink',
    shades: mdShades('#e91e63', '#ec407a', '#f8bbd0', '#880e4f'),
  },
  {
    key: 'green',
    label: '绿',
    palette: 'green',
    shades: mdShades('#4caf50', '#66bb6a', '#c8e6c9', '#1b5e20'),
  },
  {
    key: 'teal',
    label: '蓝绿',
    palette: 'teal',
    shades: mdShades('#009688', '#26a69a', '#b2dfdb', '#004d40'),
  },
  {
    key: 'blue',
    label: '蓝',
    palette: 'blue',
    shades: mdShades('#2196f3', '#42a5f5', '#bbdefb', '#0d47a1'),
  },
  {
    key: 'indigo',
    label: '深蓝',
    palette: 'indigo',
    shades: mdShades('#3f51b5', '#5c6bc0', '#c5cae9', '#1a237e'),
  },
  {
    key: 'purple',
    label: '紫',
    palette: 'purple',
    shades: mdShades('#9c27b0', '#ab47bc', '#e1bee7', '#4a148c'),
  },
  {
    key: 'deep-purple',
    label: '深紫',
    palette: 'deepPurple',
    shades: mdShades('#673ab7', '#7e57c2', '#d1c4e9', '#311b92'),
  },
];

/** 默认主题色（深蓝 indigo） */
export const DEFAULT_THEME_COLOR = 'indigo';

/** 按 key 取色板，找不到时回退默认 */
export function findThemeColor(key: string): ThemeColor {
  return (
    THEME_COLORS.find((item) => item.key === key) ??
    THEME_COLORS.find((item) => item.key === DEFAULT_THEME_COLOR)!
  );
}

/** 下拉菜单数据（label 带「实验性」标注） */
export function themeColorItems(): { value: string; title: string }[] {
  return THEME_COLORS.map((item) => ({
    value: item.key,
    title: item.experimental ? `${item.label}（实验性）` : item.label,
  }));
}
