<script setup lang="ts">
import { FRIEND_LINKS } from '~/data/links';

usePageSeo('友情链接', '蛋仔资源站的友情链接，一起看看蛋仔爱好者常去的站点。');
</script>

<template>
  <div class="page-shell">
    <header class="reveal-item">
      <h1 class="text-h4 font-weight-bold mb-1">友情链接</h1>
      <p class="muted-text text-body-2">一些外部站点</p>
    </header>

    <div class="link-grid mt-6 reveal-item">
      <LinkCard v-for="item in FRIEND_LINKS" :key="item.href" :item="item" />
    </div>
  </div>
</template>
