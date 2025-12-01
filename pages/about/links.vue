<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';
const { component } = useDynamicPageComponent('links');
useHead({
  title: `${useSysBaseConfig('RUNXIN_SYS_NAME')}-友情链接`,
  meta: [
    {
      name: 'description',
      content: `${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}友情链接页面汇集云计算、IDC、开发者社区与合作伙伴网站资源，方便您快速访问相关服务与技术文档，共同促进云生态合作与交流。`,
    },
    {
      name: 'keywords',
      content: `${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}友情链接, 合作伙伴链接, 云计算资源导航, 开发者社区链接, IDC合作链接`,
    },
  ],
});
</script>

<style lang="scss" scoped></style>
