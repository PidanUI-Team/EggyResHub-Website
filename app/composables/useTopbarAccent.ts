import { ref } from 'vue';
import { TOPBAR_ACCENT_STORAGE_KEY } from '#shared/site';

// ============================================================
// 顶栏是否使用主题色（站点设置页开关）
//
// 默认关闭（顶栏用 surface），开启后顶栏渲染品牌主题色。
// 状态提升为模块级 ref：顶栏与设置页开关共享同一份。
// SSR 首帧一律按关闭渲染，挂载后再读 localStorage，避免 hydration 不一致。
// ============================================================

const accent = ref(false);

function readStored(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return localStorage.getItem(TOPBAR_ACCENT_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

let initialized = false;

/** 初始化：客户端挂载后读一次持久化值（幂等） */
export function initTopbarAccent(): void {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;
  accent.value = readStored();
}

/** 设置开关并持久化 */
export function setTopbarAccent(next: boolean): void {
  accent.value = next;
  try {
    localStorage.setItem(TOPBAR_ACCENT_STORAGE_KEY, next ? '1' : '0');
  } catch {
    // 持久化失败不影响本次切换
  }
}

export function useTopbarAccent() {
  initTopbarAccent();
  return { accent };
}
