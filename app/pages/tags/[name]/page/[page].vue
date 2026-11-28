<script setup lang="ts">
import { useAllResources, filterByTerm, pinnedFirst } from '~/composables/useResources';

const route = useRoute();
const name = computed(() => String(route.params.name ?? ''));
const page = computed(() => Number(route.params.page) || 1);
const all = useAllResources();
const source = () => pinnedFirst(filterByTerm(all.value, 'tags', name.value));

usePageSeo(
  computed(() => withPageSuffix(`标签：#${name.value}`, page.value)),
  computed(() => `带有「${name.value}」标签的蛋仔资源。`),
);
</script>

<template>
  <ResourceListView
    :title="`标签：#${name}`"
    summary="该标签下的资源"
    :source="source"
    :page="page"
    :base-path="`/tags/${encodeURIComponent(name)}`"
  />
</template>
