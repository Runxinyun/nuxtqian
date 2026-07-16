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
        class="menu-card group cursor-pointer"
      >
        <div class="menu-card__content">
          <!-- 标题 -->
          <h3 class="menu-card__title">
            <span>{{ $t(child.name) }}</span>
            <span v-if="showHotTag && child.recommend" class="menu-card__tag">热销推荐</span>
          </h3>

          <!-- 描述 -->
          <p class="menu-card__desc">
            {{ $t(child.description) || $t('default_child_description') }}
          </p>
        </div>
        <span class="menu-card__arrow" aria-hidden="true">
          <Icon name="mdi:arrow-right" />
        </span>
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
.dropdown-panel {
  border-top: 1px solid rgb(226 232 240 / 70%);
  background:
    linear-gradient(180deg, rgb(255 255 255 / 98%) 0%, rgb(248 250 252 / 98%) 100%);
  -webkit-backdrop-filter: blur(16px);
  backdrop-filter: blur(16px);
}

.menu-card {
  position: relative;
  display: flex;
  min-height: 74px;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  overflow: hidden;
  border: 1px solid #dfe6ef;
  border-radius: 6px;
  background: #fff;
  padding: 14px 42px 13px 16px;
  box-shadow: 0 1px 2px rgb(15 23 42 / 4%);
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    transform 0.2s ease;
}

.menu-card::before {
  position: absolute;
  top: 14px;
  bottom: 14px;
  left: 0;
  width: 3px;
  background: var(--el-color-primary);
  content: '';
  opacity: 0.78;
}

.menu-card:hover {
  border-color: color-mix(in srgb, var(--el-color-primary) 36%, #dfe6ef);
  box-shadow: 0 10px 24px rgb(15 23 42 / 8%);
  transform: translateY(-1px);
}

.menu-card__content {
  min-width: 0;
}

.menu-card__title {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 7px;
  color: #172033;
  font-size: 13px;
  font-weight: 650;
  line-height: 1.25;
  transition: color 0.2s ease;
}

.menu-card:hover .menu-card__title {
  color: var(--el-color-primary);
}

.menu-card__title > span:first-child {
  min-width: 0;
}

.menu-card__tag {
  display: inline-flex;
  height: 17px;
  flex: none;
  align-items: center;
  border: 1px solid rgb(239 68 68 / 24%);
  border-radius: 3px;
  background: rgb(254 242 242);
  padding: 0 5px;
  color: #dc2626;
  font-size: 9px;
  font-weight: 600;
  line-height: 1;
}

.menu-card__desc {
  display: -webkit-box;
  overflow: hidden;
  color: #64748b;
  font-size: 11px;
  line-height: 1.55;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.menu-card__arrow {
  position: absolute;
  right: 12px;
  bottom: 12px;
  display: inline-flex;
  width: 22px;
  height: 22px;
  align-items: center;
  justify-content: center;
  border: 1px solid #e2e8f0;
  border-radius: 999px;
  color: #94a3b8;
  font-size: 13px;
  transition:
    border-color 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;
}

.menu-card:hover .menu-card__arrow {
  border-color: color-mix(in srgb, var(--el-color-primary) 35%, #e2e8f0);
  color: var(--el-color-primary);
  transform: translateX(2px);
}
</style>
