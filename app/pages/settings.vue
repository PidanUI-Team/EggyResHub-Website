<script setup lang="ts">
// 站点设置：顶栏主题色开关 + 主题色下拉 + 深色模式下拉 + 关于对话框入口。
// 顶栏主题色由 useTopbarAccent 共享；主题色板来自 shared/theme-colors.ts；
// 深色模式直接绑定 useSiteTheme 的 mode（与顶栏切换按钮共享）。
import { computed, onMounted, ref } from 'vue';
import { DEFAULT_THEME_COLOR, themeColorItems } from '#shared/theme-colors';
import { useSiteTheme, type ThemeMode } from '~/composables/useSiteTheme';
import { setTopbarAccent, useTopbarAccent } from '~/composables/useTopbarAccent';
import { setThemeColor, useThemeColor } from '~/composables/useThemeColor';

usePageSeo('站点设置', '调整蛋仔资源站的主题色、顶栏外观、深色模式与站点信息。');

const { mode, setMode } = useSiteTheme();
const { accent } = useTopbarAccent();
const { currentKey } = useThemeColor();

// SSR 首帧按默认渲染，挂载后再显示真实值，避免 hydration 不一致。
const mounted = ref(false);
onMounted(() => {
  mounted.value = true;
});

const THEME_OPTIONS: { value: ThemeMode; title: string }[] = [
  { value: 'auto', title: '跟随系统' },
  { value: 'light', title: '浅色模式' },
  { value: 'dark', title: '深色模式' },
];

const shownMode = computed<ThemeMode>(() => (mounted.value ? mode.value : 'auto'));
const shownAccent = computed(() => mounted.value && accent.value);
const shownColorKey = computed(() => (mounted.value ? currentKey.value : DEFAULT_THEME_COLOR));

const aboutRef = ref<InstanceType<typeof AboutDialog> | null>(null);
</script>

<template>
  <div class="page-shell">
    <header class="reveal-item">
      <h1 class="text-h4 font-weight-bold mb-1">站点设置</h1>
      <p class="muted-text text-body-2">自定义本站的外观与查看站点信息</p>
    </header>

    <VCard variant="outlined" class="settings-card mt-6 reveal-item">
      <VCardText class="pa-0">
        <div class="setting-row">
          <div class="setting-row__text">
            <p class="setting-row__title">在网站顶栏显示主题色</p>
            <p class="setting-row__hint">开启后顶栏将使用站点主题色填充</p>
          </div>
          <VSwitch
            :model-value="shownAccent"
            :disabled="!mounted"
            hide-details
            color="primary"
            aria-label="在网站顶栏显示主题色"
            @update:model-value="setTopbarAccent"
          />
        </div>

        <div class="setting-row">
          <div class="setting-row__text">
            <p class="setting-row__title">主题色</p>
            <p class="setting-row__hint">选择站点主色调，基于 Material Design 调色板</p>
          </div>
          <VSelect
            :model-value="shownColorKey"
            :items="themeColorItems()"
            item-title="title"
            item-value="value"
            :disabled="!mounted"
            hide-details
            color="primary"
            class="setting-row__select"
            aria-label="主题色"
            @update:model-value="setThemeColor"
          />
        </div>

        <div class="setting-row">
          <div class="setting-row__text">
            <p class="setting-row__title">深色模式设置</p>
            <p class="setting-row__hint">与顶栏的深浅色切换按钮共享设置</p>
          </div>
          <VSelect
            :model-value="shownMode"
            :items="THEME_OPTIONS"
            item-title="title"
            item-value="value"
            :disabled="!mounted"
            hide-details
            color="primary"
            class="setting-row__select"
            aria-label="深色模式设置"
            @update:model-value="setMode"
          />
        </div>

        <div class="setting-row">
          <div class="setting-row__text">
            <p class="setting-row__title">关于本站</p>
            <p class="setting-row__hint">查看站点简介、技术栈与版权声明</p>
          </div>
          <VBtn variant="outlined" color="primary" @click="aboutRef?.open()">
            <Icon name="mdi:information-outline" size="18" class="mr-1" aria-hidden="true" />
            查看
          </VBtn>
        </div>

        <div class="setting-row">
          <div class="setting-row__text">
            <p class="setting-row__title">网站源代码</p>
            <p class="setting-row__hint">查看本网站的源代码仓库</p>
          </div>
          <VBtn
            variant="outlined"
            color="primary"
            href="https://github.com/PidanUI-Team/EggyResHub-Website"
            target="_blank"
          >
            <Icon name="mdi:github" size="18" class="mr-1" aria-hidden="true" />
            查看
          </VBtn>
        </div>
      </VCardText>
    </VCard>

    <AboutDialog ref="aboutRef" />
  </div>
</template>

<style scoped lang="scss">
.settings-card {
  max-width: 720px;
  overflow: hidden;
}
.setting-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 18px 20px;

  & + & {
    border-top: 1px solid rgba(var(--v-theme-on-surface), 0.1);
  }
}
.setting-row__text {
  min-width: 0;
}
.setting-row__title {
  font-size: 0.95rem;
  font-weight: 600;
  color: rgb(var(--v-theme-on-surface));
}
.setting-row__hint {
  margin-top: 2px;
  font-size: 0.8rem;
  color: rgba(var(--v-theme-on-surface), 0.6);
}
.setting-row__select {
  max-width: 180px;
}
@media (max-width: 600px) {
  .setting-row {
    flex-wrap: wrap;
  }
}
</style>
