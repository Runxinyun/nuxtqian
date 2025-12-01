<template>
  <div class="order-table-container">
    <!-- 顶部搜索区域 -->
    <div class="table-header my-3">
      <el-button type="primary" round @click="myPush('/products/cloud-server-buy')">
        <div class="flex items-center">
          <Icon name="mdi:plus" class="mr-1 text-xl" />
          <span class="hidden md:block"> {{ $t('order.purchase_product') }}</span>
        </div>
      </el-button>
      <el-input
        v-model="pageData.searchKey"
        @input="handleSearch"
        placeh:older="$t('order.search_order_product')"
        clearable
        class="search-input max-w-[50%]"
      >
        <template #prefix>
          <Icon name="mdi:magnify" class="search-icon" />
        </template>
      </el-input>
    </div>

    <!-- 表格主体 -->
    <el-table
      :data="pageData.data"
      v-loading="pageData.loading"
      class="order-table !max-w-[88vw] md:!max-w-[99%]"
      stripe
    >
      <el-table-column prop="orderNo" :label="$t('order.order_number')" width="220">
        <template #default="{ row }">
          <span class="order-no">{{ row.orderNo }}</span>
        </template>
      </el-table-column>

      <el-table-column prop="productName" label="产品类型" min-width="150">
        <template #default="{ row }">
          <div class="product-cell">
            <Icon name="mdi:package-variant" class="product-icon" />
            <span>{{ row.productName }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="orderType" label="产品类型" min-width="120">
        <template #default="{ row }">
          <div class="product-cell">
            <span>{{ row.orderType }}</span>
          </div>
        </template>
      </el-table-column>

      <el-table-column prop="upgradeItem" label="升级项目" min-width="120" />
      <el-table-column prop="totalPrice" label="总价" width="120">
        <template #default="{ row }">
          <span class="amount">￥{{ row.totalPrice.toFixed(2) }}</span>
        </template>
      </el-table-column>

      <el-table-column prop="payPrice" label="实付金额" width="120">
        <template #default="{ row }">
          <span class="amount">￥{{ row.payPrice.toFixed(2) }}</span>
        </template>
      </el-table-column>

      <el-table-column prop="createTime" :label="$t('order.create_time')" width="180">
        <template #default="{ row }">
          <span>{{ row.createTime }}</span>
        </template>
      </el-table-column>

      <el-table-column prop="status" :label="$t('order.status')" fixed="right" width="90">
        <template #default="{ row }">
          <el-button
            :type="row.status().v === 2 ? 'success' : 'warning'"
            round
            plain
            size="small"
            @click="handleView(row)"
          >
            {{ $t(row.status().str) }}
          </el-button>
        </template>
      </el-table-column>

      <!-- <el-table-column prop="paymentMethod" :label="$t('order.payment_method')" width="180">
        <template #default="{ row }">
          <div class="payment-cell">
            <Icon
              :name="getPaymentIcon(row.paymentMethod()).name"
              :style="{ color: getPaymentIcon(row.paymentMethod()).color }"
              class="payment-icon"
            />
            <span>{{ $t(row.paymentMethod()) }}</span>
          </div>
        </template>
      </el-table-column> -->

      <el-table-column :label="$t('order.operation')" min-width="80" fixed="right">
        <template #default="{ row }">
          <el-button type="primary" size="small" round @click.stop="handleView(row)">
            <Icon name="mdi:eye" class="mr-1" />
            {{ $t('order.view') }}
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-divider />
    <!-- 分页 -->
    <el-pagination
      v-model:current-page="pageData.currentPage"
      v-model:page-size="pageData.pageSize"
      :pager-count="3"
      :page-sizes="[10, 20, 30, 50]"
      layout="total, sizes, prev, pager, next"
      :total="pageData.total"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    />
  </div>
</template>

<script lang="ts" setup>
import { reactive, computed } from 'vue';
import { useDebounceFn } from '@vueuse/core';

const { myPush } = useLocaleRouter();
const { t } = useI18n();

// 页面数据
const pageData = reactive({
  currentPage: 1,
  pageSize: 12,
  searchKey: '',
  loading: false,
  data: [] as any[],
  total: 0,
});

// 初始化订单分页数据
// 订单类型 (1: 新购订单, 2: 升级订单, 3: 续费订单)
const map: any = {
  1: '新购订单',
  2: '升级订单',
  3: '续费订单',
};
// 升级项目 (1: 升级核心配置, 2: 升级带宽, 3: 升级防御, 4: 升级磁盘)
const map2: any = {
  1: '升级核心配置',
  2: '升级带宽',
  3: '升级防御',
  4: '升级磁盘',
};
const getOrderPage = async () => {
  pageData.loading = true;
  const { data: res } = await useApiFetch('/member/order/page', {
    params: { current: pageData.currentPage, size: pageData.pageSize, searchKey: pageData.searchKey },
  });
  pageData.loading = false;
  if (res.code === 200) {
    console.log(res, '初始化订单分页数据');
    pageData.total = res.data.total;
    pageData.data = res.data.records.map((item: any) => {
      return {
        orderNo: item.orderNo || '暂无数据',
        productName: item.productType === 1 ? '云服务器' : '裸金属服务器',
        // 订单类型 (1: 新购订单, 2: 升级订单, 3: 续费订单)
        orderType: map[item.orderType],
        upgradeItem: item.upgradeItem ? map2[item.upgradeItem] : '暂无数据',
        totalPrice: item.totalPrice || 0,
        payPrice: item.payPrice || 0,
        createTime: useDateFormat(item.orderCreateTime, 'YYYY-MM-DD HH:mm:ss'),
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
};
getOrderPage();

// 获取支付方式图标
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

// 事件处理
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

const handleRowClick = (row: any) => {
  handleView(row);
};
</script>

<style lang="scss" scoped>
.order-table-container {
  border-radius: 12px;
}

.table-header {
  display: flex;
  align-items: center;
  gap: 20px;

  .el-button {
    background: linear-gradient(135deg, #409eff, #67c23a);
    border: none;
    transition: all 0.3s;

    &:hover {
      transform: translateY(2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
  }

  .table-title {
    display: flex;
    align-items: center;
    font-size: 24px;
    font-weight: 600;
    color: #303133;

    .title-icon {
      font-size: 28px;
      margin-right: 8px;
      color: #409eff;
    }
  }

  .search-input {
    .search-icon {
      font-size: 20px;
      color: #909399;
    }
  }
}

.order-table {
  border-radius: 8px;
  transition: all 0.3s;

  :deep(.el-table__row) {
    cursor: pointer;
  }

  .order-no {
    color: #409eff;
    font-weight: 500;
  }

  .product-cell {
    display: flex;
    align-items: center;

    .product-icon {
      font-size: 18px;
      margin-right: 6px;
      color: #67c23a;
    }
  }

  .amount {
    color: #e6a23c;
  }

  .status-tag {
    font-weight: 500;
    border-radius: 12px;
  }

  .payment-cell {
    display: flex;
    align-items: center;

    .payment-icon {
      font-size: 18px;
      margin-right: 6px;
      color: #909399;
    }
  }
}

.pagination {
  margin-top: 20px;
  justify-content: center;
}

.mr-1 {
  margin-right: 4px;
}
</style>
