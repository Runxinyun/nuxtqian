<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';

const { component } = useDynamicPageComponent('index');

// useHead 回调在 setup 外解析时不能调用 useState，须在 setup 内先算好
const sysBaseConfig = useState<any[]>('sysBaseConfig', () => []);
const getSysBaseConfigValue = (key: string): string | undefined =>
  sysBaseConfig.value?.find((item) => item.configKey === key)?.configValue;

const homeTitle = computed(
  () => getSysBaseConfigValue('RUNXIN_SYS_TITLE') || getSysBaseConfigValue('RUNXIN_SYS_NAME') || 'Reckonkvm',
);
const homeDescription = computed(() => getSysBaseConfigValue('RUNXIN_SYS_DEFAULT_DESCRRIPTION') || '');
const homeKeywords = computed(() => getSysBaseConfigValue('RUNXIN_SYS_KEYWORDS') || '');

useHead(() => ({
  title: homeTitle.value,
  meta: [
    { name: 'description', content: homeDescription.value },
    { name: 'keywords', content: homeKeywords.value },
  ],
}));
</script>

<style lang="scss" scoped></style>
