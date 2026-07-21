<template>
  <div class="w-full h-full animate-emerge-up mt-2">
    <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full">
      <div
        class="flex-none px-6 py-5 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <el-button
          type="primary"
          size="large"
          class="!rounded-xl !px-6 !h-10 !font-bold shadow-lg shadow-primary-500/20 hover:!scale-105 transition-transform"
          @click="myPush('/products/cloud-server-buy')"
        >
          <div class="flex items-center gap-2">
            <Icon name="mdi:plus-circle-outline" class="text-lg" />
            <span>{{ $t('order.purchase_product') }}</span>
          </div>
        </el-button>

        <div class="search-bar flex w-full flex-col gap-2 md:w-auto md:flex-row md:flex-wrap md:items-center">
          <el-select
            v-model="pageData.searchType"
            class="search-bar-select w-full max-w-[240px] md:!max-w-none md:!w-[128px]"
            placeholder="选择类型"
            size="default"
            @change="handleSearchTypeChange"
          >
            <el-option label="订单ID" value="id" />
            <el-option label="订单编号" value="orderNo" />
            <el-option label="订单类型" value="orderType" />
            <el-option label="订单状态" value="orderStatus" />
            <el-option label="支付类型" value="payType" />
          </el-select>
          <el-select
            v-if="isSelectSearchType"
            v-model="pageData.searchValue"
            :placeholder="searchPlaceholder"
            clearable
            class="search-bar-value w-full max-w-[240px] md:!max-w-none md:!w-[200px]"
            size="default"
          >
            <el-option
              v-for="item in currentSearchOptions"
              :key="`${pageData.searchType}-${item.value}`"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
          <el-input
            v-else
            v-model="pageData.searchValue"
            :placeholder="searchPlaceholder"
            clearable
            class="search-bar-value search-bar-input w-full max-w-[240px] md:!max-w-none md:!w-[200px]"
            size="default"
            @keyup.enter="handleSearch"
          >
            <template #prefix>
              <Icon name="mdi:magnify" class="text-gray-400 text-lg" />
            </template>
          </el-input>
          <el-button type="primary" size="default" class="search-bar-btn self-start" @click="handleSearch">查询</el-button>
        </div>
      </div>

      <div class="flex-1 min-h-0 p-0 relative">
        <el-table
          ref="tableRef"
          :data="pageData.data"
          v-loading="pageData.loading"
          class="custom-table w-full"
          height="100%"
          style="width: 100%"
          :header-cell-style="{
            background: '#f9fafb',
            color: '#6b7280',
            fontWeight: '600',
            fontSize: '12px',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }"
        >
          <el-table-column prop="orderNo" :label="$t('order.order_number')" min-width="220" align="center">
            <template #default="{ row }">
              <span class="font-mono text-gray-700 font-medium select-all hover:text-primary-600 transition-colors">
                {{ row.orderNo }}
              </span>
            </template>
          </el-table-column>

          <el-table-column prop="productName" label="产品类型" min-width="160" align="center">
            <template #default="{ row }">
              <div class="flex items-center justify-center gap-3">
                <div
                  class="w-8 h-8 rounded-lg flex items-center justify-center border shrink-0"
                  :class="getProductTypeIconClass(row.productType)"
                >
                  <Icon :name="getProductTypeIcon(row.productType)" class="text-lg" />
                </div>
                <span class="font-bold text-gray-800 text-sm">{{ row.productName }}</span>
              </div>
            </template>
          </el-table-column>

          <el-table-column prop="orderType" label="类型" min-width="120" align="center">
            <template #default="{ row }">
              <span
                class="enterprise-tag"
                :class="getOrderTypeStyle(row.orderTypeRaw).class"
              >
                <Icon :name="getOrderTypeStyle(row.orderTypeRaw).icon" class="enterprise-tag__icon" />
                <span class="enterprise-tag__text">{{ row.orderType }}</span>
              </span>
            </template>
          </el-table-column>

          <el-table-column prop="upgradeItem" label="升级项目" min-width="140" align="center">
            <template #default="{ row }">
              <span class="text-sm text-gray-600 truncate">{{ row.upgradeItem }}</span>
            </template>
          </el-table-column>

          <el-table-column prop="totalPrice" label="总价" min-width="120" align="center">
            <template #default="{ row }">
              <div v-if="row.totalPrice > row.payPrice" class="font-mono text-xs">
                <span class="text-gray-400 line-through">{{ row.totalPrice.toFixed(2) }}</span>
                <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-gray-400 ml-1 whitespace-nowrap inline-block">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
              </div>
              <div v-else class="font-mono text-sm">
                <span class="text-gray-600">{{ row.totalPrice.toFixed(2) }}</span>
                <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-gray-400 text-xs ml-1 whitespace-nowrap inline-block">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
              </div>
            </template>
          </el-table-column>

          <el-table-column prop="couponPrice" label="优惠券抵扣金额" min-width="140" align="center">
            <template #default="{ row }">
              <div class="font-mono text-sm">
                <span class="text-orange-600 font-semibold">{{ row.couponPrice }}</span>
                <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-gray-400 text-xs ml-1 whitespace-nowrap inline-block">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
              </div>
            </template>
          </el-table-column>

          <el-table-column prop="payPrice" label="实付金额" min-width="120" align="center">
            <template #default="{ row }">
              <div class="font-mono text-sm">
                <span class="text-gray-900 font-bold">{{ row.payPrice.toFixed(2) }}</span>
                <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-gray-400 text-xs ml-1 whitespace-nowrap inline-block">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
              </div>
            </template>
          </el-table-column>

          <el-table-column prop="couponCode" label="优惠券编码" min-width="180" align="center">
            <template #default="{ row }">
              <span v-if="row.couponCode" class="font-mono text-xs text-orange-600 break-all">{{ row.couponCode }}</span>
              <span v-else class="text-gray-400">—</span>
            </template>
          </el-table-column>

          <el-table-column prop="payType" label="支付方式" min-width="100" align="center">
            <template #default="{ row }">
              <span v-if="row.payType == null || row.payType === ''" class="text-gray-400">—</span>
              <span
                v-else
                class="enterprise-tag"
                :class="getPayTypeStyle(row.payType).class"
              >
                <Icon :name="getPayTypeStyle(row.payType).icon" class="enterprise-tag__icon" />
                <span class="enterprise-tag__text">{{ getPayTypeStyle(row.payType).label }}</span>
              </span>
            </template>
          </el-table-column>

          <el-table-column prop="createTime" :label="$t('order.create_time')" min-width="170" align="center">
            <template #default="{ row }">
              <div class="flex flex-col">
                <span class="text-xs text-gray-700 font-mono">{{ row.createTime.split(' ')[0] }}</span>
                <span class="text-[10px] text-gray-400 font-mono">{{ row.createTime.split(' ')[1] }}</span>
              </div>
            </template>
          </el-table-column>

          <el-table-column prop="status" :label="$t('order.status')" min-width="100" align="center">
            <template #default="{ row }">
              <span
                class="enterprise-tag"
                :class="getOrderStatusStyle(row.status().v).class"
              >
                <Icon :name="getOrderStatusStyle(row.status().v).icon" class="enterprise-tag__icon" />
                <span class="enterprise-tag__text">{{ $t(row.status().str) }}</span>
              </span>
            </template>
          </el-table-column>

          <el-table-column :label="$t('order.operation')" min-width="100" align="center">
            <template #default="{ row }">
              <el-button class="table-action-btn" @click.stop="handleView(row)">
                <Icon name="mdi:eye-outline" />
                {{ $t('order.view') }}
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <div class="flex-none px-6 py-4 border-t border-gray-100 flex justify-end bg-gray-50/50">
        <el-pagination
          v-model:current-page="pageData.currentPage"
          v-model:page-size="pageData.pageSize"
          :pager-count="5"
          :page-sizes="[10, 20, 30, 50]"
          layout="total, sizes, prev, pager, next, jumper"
          :total="pageData.total"
          background
          class="custom-pagination"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { reactive, computed } from 'vue';

const { myPush } = useLocaleRouter();
const { t } = useI18n();
const route = useRoute();

const formatAmount = (value: string | number | undefined | null) => {
  const amount = Number(value ?? 0);
  return Number.isNaN(amount) ? '0.00' : amount.toFixed(2);
};

const getProductTypeName = (productType: number, fallback?: string) => {
  const map: Record<number, string> = {
    1: '云服务器',
    2: '裸金属服务器',
    3: '域名',
    4: '云解析DNS',
  };
  return map[Number(productType)] || fallback || '其他';
};

const getProductTypeIcon = (productType: number) => {
  const map: Record<number, string> = {
    1: 'mdi:server-network',
    2: 'mdi:server-network',
    3: 'mdi:domain',
    4: 'mdi:dns-outline',
  };
  return map[Number(productType)] || 'mdi:cube-outline';
};

const getProductTypeIconClass = (productType: number) => {
  const map: Record<number, string> = {
    3: 'bg-green-50 text-green-600 border-green-100',
    4: 'bg-sky-50 text-sky-600 border-sky-100',
  };
  return map[Number(productType)] || 'bg-blue-50 text-blue-600 border-blue-100';
};

const getOrderTypeStyle = (orderType: number) => {
  const map: Record<number, { class: string; icon: string }> = {
    1: { class: 'bg-blue-50 text-blue-700 border-blue-200', icon: 'mdi:cart-plus' },
    2: { class: 'bg-purple-50 text-purple-700 border-purple-200', icon: 'mdi:arrow-up-circle-outline' },
    3: { class: 'bg-emerald-50 text-emerald-700 border-emerald-200', icon: 'mdi:autorenew' },
    4: { class: 'bg-orange-50 text-orange-700 border-orange-200', icon: 'mdi:account-group-outline' },
    5: { class: 'bg-cyan-50 text-cyan-700 border-cyan-200', icon: 'mdi:calendar-clock' },
  };
  return map[Number(orderType)] || { class: 'bg-slate-50 text-slate-700 border-slate-200', icon: 'mdi:file-document-outline' };
};

// 页面数据
const pageData = reactive({
  currentPage: 1,
  pageSize: 12,
  searchType: route.query.orderStatus != null ? 'orderStatus' : 'orderNo',
  searchValue: (route.query.orderStatus != null ? Number(route.query.orderStatus) : '') as string | number,
  loading: false,
  data: [] as any[],
  total: 0,
});

const searchPlaceholderMap: Record<string, string> = {
  id: '请输入订单ID',
  orderNo: '请输入订单编号',
  orderType: '请选择订单类型',
  orderStatus: '请选择订单状态',
  payType: '请选择支付类型',
};

const searchPlaceholder = computed(() => searchPlaceholderMap[pageData.searchType] || '请输入搜索内容');
const selectSearchTypes = ['orderType', 'orderStatus', 'payType'];
const isSelectSearchType = computed(() => selectSearchTypes.includes(pageData.searchType));
const searchOptionsMap: Record<string, Array<{ label: string; value: string | number }>> = {
  orderType: [
    { label: '新购订单', value: 1 },
    { label: '升级订单', value: 2 },
    { label: '续费订单', value: 3 },
  ],
  orderStatus: [
    { label: '未支付', value: 0 },
    { label: '已取消', value: -1 },
    { label: '已支付', value: 1 },
    { label: '已退款', value: -2 },
    { label: '退款中', value: -3 },
    { label: '已过期', value: 2 },
  ],
  payType: [
    { label: '微信', value: 1 },
    { label: '支付宝', value: 2 },
    { label: '积分', value: 3 },
    { label: '余额', value: 4 },
    { label: 'USDT', value: 5 },
    { label: '其他', value: 6 },
    { label: '管理员增额', value: 7 },
    { label: '管理员扣减', value: 8 },
  ],
};
const currentSearchOptions = computed(() => searchOptionsMap[pageData.searchType] || []);

// 订单状态：0 未支付、1 已取消、2 已支付、3 已退款、4 退款中、5 已过期
const getOrderStatusStyle = (status: number) => {
  const statusMap: Record<number, { class: string; icon: string }> = {
    0: { class: 'bg-warning-50 text-warning-700 border-warning-200', icon: 'mdi:clock-outline' },
    1: { class: 'bg-gray-50 text-gray-600 border-gray-200', icon: 'mdi:close-circle-outline' },
    2: { class: 'bg-success-50 text-success-700 border-success-200', icon: 'mdi:check-circle' },
    3: { class: 'bg-red-50 text-red-700 border-red-200', icon: 'mdi:cash-refund' },
    4: { class: 'bg-orange-50 text-orange-700 border-orange-200', icon: 'mdi:progress-clock' },
    5: { class: 'bg-slate-50 text-slate-600 border-slate-200', icon: 'mdi:timer-sand' },
  };
  return statusMap[status] || statusMap[5];
};

// 支付方式：1 微信、2 支付宝、3 积分、4 余额、5 USDT、6 其他、7 管理员增额、8 管理员扣减
const getPayTypeStyle = (type: number) => {
  const payTypeMap: any = {
    1: { class: 'bg-green-50 text-green-700 border-green-200', icon: 'mdi:wechat', label: '微信' },
    2: { class: 'bg-blue-50 text-blue-700 border-blue-200', icon: 'simple-icons:alipay', label: '支付宝' },
    3: { class: 'bg-yellow-50 text-yellow-700 border-yellow-200', icon: 'mdi:star', label: '积分' },
    4: { class: 'bg-indigo-50 text-indigo-700 border-indigo-200', icon: 'mdi:wallet', label: '余额' },
    5: { class: 'bg-emerald-50 text-emerald-700 border-emerald-200', icon: 'simple-icons:tether', label: 'USDT' },
    6: { class: 'bg-gray-50 text-gray-700 border-gray-200', icon: 'mdi:help-circle', label: '其他' },
    7: { class: 'bg-purple-50 text-purple-700 border-purple-200', icon: 'mdi:plus-circle', label: '管理员增额' },
    8: { class: 'bg-red-50 text-red-700 border-red-200', icon: 'mdi:minus-circle', label: '管理员扣减' },
  };
  return payTypeMap[type] || payTypeMap[6];
};

// 初始化订单分页数据
const map: any = {
  1: '新购订单',
  2: '升级订单',
  3: '续费订单',
};
const map2: any = {
  1: '升级核心配置',
  2: '升级带宽',
  3: '升级防御',
  4: '升级磁盘',
};
const getOrderPage = async () => {
  pageData.loading = true;
  const params: Record<string, string | number> = {
    current: pageData.currentPage,
    size: pageData.pageSize,
  };
  const searchValue = typeof pageData.searchValue === 'string' ? pageData.searchValue.trim() : pageData.searchValue;
  if (searchValue !== '' && searchValue !== null && searchValue !== undefined) {
    params[pageData.searchType] = searchValue;
  }
  const { data: res } = await useApiFetch('/order/page', {
    params,
  });
  pageData.loading = false;
  if (res.code === 200) {
    console.log(res, '初始化订单分页数据');
    pageData.total = res.data.total;
    pageData.data = res.data.records.map((item: any) => {
      return {
        orderNo: item.orderNo || '暂无数据',
        productType: item.productType,
        productName: getProductTypeName(item.productType, item.productName),
        orderTypeRaw: item.orderType,
        orderType: map[item.orderType],
        upgradeItem: item.upgradeItem ? map2[item.upgradeItem] : '暂无数据',
        totalPrice: item.totalPrice || 0,
        couponPrice: formatAmount(item.couponPrice),
        payPrice: item.payPrice || 0,
        couponCode: item.couponCode || '',
        payType: item.payType,
        createTime: useDateFormat(item.orderCreateTime, 'YYYY-MM-DD HH:mm:ss').value,
        status: () => {
          if (item.orderStatus === 0) {
            return { str: 'order.unpaid', v: 0 };
          } else if (item.orderStatus === -1) {
            return { str: 'order.cancelled', v: 1 };
          } else if (item.orderStatus === 1) {
            return { str: 'order.paid', v: 2 };
          } else if (item.orderStatus === -2) {
            return { str: 'order.refunded', v: 3 };
          } else if (item.orderStatus === -3) {
            return { str: 'order.refunding', v: 4 };
          } else {
            return { str: 'order.expired', v: 5 };
          }
        },
        paymentMethod: () => {
          if (item.orderPayType === 1) {
            return 'order.wechat_payment';
          } else if (item.orderPayType === 2) {
            return 'order.alipay_payment';
          } else if (item.orderPayType === 3) {
            return 'order.points_payment';
          } else if (item.orderPayType === 4) {
            return 'order.balance_payment';
          } else {
            return 'order.other_payment';
          }
        },
      };
    });
  }
  await nextTick();
  tableRef.value?.doLayout?.();
};
const tableRef = ref<{ doLayout: () => void } | null>(null);
getOrderPage();

const getPaymentIcon = (method: string) => {
  console.log(method, 'methodmethod');
  const iconMap: Record<string, { name: string; color: string }> = {
    'order.wechat_payment': { name: 'simple-icons:wechat', color: '#07c160' },
    'order.alipay_payment': { name: 'simple-icons:alipay', color: '#00a1d6' },
    'order.points_payment': { name: 'mdi:star-circle', color: '#f1c40f' },
    'order.balance_paymen': { name: 'mdi:wallet', color: '#2ecc71' },
    'order.other_payment': { name: 'mdi:cash', color: '#95a5a6' },
  };
  return iconMap[method] || { name: 'mdi:cash', color: '#95a5a6' };
};

const handleView = (row: any) => {
  console.log(row, '查看订单');
  myPush(`/console/orderDetail?id=${row.orderNo}`);
};

const handleSizeChange = (val: number) => {
  pageData.pageSize = val;
  getOrderPage();
};

const handleCurrentChange = (val: number) => {
  pageData.currentPage = val;
  getOrderPage();
};

const handleSearch = () => {
  pageData.currentPage = 1;
  getOrderPage();
};

const handleSearchTypeChange = () => {
  pageData.searchValue = '';
  pageData.currentPage = 1;
  getOrderPage();
};
</script>

<style scoped>
/* 深度定制 Element Plus 样式 */

/* 搜索栏定制 */
:deep(.search-bar .el-select .el-input__wrapper),
:deep(.search-bar .el-input .el-input__wrapper) {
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
:deep(.search-bar .el-select .el-input__wrapper:hover),
:deep(.search-bar .el-input .el-input__wrapper:hover) {
  border-color: #d1d5db;
}
:deep(.search-bar .el-select .el-input__wrapper.is-focus),
:deep(.search-bar .el-input .el-input__wrapper.is-focus) {
  border-color: var(--el-color-primary, #409eff);
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.12);
}
:deep(.search-bar .el-input__inner),
:deep(.search-bar .el-select .el-input__inner) {
  font-size: 14px;
  color: #374151;
}
:deep(.search-bar .el-input__inner::placeholder),
:deep(.search-bar .el-select .el-input__inner::placeholder) {
  color: #9ca3af;
}
:deep(.search-bar .el-select .el-input .is-focus .el-input__wrapper) {
  box-shadow: none;
}

/* 表格定制 */
:deep(.custom-table) {
  --el-table-border-color: #f3f4f6;
  --el-table-row-hover-bg-color: #f8fafc;
}

:deep(.el-table__inner-wrapper::before) {
  background-color: transparent; /* 去除底部横线 */
}

/* 分页定制 */
:deep(.custom-pagination.is-background .el-pager li:not(.is-disabled).is-active) {
  background-color: var(--el-color-primary);
}
:deep(.custom-pagination.is-background .el-pager li) {
  background-color: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
}
</style>
