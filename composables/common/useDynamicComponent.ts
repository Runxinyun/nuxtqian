// composables/useDynamicPageComponent.js
import { computed, defineAsyncComponent, h } from 'vue';
import { appStore } from '@/store/index';
import type { Pages, TemplateName, AsyncComponent } from '@/types/pages';

const DynamicPageLoading = {
  name: 'DynamicPageLoading',
  setup() {
    return () =>
      h('div', {
        style:
          'min-height: 65vh; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; background: #ffffff;',
        innerHTML: `
          <svg width="48" height="48" viewBox="0 0 54 54" aria-label="页面加载中" role="img">
            <g fill="none" stroke="#0b5cff" stroke-width="4">
              <circle cx="27" cy="27" r="20" stroke-opacity="0.18"></circle>
              <g>
                <path d="M47 27a20 20 0 0 0-20-20" stroke-linecap="round"></path>
                <animateTransform attributeName="transform" type="rotate" from="0 27 27" to="360 27 27" dur="0.9s" repeatCount="indefinite"></animateTransform>
              </g>
            </g>
          </svg>
          <span style="font-size: 13px; color: #64748b;">页面加载中...</span>
        `,
      });
  },
};

// 异步组件加载配置
const asyncComponentOptions = {
  delay: 0,
  loadingComponent: DynamicPageLoading,
  timeout: 10000, // 10秒超时
  suspensible: false, // 不使用 Suspense
};

// 定义所有页面类型和模板的组件映射
const componentMap: Record<Pages, Record<TemplateName, AsyncComponent>> = {
  index: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/index/template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/index/template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  server: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/server/template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/server/template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  products: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/products/template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/products/template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  solutions: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/solutions/template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/solutions/template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  services: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/services/template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/services/template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  partnerships: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/partnerships/template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/partnerships/template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  about: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/about/template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/about/template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  login: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/login/template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/login/template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  console: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/console/template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/console/template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  cloudConsole: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/console/cloudConsole-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/console/cloudConsole-template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  wxloginbackup: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/wxloginbackup/template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/wxloginbackup/template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  regist: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/regist/template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/regist/template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  cloud_server: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/products/cloud_server-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/products/cloud_server-template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  'cloud-server-buy': {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/products/cloud-server-buy-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/products/cloud-server-buy-template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  'cloud-server-buy-package': {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/products/cloud-server-buy-template/template-package.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/products/cloud-server-buy-template/template-package.vue'),
      ...asyncComponentOptions,
    }),
  },
  'forget-login': {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/forget-login/template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/forget-login/template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  'server-admin': {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/console/server-admin-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/console/server-admin-template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  order: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/console/order-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/console/order-template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  'refund-management': {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/console/refund-management-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/console/refund-management-template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  'refund-record': {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/console/refund-record-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/console/refund-record-template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  orderDetail: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/console/orderDetail-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/console/orderDetail-template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  payment: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/console/payment-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/console/payment-template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  money: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/console/money-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/console/money-template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  coupon: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/console/coupon-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/console/coupon-template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  safesetting: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/console/safesetting-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/console/safesetting-template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  verified: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/console/verified-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/console/verified-template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  personal: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/console/personal-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/console/personal-template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  enterprise: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/console/enterprise-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/console/enterprise-template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  baseInfo: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/console/baseInfo-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/console/baseInfo-template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  service: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/console/service-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/console/service-template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  announcements: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/services/announcements-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/services/announcements-template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  intro: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/about/intro-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/about/intro-template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  contact: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/about/contact-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/about/contact-template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  links: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/about/links-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/about/links-template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  web: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/solutions/web-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/solutions/web-template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  finance: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/solutions/finance-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/solutions/finance-template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  ecommerce: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/solutions/ecommerce-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/solutions/ecommerce-template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  mobile: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/solutions/mobile-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/solutions/mobile-template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  gaming: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/solutions/gaming-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/solutions/gaming-template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  newsDetail: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/newsDetail/template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/newsDetail/template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  dedicatedCloudServer: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/products/dedicatedCloudServer/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/products/dedicatedCloudServer/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  'dedicatedCloudServer-buy': {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/products/dedicatedCloudServer-buy-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/products/dedicatedCloudServer-buy-template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  transferPlus: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/console/supportService-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/console/supportService-template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  cps: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/partnerships/cps-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/partnerships/cps-template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  agent: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/partnerships/agent-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/partnerships/agent-template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  support: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/services/support-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/services/support-template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  dedcloudServer: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/console/dedcloudServer-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/console/dedcloudServer-template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  domainProduct: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/console/domain-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/console/domain-template/template2.vue'),
      ...asyncComponentOptions,
    }),
  },
  dnsPackageInstance: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/console/dns-package-instance-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/console/dns-package-instance-template/template1.vue'),
      ...asyncComponentOptions,
    }),
  },
  dnsDomain: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/console/dns-domain-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/console/dns-domain-template/template1.vue'),
      ...asyncComponentOptions,
    }),
  },
  dnsRecord: {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/console/dns-record-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/console/dns-record-template/template1.vue'),
      ...asyncComponentOptions,
    }),
  },
  'dedserver-admin': {
    template1: defineAsyncComponent({
      loader: () => import('@/pages/console/dedserver-admin-template/template1.vue'),
      ...asyncComponentOptions,
    }),
    template2: defineAsyncComponent({
      loader: () => import('@/pages/console/dedserver-admin-template/template2.vue'),
      ...asyncComponentOptions,
    }),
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
