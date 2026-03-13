<template>
  <div class="dropdown-panel flex gap-x-6 px-12 py-4">
    <!-- 左边对父菜单的介绍 -->
    <div class="left w-[180px] flex flex-col justify-start items-start">
      <h2 class="text-base font-bold text-gray-900 mb-1">
        {{ $t(data.name) }}
      </h2>
      <p class="text-gray-500 text-[11px] leading-relaxed">
        {{ $t(data.description) || $t('default_parent_description') }}
      </p>
    </div>

    <!-- 右边对父菜单下的子菜单的渲染，卡片形式渲染（毛玻璃背景与头部一致） -->
    <div class="right flex-1 grid grid-cols-4 gap-x-4 gap-y-3">
      <NuxtLink
        v-for="(child, index) in data.children"
        :key="index"
        :to="localePath(child.path)"
        class="menu-card group cursor-pointer relative border border-gray-200 rounded-lg p-3 hover:border-primary-300 hover:shadow-md transition-all"
      >
        <!-- 热销推荐标签 -->
        <div
          v-if="showHotTag && index === 0"
          class="absolute -top-1.5 -right-1.5 bg-error-500 text-white text-[9px] font-medium px-1.5 py-0.5 rounded shadow-sm z-10"
        >
          {{ $t('hot_recommendation') }}
        </div>

        <!-- 标题 -->
        <h3 class="text-xs font-semibold text-gray-900 mb-1.5 group-hover:text-primary-500 transition-colors">
          {{ $t(child.name) }}
        </h3>

        <!-- 描述 -->
        <p class="text-[11px] text-gray-500 leading-tight line-clamp-2">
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
/* 下拉整体：毛玻璃，与头部菜单栏一致 */
.dropdown-panel {
  background: rgba(255, 255, 255, 0.98);
  -webkit-backdrop-filter: blur(16px);
  backdrop-filter: blur(16px);
}

/* 所有下拉菜单中的卡片：毛玻璃背景 */
.menu-card {
  background: rgba(255, 255, 255, 0.96);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
}
.menu-card:hover {
  background: rgba(255, 255, 255, 1);
}
</style>
