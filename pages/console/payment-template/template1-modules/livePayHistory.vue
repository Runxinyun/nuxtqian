<template>
  <div class="w-full animate-emerge-up">
    <div class="bg-white shadow-sm border border-gray-100 overflow-hidden">
      <div class="p-3 md:p-4 !pb-0">
        <div class="w-full md:w-80 group">
          <el-input
            v-model="pageData.searchKey"
            :placeholder="$t('livePayHistory.enter_recharge_id_or_amount')"
            class="custom-input w-full"
            clearable
            @input="inputH"
          >
            <template #prefix>
              <Icon name="mdi:magnify" class="w-5 h-5 text-gray-400 group-hover:text-primary-500 transition-colors" />
            </template>
          </el-input>
        </div>
      </div>

      <div class="p-3 md:p-4">
        <div class="rounded-xl border border-gray-100 overflow-hidden">
          <el-table
            ref="tableRef"
            v-loading="pageData.loading"
            :data="pageData.data"
            class="custom-table w-full"
            style="width: 100%"
            :header-cell-style="{ background: '#f9fafb', color: '#4b5563', fontWeight: '600' }"
          >
            <el-table-column prop="id" :label="$t('livePayHistory.recharge_record_id')" min-width="180" align="center">
              <template #default="{ row }">
                <span class="font-mono text-gray-600 text-sm">{{ row.id }}</span>
              </template>
            </el-table-column>

            <el-table-column prop="amount" :label="$t('livePayHistory.recharge_amount')" min-width="140" align="center">
              <template #default="{ row }">
                <span class="inline-flex items-center font-bold text-gray-800 bg-gray-50 px-2.5 py-1 rounded-md">
                  <Icon name="mdi:cash" class="w-4 h-4 mr-1.5 text-success-500" />
                  {{ row.amount }}<span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="ml-1 whitespace-nowrap inline-block">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
                </span>
              </template>
            </el-table-column>

            <el-table-column prop="method" :label="$t('livePayHistory.recharge_method')" min-width="140" align="center">
              <template #default="{ row }">
                <div class="flex items-center justify-center gap-2">
                  <div
                    class="w-8 h-8 rounded-full flex items-center justify-center bg-gray-50 border border-gray-100 shadow-sm"
                  >
                    <Icon :name="row.method.icon" class="w-4 h-4" :style="{ color: row.method.textColor }" />
                  </div>
                  <span class="text-sm text-gray-700">{{ $t(row.method.name) }}</span>
                </div>
              </template>
            </el-table-column>

            <el-table-column :label="$t('livePayHistory.create_time')" min-width="200" align="center">
              <template #default="{ row }">
                <div class="flex flex-col">
                  <span class="text-sm text-gray-800">{{ row.createTime }}</span>
                  <span class="text-xs text-gray-400 mt-0.5"
                    >{{ $t('livePayHistory.recharge_date') }}: {{ row.date }}</span
                  >
                </div>
              </template>
            </el-table-column>

            <el-table-column prop="status" :label="$t('livePayHistory.recharge_status')" min-width="120" align="center" fixed="right">
              <template #default="{ row }">
                <span
                  class="enterprise-tag"
                  :class="
                    row.status !== 1
                      ? 'bg-success-50 text-success-700 border-success-200'
                      : 'bg-warning-50 text-warning-700 border-warning-200'
                  "
                >
                  <Icon
                    :name="row.status !== 1 ? 'mdi:check-circle' : 'mdi:clock-outline'"
                    class="enterprise-tag__icon"
                  />
                  <span class="enterprise-tag__text">
                    {{ row.status !== 1 ? $t('livePayHistory.completed') : $t('livePayHistory.unfinished') }}
                  </span>
                </span>
              </template>
            </el-table-column>
          </el-table>
        </div>

        <div class="mt-6 flex justify-end">
          <el-pagination
            v-model:current-page="pageData.currentPage"
            v-model:page-size="pageData.pageSize"
            :page-sizes="[12, 24, 36, 48]"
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
  </div>
</template>

<script lang="ts" setup>
// 逻辑保持完全不变
const pageData = reactive({
  currentPage: 1,
  pageSize: 12,
  searchKey: '',
  data: [],
  loading: false,
  total: 0,
});

// 初始化充值记录
const initRechargeRecords = async () => {
  pageData.loading = true;

  const { data: res } = await useApiFetch('/recharge/page', {
    params: {
      current: pageData.currentPage,
      size: pageData.pageSize,
      ...(pageData.searchKey ? { searchKey: pageData.searchKey } : {}),
    },
  });
  pageData.loading = false;
  if (res.code === 200) {
    console.log(res, 'res');
    pageData.total = res.data.total;
    const paymentMethods: any = {
      1: {
        name: 'livePayHistory.wechat_payment',
        icon: 'mdi:wechat',
        iconColor: '#1AAD19',
        textColor: '#1AAD19',
      },
      2: {
        name: 'livePayHistory.alipay_payment',
        icon: 'simple-icons:alipay',
        iconColor: '#1677FF',
        textColor: '#1677FF',
      },
      3: {
        name: 'livePayHistory.points_payment',
        icon: 'mdi:star-circle-outline',
        iconColor: '#FFD700',
        textColor: '#FFD700',
      },
      4: {
        name: 'livePayHistory.balance_payment',
        icon: 'mdi:wallet-outline',
        iconColor: '#5A9FDC',
        textColor: '#5A9FDC',
      },
      5: {
        name: 'livePayHistory.usdt_payment',
        icon: 'simple-icons:tether',
        iconColor: '#26A17B',
        textColor: '#26A17B',
      },
      6: {
        name: 'livePayHistory.other_payment',
        icon: 'mdi:dots-horizontal-circle-outline',
        iconColor: '#999999',
        textColor: '#666666',
      },
    };
    pageData.data = res.data.records.map((item: any) => {
      return {
        id: item.id,
        amount: item.amount.toFixed(2),
        method: paymentMethods[item.payType] || paymentMethods[6],
        createTime: item.createTime ? useDateFormat(item.createTime, 'YYYY-MM-DD HH:mm:ss').value : '------------',
        date: item.rechargeTime ? useDateFormat(item.rechargeTime, 'YYYY-MM-DD HH:mm:ss').value : '------------',
        status: item.status,
      };
    });
  }
  await nextTick();
  tableRef.value?.doLayout?.();
};
const tableRef = ref<{ doLayout: () => void } | null>(null);
initRechargeRecords();

// 搜索操作
const debouncedFn = useDebounceFn(() => {
  initRechargeRecords();
}, 1000);

const inputH = () => {
  debouncedFn();
};

const handleSizeChange = (val: number) => {
  pageData.pageSize = val;
  initRechargeRecords();
};
const handleCurrentChange = (val: number) => {
  pageData.currentPage = val;
  initRechargeRecords();
};
</script>

<style scoped>
/* 保持你喜欢的表格风格 */

/* 输入框定制 - 更加柔和 */
:deep(.custom-input .el-input__wrapper) {
  box-shadow: 0 0 0 1px #e5e7eb; /* border-gray-200 */
  border-radius: 0.5rem; /* rounded-lg */
  padding: 8px 12px;
  background-color: #f9fafb; /* bg-gray-50 */
  transition: all 0.3s ease;
}

:deep(.custom-input .el-input__wrapper:hover) {
  box-shadow: 0 0 0 1px #d1d5db; /* border-gray-300 */
  background-color: #ffffff;
}

:deep(.custom-input .el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 2px var(--el-color-primary-light-5);
  background-color: #ffffff;
}

/* 表格定制 */
:deep(.custom-table) {
  --el-table-border-color: #f3f4f6;
  --el-table-row-hover-bg-color: #f9fafb;
}

/* 隐藏表格内部wrapper底部的横线，让外观更像卡片 */
:deep(.el-table__inner-wrapper::before) {
  background-color: #f3f4f6;
}

/* 分页定制 - 选中态使用主色 */
:deep(.custom-pagination.is-background .el-pager li:not(.is-disabled).is-active) {
  background-color: var(--el-color-primary);
}

:deep(.custom-pagination.is-background .el-pager li) {
  background-color: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  font-weight: 500;
}
</style>
