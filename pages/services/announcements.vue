<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';
const { component } = useDynamicPageComponent('announcements');
useHead({
  title: `${useSysBaseConfig('RUNXIN_SYS_NAME')}-新闻公告`,
  meta: [
    {
      name: 'description',
      content: `${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}新闻公告（官方动态/产品更新/维护通知）及时发布云服务器、裸金属服务器及各类云产品的最新上线、功能迭代、活动优惠与运维维护信息，帮助您第一时间了解平台动态与服务变更。`,
    },
    {
      name: 'keywords',
      content: `${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}新闻公告, 官方动态, 产品更新公告, 云服务器维护通知, 平台活动优惠, 服务变更通知`,
    },
  ],
});
</script>

<style lang="scss" scoped></style>
