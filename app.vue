<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script lang="ts" setup>
// 设置全局元标签
useHead({
  link: [{ rel: 'icon', type: 'image/x-icon', href: useSysBaseConfig('RUNXIN_WEBSITE_ICON_URL') }],
});
</script>
