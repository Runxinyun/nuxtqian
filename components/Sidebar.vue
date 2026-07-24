<template>
  <el-menu :default-active="$route.path" class="el-menu-vertical-demo" @select="handleSelect">
    <template v-for="(menu, index) in mobileMenuData" :key="index">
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
            <Icon :name="getIcon(child.iconKey || child.name)" />
          </el-icon>
          <span>{{ child.label || $t(child.name) }}</span>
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
import { computed } from 'vue';
import { menuData } from '@/constant/header';
const { myPush } = useLocaleRouter();

const getConfigText = (configKey: string, defaultValue: string) => {
  const configValue = useSysBaseConfig(configKey);
  if (configValue === undefined || configValue === null) return defaultValue;
  const value = String(configValue).trim();
  return value === '' ? defaultValue : value;
};
const isConfigEnabled = (configKey: string) => String(useSysBaseConfig(configKey) ?? '').trim() === '1';

const mobileMenuData = computed(() => {
  return menuData.map((menu) => {
    if (menu.name !== 'products' || !Array.isArray(menu.children)) return menu;

    const basePathMap: Record<string, string> = {
      cloud_server: '/products/cloud-server',
      dedicatedCloudServer: '/products/dedicatedCloudServer',
      domain_register: '/domain',
      dns_product: '/products/dns',
    };
    menu.children.forEach((child: any) => {
      if (child?.name && child?.path) basePathMap[child.name] = child.path;
    });

    const dynamicChildren = [
      {
        enabled: isConfigEnabled('CLOUD_SERVER_PRODUCT_SWITCH'),
        name: 'cloud_server',
        label: getConfigText('CLOUD_SERVER_PRODUCT_NAME', '云服务器'),
        path: basePathMap.cloud_server,
      },
      {
        enabled: isConfigEnabled('INDEPENDENT_SERVER_PRODUCT_SWITCH'),
        name: 'dedicatedCloudServer',
        label: getConfigText('INDEPENDENT_SERVER_PRODUCT_NAME', '裸金属服务器'),
        path: basePathMap.dedicatedCloudServer,
      },
      {
        enabled: isConfigEnabled('DOMAIN_PRODUCT_SWITCH'),
        name: 'domain_register',
        label: getConfigText('DOMAIN_PRODUCT_NAME', '域名注册'),
        path: basePathMap.domain_register,
      },
      {
        enabled: isConfigEnabled('DNS_PRODUCT_SWITCH'),
        name: 'dns_product',
        label: getConfigText('DNS_PRODUCT_NAME', '云解析DNS'),
        path: basePathMap.dns_product,
      },
    ]
      .filter((item) => item.enabled)
      .map((item) => ({
        name: item.name,
        iconKey: item.name,
        label: item.label,
        path: item.path,
      }));

    return {
      ...menu,
      children: dynamicChildren,
    };
  });
});

// 定义图标映射函数
const getIcon = (name: string) => {
  const iconMap: { [key: string]: string } = {
    home: 'uil:home',
    activity: 'mdi:gift-outline',
    products: 'uil:cube',
    cloud_server: 'uil:server',
    // 独立服务器/裸金属：与控制台侧栏 mdi:server-network 语义一致
    dedicatedCloudServer: 'mdi:server-network',
    // 域名注册：用 DNS 图标表示域名体系，避免 mdi:domain（建筑）歧义
    domain_register: 'mdi:dns',
    dns_product: 'mdi:web-sync',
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

const handleSelect = (item: any) => {
  myPush(item);
};
</script>

<style lang="scss" scoped>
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
