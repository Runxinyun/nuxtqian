<template>
  <div class="flex gap-x-8 px-16 py-6 bg-white">
    <!-- 左边对父菜单的介绍 -->
    <div class="left w-[220px] flex flex-col justify-start items-start">
      <h2 class="text-lg font-bold text-gray-900 mb-2">
        {{ $t(data.name) }}
      </h2>
      <p class="text-gray-500 text-xs leading-relaxed">
        {{ $t(data.description) || $t('default_parent_description') }}
      </p>
    </div>

    <!-- 右边对父菜单下的子菜单的渲染，卡片形式渲染 -->
    <div class="right flex-1 grid grid-cols-4 gap-x-6 gap-y-5">
      <NuxtLink
        v-for="(child, index) in data.children"
        :key="index"
        :to="localePath(child.path)"
        class="menu-card group cursor-pointer relative border border-gray-200 rounded p-4 hover:border-primary-300 hover:shadow-sm transition-all"
      >
        <!-- 热销推荐标签 -->
        <div
          v-if="showHotTag && index === 0"
          class="absolute -top-2 -right-2 bg-error-500 text-white text-[10px] font-medium px-2 py-0.5 rounded-sm shadow-sm z-10"
        >
          {{ $t('hot_recommendation') }}
        </div>

        <!-- 标题 -->
        <h3 class="text-sm font-semibold text-gray-900 mb-2 group-hover:text-primary-500 transition-colors">
          {{ $t(child.name) }}
        </h3>

        <!-- 描述 -->
        <p class="text-gray-500 text-xs leading-relaxed line-clamp-2">
          {{ $t(child.description) || $t('default_child_description') }}
        </p>
      </NuxtLink>
    </div>
  </div>
</template>

<script lang="ts" setup>
const localePath = useLocalePath();

const props = defineProps({
  data: {
    type: Object,
    default: () => ({}),
  },
  showHotTag: {
    type: Boolean,
    default: true,
  },
});
</script>

<style lang="scss" scoped>
.menu-card {
  /* 可以在这里添加额外的全局样式 */
}
</style>
