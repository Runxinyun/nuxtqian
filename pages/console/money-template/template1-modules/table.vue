<template>
  <div class="w-full animate-emerge-up mt-2">
    <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full">
      <div class="p-0">
        <el-table
          ref="tableRef"
          v-loading="pageData.loading"
          :data="pageData.data"
          class="custom-table w-full"
          :header-cell-style="{
            background: '#f9fafb',
            color: '#6b7280',
            fontWeight: '600',
            fontSize: '12px',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }"
          style="width: 100%"
        >
          <el-table-column prop="id" :label="$t('ID')" min-width="80" align="center">
            <template #default="{ row }">
              <span class="text-gray-500 font-mono text-xs">#{{ row.id }}</span>
            </template>
          </el-table-column>

          <el-table-column :label="$t('订单信息')" min-width="220" align="center">
            <template #default="{ row }">
              <div class="flex flex-col gap-1 items-center">
                <div class="flex items-center gap-1 text-xs text-gray-700">
                  <span class="text-gray-400">订:</span>
                  <span class="font-mono">{{ row.orderNo }}</span>
                </div>
                <div class="flex items-center gap-1 text-xs text-gray-500" v-if="row.tradeNo">
                  <span class="text-gray-400">流:</span>
                  <span class="font-mono">{{ row.tradeNo }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column prop="payAmount" :label="$t('交易金额')" min-width="120" align="center">
            <template #default="{ row }">
              <span class="text-gray-900 font-bold font-mono">
                {{ row.payAmount }}<span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-xs font-normal text-gray-400 ml-1 whitespace-nowrap inline-block">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
              </span>
            </template>
          </el-table-column>

          <el-table-column prop="memberBalanceAfter" :label="$t('payment.account_balance')" min-width="120" align="center">
            <template #default="{ row }">
              <span v-if="row.memberBalanceAfter != null && row.memberBalanceAfter !== ''" class="text-gray-900 font-mono">
                {{ row.memberBalanceAfter }}<span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-xs font-normal text-gray-400 ml-1 whitespace-nowrap inline-block">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
              </span>
              <span v-else class="text-gray-400 text-sm">-</span>
            </template>
          </el-table-column>

          <el-table-column prop="payType" :label="$t('支付方式')" min-width="120" align="center">
            <template #default="{ row }">
              <span
                class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border"
                :class="getPayTypeStyle(row.payTypeRaw).class"
                :style="getPayTypeStyle(row.payTypeRaw).style"
              >
                <Icon :name="getPayTypeStyle(row.payTypeRaw).icon" class="w-3.5 h-3.5 mr-1" />
                {{ row.payType }}
              </span>
            </template>
          </el-table-column>

          <el-table-column prop="businessType" :label="$t('业务类型')" min-width="150" align="center" show-overflow-tooltip>
            <template #default="{ row }">
              <span
                class="business-type-tag"
                :class="getBusinessTypeStyle(row.businessType).class"
                :title="row.businessType || '-'"
              >
                <Icon :name="getBusinessTypeStyle(row.businessType).icon" class="h-3.5 w-3.5 flex-shrink-0" />
                <span class="truncate">{{ row.businessType || '-' }}</span>
              </span>
            </template>
          </el-table-column>

          <el-table-column :label="$t('时间')" min-width="180" align="center">
            <template #default="{ row }">
              <div class="flex flex-col">
                <span class="text-xs text-gray-900">{{ row.createTime }}</span>
                <span class="text-[10px] text-gray-400 mt-0.5">支付: {{ row.payTime || '-' }}</span>
              </div>
            </template>
          </el-table-column>

          <el-table-column prop="remark" :label="$t('备注')" min-width="150" align="center" show-overflow-tooltip>
            <template #default="{ row }">
              <span class="text-xs text-gray-500">{{ row.remark || '-' }}</span>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <div class="px-6 py-4 border-t border-gray-100 flex justify-end bg-gray-50/50">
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
</template>

<script lang="ts" setup>
// 逻辑部分保持不变
const pageData = reactive({
  currentPage: 1,
  pageSize: 12,
  searchKey: '',
  data: [],
  loading: false,
  total: 0,
});

// 辅助函数：定义支付方式的样式映射
// 注意：为了让表格能正确识别颜色，我们在 initRechargeRecords 里保留了 rawType
const getPayTypeStyle = (type: number) => {
  const map: any = {
    1: { class: 'bg-green-50 text-green-700 border-green-200', icon: 'mdi:wechat', label: '微信' },
    2: { class: 'bg-blue-50 text-blue-700 border-blue-200', icon: 'simple-icons:alipay', label: '支付宝' },
    3: { class: 'bg-yellow-50 text-yellow-700 border-yellow-200', icon: 'mdi:star', label: '积分' },
    4: { class: 'bg-indigo-50 text-indigo-700 border-indigo-200', icon: 'mdi:wallet', label: '余额' },
    5: { class: 'bg-emerald-50 text-emerald-700 border-emerald-200', icon: 'simple-icons:tether', label: 'USDT' },
    6: { class: 'bg-gray-50 text-gray-700 border-gray-200', icon: 'mdi:help-circle', label: '其他' },
    7: { class: 'bg-purple-50 text-purple-700 border-purple-200', icon: 'mdi:plus-circle', label: '管理员增额' },
    8: { class: 'bg-red-50 text-red-700 border-red-200', icon: 'mdi:minus-circle', label: '管理员扣减' },
  };
  return map[type] || map[6];
};

const getBusinessTypeStyle = (value?: string) => {
  const text = String(value || '');
  if (text.includes('DNS') || text.includes('解析')) {
    return { class: 'bg-sky-50 text-sky-700 border-sky-200', icon: 'mdi:dns-outline' };
  }
  if (text.includes('云服务器')) {
    return { class: 'bg-blue-50 text-blue-700 border-blue-200', icon: 'mdi:server-network' };
  }
  if (text.includes('独立') || text.includes('裸金属')) {
    return { class: 'bg-indigo-50 text-indigo-700 border-indigo-200', icon: 'mdi:server' };
  }
  if (text.includes('域名')) {
    return { class: 'bg-green-50 text-green-700 border-green-200', icon: 'mdi:domain' };
  }
  if (text.includes('充值') || text.includes('增额')) {
    return { class: 'bg-emerald-50 text-emerald-700 border-emerald-200', icon: 'mdi:plus-circle-outline' };
  }
  if (text.includes('扣减') || text.includes('退款')) {
    return { class: 'bg-rose-50 text-rose-700 border-rose-200', icon: 'mdi:minus-circle-outline' };
  }
  return { class: 'bg-slate-50 text-slate-700 border-slate-200', icon: 'mdi:tag-outline' };
};

const initRechargeRecords = async () => {
  pageData.loading = true;

  const { data: res } = await useApiFetch('/pay/page', {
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
    const formatNumber = (value: any) => {
      const num = Number(value);
      return isNaN(num) ? '0.00' : num.toFixed(2);
    };

    pageData.data = res.data.records.map((item: any) => {
      return {
        id: item.id,
        orderNo: item.orderNo,
        tradeNo: item.tradeNo,
        payAmount: formatNumber(item.payAmount),
        memberBalanceAfter:
          item.memberBalanceAfter != null && item.memberBalanceAfter !== ''
            ? formatNumber(item.memberBalanceAfter)
            : null,
        createTime: useDateFormat(item.createTime, 'YYYY-MM-DD HH:mm:ss').value,
        payTime: useDateFormat(item.payTime, 'YYYY-MM-DD HH:mm:ss').value,
        payTypeRaw: item.payType, // 新增：保留原始类型ID用于样式判断
        payType: (() => {
          switch (item.payType) {
            case 1:
              return '微信';
            case 2:
              return '支付宝';
            case 3:
              return '积分';
            case 4:
              return '余额';
            case 5:
              return 'USDT';
            case 6:
              return '其他';
            case 7:
              return '管理员增额';
            case 8:
              return '管理员扣减';
            default:
              return '未知';
          }
        })(),
        businessType: item.businessType,
        remark: item.remark,
      };
    });
  }
  await nextTick();
  tableRef.value?.doLayout?.();
};
const tableRef = ref<{ doLayout: () => void } | null>(null);
initRechargeRecords();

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
/* 深度定制 Element Plus 样式 */

/* 输入框定制 */
:deep(.custom-input .el-input__wrapper) {
  box-shadow: 0 0 0 1px #e5e7eb;
  border-radius: 0.5rem;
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

.business-type-tag {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  max-width: 132px;
  border: 1px solid;
  border-radius: 999px;
  padding: 4px 9px;
  font-size: 12px;
  font-weight: 600;
  line-height: 1;
  vertical-align: middle;
}

.business-type-tag span {
  min-width: 0;
}
:deep(.el-table__inner-wrapper::before) {
  background-color: transparent; /* 去除表格底部横线 */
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
