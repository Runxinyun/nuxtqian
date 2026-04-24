<template>
  <Header />
  <div class="body pt-[60px] xl:pt-[67.8px]">
    <!-- Hero Banner -->
    <div class="domain-hero">
      <h1 class="text-2xl md:text-4xl font-semibold text-white mb-2">品牌建设，从注册域名开始</h1>
      <p class="text-sm md:text-base text-blue-200 mb-6">超过 10,000,000 + 域名在此注册</p>

      <!-- 搜索框 -->
      <div class="w-full max-w-2xl mx-auto">
        <div class="flex rounded-lg overflow-hidden border border-blue-400 shadow-lg">
          <input
            v-model="keyword"
            type="text"
            placeholder="请输入您的域名"
            class="flex-1 px-4 py-3 text-sm text-gray-700 outline-none bg-white"
            @keyup.enter="handleSearch"
          />
          <button
            class="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium whitespace-nowrap transition-colors disabled:opacity-70"
            :disabled="searchLoading"
            @click="handleSearch"
          >
            {{ searchLoading ? '查询中...' : '查询域名' }}
          </button>
        </div>

        <!-- 后缀展开/收起：根据接口 /member/domain/price/list 返回的列表显示 -->
        <div class="mt-3 bg-white/10 backdrop-blur rounded-lg px-4 py-3">
          <div v-if="priceListLoading" class="text-white/80 text-sm">加载后缀列表中...</div>
          <div v-else class="flex flex-wrap gap-x-6 gap-y-2">
            <label
              v-for="item in suffixList"
              :key="item.value"
              class="flex items-center gap-1.5 cursor-pointer text-white text-sm whitespace-nowrap"
            >
              <input
                type="checkbox"
                v-model="selectedSuffixes"
                :value="item.value"
                class="rounded text-primary-600"
              />
              <span>{{ item.value }}</span>
              <span v-if="item.hot" class="text-[10px] bg-red-500 text-white px-1 rounded leading-4">热</span>
            </label>
          </div>
          <div class="mt-3 flex items-center gap-4 text-sm text-white/80">
            <label class="flex items-center gap-1 cursor-pointer">
              <input type="radio" name="selectAll" @click="selectAll" class="text-primary-600" /> 全选
            </label>
            <label class="flex items-center gap-1 cursor-pointer">
              <input type="radio" name="selectAll" @click="selectNone" class="text-primary-600" /> 全不选
            </label>
            <label class="flex items-center gap-1 cursor-pointer">
              <input type="radio" name="selectAll" @click="selectCommon" class="text-primary-600" checked /> 常用
            </label>
          </div>
        </div>
      </div>
    </div>

    <div class="domain-main px-4 md:px-16 py-8 bg-gray-50 min-h-screen">
      <!-- 推荐域名 -->
      <template v-if="!hasSearched">
        <h2 class="text-center text-lg font-semibold text-gray-800 mb-6">推荐域名</h2>
        <div v-if="priceListLoading" class="text-center text-gray-400 text-sm py-8">加载中...</div>
        <div v-else-if="recommendDomains.length" class="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          <div
            v-for="(item, index) in recommendDomains"
            :key="index"
            class="bg-white border border-gray-200 rounded-lg p-5 flex flex-col items-center gap-3 hover:border-primary-300 hover:shadow-md transition-all cursor-pointer"
          >
            <div class="text-2xl font-bold" :style="{ color: item.color }">
              <span class="text-gray-400 text-xl mr-0.5">.</span>{{ item.suffix }}
            </div>
            <p class="text-xs text-gray-500 text-center leading-relaxed">{{ item.desc }}</p>
            <div class="text-orange-500 font-bold text-base">
              <span>{{ item.price }}</span><span v-if="amountUnit" class="text-gray-400 font-normal text-xs ml-0.5">{{ amountUnit }}</span><span class="text-xs font-normal text-gray-400">/首年</span>
            </div>
            <button
              class="w-full py-1.5 bg-primary-600 hover:bg-primary-700 text-white text-sm rounded transition-colors"
              @click="keyword = item.suffix; handleSearch()"
            >
              立即注册
            </button>
          </div>
        </div>
        <div v-else class="text-center text-gray-400 text-sm py-8">暂无推荐域名</div>
      </template>

      <!-- 服务优势（未搜索时显示） -->
      <template v-if="!hasSearched">
        <div class="mt-10 max-w-5xl mx-auto">
          <h2 class="text-center text-lg font-semibold text-gray-800 mb-6">服务优势</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div
              v-for="(adv, i) in advantages"
              :key="i"
              class="bg-white border border-gray-200 rounded-lg p-5 hover:border-primary-300 hover:shadow-sm transition-all"
            >
              <div class="flex items-center gap-2 mb-2">
                <Icon :name="adv.icon" class="text-xl text-primary-600" />
                <h3 class="text-sm font-semibold text-gray-800">{{ adv.title }}</h3>
              </div>
              <p class="text-xs text-gray-500 leading-relaxed">{{ adv.desc }}</p>
            </div>
          </div>
        </div>

        <!-- 域名价格表 -->
        <div class="mt-10 max-w-5xl mx-auto pb-8">
          <h2 class="text-center text-lg font-semibold text-gray-800 mb-6">域名价格</h2>

          <!-- 搜索/筛选 -->
          <div class="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <div class="flex items-center gap-3 px-4 py-3 border-b border-gray-100 bg-gray-50">
              <Icon name="mdi:view-grid" class="text-gray-400 text-lg" />
              <span class="text-sm text-gray-600">全部</span>
              <div class="ml-auto">
                <Icon name="mdi:refresh" class="text-primary-500 text-lg cursor-pointer hover:rotate-180 transition-transform duration-300" :class="{ 'animate-spin': priceListLoading }" @click="refreshPriceList" />
              </div>
            </div>
            <table class="w-full text-sm">
              <thead>
                <tr class="bg-gray-50 text-gray-500 text-xs">
                  <th class="px-4 py-3 text-left font-medium w-24">域名类型</th>
                  <th class="px-4 py-3 text-left font-medium">简介/用途</th>
                  <th class="px-4 py-3 text-center font-medium">首年价({{ amountUnit }})</th>
                  <th class="px-4 py-3 text-center font-medium">续费({{ amountUnit }})</th>
                  <th class="px-4 py-3 text-center font-medium">转入({{ amountUnit }})</th>
                </tr>
              </thead>
              <tbody>
                <tr v-if="priceListLoading" class="border-t border-gray-100">
                  <td colspan="5" class="px-4 py-8 text-center text-gray-400 text-sm">加载域名价格中...</td>
                </tr>
                <tr v-else-if="!priceTableData.length" class="border-t border-gray-100">
                  <td colspan="5" class="px-4 py-8 text-center text-gray-400 text-sm">暂无域名价格数据</td>
                </tr>
                <tr
                  v-else
                  v-for="(row, i) in priceTableData"
                  :key="i"
                  class="border-t border-gray-100 hover:bg-blue-50 transition-colors cursor-pointer"
                  @click="keyword = row.suffix; handleSearch()"
                >
                  <td class="px-4 py-2.5">
                    <span class="font-bold text-primary-600">.{{ row.suffix }}</span>
                  </td>
                  <td class="px-4 py-2.5 text-gray-500 text-xs max-w-[200px]">{{ row.desc }}</td>
                  <td class="px-4 py-2.5 text-center text-orange-500 font-medium">{{ row.register }}</td>
                  <td class="px-4 py-2.5 text-center text-gray-600">{{ row.renew }}</td>
                  <td class="px-4 py-2.5 text-center text-gray-600">{{ row.transfer }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="text-xs text-gray-400 mt-2 text-center">以上价格均为首年注册价，单位：{{ amountUnit }}；点击行可直接查询该后缀域名</p>
        </div>
      </template>

      <!-- 搜索结果 -->
      <template v-if="hasSearched">
        <!-- 结果列表 -->
        <div class="mb-6">
          <h3 class="text-base font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <Icon name="mdi:magnify" class="text-primary-600" />
            域名查询结果
          </h3>
          <div class="bg-white border border-gray-200 rounded-lg overflow-hidden min-h-[120px]">
            <!-- 查询中加载状态 -->
            <div
              v-if="searchLoading"
              class="flex flex-col items-center justify-center py-12 px-4 text-gray-500"
            >
              <Icon name="mdi:loading" class="text-4xl text-primary-500 mb-3 animate-spin" />
              <p class="text-sm">正在查询域名，请稍候...</p>
            </div>
            <template v-else>
            <div
              v-for="(item, index) in searchResults"
              :key="index"
              class="flex items-center justify-between px-5 py-3 border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors"
            >
              <div class="flex items-center gap-3">
                <span class="text-gray-800 text-sm font-medium">{{ item.domain }}</span>
                <span
                  class="text-xs px-2 py-0.5 rounded-full font-medium"
                  :class="
                    item.available
                      ? 'bg-green-100 text-green-600'
                      : item.canReg === 2
                        ? 'bg-amber-100 text-amber-600'
                        : 'bg-red-100 text-red-500'
                  "
                >
                  {{ item.available ? '可注册' : item.canReg === 2 ? '查询超时' : '已注册' }}
                </span>
              </div>
              <div class="flex items-center gap-4">
                <span class="text-orange-500 font-bold text-sm">{{ item.price }}<span v-if="amountUnit" class="text-gray-400 font-normal text-xs ml-0.5">{{ amountUnit }}</span><span class="text-xs text-gray-400 font-normal">/年</span></span>
                <button
                  v-if="item.available"
                  class="px-3 py-1 text-xs rounded border font-medium transition-colors"
                  :class="isInCart(item) ? 'bg-gray-100 text-gray-500 border-gray-300' : 'bg-orange-500 hover:bg-orange-600 text-white border-orange-500'"
                  @click="toggleCart(item)"
                >
                  {{ isInCart(item) ? '已加入' : '加入购物车' }}
                </button>
                <span v-else class="text-xs text-gray-400">暂不可购</span>
              </div>
            </div>
            <!-- 查询完成但无结果时的提示 -->
            <div
              v-if="searchResults.length === 0"
              class="py-12 text-center text-gray-400 text-sm"
            >
              暂无查询结果，请更换域名或后缀后重试
            </div>
            </template>
          </div>
        </div>

        <!-- 购物车 / 结算 -->
        <div v-if="cart.length > 0" class="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <div class="px-5 py-3 border-b border-gray-100 flex flex-wrap items-center gap-3">
            <Icon name="mdi:cart-outline" class="text-primary-600 text-lg" />
            <h3 class="text-base font-semibold text-gray-800">域名购买清单</h3>
            <span class="text-xs text-gray-400">({{ cart.length }})</span>
            <span class="text-sm text-gray-600 ml-2">本单信息模板：</span>
            <select
              v-model="orderTemplateId"
              class="border border-gray-200 rounded px-2 py-1 text-xs text-gray-700 outline-none focus:border-primary-400 min-w-[160px]"
            >
              <option value="">请选择信息模板</option>
              <option v-for="t in approvedTemplateList" :key="t.id" :value="t.id">{{ t.name }}</option>
            </select>
          </div>
          <table class="w-full text-sm">
            <thead>
              <tr class="bg-gray-50 text-gray-500 text-xs">
                <th class="px-5 py-2 text-left font-medium">产品域名</th>
                <th class="px-5 py-2 text-left font-medium">购买年限</th>
                <th class="px-5 py-2 text-left font-medium">价格（{{ amountUnit }}）</th>
                <th class="px-5 py-2 text-left font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(item, index) in cart"
                :key="index"
                class="border-t border-gray-100 hover:bg-gray-50"
              >
                <td class="px-5 py-3 text-gray-800">{{ item.domain }}</td>
                <td class="px-5 py-3">
                  <select
                    v-model="item.years"
                    class="border border-gray-200 rounded px-2 py-1 text-xs text-gray-700 outline-none focus:border-primary-400"
                  >
                    <option v-for="y in 5" :key="y" :value="y">{{ y }}年</option>
                  </select>
                </td>
                <td class="px-5 py-3 text-orange-500 font-bold">{{ getItemDisplayPrice(item) }}<span v-if="amountUnit" class="text-gray-500 font-normal text-xs ml-0.5">{{ amountUnit }}</span></td>
                <td class="px-5 py-3">
                  <button class="text-xs text-red-400 hover:text-red-600 transition-colors" @click="removeFromCart(index)">删除</button>
                </td>
              </tr>
            </tbody>
          </table>
          <div class="px-5 py-4 bg-gray-50 space-y-4">
            <CouponSelector
              v-if="token"
              mode="input"
              :coupons="couponList"
              :loading="couponLoading"
              :selected-coupon-code="selectedCouponCode"
              :applied-coupon-code="appliedCouponCode"
              @apply="handleApplyCoupon"
              @clear="handleClearCoupon"
              @update:selectedCouponCode="setSelectedCouponCode"
            />
            <div class="flex items-center justify-between">
              <div class="text-sm text-gray-600">
                共 <span class="text-primary-600 font-bold">{{ cart.length }}</span> 个域名，
                <template v-if="calculateLoading">价格计算中...</template>
                <template v-else>
                  总价格：<span class="text-orange-500 font-bold text-base">{{ displayTotalPrice }}</span><span v-if="amountUnit" class="text-gray-600 font-normal text-xs ml-0.5">{{ amountUnit }}</span>
                  <span v-if="displayPayPrice != null && displayPayPrice !== displayTotalPrice" class="ml-2 text-gray-500">
                    实付：<span class="text-orange-500 font-bold">{{ displayPayPrice }}</span><span v-if="amountUnit" class="font-normal text-xs ml-0.5">{{ amountUnit }}</span>
                  </span>
                </template>
              </div>
              <button
                class="px-8 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-70"
                :disabled="calculateLoading || checkoutLoading"
                @click="handleCheckout"
              >
                {{ checkoutLoading ? '提交中...' : '立即结算' }}
              </button>
            </div>
          </div>
        </div>
      </template>
    </div>

    <Footer />
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted, watch } from 'vue';
import CouponSelector from '@/components/CouponSelector.vue';
const { myPush } = useLocaleRouter();

useHead({ title: '域名注册 - ' + useSysBaseConfig('RUNXIN_SYS_TITLE') });

// 金额单位：采用配置键 PAYMENT_AMOUNT_UNIT
const amountUnit = computed(() => useSysBaseConfig('PAYMENT_AMOUNT_UNIT') || '元');
const token = useCookie('token');

const couponLoading = ref(false);
const couponList = ref<any[]>([]);
const selectedCouponCode = ref('');
const appliedCouponCode = ref('');

const isCouponAvailableForDomain = (item: any) => {
  const status = Number(item?.status);
  const remainingUseCount = Number(item?.remainingUseCount ?? 0);
  const applyTypes = String(item?.applyProductTypes ?? '')
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean);
  const matchProductType = applyTypes.length === 0 || applyTypes.includes('3');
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

const isCouponRelatedError = (msg?: string) => {
  const text = String(msg ?? '');
  return text.includes('优惠券') || text.toLowerCase().includes('coupon');
};

const fetchAvailableCoupons = async () => {
  if (!token.value) {
    couponList.value = [];
    return [];
  }
  couponLoading.value = true;
  try {
    const { data: res } = await useApiFetch('/marketing/coupon/page', {
      params: {
        status: '0',
        current: 1,
        size: 100,
        sortField: 'createTime',
        sortOrder: 'DESCEND',
      },
    });
    if (res.code === 200) {
      couponList.value = (res.data?.records || []).filter(isCouponAvailableForDomain).map(normalizeCouponItem);
      if (selectedCouponCode.value && !couponList.value.some((item: any) => item.couponCode === selectedCouponCode.value)) {
        selectedCouponCode.value = '';
      }
      if (appliedCouponCode.value && !couponList.value.some((item: any) => item.couponCode === appliedCouponCode.value)) {
        appliedCouponCode.value = '';
      }
      return couponList.value;
    }
    couponList.value = [];
    return [];
  } finally {
    couponLoading.value = false;
  }
};

const setSelectedCouponCode = (couponCode = '') => {
  selectedCouponCode.value = String(couponCode || '').trim();
};

const applyCoupon = async () => {
  const code = selectedCouponCode.value.trim();
  if (!code) {
    window.$message?.warning?.('请输入优惠券码');
    return false;
  }
  appliedCouponCode.value = code;
  return true;
};

const clearCoupon = (silent = false) => {
  selectedCouponCode.value = '';
  appliedCouponCode.value = '';
  if (!silent) window.$message?.success?.('已清空优惠券');
};

// 接口返回的域名价格项（兼容常见字段名）
interface DomainPriceItem {
  id?: number | string;
  suffix?: string;
  tld?: string;
  name?: string;
  remark?: string;
  desc?: string;
  description?: string;
  register?: string | number;
  registerPrice?: string | number;
  firstYearPrice?: string | number;
  renew?: string | number;
  renewPrice?: string | number;
  transfer?: string | number;
  transferPrice?: string | number;
  hot?: boolean;
  isHot?: number | boolean;
  common?: boolean;
  isCommon?: number | boolean;
  [key: string]: any;
}

const formatPrice = (v: string | number | undefined): string => {
  if (v === undefined || v === null) return '0.00';
  const n = Number(v);
  return Number.isNaN(n) ? '0.00' : n.toFixed(2);
};

const normalizeItem = (row: DomainPriceItem) => {
  const suffix = row.suffix ?? row.tld ?? row.name ?? '';
  const desc = row.remark ?? row.desc ?? row.description ?? '';
  const register = formatPrice(row.register ?? row.registerPrice ?? row.firstYearPrice);
  const renew = formatPrice(row.renew ?? row.renewPrice);
  const transfer = formatPrice(row.transfer ?? row.transferPrice);
  const hot = !!(row.hot ?? row.isHot);
  const common = !!(row.common ?? row.isCommon);
  return { suffix, desc, register, renew, transfer, hot, common, raw: row };
};

// 从接口加载的列表（原始数据）
const priceListFromApi = ref<DomainPriceItem[]>([]);
const priceListLoading = ref(false);

// 后缀列表：根据接口数据生成，用于查询域名下方的勾选
const suffixList = computed(() =>
  priceListFromApi.value.map((row) => {
    const n = normalizeItem(row);
    return { value: n.suffix, hot: n.hot, common: n.common };
  })
);

// 常用后缀：接口里 common/isCommon 为 true 的
const commonSuffixes = computed(() =>
  suffixList.value.filter((s) => s.common).map((s) => s.value)
);
const selectedSuffixes = ref<string[]>([]);

const selectAll = () => {
  selectedSuffixes.value = suffixList.value.map((s) => s.value);
};
const selectNone = () => {
  selectedSuffixes.value = [];
};
const selectCommon = () => {
  selectedSuffixes.value = [...(commonSuffixes.value.length ? commonSuffixes.value : suffixList.value.slice(0, 5).map((s) => s.value))];
};

// 价格表（域名价格区域表格）：根据接口字段显示，简介/用途使用 remark
const priceTableData = computed(() =>
  priceListFromApi.value.map((row) => {
    const n = normalizeItem(row);
    return {
      suffix: n.suffix,
      desc: n.desc,
      register: n.register,
      renew: n.renew,
      transfer: n.transfer,
    };
  })
);

// 首年价 map，供查询结果用
const priceMap = computed(() => {
  const m: Record<string, string> = {};
  priceTableData.value.forEach((row) => {
    m[row.suffix] = row.register;
  });
  return m;
});

// 服务优势
const advantages = [
  {
    icon: 'mdi:currency-usd',
    title: '价格透明，公示告白',
    desc: '所有域名价格均以官方公示价格销售，无隐性费用、无捆绑销售，注册、续费、转入价格清晰可查。',
  },
  {
    icon: 'mdi:lightning-bolt',
    title: '流程简单，瞬间开通',
    desc: '注册流程极简，最快数分钟完成域名注册；支持实名认证一键提交，轻松满足监管要求。',
  },
  {
    icon: 'mdi:domain',
    title: '丰富后缀，选择广泛',
    desc: '提供 .com/.cn/.net 等 20+ 主流后缀，以及 .shop/.club/.vip 等新颖后缀，品牌建设更灵活。',
  },
  {
    icon: 'mdi:shield-lock',
    title: '安全可信，隐私保障',
    desc: '域名 WHOIS 隐私保护，防止个人信息泄露；支持域名锁定防止未授权转移。',
  },
  {
    icon: 'mdi:headset',
    title: '专属客服，随时响应',
    desc: '7×24 小时专属客服，域名注册、解析、备案等问题随时为您提供专业指导。',
  },
  {
    icon: 'mdi:autorenew',
    title: '到期提醒，防止过期',
    desc: '系统自动在域名到期前 30/15/7 天发送短信+邮件提醒，避免因遗忘导致域名丢失。',
  },
];

// 推荐域名（取接口前几条或 hot 的）
const recommendDomains = computed(() => {
  const list = priceTableData.value;
  const hotOrFirst = list.filter((r) => list.some((s) => s.suffix === r.suffix)).slice(0, 4);
  const colors = ['#1a6fd4', '#e53935', '#1a6fd4', '#1a6fd4'];
  return hotOrFirst.map((row, i) => ({
    suffix: row.suffix,
    desc: row.desc ? `${row.suffix} ${row.desc}` : row.suffix,
    price: row.register,
    color: colors[i % colors.length],
  }));
});

// 搜索
const keyword = ref('');
const hasSearched = ref(false);
const searchResults = ref<any[]>([]);
const searchLoading = ref(false);

// 读取 URL 参数自动搜索
const route = useRoute();
if (route.query.keyword) {
  keyword.value = route.query.keyword as string;
}

// 域名可注册查询：POST /domain/check  body: { prefix, suffix: [".com", ".cn"] }
const handleSearch = async () => {
  const raw = keyword.value.trim();
  if (!raw) return;
  const prefix = raw.replace(/\.[^.]+$/, ''); // 去掉已有后缀
  const defaultSuffixes = commonSuffixes.value.length ? commonSuffixes.value : suffixList.value.slice(0, 5).map((s) => s.value);
  const chosen = selectedSuffixes.value.length ? selectedSuffixes.value : defaultSuffixes;
  const suffix = chosen.map((s) => (s.startsWith('.') ? s : `.${s}`));
  if (suffix.length === 0) {
    window.$message?.warning?.('请至少选择一个域名后缀');
    return;
  }

  searchLoading.value = true;
  hasSearched.value = true;
  try {
    const { data: res } = await useApiFetch<{
      code: number;
      msg?: string;
      data?: {
        code: string;
        msg?: string;
        requestId?: string;
        data?: Array<{
          domainName: string;
          canReg: number;
          feeLabel?: string;
          feePrice?: string;
          comment?: string;
        }>;
      };
    }>('/domain/check', {
      method: 'POST',
      body: { prefix, suffix },
    });

    // 外层 code=200，内层 data.code='0' 为成功；列表在 res.data.data
    const inner = res?.data;
    const list = Array.isArray(inner?.data) ? inner.data : [];
    const isSuccess = res?.code === 200 && (inner?.code === 0 || inner?.code === '0');
    if (isSuccess && list.length >= 0) {
      searchResults.value = list.map((item) => {
        const domain = item.domainName || '';
        const sufKey = domain.includes('.') ? domain.slice(domain.indexOf('.') + 1) : '';
        const isPremium = item.feeLabel === 'premium' || (item.feeLabel && item.feeLabel !== 'standard');
        const price = isPremium && item.feePrice ? item.feePrice : (priceMap.value[sufKey] || '0.00');
        return {
          domain,
          available: item.canReg === 1 && !isPremium,
          canReg: item.canReg, // 0-否 1-是 2-查询超时
          feeLabel: item.feeLabel,
          feePrice: item.feePrice,
          comment: item.comment,
          price,
          suffix: sufKey,
          years: 1,
        };
      });
    } else {
      searchResults.value = [];
      window.$message?.error((inner?.msg || res?.msg) ?? '查询失败');
    }
  } catch (e) {
    searchResults.value = [];
    window.$message?.error('域名查询失败');
  } finally {
    searchLoading.value = false;
  }
};

// 拉取域名价格列表：/member/domain/price/list
async function loadDomainPriceList() {
  priceListLoading.value = true;
  try {
    const { data: res } = await useApiFetch<{ code: number; data?: DomainPriceItem[] | { list?: DomainPriceItem[]; records?: DomainPriceItem[] }; msg?: string }>('/domain/price/list', { method: 'GET' });
    const list = res?.code === 200 && res?.data
      ? (Array.isArray(res.data) ? res.data : (res.data as any).list ?? (res.data as any).records ?? [])
      : [];
    if (Array.isArray(list)) {
      priceListFromApi.value = list;
      // 默认勾选：常用后缀（接口字段 common/isCommon），若无则选前 5 个
      const common = list.filter((r) => r.common || r.isCommon).map((r) => r.suffix ?? r.tld ?? r.name).filter(Boolean);
      selectedSuffixes.value = common.length ? common : list.slice(0, 5).map((r) => r.suffix ?? r.tld ?? r.name).filter(Boolean) as string[];
    } else {
      priceListFromApi.value = [];
    }
  } catch (e) {
    console.error('域名价格列表加载失败', e);
    priceListFromApi.value = [];
  } finally {
    priceListLoading.value = false;
  }
}

// 模板列表（仅审核通过 auditStatus=2）：GET /domain/template/page，用于「选择信息模板」下拉
const approvedTemplateList = ref<{ id: number | string; name: string }[]>([]);
const templateListLoading = ref(false);
// 本单共用一个信息模板（后端只收一个 templateId）
const orderTemplateId = ref<string | number>('');
const loadTemplateList = async () => {
  templateListLoading.value = true;
  try {
    const list: { id: number | string; name: string; auditStatus?: number }[] = [];
    let current = 1;
    const size = 50;
    let hasMore = true;
    while (hasMore) {
      const { data: res } = await useApiFetch<{ code: number; data?: { records?: any[]; total?: number }; msg?: string }>('/domain/template/page', {
        params: { current, size },
      });
      if (res?.code !== 200 || !res?.data?.records) break;
      const records = res.data.records as { id: number | string; name: string; auditStatus?: number }[];
      records.forEach((r) => {
        if (Number(r.auditStatus) === 2) list.push({ id: r.id, name: r.name ?? '' });
      });
      const total = res.data.total ?? 0;
      hasMore = list.length < total && records.length === size;
      current += 1;
    }
    approvedTemplateList.value = list;
  } catch (_) {
    approvedTemplateList.value = [];
  } finally {
    templateListLoading.value = false;
  }
};

onMounted(() => {
  loadDomainPriceList();
});

// 刷新价格表（表格旁刷新按钮）
const refreshPriceList = () => {
  loadDomainPriceList();
};

// 自动触发
if (keyword.value) handleSearch();

// 购物车
const cart = ref<any[]>([]);
const isInCart = (item: any) => cart.value.some(c => c.domain === item.domain);
const toggleCart = (item: any) => {
  if (isInCart(item)) {
    cart.value = cart.value.filter(c => c.domain !== item.domain);
  } else {
    cart.value.push({ ...item, years: 1 });
  }
};
const removeFromCart = (index: number) => { cart.value.splice(index, 1); };

// 仅在有购物车项时再请求模板列表，避免未登录用户进入页面即请求 /domain/template/page
const hasLoadedTemplateList = ref(false);
watch(cart, (val) => {
  if (val.length > 0 && !hasLoadedTemplateList.value) {
    hasLoadedTemplateList.value = true;
    loadTemplateList();
  }
}, { deep: true });

watch(
  [() => cart.value.length, () => token.value],
  ([length, currentToken]) => {
    if (length > 0 && currentToken) {
      fetchAvailableCoupons();
    }
    if (!length) {
      couponList.value = [];
      clearCoupon(true);
    }
  },
  { immediate: true },
);

// 价格计算器：POST /domain/calculate  body: { items: [{ domainName, tld, years }] }
interface CalculateItemVO {
  domainName: string;
  tld: string;
  years: number;
  unitPrice?: number;
  itemTotalPrice?: number;
}
const calculateResult = ref<{
  items: CalculateItemVO[];
  totalPrice?: number;
  payPrice?: number;
} | null>(null);
const calculateLoading = ref(false);

const fetchCalculate = async () => {
  if (cart.value.length === 0) {
    calculateResult.value = null;
    return;
  }
  calculateLoading.value = true;
  try {
    const items = cart.value.map((c) => ({
      domainName: c.domain,
      tld: c.suffix || (c.domain.includes('.') ? c.domain.slice(c.domain.indexOf('.') + 1) : ''),
      years: c.years ?? 1,
    }));
    const { data: res } = await useApiFetch<{
      code: number;
      msg?: string;
      data?: { items?: CalculateItemVO[]; totalPrice?: number; payPrice?: number };
    }>('/domain/calculate', {
      method: 'POST',
      body: {
        items,
        ...(appliedCouponCode.value ? { couponCode: appliedCouponCode.value } : {}),
      },
    });
    if (res?.code === 200 && res?.data) {
      calculateResult.value = {
        items: res.data.items ?? [],
        totalPrice: res.data.totalPrice,
        payPrice: res.data.payPrice,
      };
    } else {
      calculateResult.value = null;
      if (appliedCouponCode.value && isCouponRelatedError(res?.msg)) {
        window.$message?.warning?.(res.msg || '优惠券不可用，已为您恢复原价');
        clearCoupon(true);
      }
    }
  } catch (_) {
    calculateResult.value = null;
  } finally {
    calculateLoading.value = false;
  }
};

watch(cart, () => fetchCalculate(), { deep: true });
watch(appliedCouponCode, () => fetchCalculate());

const getItemDisplayPrice = (item: any) => {
  const list = calculateResult.value?.items;
  if (!list?.length) return (parseFloat(item.price) * item.years).toFixed(2);
  const tld = item.suffix || (item.domain?.includes('.') ? item.domain.slice(item.domain.indexOf('.') + 1) : '');
  const hit = list.find(
    (x) => x.domainName === item.domain && (x.tld === tld || x.tld === item.suffix) && x.years === item.years
  );
  return hit?.itemTotalPrice != null ? Number(hit.itemTotalPrice).toFixed(2) : (parseFloat(item.price) * item.years).toFixed(2);
};

const totalPrice = computed(() =>
  cart.value.reduce((sum, item) => sum + parseFloat(item.price) * item.years, 0).toFixed(2)
);
const displayTotalPrice = computed(() => {
  const r = calculateResult.value;
  if (r?.totalPrice != null) return Number(r.totalPrice).toFixed(2);
  return totalPrice.value;
});
const displayPayPrice = computed(() => {
  const r = calculateResult.value;
  if (r?.payPrice != null) return Number(r.payPrice).toFixed(2);
  return null;
});

// 创建订单：POST /domain/order/create  body: { templateId, items: [{ domainName, tld, years }] }，单价由后端按计价规则计算
const checkoutLoading = ref(false);
const handleCheckout = async () => {
  if (cart.value.length === 0) {
    window.$message?.warning?.('购物车为空');
    return;
  }
  if (!orderTemplateId.value) {
    window.$message?.warning?.('请选择本单信息模板');
    return;
  }
  checkoutLoading.value = true;
  try {
    const items = cart.value.map((c) => ({
      domainName: c.domain,
      tld: c.suffix || (c.domain?.includes('.') ? c.domain.slice(c.domain.indexOf('.') + 1) : ''),
      years: c.years ?? 1,
    }));
    const { data: res } = await useApiFetch<{ code: number; data?: any; msg?: string }>('/domain/order/create', {
      method: 'POST',
      body: {
        templateId: String(orderTemplateId.value),
        items,
        ...(appliedCouponCode.value ? { couponCode: appliedCouponCode.value } : {}),
      },
    });
    if (res?.code === 200) {
      window.$message?.success?.('订单创建成功');
      cart.value = [];
      orderTemplateId.value = '';
      hasLoadedTemplateList.value = false;
      clearCoupon(true);
      const orderNo = res?.data?.orderNo ?? (typeof res?.data === 'string' ? res.data : null);
      if (orderNo) {
        myPush(`/console/orderDetail?id=${orderNo}`);
      }
    } else {
      window.$message?.error?.(res?.msg ?? '创建订单失败');
    }
  } catch (_) {
    window.$message?.error?.('创建订单失败');
  } finally {
    checkoutLoading.value = false;
  }
};

const handleApplyCoupon = async () => {
  const applied = await applyCoupon();
  if (applied) {
    window.$message?.success?.('优惠券已应用，正在重新计价');
  }
};

const handleClearCoupon = () => {
  clearCoupon();
};
</script>

<style lang="scss" scoped>
.domain-hero {
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #013599 0%, #0158fd 55%, #4c8bff 100%);
  padding: 48px 16px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;

  /* 右上角光晕 */
  &::before {
    content: '';
    position: absolute;
    top: -80px;
    right: -80px;
    width: 360px;
    height: 360px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(76, 139, 255, 0.35) 0%, transparent 70%);
    pointer-events: none;
  }

  /* 左下角光晕 */
  &::after {
    content: '';
    position: absolute;
    bottom: -60px;
    left: -60px;
    width: 280px;
    height: 280px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(1, 71, 204, 0.4) 0%, transparent 70%);
    pointer-events: none;
  }

  /* 所有子元素保持在光晕上方 */
  & > * {
    position: relative;
    z-index: 1;
  }
}

@media (min-width: 768px) {
  .domain-hero {
    padding: 64px 64px;
  }
}
</style>
