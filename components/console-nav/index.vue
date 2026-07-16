<template>
  <el-scrollbar class="scrollbar">
    <!-- ?????? -->
    <el-menu
      :default-active="activePath"
      class="nav-menu"
      :collapse="false"
      background-color="transparent"
      :default-openeds="defaultOpeneds"
    >
      <template v-for="(item, index) in navData" :key="index">
        <!-- ?????????????????? -->
        <el-menu-item v-if="!item.list" @click="navigateTo(item.path)" :index="item.path">
          <span class="console-nav-icon-wrap console-nav-icon-wrap--top">
            <Icon :name="item.icon" class="console-nav-icon" />
          </span>
          <span class="console-nav-label font-medium">{{ $t(`console_index.${item.t}`) }}</span>
        </el-menu-item>

        <!-- ???????????? el-sub-menu? -->
        <el-sub-menu v-else :index="String(index)">
          <template #title>
            <span class="console-nav-icon-wrap console-nav-icon-wrap--top">
              <Icon :name="item.icon" class="console-nav-icon" />
            </span>
            <span class="console-nav-label font-medium">{{ $t(`console_index.${item.t}`) }}</span>
          </template>

          <!-- ???? -->
          <template v-for="(subItem, subIndex) in item.list" :key="subIndex">
            <el-sub-menu v-if="subItem.list1 && subItem.list1.length" :index="`${index}-${subIndex}`">
              <template #title>
                <span class="console-nav-icon-wrap console-nav-icon-wrap--sub">
                  <Icon :name="subItem.icon" class="console-nav-icon" />
                </span>
                <span class="console-nav-label">{{ $t(`console_index.${subItem.t0}`) }}</span>
              </template>

              <!-- ???? -->
              <el-menu-item
                v-for="(childItem, childIndex) in subItem.list1"
                :key="childIndex"
                :index="childItem.path1"
                @click="navigateTo(childItem.path1)"
              >
                <span class="console-nav-icon-wrap console-nav-icon-wrap--child">
                  <Icon :name="childItem.icon" class="console-nav-icon" />
                </span>
                <span class="console-nav-label">{{ $t(`console_index.${childItem.t1}`) }}</span>
              </el-menu-item>
            </el-sub-menu>

            <!-- ?????????? -->
            <el-menu-item v-else :index="subItem.path" @click="navigateTo(subItem.path as string)">
              <span class="console-nav-icon-wrap console-nav-icon-wrap--sub">
                <Icon :name="subItem.icon" class="console-nav-icon" />
              </span>
              <span class="console-nav-label">{{ $t(`console_index.${subItem.t0}`) }}</span>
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

// ???????
const activePath = computed(() => {
  return (route.meta.active as string) || route.path;
});
const { myPush } = useLocaleRouter();
// ????
const navigateTo = (path: string) => {
  if (path && path !== '14' && path !== '18') {
    myPush(path);
  }
};

const defaultOpeneds = computed(() => {
  const openeds: string[] = [];
  navData.value.forEach((item, index) => {
    if (item.list) {
      openeds.push(String(index)); // ???????
    }
  });
  return openeds;
});
</script>

<style lang="scss" scoped>
.scrollbar {
  height: calc(100vh - 4rem); /* ?? Header ?? */
}

.nav-menu {
  border-right: none;
}

/* ?????????????????? */
:deep(.el-menu-item),
:deep(.el-sub-menu__title) {
  display: flex;
  align-items: center;
  border-radius: 0.5rem; /* ???? */
  font-size: 13px !important;
}

:deep(.el-menu-item.is-active) {
  background: color-mix(in srgb, var(--el-color-primary) 9%, white);
  color: var(--el-color-primary);
  font-weight: 650;
}

:deep(.el-sub-menu.is-active > .el-sub-menu__title) {
  color: var(--el-color-primary);
}

.console-nav-icon-wrap {
  display: inline-flex;
  width: 22px;
  height: 22px;
  flex: none;
  align-items: center;
  justify-content: center;
  margin-right: 10px;
  border: 1px solid #e5eaf2;
  border-radius: 6px;
  background: #f8fafc;
  color: currentcolor;
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease,
    color 0.2s ease;
}

.console-nav-icon-wrap--top {
  width: 23px;
  height: 23px;
}

.console-nav-icon-wrap--sub {
  width: 21px;
  height: 21px;
  border-radius: 5px;
}

.console-nav-icon-wrap--child {
  width: 20px;
  height: 20px;
  border-radius: 5px;
  margin-right: 9px;
}

.console-nav-icon {
  width: 13px;
  height: 13px;
  flex: none;
}

:deep(.el-menu-item:hover) .console-nav-icon-wrap,
:deep(.el-sub-menu__title:hover) .console-nav-icon-wrap {
  border-color: #d7e2f0;
  background: #fff;
  color: #2563eb;
}

:deep(.el-menu-item.is-active) .console-nav-icon-wrap,
:deep(.el-sub-menu.is-active > .el-sub-menu__title) .console-nav-icon-wrap {
  border-color: color-mix(in srgb, var(--el-color-primary) 24%, #e5eaf2);
  background: color-mix(in srgb, var(--el-color-primary) 8%, white);
  color: var(--el-color-primary);
}

.console-nav-label {
  display: inline-block;
  min-width: 0;
  overflow: hidden;
  line-height: 1.35;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
