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

        <div class="w-full md:w-80">
          <el-input
            v-model="pageData.searchKey"
            @input="handleSearch"
            :placeholder="$t('order.search_order_product')"
            clearable
            class="custom-input"
          >
            <template #prefix>
              <Icon name="mdi:magnify" class="text-gray-400 text-lg" />
            </template>
          </el-input>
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
                  :class="row.productType === 3 ? 'bg-green-50 text-green-600 border-green-100' : 'bg-blue-50 text-blue-600 border-blue-100'"
                >
                  <Icon :name="row.productType === 3 ? 'mdi:domain' : 'mdi:server-network'" class="text-lg" />
                </div>
                <span class="font-bold text-gray-800 text-sm">{{ row.productName }}</span>
              </div>
            </template>
          </el-table-column>

          <el-table-column prop="orderType" label="类型" min-width="120" align="center">
            <template #default="{ row }">
              <span
                class="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-gray-100 text-gray-600 border border-gray-200"
              >
                {{ row.orderType }}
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
                class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border"
                :class="getPayTypeStyle(row.payType).class"
              >
                <Icon :name="getPayTypeStyle(row.payType).icon" class="w-3.5 h-3.5 mr-1" />
                {{ getPayTypeStyle(row.payType).label }}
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
              <el-button
                :type="
                  row.status().v === 2
                    ? 'success'
                    : row.status().v === 0
                      ? 'warning'
                      : row.status().v === 3
                        ? 'danger'
                        : 'info'
                "
                bg
                text
                size="small"
                class="!px-2 !h-6 !text-xs !font-bold"
                @click="handleView(row)"
              >
                {{ $t(row.status().str) }}
              </el-button>
            </template>
          </el-table-column>

          <el-table-column :label="$t('order.operation')" min-width="100" align="center">
            <template #default="{ row }">
              <el-button type="primary" link size="small" @click.stop="handleView(row)">
                <div class="flex items-center gap-1 hover:underline">
                  <Icon name="mdi:eye-outline" />
                  {{ $t('order.view') }}
                </div>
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
// 逻辑部分 100% 保持不变
import { reactive, computed } from 'vue';
import { useDebounceFn } from '@vueuse/core';

const { myPush } = useLocaleRouter();
const { t } = useI18n();

const formatAmount = (value: string | number | undefined | null) => {
  const amount = Number(value ?? 0);
  return Number.isNaN(amount) ? '0.00' : amount.toFixed(2);
};

// 页面数据
const pageData = reactive({
  currentPage: 1,
  pageSize: 12,
  searchKey: '',
  loading: false,
  data: [] as any[],
  total: 0,
});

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
  const { data: res } = await useApiFetch('/order/page', {
    params: { current: pageData.currentPage, size: pageData.pageSize, searchKey: pageData.searchKey },
  });
  pageData.loading = false;
  if (res.code === 200) {
    console.log(res, '初始化订单分页数据');
    pageData.total = res.data.total;
    pageData.data = res.data.records.map((item: any) => {
      return {
        orderNo: item.orderNo || '暂无数据',
        productType: item.productType,
        productName: item.productType === 1 ? '云服务器' : item.productType === 2 ? '裸金属服务器' : item.productType === 3 ? '域名' : (item.productName ?? '其他'),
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

const debouncedSearch = useDebounceFn(() => {
  getOrderPage();
}, 500);

const handleSearch = () => {
  debouncedSearch();
};
</script>

<style scoped>
/* 深度定制 Element Plus 样式 */

/* 输入框定制 */
:deep(.custom-input .el-input__wrapper) {
  box-shadow: 0 0 0 1px #e5e7eb;
  border-radius: 0.5rem; /* rounded-lg */
  padding: 8px 12px;
  background-color: #f9fafb;
  transition: all 0.2s;
}
:deep(.custom-input .el-input__wrapper:hover) {
  box-shadow: 0 0 0 1px #d1d5db;
  background-color: #fff;
}
:deep(.custom-input .el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 2px var(--el-color-primary-light-5);
  background-color: #fff;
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
