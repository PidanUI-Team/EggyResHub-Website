<script setup lang="ts">
import { useAllResources, pinnedFirst } from '~/composables/useResources';

const route = useRoute();
const page = computed(() => Number(route.params.page) || 1);

usePageSeo(
  computed(() => withPageSuffix('全部资源', page.value)),
  '按发布时间浏览蛋仔资源站的全部壁纸、桌面组件、实用工具与教程。',
);

const all = useAllResources();
const source = () => pinnedFirst(all.value);
</script>

<template>
  <ResourceListView
    title="全部资源"
    summary="按发布时间排列，置顶资源优先"
    :source="source"
    :page="page"
    base-path="/resources"
  />
</template>
