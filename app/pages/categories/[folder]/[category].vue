<script setup lang="ts">
import { computed } from 'vue';
import { useCategoryView } from '~/composables/useResources';
import { folderLabel } from '~/data/folders';

// 分类三层结构 · 第三层：文件夹 + 分类下的文章列表
// 路由已由 nuxt.config 的 pages:extend 拍平成独立页面，层间切换走全局 pageTransition。
const route = useRoute();
const folder = () => String(route.params.folder ?? '');
const category = () => String(route.params.category ?? '');
const { title, summary, source } = useCategoryView(folder, category);

usePageSeo(
  computed(() => {
    const label = folderLabel(folder());
    return label === category() ? `分类：${category()}` : `${label} · ${category()}`;
  }),
  computed(() => `${folderLabel(folder())}下「${category()}」分类的蛋仔资源。`),
);
</script>

<template>
  <ResourceListView
    :title="title"
    :summary="summary"
    :source="source"
    :page="1"
    :base-path="`/categories/${folder()}/${encodeURIComponent(category())}`"
    :back-to="`/categories/${folder()}`"
    :back-label="`返回 ${folderLabel(folder())}`"
  />
</template>
