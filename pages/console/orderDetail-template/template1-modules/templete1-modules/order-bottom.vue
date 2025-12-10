<template>
  <!-- 支付方式 -->
  <div v-show="props.isShowOrder" class="rounded-lg py-3 px-5 mb-8 border border-gray-200">
    <h2 class="text-gray-800 flex items-center mb-4">
      <Icon name="mdi:wallet-outline" class="w-7 h-7 mr-3 text-blue-500" />
      {{ $t('order_detail.payment_method') }}
    </h2>
    <el-radio-group v-model="selectedPayment" class="flex items-center gap-4">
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
        @click="orderDetail.clickPay({ ...props.detail, type: selectedPayment }, t)"
        class="!max-w-[220px] !h-[40px] py-3 px-6 text-lg flex items-center !bg-gradient-to-r !from-[#23B266] !to-[#1E8E53] hover:!from-[#1E9E5A] hover:!to-[#177A43]"
      >
        <Icon name="mdi:check-bold" class="w-6 h-6 mr-2" />
        {{ $t('order_detail.confirm_payment') }}
      </el-button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { orderDetailStore } from '@/store/modules/order-detail/index';

const orderDetail = orderDetailStore();
const { t } = useI18n();
// 用户余额
let balance = ref(0);
onMounted(async () => {
  const { data: res } = await useApiFetch('/balance/detail');
  if (res.code === 200) {
    balance.value = res.data.balance;
  }
});

const props = defineProps(['detail', 'isShowOrder']);
const selectedPayment = ref(2); // 选中的支付方式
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

const totalAmount = computed(() => {
  if (props.detail) {
    if (props.detail?.productType === 2) {
      return props.detail?.memberIndependentOrderServerConfig.payPrice;
    } else {
      return props.detail?.memberServerConfig.payPrice;
    }
  }
});
</script>

<style lang="scss" scoped></style>
