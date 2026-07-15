<template>
  <div class="dns-instance-table-container rounded-2xl">
    <div class="table-top flex flex-col gap-3 pt-0.5 pb-4 md:flex-row md:items-center">
      <div class="top-left w-full md:w-auto">
        <el-button
          size="small"
          class="!h-9 !px-4 !rounded-lg !bg-primary-50 hover:!bg-primary-100 !border !border-primary-200 hover:!border-primary-300 !text-primary-600 hover:!text-primary-700 !font-medium !shadow-none hover:!shadow-sm !transition-all !duration-200"
          @click="myPush('/products/dns-buy')"
        >
          <div class="!flex !items-center !gap-1.5">
            <Icon name="mdi:plus" class="!text-base" />
            <span>购买DNS套餐</span>
          </div>
        </el-button>
      </div>

      <div class="search-bar flex w-full flex-col gap-2 md:w-auto md:flex-row md:flex-wrap md:items-center">
        <el-select
          v-model="pageData.searchType"
          placeholder="选择类型"
          class="search-bar-select w-full max-w-[240px] md:!max-w-none md:!w-[128px]"
          size="default"
          @change="handleSearchTypeChange"
        >
          <el-option label="状态筛选" value="status" />
          <el-option label="套餐名称" value="searchKey" />
        </el-select>
        <el-select
          v-if="pageData.searchType === 'status'"
          v-model="pageData.status"
          placeholder="请选择状态"
          clearable
          class="search-bar-value w-full max-w-[240px] md:!max-w-none md:!w-[160px]"
          size="default"
        >
          <el-option label="正常" :value="1" />
          <el-option label="停用" :value="0" />
          <el-option label="到期" :value="-1" />
        </el-select>
        <el-input
          v-else
          v-model="pageData.searchKey"
          placeholder="请输入套餐名称"
          clearable
          class="search-bar-value search-bar-input w-full max-w-[240px] md:!max-w-none md:!w-[200px]"
          size="default"
          @keyup.enter="handleSearch"
        >
          <template #prefix>
            <Icon name="mdi:magnify" class="text-gray-400 text-lg" />
          </template>
        </el-input>
        <el-button type="primary" size="default" class="search-bar-btn self-start" @click="handleSearch">
          查询
        </el-button>
      </div>
    </div>

    <el-table ref="tableRef" size="small" v-loading="pageData.loading" :data="pageData.data" table-layout="auto" style="width: 100%">
      <el-table-column prop="packageName" label="套餐名称" min-width="150" align="center">
        <template #default="{ row }">
          <span class="font-semibold text-primary-600">{{ row.packageName || '--' }}</span>
        </template>
      </el-table-column>
      <el-table-column prop="domainQuota" label="域名配额" min-width="130" align="center">
        <template #default="{ row }">
          <div class="flex flex-col items-center gap-1">
            <span class="font-mono text-sm text-gray-800">{{ row.usedQuota || 0 }} / {{ row.domainQuota || 0 }}</span>
            <el-progress
              :percentage="quotaPercentage(row)"
              :stroke-width="5"
              :show-text="false"
              class="w-24"
            />
            <el-button link type="primary" size="small" class="!h-auto !p-0 text-[12px]" @click="openBoundDomainsDialog(row)">
              查看绑定域名
            </el-button>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="singleDomainPrice" label="单域名月价" min-width="120" align="center">
        <template #default="{ row }">
          <span class="font-mono text-gray-900">{{ formatPrice(row.singleDomainPrice) }}</span>
          <span v-if="amountUnit" class="ml-1 text-xs text-gray-400">{{ amountUnit }}</span>
        </template>
      </el-table-column>
      <el-table-column prop="minTtl" label="最低TTL" min-width="90" align="center">
        <template #default="{ row }">{{ row.minTtl ?? '--' }}秒</template>
      </el-table-column>
      <el-table-column label="NS域名" min-width="210" align="center">
        <template #default="{ row }">
          <div class="dns-ns-stack">
            <div class="dns-ns-stack__item">
              <strong>{{ row.primaryNs || '--' }}</strong>
            </div>
            <div class="dns-ns-stack__item">
              <strong>{{ row.secondaryNs || '--' }}</strong>
            </div>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="startTime" label="开始时间" min-width="160" align="center">
        <template #default="{ row }">{{ formatTime(row.startTime) }}</template>
      </el-table-column>
      <el-table-column prop="nextDueTime" min-width="170" align="center">
        <template #header>
          <span class="inline-flex items-center gap-0.5 cursor-pointer select-none" @click="toggleDueTimeSort">
            到期时间
            <Icon
              :name="pageData.sortField === 'nextDueTime' && pageData.sortOrder === 'ASCEND' ? 'mdi:chevron-up' : 'mdi:chevron-down'"
              class="text-base"
              :class="pageData.sortField === 'nextDueTime' ? 'text-gray-600' : 'text-gray-300'"
            />
          </span>
        </template>
        <template #default="{ row }">
          <div class="flex flex-col items-center gap-0.5 leading-snug">
            <span>{{ formatTime(row.nextDueTime) }}</span>
            <span
              v-if="formatDueTimeHint(row.nextDueTime)"
              class="text-[12px]"
              :class="dueTimeHintClass(row.nextDueTime)"
            >
              {{ formatDueTimeHint(row.nextDueTime) }}
            </span>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="status" label="状态" min-width="90" align="center">
        <template #default="{ row }">
          <span
            class="inline-flex items-center rounded-full border px-2 py-0.5 text-[12px] font-semibold leading-5"
            :class="statusClass(row.status)"
          >
            {{ statusText(row.status) }}
          </span>
        </template>
      </el-table-column>
      <el-table-column label="操作" min-width="130" align="center" fixed="right">
        <template #default="{ row }">
          <div class="flex items-center justify-center gap-2">
            <el-button class="table-action-btn" @click="openActionDialog('upgrade', row)">升级</el-button>
            <el-button class="table-action-btn" @click="openActionDialog('renew', row)">续费</el-button>
          </div>
        </template>
      </el-table-column>
    </el-table>

    <div class="flex flex-wrap justify-end gap-2 px-3 py-4 border-t border-gray-100 bg-gray-50/50 md:px-6 md:gap-0">
      <el-pagination
        v-model:current-page="pageData.currentPage"
        v-model:page-size="pageData.pageSize"
        :pager-count="5"
        :page-sizes="[10, 20, 50]"
        :total="pageData.total"
        background
        class="custom-pagination"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>

    <el-dialog
      v-model="actionDialog.visible"
      :title="actionDialog.type === 'upgrade' ? '升级DNS套餐配额' : '续费DNS套餐'"
      width="560px"
      append-to-body
      destroy-on-close
      class="dns-action-dialog"
      @closed="resetActionDialog"
    >
      <div v-if="actionDialog.row" class="dns-action-body">
        <div class="dns-action-info">
          <div class="dns-action-info__row">
            <span>套餐名称</span>
            <strong>{{ actionDialog.row.packageName || '--' }}</strong>
          </div>
          <div class="dns-action-info__row">
            <span>当前配额</span>
            <strong>{{ actionDialog.row.usedQuota || 0 }} / {{ actionDialog.row.domainQuota || 0 }} 个</strong>
          </div>
          <div class="dns-action-info__row">
            <span>到期时间</span>
            <strong>{{ formatTime(actionDialog.row.nextDueTime) }}</strong>
          </div>
          <div v-if="actionDialog.type === 'renew'" class="dns-action-info__row dns-action-info__row--highlight">
            <span>续费后到期时间</span>
            <strong>{{ renewedDueTimeDisplay }}</strong>
          </div>
        </div>

        <div class="dns-action-config-card">
          <div class="dns-action-config-card__label">
            <span class="text-error-500">*</span>
            <span>{{ actionDialog.type === 'upgrade' ? '新增域名配额数量' : '续费时长' }}：</span>
          </div>
          <template v-if="actionDialog.type === 'upgrade'">
            <el-input-number
              v-model="actionDialog.upgradeDomainQuota"
              :min="1"
              :step="1"
              :precision="0"
              controls-position="right"
              class="dns-action-config-card__control"
              @change="() => calculateActionPrice()"
            />
          </template>

          <template v-else>
            <el-select
              v-model="actionDialog.periodMonths"
              class="dns-action-config-card__control"
              @change="() => calculateActionPrice()"
            >
              <el-option v-for="item in periodOptions" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </template>
        </div>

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

        <div class="dns-action-price" v-loading="actionDialog.calculateLoading">
          <div>
            <span class="text-xs text-gray-500">原价</span>
            <div class="font-mono text-sm text-gray-500 line-through">
              {{ displayActionTotalPrice }}<span v-if="amountUnit" class="ml-1">{{ amountUnit }}</span>
            </div>
          </div>
          <div>
            <span class="text-xs text-gray-500">优惠</span>
            <div class="font-mono text-sm text-orange-600">
              {{ displayActionCouponPrice }}<span v-if="amountUnit" class="ml-1">{{ amountUnit }}</span>
            </div>
          </div>
          <div class="text-right">
            <span class="text-xs text-gray-500">应付金额</span>
            <div class="font-mono text-2xl font-bold text-error-500">
              {{ displayActionPayPrice }}<span v-if="amountUnit" class="ml-1 text-sm text-gray-400">{{ amountUnit }}</span>
            </div>
          </div>
        </div>
      </div>

      <template #footer>
        <div class="flex justify-end gap-2">
          <el-button @click="actionDialog.visible = false">取消</el-button>
          <el-button
            type="primary"
            :loading="actionDialog.submitLoading"
            :disabled="actionDialog.calculateLoading"
            @click="submitActionOrder"
          >
            确认{{ actionDialog.type === 'upgrade' ? '升级' : '续费' }}
          </el-button>
        </div>
      </template>
    </el-dialog>

    <el-dialog
      v-model="boundDomainsDialog.visible"
      :title="`${boundDomainsDialog.packageName || '套餐'} - 绑定托管域名`"
      width="680px"
      append-to-body
    >
      <el-table :data="boundDomainsDialog.domains" size="small" table-layout="fixed" style="width: 100%">
        <el-table-column prop="domainName" label="托管域名" min-width="180" align="center">
          <template #default="{ row }">
            <span class="font-semibold text-primary-600">{{ row.domainName || '--' }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="email" label="联系人邮箱" min-width="200" align="center" show-overflow-tooltip>
          <template #default="{ row }">{{ row.email || '--' }}</template>
        </el-table-column>
        <el-table-column prop="status" label="状态" min-width="100" align="center">
          <template #default="{ row }">
            <span
              class="inline-flex items-center rounded-full border px-2 py-0.5 text-[12px] font-semibold leading-5"
              :class="domainStatusClass(row.status)"
            >
              {{ domainStatusText(row.status) }}
            </span>
          </template>
        </el-table-column>
      </el-table>
      <el-empty v-if="boundDomainsDialog.domains.length === 0" description="暂无绑定托管域名" />
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import { computed, nextTick, onMounted, reactive, ref } from 'vue';
import { useDateFormat } from '@vueuse/core';
import { formatExpireDaysHint, getExpireHintTone } from '@/utils/expireDaysHint';
import CouponSelector from '@/components/CouponSelector.vue';

interface DnsPackageInstanceRow {
  id: string;
  memberId: string;
  packageId: string;
  packageName: string;
  lineGroupId: string;
  singleDomainPrice: number;
  minTtl: number;
  domainQuota: number;
  usedQuota: number;
  periodMonths: number;
  startTime: string;
  nextDueTime: string;
  primaryNs?: string;
  secondaryNs?: string;
  sourceOrderNo: string;
  status: number;
  domains?: DnsBoundDomain[];
}

interface DnsBoundDomain {
  id: string;
  packageInstanceId: string;
  domainName: string;
  email: string;
  status: number;
}

interface DnsActionCalculateResult {
  totalPrice?: number;
  couponPrice?: number;
  payPrice?: number;
  nextDueTime?: string;
  domainQuota?: number;
}

type DnsActionType = 'upgrade' | 'renew';

const { myPush } = useLocaleRouter();
const { t } = useI18n();
const token = useCookie('token');
const amountUnit = computed(() => useSysBaseConfig('PAYMENT_AMOUNT_UNIT') || '');
const tableRef = ref<{ doLayout: () => void } | null>(null);

const pageData = reactive({
  currentPage: 1,
  pageSize: 10,
  searchType: 'status' as 'status' | 'searchKey',
  status: undefined as number | undefined,
  searchKey: '',
  sortField: 'nextDueTime',
  sortOrder: 'ASCEND' as 'ASCEND' | 'DESCEND',
  data: [] as DnsPackageInstanceRow[],
  loading: false,
  total: 0,
});

const periodOptions = [...Array.from({ length: 10 }, (_, index) => index + 1), 12, 24, 36].map((value) => ({
  value,
  label: value <= 10 ? `${value}个月` : value === 12 ? '1年' : value === 24 ? '2年' : '3年',
}));

const actionDialog = reactive({
  visible: false,
  type: 'upgrade' as DnsActionType,
  row: null as DnsPackageInstanceRow | null,
  upgradeDomainQuota: 1,
  periodMonths: 1,
  calculateLoading: false,
  submitLoading: false,
  calculateResult: null as DnsActionCalculateResult | null,
});

const boundDomainsDialog = reactive({
  visible: false,
  packageName: '',
  domains: [] as DnsBoundDomain[],
});

const couponLoading = ref(false);
const couponList = ref<any[]>([]);
const selectedCouponCode = ref('');
const appliedCouponCode = ref('');

const formatPrice = (value: string | number | undefined | null) => {
  const amount = Number(value ?? 0);
  return Number.isNaN(amount) ? '0.00' : amount.toFixed(2);
};

const formatTime = (value: string | undefined | null) => {
  if (!value) return '--';
  try {
    return useDateFormat(value, 'YYYY-MM-DD HH:mm').value || value;
  } catch {
    return value;
  }
};

const statusText = (status: number) => {
  const map: Record<number, string> = {
    1: '正常',
    0: '停用',
    [-1]: '到期',
  };
  return map[Number(status)] ?? '--';
};

const statusClass = (status: number) => {
  switch (Number(status)) {
    case 1:
      return 'bg-success-50 text-success-700 border-success-200';
    case 0:
      return 'bg-gray-100 text-gray-700 border-gray-200';
    case -1:
      return 'bg-error-50 text-error-700 border-error-200';
    default:
      return 'bg-gray-50 text-gray-600 border-gray-200';
  }
};

const domainStatusText = (status: number) => {
  const map: Record<number, string> = {
    1: '正常',
    0: '暂停',
  };
  return map[Number(status)] ?? '--';
};

const domainStatusClass = (status: number) => {
  switch (Number(status)) {
    case 1:
      return 'bg-success-50 text-success-700 border-success-200';
    case 0:
      return 'bg-gray-100 text-gray-700 border-gray-200';
    default:
      return 'bg-gray-50 text-gray-600 border-gray-200';
  }
};

const quotaPercentage = (row: DnsPackageInstanceRow) => {
  const total = Number(row.domainQuota || 0);
  if (total <= 0) return 0;
  return Math.min(100, Math.round((Number(row.usedQuota || 0) / total) * 100));
};

const formatDueTimeHint = (value: string | undefined | null) => formatExpireDaysHint(value, t);

const dueTimeHintClass = (value: string | undefined | null) => {
  const tone = getExpireHintTone(value);
  if (tone === 'danger') return 'text-error-600';
  if (tone === 'warning') return 'text-warning-600';
  return 'text-gray-500';
};

const openBoundDomainsDialog = (row: DnsPackageInstanceRow) => {
  boundDomainsDialog.packageName = row.packageName || '';
  boundDomainsDialog.domains = Array.isArray(row.domains) ? row.domains : [];
  boundDomainsDialog.visible = true;
};

const displayActionTotalPrice = computed(() => formatPrice(actionDialog.calculateResult?.totalPrice));
const displayActionCouponPrice = computed(() => formatPrice(actionDialog.calculateResult?.couponPrice));
const displayActionPayPrice = computed(() => formatPrice(actionDialog.calculateResult?.payPrice));
const renewedDueTimeDisplay = computed(() => {
  if (actionDialog.type !== 'renew' || !actionDialog.row) return '--';
  return formatTime(addMonths(actionDialog.row.nextDueTime, Number(actionDialog.periodMonths || 0)));
});

const isSuccessCode = (code?: number) => Number(code) === 0 || Number(code) === 200;

const addMonths = (value: string | undefined | null, months: number) => {
  if (!value) return '';
  const date = new Date(String(value).replace(/-/g, '/'));
  if (Number.isNaN(date.getTime())) return '';
  date.setMonth(date.getMonth() + months);
  return date;
};

const isCouponRelatedError = (msg?: string) => {
  const text = String(msg ?? '');
  return text.includes('优惠券') || text.toLowerCase().includes('coupon');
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
    const { data: res } = await useApiFetch<{ code: number; data?: { records?: any[] }; msg?: string }>(
      '/marketing/coupon/page',
      {
        params: {
          status: '0',
          current: 1,
          size: 100,
          sortField: 'createTime',
          sortOrder: 'DESCEND',
        },
      },
    );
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

const getActionCalculatePayload = () => {
  if (!actionDialog.row) return null;
  const payload: Record<string, string | number> = {
    instanceId: actionDialog.row.id,
  };
  if (actionDialog.type === 'upgrade') {
    payload.upgradeDomainQuota = Number(actionDialog.upgradeDomainQuota || 1);
  } else {
    payload.periodMonths = Number(actionDialog.periodMonths || 1);
  }
  if (appliedCouponCode.value) payload.couponCode = appliedCouponCode.value;
  return payload;
};

const calculateActionPrice = async (showError = false) => {
  const body = getActionCalculatePayload();
  if (!body) return;
  actionDialog.calculateLoading = true;
  const url = actionDialog.type === 'upgrade' ? '/dns/upgrade/quota/calculate' : '/dns/renew/calculate';
  try {
    const { data: res } = await useApiFetch<{ code: number; data?: DnsActionCalculateResult; msg?: string }>(url, {
      method: 'POST',
      body,
    });
    if (isSuccessCode(res?.code) && res?.data) {
      actionDialog.calculateResult = res.data;
      return;
    }
    actionDialog.calculateResult = null;
    if (appliedCouponCode.value && isCouponRelatedError(res?.msg)) {
      window.$message?.warning?.(res?.msg || '优惠券不可用，已为您恢复原价');
      clearCoupon(true);
      await calculateActionPrice(false);
      return;
    }
    if (showError) window.$message?.error?.(res?.msg || '价格计算失败');
  } finally {
    actionDialog.calculateLoading = false;
  }
};

const openActionDialog = async (type: DnsActionType, row: DnsPackageInstanceRow) => {
  actionDialog.type = type;
  actionDialog.row = row;
  actionDialog.upgradeDomainQuota = 1;
  actionDialog.periodMonths = 1;
  actionDialog.calculateResult = null;
  clearCoupon(true);
  actionDialog.visible = true;
  if (token.value && couponList.value.length === 0) fetchAvailableCoupons();
  await nextTick();
  calculateActionPrice(true);
};

const resetActionDialog = () => {
  actionDialog.row = null;
  actionDialog.submitLoading = false;
  actionDialog.calculateLoading = false;
  actionDialog.calculateResult = null;
  clearCoupon(true);
};

const handleApplyCoupon = async () => {
  const code = selectedCouponCode.value.trim();
  if (!code) {
    window.$message?.warning?.('请输入优惠券码');
    return;
  }
  appliedCouponCode.value = code;
  await calculateActionPrice(true);
  if (actionDialog.calculateResult) window.$message?.success?.('优惠券已应用');
};

const handleClearCoupon = () => {
  clearCoupon();
  calculateActionPrice();
};

const submitActionOrder = async () => {
  if (!actionDialog.row) return;
  actionDialog.submitLoading = true;
  const url = actionDialog.type === 'upgrade' ? '/dns/order/upgrade/quota' : '/dns/order/renew';
  const body: Record<string, string | number> = {
    instanceId: actionDialog.row.id,
  };
  if (actionDialog.type === 'upgrade') {
    body.upgradeDomainQuota = Number(actionDialog.upgradeDomainQuota || 1);
  } else {
    body.periodMonths = Number(actionDialog.periodMonths || 1);
  }
  if (appliedCouponCode.value) body.couponCode = appliedCouponCode.value;

  try {
    const { data: res } = await useApiFetch<{ code: number; data?: any; msg?: string }>(url, {
      method: 'POST',
      body,
    });
    if (isSuccessCode(res?.code)) {
      actionDialog.visible = false;
      window.$message?.success?.('订单创建成功，请及时支付');
      const orderNo = res?.data?.orderNo ?? res?.data?.orderId ?? (typeof res?.data === 'string' ? res.data : '');
      if (orderNo) {
        myPush(`/console/orderDetail?id=${orderNo}`);
      } else {
        myPush('/console/order');
      }
      return;
    }
  } finally {
    actionDialog.submitLoading = false;
  }
};

const getPageData = async () => {
  pageData.loading = true;
  const params: Record<string, string | number> = {
    current: pageData.currentPage,
    size: pageData.pageSize,
    sortField: pageData.sortField,
    sortOrder: pageData.sortOrder,
  };
  if (pageData.searchType === 'status' && pageData.status !== undefined && pageData.status !== null) {
    params.status = pageData.status;
  }
  if (pageData.searchType === 'searchKey' && pageData.searchKey.trim()) {
    params.searchKey = pageData.searchKey.trim();
  }

  try {
    const { data: res } = await useApiFetch<{ code: number; data?: { records?: DnsPackageInstanceRow[]; total?: number }; msg?: string }>(
      '/dns/package-instance/page',
      { params },
    );
    if (res?.code === 200 && res?.data) {
      const records = res.data.records ?? [];
      pageData.data = records;
      pageData.total = Number(res.data.total ?? records.length);
    } else {
      pageData.data = [];
      pageData.total = 0;
    }
  } catch (error) {
    console.error('DNS套餐实例列表加载失败', error);
    pageData.data = [];
    pageData.total = 0;
  } finally {
    pageData.loading = false;
    await nextTick();
    tableRef.value?.doLayout?.();
  }
};

const handleSearch = () => {
  pageData.currentPage = 1;
  getPageData();
};

const handleSearchTypeChange = () => {
  pageData.status = undefined;
  pageData.searchKey = '';
  handleSearch();
};

const handleSizeChange = (val: number) => {
  pageData.pageSize = val;
  pageData.currentPage = 1;
  getPageData();
};

const handleCurrentChange = (val: number) => {
  pageData.currentPage = val;
  getPageData();
};

const toggleDueTimeSort = () => {
  pageData.sortField = 'nextDueTime';
  pageData.sortOrder = pageData.sortOrder === 'ASCEND' ? 'DESCEND' : 'ASCEND';
  pageData.currentPage = 1;
  getPageData();
};

onMounted(() => {
  getPageData();
  if (token.value) fetchAvailableCoupons();
});
</script>

<style scoped>
.dns-instance-table-container {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.dns-instance-table-container :deep(.el-table) th,
.dns-instance-table-container :deep(.el-table) td {
  text-align: center !important;
  vertical-align: middle !important;
  padding: 12px 0 !important;
  line-height: 1.5 !important;
}

.dns-instance-table-container :deep(.el-table) th {
  font-weight: 600;
  padding-top: 12px !important;
  padding-bottom: 12px !important;
}

.dns-ns-stack {
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  text-align: left;
}

.dns-ns-stack__item {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  font-size: 12px;
  line-height: 18px;
}

.dns-ns-stack__item span {
  flex: 0 0 auto;
  color: #94a3b8;
}

.dns-ns-stack__item strong {
  min-width: 0;
  color: #334155;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;
  font-weight: 600;
  word-break: break-all;
}

::deep(.search-bar .el-select .el-input__wrapper),
::deep(.search-bar .el-input .el-input__wrapper) {
  height: 36px;
  min-height: 36px;
  padding-left: 12px;
  padding-right: 12px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  background-color: #fff;
  box-shadow: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}

::deep(.search-bar .el-select .el-input__wrapper:hover),
::deep(.search-bar .el-input .el-input__wrapper:hover) {
  border-color: #d1d5db;
}

::deep(.search-bar .el-select .el-input__wrapper.is-focus),
::deep(.search-bar .el-input .el-input__wrapper.is-focus) {
  border-color: var(--el-color-primary, #409eff);
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.12);
}

.search-bar-btn {
  height: 36px;
  padding-left: 18px;
  padding-right: 18px;
  font-size: 14px;
  border-radius: 8px;
  font-weight: 500;
}

::deep(.custom-pagination.is-background .el-pager li:not(.is-disabled).is-active) {
  background-color: var(--el-color-primary);
}

::deep(.custom-pagination.is-background .el-pager li) {
  background-color: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
}

.dns-action-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.dns-action-info {
  overflow: hidden;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
}

.dns-action-info__row {
  display: grid;
  grid-template-columns: 108px minmax(0, 1fr);
  align-items: center;
  gap: 12px;
  min-height: 44px;
  padding: 0 14px;
  border-bottom: 1px solid #f1f5f9;
  font-size: 14px;
}

.dns-action-info__row:last-child {
  border-bottom: 0;
}

.dns-action-info__row span {
  color: #6b7280;
}

.dns-action-info__row strong {
  color: #111827;
  font-weight: 600;
  word-break: break-all;
}

.dns-action-info__row--highlight {
  background: #f8fafc;
}

.dns-action-info__row--highlight strong {
  color: var(--el-color-primary);
}

.dns-action-config-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  background: #fff;
  padding: 16px;
}

.dns-action-config-card__label {
  display: flex;
  align-items: center;
  gap: 4px;
  color: #111827;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
}

.dns-action-config-card__control {
  width: 100%;
}

.dns-action-config-card__control:deep(.el-input),
.dns-action-config-card__control:deep(.el-input-number),
.dns-action-config-card__control:deep(.el-select) {
  width: 100%;
}

.dns-action-price {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  align-items: end;
  gap: 12px;
  border-radius: 12px;
  background: #f8fafc;
  padding: 14px 16px;
}

@media (max-width: 767px) {
  .dns-action-price {
    grid-template-columns: 1fr;
    text-align: left;
  }
}
</style>
