// composables/useDynamicPageComponent.js
import { computed, defineAsyncComponent } from 'vue';
import { appStore } from '@/store/index';
import type { Pages, TemplateName, AsyncComponent } from '@/types/pages';

// 定义所有页面类型和模板的组件映射
const componentMap: Record<Pages, Record<TemplateName, AsyncComponent>> = {
  index: {
    template1: defineAsyncComponent(() => import('@/pages/index/template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/index/template/template2.vue')),
  },
  server: {
    template1: defineAsyncComponent(() => import('@/pages/server/template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/server/template/template2.vue')),
  },
  products: {
    template1: defineAsyncComponent(() => import('@/pages/products/template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/products/template/template2.vue')),
  },
  solutions: {
    template1: defineAsyncComponent(() => import('@/pages/solutions/template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/solutions/template/template2.vue')),
  },
  services: {
    template1: defineAsyncComponent(() => import('@/pages/services/template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/services/template/template2.vue')),
  },
  partnerships: {
    template1: defineAsyncComponent(() => import('@/pages/partnerships/template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/partnerships/template/template2.vue')),
  },
  about: {
    template1: defineAsyncComponent(() => import('@/pages/about/template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/about/template/template2.vue')),
  },
  login: {
    template1: defineAsyncComponent(() => import('@/pages/login/template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/login/template/template2.vue')),
  },
  console: {
    template1: defineAsyncComponent(() => import('@/pages/console/template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/console/template/template2.vue')),
  },
  cloudConsole: {
    template1: defineAsyncComponent(() => import('@/pages/console/cloudConsole-template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/console/cloudConsole-template/template2.vue')),
  },
  wxloginbackup: {
    template1: defineAsyncComponent(() => import('@/pages/wxloginbackup/template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/wxloginbackup/template/template2.vue')),
  },
  regist: {
    template1: defineAsyncComponent(() => import('@/pages/regist/template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/regist/template/template2.vue')),
  },
  cloud_server: {
    template1: defineAsyncComponent(() => import('@/pages/products/cloud_server-template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/products/cloud_server-template/template2.vue')),
  },
  'cloud-server-buy': {
    template1: defineAsyncComponent(() => import('@/pages/products/cloud-server-buy-template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/products/cloud-server-buy-template/template2.vue')),
  },
  'forget-login': {
    template1: defineAsyncComponent(() => import('@/pages/forget-login/template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/forget-login/template/template2.vue')),
  },
  'server-admin': {
    template1: defineAsyncComponent(() => import('@/pages/console/server-admin-template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/console/server-admin-template/template2.vue')),
  },
  order: {
    template1: defineAsyncComponent(() => import('@/pages/console/order-template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/console/order-template/template2.vue')),
  },
  orderDetail: {
    template1: defineAsyncComponent(() => import('@/pages/console/orderDetail-template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/console/orderDetail-template/template2.vue')),
  },
  payment: {
    template1: defineAsyncComponent(() => import('@/pages/console/payment-template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/console/payment-template/template2.vue')),
  },
  money: {
    template1: defineAsyncComponent(() => import('@/pages/console/money-template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/console/money-template/template2.vue')),
  },
  safesetting: {
    template1: defineAsyncComponent(() => import('@/pages/console/safesetting-template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/console/safesetting-template/template2.vue')),
  },
  verified: {
    template1: defineAsyncComponent(() => import('@/pages/console/verified-template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/console/verified-template/template2.vue')),
  },
  personal: {
    template1: defineAsyncComponent(() => import('@/pages/console/personal-template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/console/personal-template/template2.vue')),
  },
  enterprise: {
    template1: defineAsyncComponent(() => import('@/pages/console/enterprise-template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/console/enterprise-template/template2.vue')),
  },
  baseInfo: {
    template1: defineAsyncComponent(() => import('@/pages/console/baseInfo-template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/console/baseInfo-template/template2.vue')),
  },
  service: {
    template1: defineAsyncComponent(() => import('@/pages/console/service-template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/console/service-template/template2.vue')),
  },
  announcements: {
    template1: defineAsyncComponent(() => import('@/pages/services/announcements-template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/services/announcements-template/template2.vue')),
  },
  intro: {
    template1: defineAsyncComponent(() => import('@/pages/about/intro-template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/about/intro-template/template2.vue')),
  },
  contact: {
    template1: defineAsyncComponent(() => import('@/pages/about/contact-template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/about/contact-template/template2.vue')),
  },
  links: {
    template1: defineAsyncComponent(() => import('@/pages/about/links-template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/about/links-template/template2.vue')),
  },
  web: {
    template1: defineAsyncComponent(() => import('@/pages/solutions/web-template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/solutions/web-template/template2.vue')),
  },
  finance: {
    template1: defineAsyncComponent(() => import('@/pages/solutions/finance-template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/solutions/finance-template/template2.vue')),
  },
  ecommerce: {
    template1: defineAsyncComponent(() => import('@/pages/solutions/ecommerce-template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/solutions/ecommerce-template/template2.vue')),
  },
  mobile: {
    template1: defineAsyncComponent(() => import('@/pages/solutions/mobile-template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/solutions/mobile-template/template2.vue')),
  },
  gaming: {
    template1: defineAsyncComponent(() => import('@/pages/solutions/gaming-template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/solutions/gaming-template/template2.vue')),
  },
  newsDetail: {
    template1: defineAsyncComponent(() => import('@/pages/newsDetail/template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/newsDetail/template/template2.vue')),
  },
  dedicatedCloudServer: {
    template1: defineAsyncComponent(() => import('@/pages/products/dedicatedCloudServer/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/products/dedicatedCloudServer/template2.vue')),
  },
  'dedicatedCloudServer-buy': {
    template1: defineAsyncComponent(() => import('@/pages/products/dedicatedCloudServer-buy-template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/products/dedicatedCloudServer-buy-template/template2.vue')),
  },
  transferPlus: {
    template1: defineAsyncComponent(() => import('@/pages/console/supportService-template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/console/supportService-template/template2.vue')),
  },
  cps: {
    template1: defineAsyncComponent(() => import('@/pages/partnerships/cps-template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/partnerships/cps-template/template2.vue')),
  },
  agent: {
    template1: defineAsyncComponent(() => import('@/pages/partnerships/agent-template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/partnerships/agent-template/template2.vue')),
  },
  support: {
    template1: defineAsyncComponent(() => import('@/pages/services/support-template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/services/support-template/template2.vue')),
  },
  dedcloudServer: {
    template1: defineAsyncComponent(() => import('@/pages/console/dedcloudServer-template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/console/dedcloudServer-template/template2.vue')),
  },
  'dedserver-admin': {
    template1: defineAsyncComponent(() => import('@/pages/console/dedserver-admin-template/template1.vue')),
    template2: defineAsyncComponent(() => import('@/pages/console/dedserver-admin-template/template2.vue')),
  },
};

export function useDynamicPageComponent(pageType: Pages) {
  const app = appStore();
  // 确保 template 是 TemplateName 类型
  const template = computed(() => app.template as TemplateName);

  // 根据 pageType 和 templateName 动态选择组件
  const component = computed(() => {
    // 类型保护：确保 pageType 和 template.value 有效
    return componentMap[pageType]?.[template.value];
  });

  return { component };
}
