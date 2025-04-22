<template>
  <div class="flex flex-col gap-5">
    <!-- 搜索框 -->
    <div class="rounded-xl p-2">
      <div class="flex items-center mb-4">
        <h2 class="text-xl md:text-2xl font-semibold text-gray-800 flex items-center">
          <Icon name="mdi:magnify"
            class="w-8 h-8 mr-3 text-indigo-500 drop-shadow-md" />
          <span class="relative"> {{ $t('payment.search_income_expense_details') }} </span>
        </h2>
      </div>
      <el-input v-model="pageData.searchKey"
        :placeholder="$t('payment.please_search')"
        class="!w-full md:!w-[40%]"
        clearable
        @input="inputH">
        <template #prepend>
          <Icon name="mdi:filter-outline"
            class="w-5 h-5 text-indigo-500" />
        </template>
      </el-input>
    </div>

    <!-- 充值记录表格 -->
    <div class="bg-white rounded-xl py-2 md:px-3">
      <el-table v-loading="pageData.loading"
        :data="pageData.data"
        stripe
        border
        class="w-full rounded-lg !max-w-[88vw] md:!max-w-[80vw]">
        <el-table-column prop="sm"
          :label="$t('payment.transaction_id')"
          min-width="150" />
        <el-table-column prop="revenue"
          :label="`${$t('payment.income')}(+)`"
          min-width="120">
          <template #default="{ row }">
            <span class="flex items-center">
              <Icon name="mdi:cash"
                class="w-5 h-5 mr-2 text-green-500" />
              {{ row.revenue }} ￥
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="expenditures"
          :label="`${$t('payment.expense')}(-)`"
          min-width="120">
          <template #default="{ row }">
            <span class="flex items-center"> {{ row.expenditures }}￥ </span>
          </template>
        </el-table-column>
        <el-table-column prop="time"
          :label="$t('payment.transaction_date')"
          min-width="160" />
        <el-table-column prop="use"
          :label="$t('payment.source_usage')"
          min-width="120" />
      </el-table>
      <el-divider class="!my-4" />
      <el-pagination v-model:current-page="pageData.currentPage"
        v-model:page-size="pageData.pageSize"
        :page-sizes="[12, 24, 36, 48]"
        layout="total, sizes, prev, pager, next"
        :total="pageData.total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange" />
    </div>
  </div>
</template>

<script lang="ts" setup>
// 分页数据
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

  const { data: res } = await useApiFetch('/member/pay/page', {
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
    // 工具函数：处理数字类型，保留两位小数，处理假值情况
    const formatNumber = (value: any) => {
      const num = Number(value);
      return isNaN(num) ? '0.00' : num.toFixed(2);
    };
    //     item.tradeNo || '暂无数据'
    // formatNumber(item.payAmount)
    // formatNumber(0)
    // '缺少余额'
    // useDateFormat(item.payTime, 'YYYY-MM-DD HH:mm:ss')
    // item.businessType || '暂无数据'
    pageData.data = res.data.records.map((item: any) => {
      if (item.businessType === '用户充值') {
        return {
          sm: item.tradeNo || '暂无数据',
          revenue: formatNumber(item.payAmount), // 收入，保留两位小数
          expenditures: formatNumber(0), // 支出为 0
          balance: '缺少余额', // 假值可另行处理
          time: useDateFormat(item.payTime, 'YYYY-MM-DD HH:mm:ss'),
          use: item.businessType || '暂无数据',
        };
      } else {
        return {
          sm: item.tradeNo || '暂无数据',
          revenue: formatNumber(0), // 收入为 0
          expenditures: formatNumber(item.payAmount), // 支出，保留两位小数
          balance: '缺少余额', // 假值可另行处理
          time: useDateFormat(item.payTime, 'YYYY-MM-DD HH:mm:ss').value,
          use: item.businessType || '暂无数据',
        };
      }
    });
  }
};
initRechargeRecords();

// 搜索操作
const debouncedFn = useDebounceFn(() => {
  initRechargeRecords();
}, 1000);
// 搜索
const inputH = () => {
  debouncedFn();
};

const handleSizeChange = (val: number) => {
  console.log(`${val} items per page`);
  pageData.pageSize = val;
  initRechargeRecords();
};
const handleCurrentChange = (val: number) => {
  console.log(`current page: ${val}`);
  pageData.currentPage = val;
  initRechargeRecords();
};
</script>

<style scoped>
/* 自定义表格样式 */
.el-table {
  --el-table-border-color: #e5e7eb;
  --el-table-header-bg-color: #f8fafc;
}

/* 自定义输入框样式 */
.el-input {
  --el-input-border-radius: 8px;
  --el-input-focus-border-color: #6366f1;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .el-input {
    width: 100% !important;
  }
}

/* 自定义动画 */
@keyframes spin-slow {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}

.animate-spin-slow {
  animation: spin-slow 4s linear infinite;
}
</style>
