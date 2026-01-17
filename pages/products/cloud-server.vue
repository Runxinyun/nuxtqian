<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';
const { component } = useDynamicPageComponent('cloud_server');
const siteName = useSysBaseConfig('RUNXIN_SYS_NAME');
const route = useRoute();
const runtimeConfig = useRuntimeConfig();

const title = `${siteName}-云服务器（弹性云主机）按需购买分钟开通`;
const description = `${siteName}-云服务器提供高性能可扩展计算资源，支持按需/包年包月，分钟级开通，适用于网站、应用、数据库与企业上云；提供7×24技术支持与稳定SLA保障。`;

const canonical = `/public/logo.png`;

useSeoMeta({
  title,
  description,
  keywords: `${siteName}云服务器,${siteName}云主机,弹性云服务器,云服务器购买,云服务器租用,ECS,高性能云计算`,
  ogTitle: title,
  ogDescription: description,
  ogType: 'website',
  ogUrl: canonical,
  ogImage: canonical,
  twitterCard: 'summary_large_image',
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: canonical,
});
useHead({
  link: [{ rel: 'canonical', href: canonical }],
});
</script>

<style lang="scss" scoped></style>
