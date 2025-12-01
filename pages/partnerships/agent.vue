<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';
const { component } = useDynamicPageComponent('agent');
useHead({
  title: `${useSysBaseConfig('RUNXIN_SYS_NAME')}-代理合作`,
  meta: [
    {
      name: 'description',
      content: `${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}代理合作（渠道合作/经销商招募/合作伙伴计划）面向企业与个人开放云产品代理与分销权益，提供专属折扣、推广支持、技术培训与售前售后协同，助力合作伙伴共同拓展云服务器、裸金属服务器等业务市场。`,
    },
    {
      name: 'keywords',
      content: `${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}代理合作, 云产品渠道合作, 经销商招募, 合作伙伴计划, 云服务器代理, 裸金属服务器代理`,
    },
  ],
});
</script>

<style lang="scss" scoped></style>
