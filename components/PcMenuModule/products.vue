<template>
  <MenuCardLayout :data="menuDataByConfig" :show-hot-tag="true" />
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import MenuCardLayout from './MenuCardLayout.vue';

const props = defineProps({
  data: {
    type: Object,
    default: () => ({}),
  },
});

const getConfigText = (configKey: string, defaultValue: string) => {
  const configValue = useSysBaseConfig(configKey);
  if (configValue === undefined || configValue === null) return defaultValue;
  const value = String(configValue).trim();
  return value === '' ? defaultValue : value;
};

const isConfigEnabled = (configKey: string) => String(useSysBaseConfig(configKey) ?? '').trim() === '1';

const menuDataByConfig = computed(() => {
  const baseChildren = Array.isArray(props.data?.children) ? props.data.children : [];
  const pathMap: Record<string, string> = {
    cloud_server: '/products/cloud-server',
    dedicatedCloudServer: '/products/dedicatedCloudServer',
    domain_register: '/domain',
    dns_product: '/products/dns',
  };

  for (const child of baseChildren) {
    if (child?.name && child?.path) pathMap[child.name] = child.path;
  }

  const productConfigs = [
    {
      switchKey: 'CLOUD_SERVER_PRODUCT_SWITCH',
      nameKey: 'CLOUD_SERVER_PRODUCT_NAME',
      descKey: 'CLOUD_SERVER_PRODUCT_DESC',
      recommendKey: 'CLOUD_SERVER_PRODUCT_RECOMMEND',
      path: pathMap.cloud_server,
      defaultName: '云服务器',
      defaultDesc: '基于云架构的弹性计算服务，资源按需伸缩，支持快速部署与稳定运行。',
    },
    {
      switchKey: 'INDEPENDENT_SERVER_PRODUCT_SWITCH',
      nameKey: 'INDEPENDENT_SERVER_PRODUCT_NAME',
      descKey: 'INDEPENDENT_SERVER_PRODUCT_DESC',
      recommendKey: 'INDEPENDENT_SERVER_PRODUCT_RECOMMEND',
      path: pathMap.dedicatedCloudServer,
      defaultName: '独立服务器',
      defaultDesc: '物理独享资源保障性能与稳定，适配高负载业务与安全需求。',
    },
    {
      switchKey: 'DOMAIN_PRODUCT_SWITCH',
      nameKey: 'DOMAIN_PRODUCT_NAME',
      descKey: 'DOMAIN_PRODUCT_DESC',
      recommendKey: 'DOMAIN_PRODUCT_RECOMMEND',
      path: pathMap.domain_register,
      defaultName: '域名注册',
      defaultDesc: '提供域名查询与注册服务，帮助企业快速建立品牌入口。',
    },
    {
      switchKey: 'DNS_PRODUCT_SWITCH',
      nameKey: 'DNS_PRODUCT_NAME',
      descKey: 'DNS_PRODUCT_DESC',
      recommendKey: 'DNS_PRODUCT_RECOMMEND',
      path: pathMap.dns_product,
      defaultName: '云解析DNS',
      defaultDesc: '稳定智能的域名解析服务，支持多线路调度、快速生效与安全防护。',
    },
  ];

  const children = productConfigs
    .filter((item) => isConfigEnabled(item.switchKey))
    .map((item) => ({
      name: getConfigText(item.nameKey, item.defaultName),
      path: item.path,
      description: getConfigText(item.descKey, item.defaultDesc),
      recommend: isConfigEnabled(item.recommendKey),
    }));

  return {
    ...props.data,
    children,
  };
});
</script>
