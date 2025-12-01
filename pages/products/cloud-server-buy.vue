<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';
const { component } = useDynamicPageComponent('cloud-server-buy');

useHead({
  title: `${useSysBaseConfig('RUNXIN_SYS_NAME')}-云服务器购买`,
  meta: [
    {
      name: 'description',
      content: `在${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}选购云服务器（云主机/ECS/弹性云），支持自定义CPU、内存、带宽、镜像与地域，实时查看价格并一键下单开通，快速部署您的业务上云。`,
    },
    {
      name: 'keywords',
      content: `${useSysBaseConfig('RUNXIN_SYS_NAME')}云服务器购买, ${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}云主机下单, 弹性云服务器价格, ECS购买, 云服务器配置购买, 云计算实例开通`,
    },
  ],
});
</script>

<style lang="scss" scoped></style>
