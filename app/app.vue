<script setup lang="ts">
import { withSiteSuffix } from '#shared/utils/title';

// 全局标题模板：所有页面标题统一补「· 蛋仔资源站」后缀。
// 已含品牌名的标题不重复追加（见 withSiteSuffix）。
useHead({
  titleTemplate: (title) => withSiteSuffix(title),
});
</script>

<template>
  <!-- VApp 外壳放在 default.vue 布局里（唯一实例），这里只负责页面编排。 -->
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
