<template>
  <el-scrollbar class="scrollbar">
    <!-- 默认展开所有 -->
    <el-menu
      :default-active="activePath"
      class="nav-menu"
      :collapse="false"
      background-color="transparent"
      :default-openeds="defaultOpeneds"
    >
      <template v-for="(item, index) in navData" :key="index">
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
            <el-menu-item v-else :index="subItem.path" @click="navigateTo(subItem.path as string)">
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
import { computed } from 'vue';
import { NAV_DATA } from '@/constant/ROUTE';

const route = useRoute();

const PRODUCT_SWITCH_BY_PATH: Record<string, string> = {
  '/console/cloud-console': 'CLOUD_SERVER_PRODUCT_SWITCH',
  '/console/dedcloudServer': 'INDEPENDENT_SERVER_PRODUCT_SWITCH',
  '/console/domain': 'DOMAIN_PRODUCT_SWITCH',
  '/console/domain-template-page': 'DOMAIN_PRODUCT_SWITCH',
  '/console/dns-package-instance': 'DNS_PRODUCT_SWITCH',
  '/console/dns-domain': 'DNS_PRODUCT_SWITCH',
};

const isConfigEnabled = (configKey?: string) => {
  if (!configKey) return true;
  return String(useSysBaseConfig(configKey) ?? '').trim() === '1';
};

const getSwitchKeyByPath = (path?: string) => {
  if (!path) return undefined;
  return PRODUCT_SWITCH_BY_PATH[path];
};

const navData = computed(() =>
  NAV_DATA
    .map((item) => {
      if (!item.list) return item;

      const list = item.list
        .map((subItem) => {
          if (subItem.list1 && subItem.list1.length) {
            const list1 = subItem.list1.filter((childItem) => isConfigEnabled(getSwitchKeyByPath(childItem.path1)));
            if (list1.length === 0) return null;
            return {
              ...subItem,
              list1,
            };
          }

          if (!isConfigEnabled(getSwitchKeyByPath(subItem.path))) return null;
          return subItem;
        })
        .filter(Boolean);

      return {
        ...item,
        list,
      };
    })
    .filter((item) => !item.list || item.list.length > 0),
);

// 当前激活的路径
const activePath = computed(() => {
  return route.meta.active as string;
});
const { myPush } = useLocaleRouter();
// 导航跳转
const navigateTo = (path: string) => {
  console.log(path, 'pathpathpathpath');
  if (path && path !== '14' && path !== '18') {
    myPush(path);
  }
};

const defaultOpeneds = computed(() => {
  const openeds: string[] = [];
  navData.value.forEach((item, index) => {
    if (item.list) {
      openeds.push(String(index)); // 只展开一级菜单
    }
  });
  return openeds;
});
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
  font-size: 13px !important;
}
</style>
