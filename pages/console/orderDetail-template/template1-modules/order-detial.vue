<template>
  <div class="bg-white pt-5">
    <!-- 订单信息 -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 !text-[16px]">
      <div v-for="(item, index) in orderInfo" :key="index" class="flex items-center text-gray-700">
        <Icon :name="item.icon" class="w-5 h-5 mr-3" :class="item.iconColor" />
        <span class="!text-[15px]">{{ item.label }}：</span>
        <span :class="item.valueClass || 'text-gray-800'" class="ml-1">{{ item.value }}</span>
      </div>
    </div>

    <!-- 云服务器配置 -->
    <div class="bg-white rounded-lg <Icon icon p-5 mb-8 border border-gray-200">
      <h2 class="text-gray-800 flex items-center mb-4">
        <Icon name="mdi:server-network" class="w-7 h-7 mr-3 text-blue-500" />
        {{ $t('order_detail.cloud_server_config') }}
      </h2>
      <el-table :data="config" class="custom-table !max-w-[78vw] md:!max-w-[80vw]" stripe border>
        <el-table-column prop="productName" :label="$t('order_detail.product_name')" min-width="150">
          <template #default="{ row }">
            <span class="flex items-center">
              <Icon name="mdi:cloud-outline" class="w-5 h-5 mr-2 text-indigo-500" />
              {{ row.productName }}
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="type" :label="$t('order_detail.type')" min-width="100" />
        <el-table-column prop="spec" :label="$t('order_detail.configuration')" min-width="200">
          <template #default="{ row }">
            <div v-html="row.spec"></div>
          </template>
        </el-table-column>
        <el-table-column prop="duration" :label="$t('order_detail.duration')" min-width="100" />
        <el-table-column prop="quantity" :label="$t('order_detail.quantity')" min-width="80" />
        <el-table-column prop="price" :label="$t('order_detail.cost')" min-width="100">
          <template #default="{ row }">
            <span class="text-green-600">{{ row.price }} 元</span>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 支付方式 -->
    <div v-show="isShowOrder" class="rounded-lg py-3 px-5 mb-8 border border-gray-200">
      <h2 class="text-gray-800 flex items-center mb-4">
        <Icon name="mdi:wallet-outline" class="w-7 h-7 mr-3 text-blue-500" />
        {{ $t('order_detail.payment_method') }}
      </h2>
      <el-radio-group v-model="selectedPayment" class="!grid !grid-cols-1 gap-4">
        <el-radio
          v-for="(method, index) in paymentMethods"
          style="height: 100% !important"
          :key="index"
          :label="method.value"
          class="flex items-center"
        >
          <div class="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all w-full">
            <Icon :name="method.icon" class="w-8 h-8 mr-3" :class="method.iconColor" />
            <span class="text-gray-700">{{ method.label }}</span>
            <span v-if="method.extra" class="ml-2 text-green-600">{{ method.extra }}</span>
          </div>
        </el-radio>
      </el-radio-group>
    </div>

    <!-- 总金额和支付按钮 -->
    <div
      v-show="isShowOrder"
      class="bg-gradient-to-r from-blue-50 to-indigo-50 py-5 px-16 rounded-lg justify-center grid grid-cols-1 md:grid-cols-2 gap-6"
    >
      <div class="text-gray-800 flex items-center">
        <Icon name="mdi:cash-100" class="w-7 h-7 mr-3 text-green-500" />
        {{ $t('order_detail.actual_total_payment') }}：
        <span class="text-green-600 text-2xl font-bold">{{ totalAmount }} 元</span>
      </div>
      <div class="flex justify-end">
        <el-button
          type="primary"
          round
          :disabled="selectedPayment === -8"
          @click="orderDetail.clickPay({ ...detail, type: selectedPayment }, t)"
          class="!max-w-[220px] !h-[40px] py-3 px-6 text-lg flex items-center !bg-gradient-to-r !from-[#23B266] !to-[#1E8E53] hover:!from-[#1E9E5A] hover:!to-[#177A43]"
        >
          <Icon name="mdi:check-bold" class="w-6 h-6 mr-2" />
          {{ $t('order_detail.confirm_payment') }}
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { orderDetailStore } from '@/store/modules/order-detail/index';

const orderDetail = orderDetailStore();
const router = useRouter();
const route = useRoute();
const { t } = useI18n();
// 详情数据
const detail = ref(null);

// 初始化云服务器详情
const getServerDetail = async () => {
  console.log(route.query, 'route.queryroute.queryroute.queryroute.queryroute.queryroute.queryroute.query', {
    orderNo: route.query.id ? route.query.id : route.query.orderNo,
  });
  const { data: res } = await useApiFetch('/member/order/detail', {
    params: { orderNo: route.query.id ? route.query.id : route.query.orderNo },
  });
  if (res.code === 200) {
    console.log(res.data, 'KKKKK');
    detail.value = res.data;
  }
};
getServerDetail();
// 模拟订单数据
const config = computed(() => {
  return [
    {
      productName: t('cloud_server'),
      type: t('order_detail.new_purchase'),
      spec: `${t('order_detail.network_line')} : ${detail.value?.orderServer.lineName} <br />
CPU : ${detail.value?.orderServer.cpu}核 <br />
${t('order_detail.memory')} : ${detail.value?.orderServer.ram}G<br />
${t('order_detail.bandwidth')} : ${detail.value?.orderServer.bandwidth}M<br />
${t('order_detail.defense')} : ${detail.value?.orderServer.defense}G<br />
${t('order_detail.image')} : ${detail.value?.orderServer.systemVersionName}<br />
${t('order_detail.system_disk')} : 40G<br />
${t('order_detail.data_disk')} : ${detail.value?.orderServer.harddisks}G<br />
${t('order_detail.auto_renewal')} : ${detail.value?.orderServer.renewAuto === 1 ? '是' : '否'}`,
      duration: detail.value?.orderServer.months,
      quantity: detail.value?.orderServer.number,
      price: detail.value?.orderPayPrice,
    },
  ];
});

// 支付状态动态样式
const payStatusStyle = computed(() => {
  // 订单状态 (0: 未支付, -1: 已取消, 1: 已支付, -2:已退款, -3:退款中)
  if (detail.value?.orderStatus === 0) {
    // 未支付
    return 'text-yellow-500';
  } else if (detail.value?.orderStatus === -1) {
    // 已取消
    return 'text-gray-500';
  } else if (detail.value?.orderStatus === 1) {
    // 已支付
    return 'text-green-500';
  } else if (detail.value?.orderStatus === -2) {
    // 已退款
    return 'text-blue-500';
  } else if (detail.value?.orderStatus === -3) {
    // 退款中
    return 'text-orange-500';
  } else {
    // 状态异常
    return 'text-red-500';
  }
});
// 支付状态动态值
const payStatusValue = computed(() => {
  // 订单状态 (0: 未支付, -1: 已取消, 1: 已支付, -2:已退款, -3:退款中)
  if (detail.value?.orderStatus === 0) {
    // 未支付
    return t('order_detail.unpaid');
  } else if (detail.value?.orderStatus === -1) {
    // 已取消
    return t('order_detail.cancelled');
  } else if (detail.value?.orderStatus === 1) {
    // 已支付
    return t('order_detail.paid');
  } else if (detail.value?.orderStatus === -2) {
    // 已退款
    return t('order_detail.refunded');
  } else if (detail.value?.orderStatus === -3) {
    // 退款中
    return t('order_detail.refunding');
  } else {
    // 状态异常
    return t('order_detail.status_abnormal');
  }
});

// 是否显示下单操作区域

const isShowOrder = computed(() => {
  console.log(payStatusValue.value);
  if (
    payStatusValue.value === '已支付' ||
    payStatusValue.value === 'Paid' ||
    payStatusValue.value === '已取消' ||
    payStatusValue.value === 'Cancelled'
  ) {
    return false;
  } else {
    return true;
  }
});

// 订单信息动态数据
const orderInfo = computed(() => [
  {
    label: t('order_detail.order_number'),
    value: detail.value?.orderNo,
    icon: 'mdi:numeric',
    iconColor: 'text-blue-500',
  },
  {
    label: t('order_detail.create_time'),
    value: useDateFormat(detail.value?.orderCreateTime, 'YYYY-MM-DD HH:mm:ss'),
    icon: 'mdi:calendar-clock',
    iconColor: 'text-blue-500',
  },
  {
    label: t('order_detail.payment_status'),
    value: payStatusValue.value,
    icon: 'mdi:cash-check',
    iconColor: 'text-blue-500',
    valueClass: payStatusStyle.value,
  },
  {
    label: t('order_detail.order_type'),
    value: t('order_detail.new_purchase'),
    icon: 'mdi:tag-outline',
    iconColor: 'text-blue-500',
  },
  {
    label: t('order_detail.payment_time'),
    value: detail.value?.orderPayTime ? useDateFormat(detail.value?.orderPayTime, 'YYYY-MM-DD HH:mm:ss') : '------',
    icon: 'mdi:clock-check-outline',
    iconColor: 'text-blue-500',
  },
  {
    label: t('order_detail.expiration_time'),
    value: detail.value?.orderExpiresTime
      ? useDateFormat(detail.value?.orderExpiresTime, 'YYYY-MM-DD HH:mm:ss')
      : '------',
    icon: 'mdi:calendar-remove',
    iconColor: 'text-blue-500',
  },
]);

// 用户余额
let balance = ref(0);
onMounted(async () => {
  const { data: res } = await useApiFetch('/detail');
  if (res.code === 200) {
    balance.value = res.data.balance;
  }
});
// 支付方式数据
const paymentMethods = computed(() => {
  return [
    {
      value: 2,
      label: `${t('order_detail.alipay_payment')}`,
      icon: 'simple-icons:alipay',
      iconColor: 'text-blue-600',
    },
    {
      value: 1,
      label: `${t('order_detail.wechat_payment')}`,
      icon: 'mdi:wechat',
      iconColor: 'text-green-500',
    },
    {
      value: 4,
      label: `${t('order_detail.balance_payment')}`,
      icon: 'mdi:wallet-outline',
      iconColor: 'text-yellow-500',
      extra: `(${t('order_detail.current_balance')}: ${balance.value} ￥)`,
    },
  ];
});

const selectedPayment = ref(-8); // 选中的支付方式
const totalAmount = computed(() => {
  return detail.value?.orderPayPrice;
});
</script>

<style scoped>
/* 自定义滚动条样式 */
.el-scrollbar__view {
  height: 100%;
}

:deep(.el-radio__inner) {
  height: 20px !important;
  width: 20px !important;
}
</style>
