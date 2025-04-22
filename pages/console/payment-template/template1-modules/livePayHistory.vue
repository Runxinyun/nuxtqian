<template>
  <div class="flex flex-col gap-5">
    <!-- 搜索框 -->
    <div class="rounded-xl p-2">
      <div class="flex items-center mb-4">
        <h2 class="text-xl md:text-2xl font-semibold text-gray-800 flex items-center">
          <Icon name="mdi:magnify"
            class="w-8 h-8 mr-3 text-indigo-500 drop-shadow-md" />
          <span class="relative"> {{ $t('livePayHistory.search_recharge_records') }} </span>
        </h2>
      </div>
      <el-input v-model="pageData.searchKey"
        :placeholder="$t('livePayHistory.enter_recharge_id_or_amount')"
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
        <el-table-column prop="id"
          :label="$t('livePayHistory.recharge_record_id')"
          min-width="150" />
        <el-table-column prop="amount"
          :label="$t('livePayHistory.recharge_amount')"
          min-width="120">
          <template #default="{ row }">
            <span class="flex items-center">
              <Icon name="mdi:cash"
                class="w-5 h-5 mr-2 text-green-500" />
              {{ row.amount }} ￥
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="method"
          :label="$t('livePayHistory.recharge_method')"
          min-width="120">
          <template #default="{ row }">
            <span class="flex items-center">
              <Icon :name="row.method.icon"
                class="w-5 h-5 mr-2"
                :style="{ color: row.method.textColor }" />
              {{ $t(row.method.name) }}
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="createTime"
          :label="$t('livePayHistory.create_time')"
          min-width="160" />
        <el-table-column prop="date"
          :label="$t('livePayHistory.recharge_date')"
          min-width="120" />
        <el-table-column prop="status"
          :label="$t('livePayHistory.recharge_status')"
          min-width="100"
          fixed="right">
          <template #default="{ row }">
            <span class="flex items-center"
              :class="row.status !== 1 ? 'text-green-500' : 'text-yellow-500'">
              <Icon :name="row.status !== 1 ? 'mdi:check-circle' : 'mdi:alert-circle'"
                class="w-5 h-5 mr-2" />
              {{ row.status !== 1 ? $t('livePayHistory.completed') : $t('livePayHistory.unfinished') }}
            </span>

          </template>
        </el-table-column>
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

  const { data: res } = await useApiFetch('/member/recharge/page', {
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
        icon: 'mdi:wechat', // 微信支付图标
        iconColor: '#1AAD19', // 微信绿色
        textColor: '#1AAD19', // 微信绿色
      },
      2: {
        name: 'livePayHistory.alipay_payment',
        icon: 'simple-icons:alipay', // 支付宝支付图标
        iconColor: '#1677FF', // 支付宝蓝色
        textColor: '#1677FF', // 支付宝蓝色
      },
      3: {
        name: 'livePayHistory.points_payment',
        icon: 'mdi:star-circle-outline', // 积分支付图标
        iconColor: '#FFD700', // 金黄色
        textColor: '#FFD700', // 金黄色
      },
      4: {
        name: 'livePayHistory.balance_payment',
        icon: 'mdi:wallet-outline', // 余额支付图标
        iconColor: '#5A9FDC', // 钱包蓝色
        textColor: '#5A9FDC', // 钱包蓝色
      },
      5: {
        name: 'livePayHistory.other_payment',
        icon: 'mdi:dots-horizontal-circle-outline', // 其他支付图标
        iconColor: '#999999', // 灰色
        textColor: '#666666', // 深灰色
      },
    };
    pageData.data = res.data.records.map((item: any) => {
      console.log(item, 'item');
      return {
        id: item.id,
        amount: item.amount.toFixed(2),
        method: paymentMethods[item.payType || 5],
        createTime: item.createTime ? useDateFormat(item.createTime, 'YYYY-MM-DD HH:mm:ss').value : '------------',
        date: item.rechargeTime ? useDateFormat(item.rechargeTime, 'YYYY-MM-DD HH:mm:ss').value : '------------',
        status: item.status,
      };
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
