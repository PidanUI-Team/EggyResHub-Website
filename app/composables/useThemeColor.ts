import { ref } from 'vue';
import { THEME_COLOR_STORAGE_KEY } from '#shared/site';
import { DEFAULT_THEME_COLOR, findThemeColor } from '#shared/theme-colors';

// ============================================================
// 主题色（primary）选择：模块级 ref + localStorage 持久化。
//
// 色板数据来自 shared/theme-colors.ts（Vuetify MD 调色板）。
// 真正把色值写进 Vuetify 运行时由 layout 完成（那里持有 useTheme 实例），
// 这里只维护「当前选中哪个色板」这一份共享状态。
// SSR 首帧一律按默认 indigo，挂载后再读 localStorage，避免 hydration 不一致。
// ============================================================

const currentKey = ref<string>(DEFAULT_THEME_COLOR);

function readStored(): string {
  if (typeof window === 'undefined') return DEFAULT_THEME_COLOR;
  try {
    const value = localStorage.getItem(THEME_COLOR_STORAGE_KEY);
    return value ? findThemeColor(value).key : DEFAULT_THEME_COLOR;
  } catch {
    return DEFAULT_THEME_COLOR;
  }
}

let initialized = false;

/** 初始化：客户端挂载后读一次持久化值（幂等） */
export function initThemeColor(): void {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;
  currentKey.value = readStored();
}

/** 设置主题色并持久化 */
export function setThemeColor(key: string): void {
  const resolved = findThemeColor(key).key;
  currentKey.value = resolved;
  try {
    localStorage.setItem(THEME_COLOR_STORAGE_KEY, resolved);
  } catch {
    // 持久化失败不影响本次切换
  }
}

export function useThemeColor() {
  initThemeColor();
  return { currentKey };
}
