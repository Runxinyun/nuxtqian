<template>
  <Header />
  <div class="dns-buy-page body w-full min-w-0 bg-[#f5f7fa] pt-[60px] xl:pt-[67.8px]">
    <section class="dns-buy-banner border-b border-[#e2e8f0] bg-[#f5f7fa] py-8 md:py-12">
      <div class="mx-auto max-w-[1644px] px-4 sm:px-6">
        <div class="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div class="min-w-0 flex-1">
            <h1 class="text-2xl font-bold text-[#0f172a] md:text-3xl">{{ productName }}购买</h1>
            <p class="mt-2 max-w-[860px] text-sm leading-7 text-[#64748b] md:text-base">
              选择云解析 DNS 套餐、域名配额和购买周期，系统将实时计算订单价格。
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-3 md:gap-4">
            <div v-for="step in headerSteps" :key="step.text" class="flex items-center gap-2">
              <div class="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50">
                <Icon :name="step.icon" class="h-4 w-4 text-blue-600" />
              </div>
              <span class="text-sm text-[#475569]">{{ step.text }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <main class="w-full px-4 py-4 pb-36 sm:px-6 xl:pb-10">
      <div class="mx-auto flex max-w-[1644px] flex-col gap-4 xl:flex-row xl:items-start xl:gap-6">
        <div ref="leftColumnRef" class="min-w-0 flex-1 xl:max-w-[1300px]">
          <section ref="packageAnchorRef" class="dns-buy-card">
            <div class="dns-card-title">
              <span class="dns-title-mark" />
              <span>选择套餐</span>
            </div>

            <div v-if="packageLoading" class="grid grid-cols-1 gap-4 md:grid-cols-3">
              <el-skeleton v-for="item in 3" :key="item" animated>
                <template #template>
                  <el-skeleton-item variant="rect" class="!h-[58px] !rounded-lg" />
                </template>
              </el-skeleton>
            </div>

            <el-empty v-else-if="!packages.length" description="暂无可购买的云解析 DNS 套餐" />

            <template v-else>
              <div class="dns-form-row dns-form-row--first">
                <div class="dns-form-label">实例类型</div>
                <div class="dns-form-body">
                  <button class="dns-select-item isactive dns-instance-type" type="button">
                    权威托管域名（HostedPublicZone）
                  </button>
                </div>
              </div>

              <div class="dns-form-row">
                <div class="dns-form-label">版本选择</div>
                <div class="dns-form-body">
                  <div class="dns-option-grid">
                    <button
                      v-for="item in packages"
                      :key="item.id"
                      class="dns-select-item"
                      :class="{ isactive: selectedPackageId === item.id }"
                      @click="selectPackage(item)"
                    >
                      {{ item.name }}
                    </button>
                  </div>
                  <p class="dns-form-tip">适用于各行业企业的域名解析，提供稳定可靠的解析能力及专属套餐配额。</p>
                </div>
              </div>

              <div class="dns-package-intro">
                <div class="dns-package-intro__title">版本特性说明</div>
                <div class="dns-feature-text">
                  【解析能力】支持常见 A、AAAA、CNAME、MX、NS、TXT、SRV、CAA 等解析记录；<br />
                  【TTL能力】当前套餐最低 TTL 为
                  <span class="text-[#ff7a00]">{{ selectedPackage?.minTtl || 0 }}秒</span>；<br />
                  【默认配额】默认可管理
                  <span class="text-[#ff7a00]">{{ selectedPackage?.defaultDomainQuota || 0 }}个</span>
                  域名，支持按需扩展域名数量；<br />
                  【计费说明】单个域名月价
                  <span class="text-[#ff7a00]">{{ selectedPackage ? formatAmount(selectedPackage.singleDomainPrice) : '0.00' }}{{ amountUnit }}</span>
                  ，订单价格以实时计价为准。
                </div>
              </div>

              <div class="dns-form-row">
                <div class="dns-form-label">域名数量</div>
                <div class="dns-form-body">
                  <el-input-number
                    v-model="domainQuota"
                    :min="minDomainQuota"
                    :step="1"
                    :precision="0"
                    controls-position="right"
                    class="dns-number-input"
                  />
                  <p class="dns-form-tip">购买后可管理的域名总数量，不能低于套餐默认配额。</p>
                </div>
              </div>

              <div class="dns-form-row">
                <div class="dns-form-label">购买时长</div>
                <div class="dns-form-body">
                  <div class="duration-pills">
                    <button
                      v-for="item in periodOptions"
                      :key="item.value"
                      :class="[
                        periodMonths === item.value ? 'isactive' : '',
                        'duration-btn px-4 py-2.5 rounded-lg border border-[#e2e8f0]/80 bg-gradient-to-br from-white to-[#f8fafc] shadow-sm cursor-pointer transition-all text-sm font-medium',
                        'hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0066ff]/10',
                      ]"
                      @click="periodMonths = item.value"
                    >
                      {{ item.label }}
                    </button>
                  </div>
                  <p class="dns-form-tip">按月计费，周期越长越适合稳定业务长期使用。</p>
                </div>
              </div>
            </template>
          </section>

          <section class="dns-warm-tips-card mt-4">
            <div class="dns-warm-tips-title">
              <span class="dns-title-mark" />
              <span>温馨提示</span>
            </div>
            <div class="dns-warm-tips-table">
              <div v-for="item in warmTips" :key="item.label" class="dns-warm-tips-row">
                <div class="dns-warm-tips-label">{{ item.label }}</div>
                <div class="dns-warm-tips-value">{{ item.value }}</div>
              </div>
            </div>
          </section>

        </div>

        <aside class="hidden xl:block xl:w-[320px] xl:shrink-0">
          <div ref="summaryAsideRef" class="dns-summary-aside" :style="summaryAsideStyle">
            <section class="dns-summary-card">
              <div class="dns-summary-inner">
                <div class="dns-summary-header">
                  <div class="dns-summary-title">
                    <span class="dns-summary-mark" />
                    <span>当前配置</span>
                  </div>
                  <button class="dns-config-toggle" @click="configExpanded = !configExpanded">
                    <Icon
                      :name="configExpanded ? 'mdi:chevron-up' : 'mdi:chevron-down'"
                      class="h-4 w-4 text-[#64748b] transition-transform"
                    />
                    <span>当前配置</span>
                  </button>
                </div>

                <transition name="fade-slide">
                  <div v-if="configExpanded" class="dns-config-content">
                    <div class="dns-summary-grid">
                      <div v-for="item in summaryInfo" :key="item.label" class="dns-summary-item">
                        <div class="dns-summary-label">{{ item.label }}</div>
                        <div class="dns-summary-value">{{ item.value }}</div>
                      </div>
                    </div>
                  </div>
                </transition>

                <div class="dns-summary-footer">
                  <CouponSelector
                    v-if="token"
                    mode="input"
                    :coupons="couponList"
                    :loading="couponLoading"
                    :selected-coupon-code="selectedCouponCode"
                    :applied-coupon-code="appliedCouponCode"
                    placeholder="请输入优惠券码"
                    @apply="handleApplyCoupon"
                    @clear="handleClearCoupon"
                    @update:selectedCouponCode="setSelectedCouponCode"
                  />

                  <div class="dns-total-box" v-loading="calculateLoading">
                    <div class="text-xs text-[#64748b]">费用总计</div>
                    <div class="mt-2 flex items-end gap-1.5 font-mono">
                      <span class="text-3xl font-bold leading-none text-[#ef4444]">{{ displayPayPrice }}</span>
                      <span class="text-sm text-[#64748b]">{{ amountUnit }}</span>
                    </div>
                    <div class="mt-2 text-xs text-[#94a3b8]">
                      原价：<span class="font-mono line-through">{{ displayTotalPrice }}</span>
                      <span class="ml-0.5">{{ amountUnit }}</span>
                      <span v-if="Number(displayCouponPrice) > 0" class="ml-2 text-[#16a34a]">
                        已优惠 {{ displayCouponPrice }}{{ amountUnit }}
                      </span>
                    </div>
                  </div>

                  <el-button
                    type="primary"
                    size="large"
                    class="purchase-btn !h-11 !w-full !rounded-lg !text-base !font-medium shadow shadow-[#0066ff]/20 transition-all hover:-translate-y-0.5 hover:shadow-lg"
                    :loading="checkoutLoading"
                    :disabled="!selectedPackage || calculateLoading"
                    @click="handleCheckout"
                  >
                    立即购买
                  </el-button>
                </div>
              </div>
            </section>
          </div>
        </aside>
      </div>
    </main>

    <div class="fixed bottom-0 left-0 z-50 w-full flex justify-center pointer-events-none xl:hidden">
      <div class="w-full px-4 pb-4 pointer-events-auto">
        <section class="dns-mobile-summary bg-white rounded-xl shadow-lg border border-[#e2e8f0] px-4 py-3">
          <div class="flex flex-col gap-4">
            <div class="flex items-center justify-between cursor-pointer" @click="mobileExpanded = !mobileExpanded">
              <div class="flex items-center gap-2">
                <span class="dns-summary-mark flex-shrink-0" />
                <span class="text-sm font-medium text-[#1e293b]">当前配置</span>
              </div>
              <Icon
                :name="mobileExpanded ? 'mdi:chevron-up' : 'mdi:chevron-down'"
                class="h-5 w-5 text-[#64748b] transition-transform"
              />
            </div>

            <transition name="fade-slide">
              <div v-if="mobileExpanded" class="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-[#f1f5f9] pt-3">
                <div v-for="item in summaryInfo" :key="item.label" class="min-w-0">
                  <div class="text-xs leading-5 text-[#94a3b8]">{{ item.label }}</div>
                  <div class="mt-0.5 truncate text-sm font-medium text-[#1e293b]">{{ item.value }}</div>
                </div>
              </div>
            </transition>

            <CouponSelector
              v-if="token"
              mode="input"
              :coupons="couponList"
              :loading="couponLoading"
              :selected-coupon-code="selectedCouponCode"
              :applied-coupon-code="appliedCouponCode"
              placeholder="请输入优惠券码"
              @apply="handleApplyCoupon"
              @clear="handleClearCoupon"
              @update:selectedCouponCode="setSelectedCouponCode"
            />

            <div class="flex items-center justify-between gap-3">
              <div class="min-w-0">
                <div class="flex items-baseline gap-1 font-mono">
                  <span class="text-sm text-[#64748b] whitespace-nowrap">总计:</span>
                  <span class="text-lg font-bold text-[#ef4444] whitespace-nowrap">{{ displayPayPrice }}</span>
                  <span class="text-sm text-[#94a3b8] whitespace-nowrap">{{ amountUnit }}</span>
                </div>
                <div class="mt-1 text-xs text-[#94a3b8] line-through font-mono whitespace-nowrap">
                  原价：{{ displayTotalPrice }}{{ amountUnit }}
                </div>
              </div>
              <el-button
                type="primary"
                size="small"
                class="!h-9 !rounded-lg !px-6 !text-sm !font-medium shadow shadow-[#0066ff]/20"
                :loading="checkoutLoading"
                :disabled="!selectedPackage || calculateLoading"
                @click="handleCheckout"
              >
                立即购买
              </el-button>
            </div>
          </div>
        </section>
      </div>
    </div>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import CouponSelector from '@/components/CouponSelector.vue';

type ApiResponse<T> = {
  code: number;
  msg?: string;
  data?: T;
};

type DnsPackage = {
  id: string;
  name: string;
  lineGroupId: string;
  singleDomainPrice: number;
  minTtl: number;
  defaultDomainQuota: number;
  status: number;
};

type DnsCalculateResult = {
  instanceId?: string;
  packageId?: string;
  packageName?: string;
  lineGroupId?: string;
  singleDomainPrice?: number;
  minTtl?: number;
  domainQuota?: number;
  upgradeDomainQuota?: number;
  periodMonths?: number;
  remainingDays?: number;
  nextDueTime?: string;
  totalPrice?: number;
  couponPrice?: number;
  payPrice?: number;
};

const { myPush } = useLocaleRouter();
const amountUnit = computed(() => useSysBaseConfig('PAYMENT_AMOUNT_UNIT') || '元');
const productName = computed(() => useSysBaseConfig('DNS_PRODUCT_NAME') || '云解析DNS');
const token = useCookie('token');

const headerSteps = [
  { icon: 'mdi:package-variant-closed', text: '选择套餐' },
  { icon: 'mdi:tune-variant', text: '确认配置' },
  { icon: 'mdi:cart', text: '提交订单' },
];

const periodOptions = [...Array.from({ length: 10 }, (_, index) => index + 1), 12, 24, 36].map((value) => ({
  value,
  label: value <= 10 ? `${value}月` : value === 12 ? '1年' : value === 24 ? '2年' : '3年',
}));

const warmTips = [
  {
    label: '解析服务说明',
    value: '当前提供纯权威域名解析，无公共递归解析功能，仅承载域名 A/AAAA/CNAME/MX 等解析记录配置。',
  },
  {
    label: '备案规范',
    value: '所有内地使用的域名，须完成工信部 ICP 备案，备案主体需与域名持有主体保持一致，否则解析可能失效。',
  },
  {
    label: '域名托管限制',
    value: '仅允许托管自身权属域名，代为托管第三方域名对外商用解析，需依法办理对应电信增值业务资质，相关法律责任由域名使用方自行承担。',
  },
  {
    label: '安全留存说明',
    value: '平台自动留存解析操作、访问日志 180 天，满足网络安全法溯源要求。',
  },
  {
    label: '违规处置规则',
    value: '若配置涉诈、涉赌、色情等违法解析记录，平台将即时关停解析，并留存日志配合相关部门核查。',
  },
];

const packages = ref<DnsPackage[]>([]);
const packageLoading = ref(false);
const selectedPackageId = ref('');
const domainQuota = ref(1);
const periodMonths = ref(1);
const calculateResult = ref<DnsCalculateResult | null>(null);
const calculateLoading = ref(false);
const checkoutLoading = ref(false);

const couponLoading = ref(false);
const couponList = ref<any[]>([]);
const selectedCouponCode = ref('');
const appliedCouponCode = ref('');
const configExpanded = ref(true);
const mobileExpanded = ref(false);
const packageAnchorRef = ref<HTMLElement | null>(null);
const leftColumnRef = ref<HTMLElement | null>(null);
const summaryAsideRef = ref<HTMLElement | null>(null);
const summaryTop = ref(92);
const summaryAsideStyle = computed(() => ({ top: `${summaryTop.value}px` }));
let layoutObserver: ResizeObserver | null = null;

const isSuccessCode = (code?: number) => Number(code) === 0 || Number(code) === 200;

const selectedPackage = computed(() => packages.value.find((item) => item.id === selectedPackageId.value));
const minDomainQuota = computed(() => Math.max(1, Number(selectedPackage.value?.defaultDomainQuota ?? 1)));
const summaryInfo = computed(() => [
  { label: '套餐', value: selectedPackage.value?.name || '--' },
  { label: '域名数量', value: `${domainQuota.value || 0}个` },
  { label: '最低TTL', value: selectedPackage.value ? `${selectedPackage.value.minTtl}秒` : '--' },
  { label: '购买时长', value: formatPeriodLabel(periodMonths.value) },
]);

const formatAmount = (value?: number | string) => {
  const amount = Number(value ?? 0);
  return Number.isNaN(amount) ? '0.00' : amount.toFixed(2);
};

const formatPeriodLabel = (months: number) => {
  if (months === 12) return '1年';
  if (months === 24) return '2年';
  if (months === 36) return '3年';
  return `${months || 0}个月`;
};

const displayTotalPrice = computed(() => formatAmount(calculateResult.value?.totalPrice));
const displayCouponPrice = computed(() => formatAmount(calculateResult.value?.couponPrice));
const displayPayPrice = computed(() => formatAmount(calculateResult.value?.payPrice));

const updateSummaryTop = () => {
  if (import.meta.server) return;
  if (window.innerWidth < 1280) return;
  const anchor = packageAnchorRef.value;
  const leftColumn = leftColumnRef.value;
  const card = summaryAsideRef.value;
  if (!anchor || !leftColumn || !card) return;

  const anchorViewportTop = anchor.getBoundingClientRect().top;
  const contentViewportBottom = leftColumn.getBoundingClientRect().bottom;
  const cardHeight = card.offsetHeight || 0;
  const baseTop = Math.max(92, anchorViewportTop);
  const maxTop = contentViewportBottom - cardHeight;
  summaryTop.value = Math.round(Math.min(baseTop, maxTop));
};

const normalizePackage = (item: any): DnsPackage => ({
  id: String(item?.id ?? ''),
  name: item?.name || '未命名套餐',
  lineGroupId: String(item?.lineGroupId ?? ''),
  singleDomainPrice: Number(item?.singleDomainPrice ?? 0),
  minTtl: Number(item?.minTtl ?? 0),
  defaultDomainQuota: Number(item?.defaultDomainQuota ?? 1),
  status: Number(item?.status ?? 0),
});

const selectPackage = (item: DnsPackage) => {
  selectedPackageId.value = item.id;
  domainQuota.value = Math.max(Number(domainQuota.value || 1), Number(item.defaultDomainQuota || 1));
  clearCoupon(true);
};

const loadPackages = async () => {
  packageLoading.value = true;
  try {
    const { data: res } = await useApiFetch<ApiResponse<{ records?: any[] }>>('/dns/package/page', {
      method: 'GET',
      params: {
        current: 1,
        size: 100,
        sortField: 'createTime',
        sortOrder: 'DESCEND',
      },
    });
    if (isSuccessCode(res?.code)) {
      packages.value = (res?.data?.records || []).map(normalizePackage).filter((item) => item.id);
      if (!selectedPackageId.value && packages.value.length) {
        selectPackage(packages.value[0]);
      }
    } else {
      packages.value = [];
      window.$message?.error?.(res?.msg || '云解析 DNS 套餐加载失败');
    }
  } finally {
    packageLoading.value = false;
  }
};

const isCouponAvailableForDns = (item: any) => {
  const status = Number(item?.status);
  const remainingUseCount = Number(item?.remainingUseCount ?? 0);
  const applyTypes = String(item?.applyProductTypes ?? '')
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean);
  const matchProductType = applyTypes.length === 0 || applyTypes.includes('4');
  return status === 0 && remainingUseCount > 0 && matchProductType;
};

const normalizeCouponItem = (item: any) => ({
  ...item,
  couponName: item?.couponName || '未命名优惠券',
  couponDescription: item?.couponDescription || '',
  couponCode: item?.couponCode || '',
  remainingUseCount: Number(item?.remainingUseCount ?? 0),
  usedCount: Number(item?.usedCount ?? 0),
});

const fetchAvailableCoupons = async () => {
  if (!token.value) {
    couponList.value = [];
    return;
  }
  couponLoading.value = true;
  try {
    const { data: res } = await useApiFetch<ApiResponse<{ records?: any[] }>>('/marketing/coupon/page', {
      params: {
        status: '0',
        current: 1,
        size: 100,
        sortField: 'createTime',
        sortOrder: 'DESCEND',
      },
    });
    if (isSuccessCode(res?.code)) {
      couponList.value = (res?.data?.records || []).filter(isCouponAvailableForDns).map(normalizeCouponItem);
    } else {
      couponList.value = [];
    }
  } finally {
    couponLoading.value = false;
  }
};

const setSelectedCouponCode = (couponCode = '') => {
  selectedCouponCode.value = String(couponCode || '').trim();
};

const clearCoupon = (silent = false) => {
  selectedCouponCode.value = '';
  appliedCouponCode.value = '';
  if (!silent) window.$message?.success?.('已清空优惠券');
};

const isCouponRelatedError = (msg?: string) => {
  const text = String(msg ?? '');
  return text.includes('优惠券') || text.toLowerCase().includes('coupon');
};

const fetchCalculate = async (showError = false) => {
  if (!selectedPackage.value) {
    calculateResult.value = null;
    return;
  }
  calculateLoading.value = true;
  try {
    const { data: res } = await useApiFetch<ApiResponse<DnsCalculateResult>>('/dns/calculate', {
      method: 'POST',
      body: {
        packageId: selectedPackage.value.id,
        domainQuota: Number(domainQuota.value || minDomainQuota.value),
        periodMonths: Number(periodMonths.value || 1),
        ...(appliedCouponCode.value ? { couponCode: appliedCouponCode.value } : {}),
      },
    });
    if (isSuccessCode(res?.code) && res?.data) {
      calculateResult.value = res.data;
      return;
    }
    calculateResult.value = null;
    if (appliedCouponCode.value && isCouponRelatedError(res?.msg)) {
      window.$message?.warning?.(res?.msg || '优惠券不可用，已为您恢复原价');
      clearCoupon(true);
      return;
    }
    if (showError) window.$message?.error?.(res?.msg || '价格计算失败');
  } catch (_) {
    calculateResult.value = null;
    if (showError) window.$message?.error?.('价格计算失败');
  } finally {
    calculateLoading.value = false;
  }
};

const handleApplyCoupon = async () => {
  const code = selectedCouponCode.value.trim();
  if (!code) {
    window.$message?.warning?.('请输入优惠券码');
    return;
  }
  appliedCouponCode.value = code;
  await fetchCalculate(true);
  if (calculateResult.value) window.$message?.success?.('优惠券已应用');
};

const handleClearCoupon = () => {
  clearCoupon();
  fetchCalculate();
};

const handleCheckout = async () => {
  if (!selectedPackage.value) {
    window.$message?.warning?.('请选择云解析 DNS 套餐');
    return;
  }
  if (!token.value) {
    window.$message?.warning?.('请先登录后再购买');
    myPush('/login');
    return;
  }

  checkoutLoading.value = true;
  try {
    const { data: res } = await useApiFetch<ApiResponse<any>>('/dns/order/create', {
      method: 'POST',
      body: {
        packageId: selectedPackage.value.id,
        domainQuota: Number(domainQuota.value || minDomainQuota.value),
        periodMonths: Number(periodMonths.value || 1),
        ...(appliedCouponCode.value ? { couponCode: appliedCouponCode.value } : {}),
      },
    });
    if (isSuccessCode(res?.code)) {
      window.$message?.success?.('订单创建成功');
      const orderNo = res?.data?.orderNo ?? res?.data?.orderId ?? (typeof res?.data === 'string' ? res.data : '');
      if (orderNo) {
        myPush(`/console/orderDetail?id=${orderNo}`);
      } else {
        myPush('/console/order');
      }
    } else {
      window.$message?.error?.(res?.msg || '创建订单失败');
    }
  } finally {
    checkoutLoading.value = false;
  }
};

watch(
  [selectedPackageId, domainQuota, periodMonths, appliedCouponCode],
  () => {
    fetchCalculate();
    nextTick(updateSummaryTop);
  },
  { flush: 'post' },
);

watch(minDomainQuota, (value) => {
  if (domainQuota.value < value) domainQuota.value = value;
});

watch(token, (value) => {
  if (value) {
    fetchAvailableCoupons();
  } else {
    couponList.value = [];
    clearCoupon(true);
  }
  nextTick(updateSummaryTop);
});

onMounted(() => {
  loadPackages();
  if (token.value) fetchAvailableCoupons();
  nextTick(() => {
    updateSummaryTop();
    requestAnimationFrame(updateSummaryTop);
    setTimeout(updateSummaryTop, 120);
  });
  window.addEventListener('resize', updateSummaryTop);
  window.addEventListener('scroll', updateSummaryTop, { passive: true });
  if (typeof ResizeObserver !== 'undefined') {
    layoutObserver = new ResizeObserver(() => updateSummaryTop());
    if (leftColumnRef.value) layoutObserver.observe(leftColumnRef.value);
    if (summaryAsideRef.value) layoutObserver.observe(summaryAsideRef.value);
  }
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateSummaryTop);
  window.removeEventListener('scroll', updateSummaryTop);
  if (layoutObserver) {
    layoutObserver.disconnect();
    layoutObserver = null;
  }
});

useHead({
  title: `${productName.value}购买 - ${useSysBaseConfig('RUNXIN_SYS_TITLE') || productName.value}`,
});
</script>

<style scoped>
.dns-buy-card {
  overflow: hidden;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  background: #fff;
  padding: 16px;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.03);
}

.dns-warm-tips-card {
  overflow: hidden;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.03);
}

.dns-warm-tips-title {
  display: flex;
  align-items: center;
  gap: 8px;
  border-bottom: 1px solid #e2e8f0;
  background: #f8fafc;
  padding: 12px 16px;
  color: #1e293b;
  font-size: 15px;
  font-weight: 600;
}

.dns-warm-tips-table {
  display: flex;
  flex-direction: column;
}

.dns-warm-tips-row {
  display: grid;
  grid-template-columns: 160px 1fr;
}

.dns-warm-tips-row + .dns-warm-tips-row {
  border-top: 1px solid #e2e8f0;
}

.dns-warm-tips-label,
.dns-warm-tips-value {
  padding: 14px 18px;
  line-height: 1.8;
  font-size: 14px;
}

.dns-warm-tips-label {
  border-right: 1px solid #e2e8f0;
  background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
  color: #334155;
  font-weight: 600;
  white-space: nowrap;
}

.dns-warm-tips-value {
  color: #475569;
}

.dns-card-title {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
  color: #1e293b;
  font-size: 15px;
  font-weight: 700;
}

.dns-title-mark {
  display: inline-block;
  width: 3px;
  height: 16px;
  border-radius: 999px;
  background: #0b5cff;
}

.dns-form-row {
  display: flex;
  gap: 18px;
  padding: 14px 0;
}

.dns-form-row--first {
  padding-top: 4px;
}

.dns-form-row + .dns-form-row,
.dns-package-intro + .dns-form-row {
  border-top: 1px solid #f1f5f9;
}

.dns-form-label {
  width: 86px;
  flex: 0 0 86px;
  padding-top: 12px;
  color: #334155;
  font-size: 14px;
}

.dns-form-body {
  flex: 1;
  min-width: 0;
}

.dns-option-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.dns-select-item {
  min-width: 160px;
  min-height: 44px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  background: linear-gradient(to bottom right, #fff, #f8fafc);
  padding: 12px 18px;
  color: #1e293b;
  font-size: 14px;
  font-weight: 500;
  text-align: center;
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04);
  transition: all 0.2s ease;
}

.dns-select-item:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 24px rgba(0, 102, 255, 0.08);
}

.dns-select-item.isactive {
  border-color: var(--el-color-primary-light-5);
  background: #f0f7ff;
  color: #1e293b;
}

.dns-instance-type {
  min-width: 280px;
  cursor: default;
}

.dns-instance-type:hover {
  transform: none;
}

.dns-form-tip {
  margin-top: 8px;
  color: #c96f1c;
  font-size: 12px;
  line-height: 1.7;
}

.dns-package-intro {
  margin: 8px 0 4px 104px;
  border-radius: 10px;
  background: #f8fafc;
  padding: 14px 16px;
}

.dns-package-intro__title {
  margin-bottom: 8px;
  color: #334155;
  font-size: 13px;
  font-weight: 600;
}

.dns-feature-text {
  color: #475569;
  font-size: 13px;
  line-height: 1.9;
}

.dns-number-input {
  width: 160px;
}

.isactive {
  border: 1px solid var(--el-color-primary-light-5);
  background: #eff6ff;
  color: var(--el-color-primary);
}

.duration-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  width: 100%;
}

.dns-summary-card {
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.12);
  overflow: hidden;
}

.dns-summary-inner {
  padding: 20px;
}

.dns-summary-header,
.dns-summary-title,
.dns-config-toggle {
  display: flex;
  align-items: center;
}

.dns-summary-header {
  justify-content: space-between;
  gap: 8px;
}

.dns-summary-title {
  gap: 8px;
  color: #1e293b;
  font-size: 14px;
  font-weight: 500;
}

.dns-summary-mark {
  width: 4px;
  height: 16px;
  border-radius: 999px;
  background: #0066ff;
}

.dns-config-toggle {
  gap: 6px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 8px 12px;
  background: #fff;
  color: #64748b;
  font-size: 12px;
  transition: background 0.2s ease;
}

.dns-config-toggle:hover {
  background: #f8fafc;
}

.dns-config-content {
  margin-top: 16px;
  border-top: 1px solid #f1f5f9;
  padding-top: 16px;
}

.dns-summary-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px 16px;
}

.dns-summary-item {
  min-width: 0;
}

.dns-summary-label {
  color: #94a3b8;
  font-size: 12px;
  line-height: 20px;
}

.dns-summary-value {
  margin-top: 2px;
  color: #1e293b;
  font-size: 14px;
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dns-summary-footer {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 16px;
  border-top: 1px solid #f1f5f9;
  padding-top: 16px;
}

.dns-total-box {
  border-radius: 12px;
  background: #f8fafc;
  padding: 16px;
}

.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.2s ease;
}

.fade-slide-enter-from,
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@media (max-width: 1024px) {
  .dns-summary-card {
    position: static;
  }
}

@media (min-width: 1280px) {
  .dns-summary-aside {
    position: fixed;
    right: max(24px, calc((100vw - 1644px) / 2));
    width: 320px;
    z-index: 40;
  }
}

@media (max-width: 768px) {
  .dns-buy-banner {
    padding: 24px 0;
  }

  .dns-config-item {
    align-items: stretch;
    flex-direction: column;
  }

  .dns-form-row {
    flex-direction: column;
    gap: 10px;
  }

  .dns-form-label {
    width: 100%;
    flex-basis: auto;
    padding-top: 0;
    font-weight: 600;
  }

  .dns-package-intro {
    margin: 8px 0 4px;
  }

  .dns-option-grid {
    display: grid;
    grid-template-columns: 1fr;
  }

  .dns-select-item {
    width: 100%;
    min-width: 0;
  }

  .dns-number-input {
    width: 100%;
    flex-basis: auto;
  }

  .duration-pills {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(72px, 1fr));
  }

  .dns-warm-tips-row {
    grid-template-columns: 1fr;
  }

  .dns-warm-tips-label {
    border-right: 0;
    border-bottom: 1px solid #e2e8f0;
  }
}
</style>
