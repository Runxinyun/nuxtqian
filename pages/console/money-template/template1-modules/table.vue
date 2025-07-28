<template>
  <div class="flex flex-col gap-5">
    <!-- 搜索框 -->
    <div class="rounded-xl p-2">
      <div class="flex items-center mb-4">
        <h2 class="text-xl md:text-2xl font-semibold text-gray-800 flex items-center">
          <Icon name="mdi:magnify" class="w-8 h-8 mr-3 text-indigo-500 drop-shadow-md" />
          <span class="relative"> {{ $t('payment.search_income_expense_details') }} </span>
        </h2>
      </div>
      <el-input
        v-model="pageData.searchKey"
        :placeholder="$t('payment.please_search')"
        class="!w-full md:!w-[40%]"
        clearable
        @input="inputH"
      >
        <template #prepend>
          <Icon name="mdi:filter-outline" class="w-5 h-5 text-indigo-500" />
        </template>
      </el-input>
    </div>

    <!-- 充值记录表格 -->
    <div class="bg-white rounded-xl py-2 md:px-3">
      <el-table
        v-loading="pageData.loading"
        :data="pageData.data"
        stripe
        border
        class="w-full rounded-lg !max-w-[88vw] md:!max-w-[80vw]"
      >
        <el-table-column prop="id" :label="$t('ID')" />
        <el-table-column prop="orderNo" :label="$t('订单号')" />
        <el-table-column prop="tradeNo" :label="$t('交易流水号')" />
        <el-table-column prop="payAmount" :label="$t('交易金额')" />
        <el-table-column prop="createTime" :label="$t('创建时间')" />
        <el-table-column prop="payTime" :label="$t('支付时间')" />
        <el-table-column prop="payType" :label="$t('支付方式')" />
        <el-table-column prop="businessType" :label="$t('业务类型')" />
        <el-table-column prop="remark" :label="$t('备注')" />
      </el-table>
      <el-divider class="!my-4" />
      <el-pagination
        v-model:current-page="pageData.currentPage"
        v-model:page-size="pageData.pageSize"
        :page-sizes="[12, 24, 36, 48]"
        layout="total, sizes, prev, pager, next"
        :total="pageData.total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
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

    pageData.data = res.data.records.map((item: any) => {
      return {
        id: item.id,
        orderNo: item.orderNo,
        tradeNo: item.tradeNo,
        payAmount: formatNumber(item.payAmount),
        createTime: useDateFormat(item.createTime, 'YYYY-MM-DD HH:mm:ss').value,
        payTime: useDateFormat(item.payTime, 'YYYY-MM-DD HH:mm:ss').value,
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
              return '其他';
            case 6:
              return '管理员增加余额';
            case 7:
              return '管理员扣减余额';
            default:
              return '未知';
          }
        })(), // 注意这里是立即执行函数
        businessType: item.businessType,
        remark: item.remark,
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
