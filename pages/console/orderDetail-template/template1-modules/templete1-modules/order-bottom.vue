<template>
  <!-- 支付方式卡片 -->
  <div v-show="props.isShowOrder" class="bg-white rounded-xl border border-gray-200 p-4 md:p-6 mb-4 md:mb-6 shadow-sm">
    <div class="flex items-center gap-3 mb-4 md:mb-5">
      <Icon name="mdi:wallet-outline" class="w-5 h-5 md:w-6 md:h-6 text-primary-500" />
      <h2 class="text-base md:text-lg font-semibold text-gray-800">{{ $t('order_detail.payment_method') }}</h2>
    </div>

    <!-- 支付方式选择 -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div
        v-for="(method, index) in paymentMethods"
        :key="index"
        @click="selectedPayment = method.value"
        class="relative flex items-center gap-3 md:gap-4 p-4 md:p-5 rounded-xl border-2 transition-all cursor-pointer shadow-sm hover:shadow-lg"
        :class="
          selectedPayment === method.value
            ? 'border-primary-500 bg-primary-50 shadow-lg'
            : 'border-gray-200 bg-white hover:border-primary-300 hover:bg-gray-50'
        "
      >
        <!-- 选中标记 -->
        <div
          v-if="selectedPayment === method.value"
          class="absolute top-2 right-2 w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center"
        >
          <Icon name="mdi:check" class="w-4 h-4 text-white" />
        </div>

        <Icon :name="method.icon" class="w-8 h-8 md:w-10 md:h-10 flex-shrink-0" :class="method.iconColor" />
        <div class="flex-1 min-w-0">
          <div class="text-sm md:text-base font-semibold text-gray-800">{{ method.label }}</div>
          <div v-if="method.extra" class="text-xs text-gray-500 mt-1 truncate">{{ method.extra }}</div>
        </div>
      </div>
    </div>
  </div>

  <div v-show="props.isShowOrder" class="bg-white rounded-xl border border-gray-200 p-4 md:p-6 mb-4 md:mb-6 shadow-sm">
    <div class="flex items-center gap-3">
      <div class="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center">
        <Icon name="mdi:ticket-percent-outline" class="w-5 h-5 text-orange-500" />
      </div>
      <div class="min-w-0">
        <div class="flex items-center gap-2 text-base font-semibold text-gray-800">
          <span>优惠券：</span>
          <span v-if="appliedCouponCode" class="break-all">{{ appliedCouponCode }}</span>
          <span v-else class="text-sm font-normal text-gray-400">该订单未使用优惠券</span>
        </div>
      </div>
    </div>
  </div>

  <!-- 总金额和支付按钮卡片 -->
  <div v-show="isShowOrder" class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
    <div class="bg-gradient-to-r from-primary-50 to-blue-50 px-4 md:px-6 py-4 md:py-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
      <div class="flex items-center gap-2 md:gap-3">
        <Icon name="mdi:cash-100" class="w-6 h-6 md:w-7 md:h-7 text-green-500 flex-shrink-0" />
        <div>
          <div class="text-xs text-gray-600 mb-0.5">{{ $t('order_detail.actual_total_payment') }}</div>
          <div class="text-2xl md:text-3xl font-mono">
            <span class="text-green-600 font-semibold">{{ totalAmount }}</span>
            <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-base md:text-xl text-gray-400 ml-1 whitespace-nowrap inline-block">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
          </div>
        </div>
      </div>

      <el-button
        type="primary"
        size="large"
        :disabled="selectedPayment === -8"
        @click="orderDetail.clickPay({ ...props.detail, type: selectedPayment }, t)"
        class="!h-10 md:!h-12 !px-6 md:!px-8 !rounded-xl !bg-gradient-to-r !from-green-500 !to-green-600 hover:!from-green-600 hover:!to-green-700 !border-0 !shadow-lg hover:!shadow-xl !transition-all !w-full md:!w-auto"
      >
        <Icon name="mdi:check-circle" class="w-4 h-4 md:w-5 md:h-5 mr-1 md:mr-2" />
        <span class="text-sm md:text-base font-semibold">{{ $t('order_detail.confirm_payment') }}</span>
      </el-button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted, watch } from 'vue';
import { orderDetailStore } from '@/store/modules/order-detail/index';

const orderDetail = orderDetailStore();
const { t } = useI18n();

const sysBaseConfig = useState('sysBaseConfig', () => []);
const getConfig = (key) => {
  const arr = sysBaseConfig.value;
  if (!arr?.length) return undefined;
  const item = arr.find((i) => (i?.configKey ?? i?.config_key) === key);
  const v = item ? (item.configValue ?? item.config_value) : undefined;
  return v != null ? String(v) : undefined;
};
const isEnabled = (key) => getConfig(key) === '1';

const payTypeAlipay = 2;
const payTypeWechat = 1;
const payTypeUsdt = 5;
const payTypeBalance = 4;
const preferredMethodMap = { ALIPAY: payTypeAlipay, WECHAT: payTypeWechat, USDTPAY: payTypeUsdt };

const preferredPaymentValue = computed(() => {
  const method = (getConfig('RUNXIN_SYS_PREFERRED_RECHARGE_METHOD') || 'ALIPAY').toUpperCase().trim();
  return preferredMethodMap[method] ?? payTypeAlipay;
});

let balance = ref(0);
onMounted(async () => {
  const { data: res } = await useApiFetch('/balance/detail');
  if (res.code === 200) {
    balance.value = res.data.balance;
  }
});

const props = defineProps(['detail', 'isShowOrder']);
const selectedPayment = ref(payTypeAlipay);
const appliedCouponCode = computed(() => String(props.detail?.couponCode ?? '').trim());

const paymentMethods = computed(() => {
  const list = [];
  if (isEnabled('ALIPAY_PAY_ENABLED')) {
    list.push({
      value: payTypeAlipay,
      label: t('order_detail.alipay_payment'),
      icon: 'simple-icons:alipay',
      iconColor: 'text-blue-600',
    });
  }
  if (isEnabled('WECHAT_PAY_ENABLED')) {
    list.push({
      value: payTypeWechat,
      label: t('order_detail.wechat_payment'),
      icon: 'mdi:wechat',
      iconColor: 'text-green-500',
    });
  }
  if (isEnabled('USDT_SWITCH')) {
    list.push({
      value: payTypeUsdt,
      label: t('order_detail.usdt_payment'),
      icon: 'simple-icons:tether',
      iconColor: 'text-[#26A17B]',
    });
  }
  list.push({
    value: payTypeBalance,
    label: t('order_detail.balance_payment'),
    icon: 'mdi:wallet-outline',
    iconColor: 'text-yellow-500',
    extra: `(${t('order_detail.current_balance')}: ${balance.value}${getConfig('PAYMENT_AMOUNT_UNIT') ? ' ' + getConfig('PAYMENT_AMOUNT_UNIT') : ''})`,
  });
  return list;
});

watch(
  [paymentMethods, preferredPaymentValue],
  ([methods, preferred]) => {
    if (!methods?.length) return;
    const values = methods.map((m) => m.value);
    if (values.includes(preferred)) {
      selectedPayment.value = preferred;
    } else if (!values.includes(selectedPayment.value)) {
      selectedPayment.value = methods[0].value;
    }
  },
  { immediate: true }
);

const totalAmount = computed(() => {
  if (props.detail) {
    if (props.detail?.productType === 3) {
      return props.detail?.payPrice ?? 0;
    }
    if (props.detail?.productType === 4) {
      return props.detail?.dnsOrderConfig?.payPrice ?? props.detail?.payPrice ?? 0;
    }
    if (props.detail?.productType === 2) {
      return props.detail?.memberIndependentOrderServerConfig?.payPrice ?? props.detail?.payPrice ?? 0;
    }
    return props.detail?.memberServerConfig?.payPrice ?? props.detail?.payPrice ?? 0;
  }
  return 0;
});

</script>

<style lang="scss" scoped>
</style>
