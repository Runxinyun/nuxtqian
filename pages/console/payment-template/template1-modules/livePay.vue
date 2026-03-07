<template>
  <div class="w-full animate-emerge-up pb-24 md:pb-0">
    <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden relative">
      <div class="px-5 py-2.5 bg-orange-50/60 border-b border-orange-100/50">
        <div class="flex items-center gap-3 text-orange-800">
          <Icon name="mdi:information-slab-circle-outline" class="w-4 h-4 text-orange-500 flex-shrink-0" />
          <div class="flex flex-wrap gap-x-6 gap-y-1 text-sm">
            <span v-for="(tip, index) in tips" :key="index" class="flex items-center opacity-80">
              <span class="w-1 h-1 rounded-full bg-orange-400 mr-1.5"></span>
              {{ tip }}
            </span>
          </div>
        </div>
      </div>

      <div class="p-6 md:p-8">
        <div class="flex flex-col md:flex-row gap-6 md:gap-8 items-stretch mb-8">
          <div
            class="md:w-5/12 relative overflow-hidden rounded-xl bg-gradient-to-br from-[#f8fafc] to-[#f1f5f9] border border-gray-200 p-5 flex flex-col justify-between group transition-all duration-300 hover:border-blue-200 hover:shadow-sm"
          >
            <div
              class="absolute -top-4 -right-4 opacity-[0.05] transform rotate-12 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6"
            >
              <Icon name="mdi:wallet" class="w-32 h-32 text-gray-900" />
            </div>

            <div class="relative z-10 flex items-center gap-2 mb-4">
              <div class="p-1 bg-white rounded shadow-sm text-blue-500">
                <Icon name="mdi:wallet-outline" class="w-4 h-4" />
              </div>
              <span class="text-xs font-bold text-gray-400 uppercase tracking-wider">{{
                $t('livePay.current_account_balance')
              }}</span>
            </div>

            <div class="relative z-10">
              <div class="flex items-baseline gap-1.5">
                <span class="text-3xl font-bold text-gray-800 font-mono tracking-tight">{{ balance }}</span>
                <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-xs font-semibold text-gray-400 bg-white/50 px-1.5 py-0.5 rounded whitespace-nowrap inline-block">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
              </div>
            </div>
          </div>

          <div
            class="md:w-7/12 rounded-xl bg-[#fafafa] border border-gray-100 p-5 flex flex-col justify-center relative transition-colors hover:border-gray-200 hover:bg-gray-50"
          >
            <div class="flex justify-between items-start mb-2">
              <label class="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                <Icon name="mdi:currency-cny" class="w-4 h-4 text-primary-500" />
                {{ $t('livePay.recharge_amount') }}
              </label>
              <transition name="el-fade-in">
                <span
                  v-if="rechargeAmount && Number(rechargeAmount) < minRechargeAmount"
                  class="text-sm text-red-500 bg-red-50 px-2 py-1 rounded-full flex items-center"
                >
                  <Icon name="mdi:alert-circle" class="w-4 h-4 mr-1" />
                  {{ $t('livePay.recharge_minimum_notice', { amount: minRechargeAmount }) }}
                </span>
              </transition>
            </div>

            <div
              class="flex items-baseline border-b border-gray-200 focus-within:border-primary-500 transition-colors pb-1"
            >
              <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-4xl font-medium text-gray-400 mr-2 transition-colors group-focus-within:text-gray-900 whitespace-nowrap inline-block">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
              <el-input
                v-model="rechargeAmount"
                type="number"
                placeholder="0"
                :min="minRechargeAmount"
                step="1"
                class="clean-input !w-full"
              />
              <span v-if="rechargeAmount && useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-sm text-gray-500 font-medium ml-2 select-none whitespace-nowrap inline-block">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
            </div>
          </div>
        </div>

        <div class="mb-8">
          <label class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 block">
            {{ $t('livePay.recharge_method') }}
          </label>
          <el-radio-group v-model="selectedPayment" class="!grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            <el-radio
              v-for="(method, index) in paymentMethods"
              :key="index"
              :label="method.value"
              class="!w-full !m-0 !h-auto slim-method-card"
              border
            >
              <div class="flex items-center w-full px-3 py-2.5 relative">
                <div
                  class="w-8 h-8 rounded-lg flex items-center justify-center mr-3 bg-gray-50 border border-gray-100 transition-colors group-hover:bg-white"
                >
                  <Icon :name="method.icon" class="w-5 h-5" :class="method.iconColor" />
                </div>

                <span class="flex-1 text-sm font-bold text-gray-700">{{ method.label }}</span>

                <div
                  class="w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors"
                  :class="selectedPayment === method.value ? 'border-primary-500 bg-primary-500' : 'border-gray-200'"
                >
                  <Icon v-if="selectedPayment === method.value" name="mdi:check" class="w-3.5 h-3.5 text-white" />
                </div>
              </div>
            </el-radio>
          </el-radio-group>
        </div>

        <div class="hidden md:flex justify-end pt-4 border-t border-gray-50">
          <div class="flex items-center gap-6">
            <div class="text-right">
              <div class="text-xs text-gray-400 mb-0.5">充值金额</div>
              <div class="text-xl font-bold text-gray-900 font-mono">
                {{ Number(rechargeAmount) || 0 }}<span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-sm text-gray-400 ml-1 whitespace-nowrap inline-block">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
              </div>
            </div>
            <el-button
              type="primary"
              :disabled="paymentMethods.length === 0 || Number(rechargeAmount) < minRechargeAmount"
              @click="handleRecharge"
              class="!px-8 !h-10 !text-sm !font-bold !rounded-lg shadow-lg shadow-primary-500/20 hover:!translate-y-[-1px] transition-transform"
            >
              {{ $t('livePay.recharge_now') }}
            </el-button>
          </div>
        </div>
      </div>
    </div>

    <div
      class="md:hidden fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-md border-t border-gray-100 shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.05)] z-50 safe-area-bottom"
    >
      <div class="flex items-center justify-between gap-4 max-w-lg mx-auto">
        <div class="flex flex-col">
          <span class="text-[10px] text-gray-400 font-medium">Pay Amount</span>
          <span class="text-2xl font-bold text-gray-900 font-mono">
            {{ Number(rechargeAmount) || 0 }}<span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-sm text-gray-400 ml-1 whitespace-nowrap inline-block">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
          </span>
        </div>
        <el-button
          type="primary"
          :disabled="paymentMethods.length === 0 || Number(rechargeAmount) < minRechargeAmount"
          @click="handleRecharge"
          class="flex-1 !h-11 !rounded-xl !text-base !font-bold shadow-md"
        >
          {{ $t('livePay.recharge_now') }}
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
// 与金额单位一致：直接使用全局 sysBaseConfig 状态（middleware 已请求），保证响应式
import { ref, computed, onMounted, watch } from 'vue';
import { rechargeStore } from '@/store/modules/recharge/index';
const { t } = useI18n();
const recharge = rechargeStore();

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
const preferredMethodMap = { ALIPAY: payTypeAlipay, WECHAT: payTypeWechat, USDTPAY: payTypeUsdt };

const paymentMethods = computed(() => {
  const list = [];
  if (isEnabled('ALIPAY_PAY_ENABLED')) {
    list.push({ value: payTypeAlipay, label: t('livePay.alipay_payment'), icon: 'simple-icons:alipay', iconColor: 'text-[#1677FF]' });
  }
  if (isEnabled('WECHAT_PAY_ENABLED')) {
    list.push({ value: payTypeWechat, label: t('livePay.wechat_payment'), icon: 'mdi:wechat', iconColor: 'text-[#07C160]' });
  }
  if (isEnabled('USDT_SWITCH')) {
    list.push({ value: payTypeUsdt, label: t('livePay.usdt_payment'), icon: 'simple-icons:tether', iconColor: 'text-[#26A17B]' });
  }
  return list;
});

const preferredPaymentValue = computed(() => {
  const method = (getConfig('RUNXIN_SYS_PREFERRED_RECHARGE_METHOD') || 'ALIPAY').toUpperCase().trim();
  return preferredMethodMap[method] ?? payTypeAlipay;
});

const selectedPayment = ref(payTypeAlipay);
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

const minRechargeAmount = computed(() => {
  const v = getConfig('RUNXIN_SYS_MIN_RECHARGE_AMOUNT');
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : 1;
});

const tips = computed(() => {
  return [
    t('livePay.recharge_minimum_notice', { amount: minRechargeAmount.value }),
    t('livePay.payment_process_notice'),
    t('livePay.recharge_issue_notice'),
  ];
});

const balance = ref(50.0);
onMounted(async () => {
  const { data: res } = await useApiFetch('/balance/detail');
  if (res.code === 200) {
    balance.value = res.data.balance;
  }
});

const rechargeAmount = ref(0);
watch(
  minRechargeAmount,
  (min) => {
    if (min > 0) {
      const current = Number(rechargeAmount.value);
      if (current < min || rechargeAmount.value === '' || rechargeAmount.value === null) {
        rechargeAmount.value = min;
      }
    }
  },
  { immediate: true }
);

const handleRecharge = () => {
  window.$messagebox({
    title: t('livePay.prompt'),
    message: `${t('livePay.confirm_payment')}${rechargeAmount.value}${useSysBaseConfig('PAYMENT_AMOUNT_UNIT') ? ' ' + useSysBaseConfig('PAYMENT_AMOUNT_UNIT') : ''}`,
    confirmButtonText: '确认',
    cancelButtonText: '取消',
    showCancelButton: true,
    beforeClose: async (action, instance, done) => {
      if (action === 'confirm') {
        if (Number(rechargeAmount.value) < minRechargeAmount.value) return;
        instance.confirmButtonLoading = true;
        instance.confirmButtonText = 'Loading...';

        const { isPC, isMobile, isWeChatOfficial, isMiniProgram, isApp } = useEnvironment('YourAppName');
        let platform = '';
        if (isPC.value) platform = 'PC';
        else if (isMobile.value) platform = 'H5';
        else if (isWeChatOfficial.value) platform = 'OA';
        else if (isMiniProgram.value) platform = 'MP';
        else if (isApp.value) platform = 'APP';

        const rs = await recharge.rechargeH({
          amount: rechargeAmount.value,
          payType: selectedPayment.value,
          platform,
        });
        instance.confirmButtonLoading = false;
        if (rs) done();
      } else {
        done();
      }
    },
  });
};
</script>

<style scoped>
/* 样式优化说明：
  1. clean-input: 字体改为 2.5rem，从之前的巨大号稍微缩小，更符合整体比例。
  2. slim-method-card: 新增的紧凑型卡片样式，去除了默认边框，只保留选中效果和 hover 效果。
*/

:deep(.clean-input .el-input__wrapper) {
  box-shadow: none !important;
  background-color: transparent !important;
  padding: 0;
}

:deep(.clean-input .el-input__inner) {
  font-size: 2.5rem; /* 40px - 调整为适中大小 */
  font-weight: 600;
  color: #111827;
  height: 48px;
  line-height: 48px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}

:deep(.clean-input .el-input__inner::placeholder) {
  color: #e5e7eb;
}

/* 隐藏数字输入框箭头 */
:deep(.clean-input input::-webkit-outer-spin-button),
:deep(.clean-input input::-webkit-inner-spin-button) {
  -webkit-appearance: none;
  margin: 0;
}

/* 瘦身版支付卡片 */
:deep(.slim-method-card) {
  padding: 0 !important;
  height: auto !important;
  border-radius: 0.75rem !important; /* rounded-xl */
  border: 1px solid #f3f4f6 !important;
  background-color: #ffffff !important;
  transition: all 0.2s ease;
}

:deep(.slim-method-card.is-checked) {
  border-color: var(--el-color-primary) !important;
  background-color: var(--el-color-primary-light-9) !important; /* 极淡的背景色 */
}

:deep(.slim-method-card:hover:not(.is-checked)) {
  border-color: #e5e7eb !important;
  background-color: #f9fafb !important;
}

:deep(.slim-method-card .el-radio__input) {
  display: none;
}

:deep(.slim-method-card .el-radio__label) {
  width: 100%;
  padding: 0 !important;
}

.safe-area-bottom {
  padding-bottom: env(safe-area-inset-bottom, 20px);
}
</style>
