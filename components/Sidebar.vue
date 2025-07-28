<template>
  <el-menu
    :default-active="$route.path"
    class="el-menu-vertical-demo"
    @open="handleOpen"
    @close="handleClose"
    @select="handleSelect"
  >
    <template v-for="(menu, index) in menuData" :key="index">
      <!-- 一级菜单（无子菜单） -->
      <el-menu-item v-if="!menu.children || menu.children.length === 0" :index="menu.path">
        <el-icon>
          <Icon :name="getIcon(menu.name)" />
        </el-icon>
        <span>{{ $t(menu.name) }}</span>
      </el-menu-item>

      <!-- 一级菜单（有子菜单） -->
      <el-sub-menu v-else :index="menu.path">
        <template #title>
          <el-icon>
            <Icon :name="getIcon(menu.name)" />
          </el-icon>
          <span>{{ $t(menu.name) }}</span>
        </template>

        <!-- 二级子菜单 -->
        <el-menu-item v-for="(child, childIndex) in menu.children" :key="childIndex" :index="child.path">
          <el-icon>
            <Icon :name="getIcon(child.name)" />
          </el-icon>
          <span>{{ $t(child.name) }}</span>
        </el-menu-item>
      </el-sub-menu>
    </template>

    <!-- 新增控制台导航（无子菜单） -->
    <el-menu-item index="/console">
      <el-icon>
        <ClientOnly>
          <Icon name="mdi:console" />
        </ClientOnly>
      </el-icon>
      <span>{{ $t('console') }}</span>
    </el-menu-item>
  </el-menu>
</template>

<script lang="ts" setup>
// 导入 menuData 和 Icon
import { menuData } from '@/constant/header';
const { myPush } = useLocaleRouter();

// 定义图标映射函数
const getIcon = (name: string) => {
  const iconMap: { [key: string]: string } = {
    home: 'uil:home',
    products: 'uil:cube',
    cloud_server: 'uil:server',
    solutions: 'uil:lightbulb-alt',
    web_solutions: 'uil:web-grid',
    finance_solutions: 'uil:university',
    ecommerce_solutions: 'uil:shopping-cart',
    mobile_solutions: 'uil:mobile-android',
    gaming_solutions: 'fa-solid:gamepad',
    services: 'uil:shield-check',
    support: 'uil:shield-check',
    docs: 'uil:book-open',
    tickets: 'uil:clipboard-notes',
    announcements: 'uil:megaphone',
    partnerships: 'uil:users-alt',
    cps: 'uil:money-stack',
    agents: 'uil:user-arrows',
    about: 'uil:info-circle',
    intro: 'uil:building',
    contact: 'uil:phone',
    links: 'uil:link',
  };
  return iconMap[name] || 'uil:circle'; // 默认图标
};

// 菜单打开和关闭事件
const handleOpen = (key: string, keyPath: string[]) => {
  console.log('Menu opened:', key, keyPath);
};

const handleClose = (key: string, keyPath: string[]) => {
  console.log('Menu closed:', key, keyPath);
};
const handleSelect = (item: any) => {
  console.log(item);
  myPush(item);
};
</script>

<style lang="scss" scoped>
.el-menu-vertical-demo {
  // min-height: 100vh;
}

/* 自定义菜单样式 */
:deep(.el-menu-item),
:deep(.el-sub-menu__title) {
  color: #000; /* 文字颜色 */
}

:deep(.el-menu-item.is-active) {
  color: var(--el-color-primary); /* 高亮颜色 */
}

:deep(.el-menu-item:hover),
:deep(.el-sub-menu__title:hover) {
  background-color: var(--el-color-primary-light-5); /* 悬停背景色 */
}

:deep(.el-sub-menu .el-menu) {
}
</style>
