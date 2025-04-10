<template>
  <el-scrollbar class="scrollbar">
    <el-menu
      :default-active="activePath"
      class="nav-menu"
      :collapse="false"
      background-color="transparent"
      :unique-opened="true"
    >
      <template v-for="(item, index) in NAV_DATA" :key="index">
        <!-- 一级菜单（无子菜单，直接作为菜单项） -->
        <el-menu-item v-if="!item.list" @click="navigateTo(item.path)" :index="item.path">
          <Icon :name="item.icon" class="mr-2 text-xl" />
          <span class="font-medium"> {{ $t(`console_index.${item.t}`) }}</span>
        </el-menu-item>

        <!-- 一级菜单（有子菜单，使用 el-sub-menu） -->
        <el-sub-menu v-else :index="String(index)">
          <template #title>
            <Icon :name="item.icon" class="mr-2 text-xl" />
            <span class="font-medium">{{ $t(`console_index.${item.t}`) }}</span>
          </template>

          <!-- 二级菜单 -->
          <template v-for="(subItem, subIndex) in item.list" :key="subIndex">
            <el-sub-menu v-if="subItem.list1 && subItem.list1.length" :index="`${index}-${subIndex}`">
              <template #title>
                <Icon :name="subItem.icon" class="mr-2 text-lg" />
                <span> {{ $t(`console_index.${subItem.t0}`) }}</span>
              </template>

              <!-- 三级菜单 -->
              <el-menu-item
                v-for="(childItem, childIndex) in subItem.list1"
                :key="childIndex"
                :index="childItem.path1"
                @click="navigateTo(childItem.path1)"
              >
                <Icon :name="childItem.icon" class="mr-2 text-base" />
                <span> {{ $t(`console_index.${childItem.t1}`) }}</span>
              </el-menu-item>
            </el-sub-menu>

            <!-- 无三级菜单的二级菜单 -->
            <el-menu-item v-else :index="subItem.path" @click="navigateTo(subItem.path)">
              <Icon :name="subItem.icon" class="mr-2 text-lg" />
              <span> {{ $t(`console_index.${subItem.t0}`) }}</span>
            </el-menu-item>
          </template>
        </el-sub-menu>
      </template>
    </el-menu>
  </el-scrollbar>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { NAV_DATA } from '@/constant/ROUTE';
const route = useRoute();
// 当前激活的路径
const activePath = computed(() => {
  return route.meta.active as string;
});
const { myPush } = useLocaleRouter();
// 导航跳转
const navigateTo = (path: string) => {
  if (path && path !== '14' && path !== '18') {
    myPush(path);
  }
};
</script>

<style lang="scss" scoped>
.scrollbar {
  height: calc(100vh - 4rem); /* 适配 Header 高度 */
}

.nav-menu {
  border-right: none;
}

/* 基础样式保持默认，调整悬停和激活样式 */
:deep(.el-menu-item),
:deep(.el-sub-menu__title) {
  border-radius: 0.5rem; /* 轻微圆角 */
}

/* 鼠标悬停效果 */
// :deep(.el-menu-item:hover),
// :deep(.el-sub-menu__title:hover) {
//   background: #f1f5f9; /* 浅灰背景 */
//   box-shadow: 4px 4px 8px rgba(0, 0, 0, 0.1), /* 外部阴影 */ -4px -4px 8px rgba(255, 255, 255, 0.7); /* 内部高光 */
// }

// /* 选中效果 */
// :deep(.el-menu-item.is-active) {
//   background: #e5e7eb; /* 更深的灰色 */
//   box-shadow: inset 3px 3px 6px rgba(0, 0, 0, 0.1), /* 内凹阴影 */ inset -3px -3px 6px rgba(255, 255, 255, 0.7);
//   color: #2563eb; /* 保持活跃文字颜色 */
// }

/* 层级缩进 */
// :deep(.el-menu-item) {
//   padding-left: 2.5rem !important;
// }

// :deep(.el-sub-menu .el-sub-menu__title) {
//   padding-left: 2.5rem !important;
// }
</style>
