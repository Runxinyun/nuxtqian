<template>
  <div class="usdt-pay-page">
    <el-card shadow="never" class="!rounded-xl !border-gray-100" body-class="!p-6 md:!p-8">
      <template #header>
        <div class="flex items-center justify-between gap-4">
          <div class="flex items-center gap-3">
            <button
              type="button"
              class="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 hover:bg-primary-100 transition-all"
              @click="goBack"
            >
              <Icon name="material-symbols:arrow-back" class="w-5 h-5 text-gray-600" />
            </button>
            <div class="w-10 h-10 rounded-lg bg-[#26A17B]/10 flex items-center justify-center">
              <Icon name="simple-icons:tether" class="w-6 h-6 text-[#26A17B]" />
            </div>
            <div>
              <h2 class="text-lg font-bold text-gray-800">{{ $t('usdtPay.payment_amount') }} - USDT</h2>
              <p class="text-xs text-gray-500 mt-0.5">{{ payData?.chain || 'TRC20' }}</p>
            </div>
          </div>
        </div>
      </template>

      <!-- 无数据时 -->
      <div v-if="!payData" class="py-16 text-center">
        <p class="text-gray-500 mb-4">{{ $t('usdtPay.no_payment_data') }}</p>
        <el-button type="primary" @click="navigateTo('/console/payment')">
          {{ $t('usdtPay.back_to_recharge') }}
        </el-button>
      </div>

      <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- 左侧：支付金额 + 地址 + 温馨提示 -->
        <div class="lg:col-span-2 space-y-8">
          <!-- 支付金额 -->
          <div
            class="p-5 rounded-xl border-2 border-gray-100 bg-gray-50/50 cursor-pointer hover:border-primary-200 hover:bg-primary-50/30 transition-all"
            @click="copyAmount"
          >
            <div class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
              {{ $t('usdtPay.payment_amount') }}
            </div>
            <div class="flex items-baseline gap-2 flex-wrap">
              <span class="text-3xl font-bold text-primary-600 font-mono">{{ amountDisplay }}</span>
              <span class="text-lg font-medium text-gray-500">USDT</span>
              <button
                type="button"
                class="p-1.5 rounded-lg hover:bg-white/80 transition-colors"
                aria-label="copy"
                @click.stop="copyAmount"
              >
                <Icon name="mdi:content-copy" class="w-5 h-5 text-gray-400 hover:text-primary-600" />
              </button>
            </div>
            <p class="text-xs text-amber-600 mt-2">{{ $t('usdtPay.payment_amount_tip') }}</p>
          </div>

          <!-- 支付地址 -->
          <div class="p-5 rounded-xl border-2 border-gray-100 bg-white">
            <div class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
              {{ $t('usdtPay.payment_address') }}
            </div>
            <div class="flex flex-col sm:flex-row gap-6 items-start">
              <div class="qrcode-wrap flex-shrink-0 flex items-center justify-center p-4 bg-white rounded-xl border border-gray-200">
                <Vue3NextQrcode :text="payData.walletAddress" />
              </div>
              <div class="flex-1 min-w-0">
                <div
                  class="flex items-center gap-2 p-3 rounded-lg bg-gray-50 font-mono text-sm break-all cursor-pointer hover:bg-gray-100 transition-colors"
                  @click="copyAddress"
                >
                  <span class="flex-1 select-all">{{ payData.walletAddress }}</span>
                  <button
                    type="button"
                    class="p-1.5 rounded hover:bg-white transition-colors flex-shrink-0"
                    aria-label="copy"
                    @click.stop="copyAddress"
                  >
                    <Icon name="mdi:content-copy" class="w-5 h-5 text-gray-400 hover:text-primary-600" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- 温馨提示 -->
          <div class="p-5 rounded-xl border border-amber-100 bg-amber-50/50">
            <div class="text-xs font-bold text-amber-800 uppercase tracking-wider mb-3">
              {{ $t('usdtPay.warm_reminders') }}
            </div>
            <ul class="space-y-2 text-sm text-amber-900/90">
              <li class="flex items-start gap-2">
                <span class="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                {{ $t('usdtPay.tip_tp_wallet') }}
              </li>
              <li class="flex items-start gap-2">
                <span class="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                {{ $t('usdtPay.tip_arrival') }}
              </li>
              <li class="flex items-start gap-2">
                <span class="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                {{ $t('usdtPay.tip_copy') }}
              </li>
              <li class="flex items-start gap-2">
                <span class="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                {{ $t('usdtPay.tip_amount_match') }}
              </li>
            </ul>
          </div>
        </div>

        <!-- 右侧：倒计时 + 订单号 + 状态 -->
        <div class="lg:col-span-1 space-y-6">
          <div class="p-5 rounded-xl border border-gray-200 bg-white">
            <div class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
              {{ $t('usdtPay.remaining_time') }}
            </div>
            <div class="text-2xl font-bold text-primary-600 font-mono tabular-nums">
              {{ isPaid ? $t('usdtPay.payment_successful') : countdownText }}
            </div>
          </div>

          <div class="p-5 rounded-xl border border-gray-200 bg-white">
            <div class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
              {{ $t('usdtPay.order_no') }}
            </div>
            <p class="text-sm font-mono text-gray-800 break-all">{{ payData.orderNo }}</p>
          </div>

          <!-- 支付状态流程 -->
          <div class="p-5 rounded-xl border border-gray-200 bg-white">
            <div class="flex items-center gap-3">
              <div
                class="w-10 h-10 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                :class="isPaid ? 'border-success-500 bg-success-50' : 'border-primary-500 bg-primary-50'"
              >
                <Icon
                  :name="isPaid ? 'mdi:check' : 'mdi:clock-outline'"
                  class="w-5 h-5"
                  :class="isPaid ? 'text-success-600' : 'text-primary-600'"
                />
              </div>
              <div class="font-medium" :class="isPaid ? 'text-success-600' : 'text-gray-800'">
                {{ isPaid ? $t('usdtPay.payment_successful') : $t('usdtPay.waiting_payment') }}
              </div>
            </div>
          </div>

        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { Vue3NextQrcode } from 'vue3-next-qrcode';
import 'vue3-next-qrcode/es/style.css';
import { rechargeStore } from '@/store/modules/recharge/index';
import type { UsdtPayData } from '@/store/modules/recharge/index';

definePageMeta({
  layout: 'console',
});

useHead({
  title: 'USDT充值 - 支付',
});

const { t } = useI18n();
const route = useRoute();
const recharge = rechargeStore();

const payData = ref<UsdtPayData | null>(null);
const isPaid = ref(false);
const countdownSeconds = ref(30 * 60); // 30 分钟
let countdownTimer: ReturnType<typeof setInterval> | null = null;
let pollTimer: ReturnType<typeof setInterval> | null = null;
let pollInFlight = false;
let paidRedirectHandled = false;

const amountDisplay = computed(() => {
  if (!payData.value?.amountUsdt) return '0';
  const n = payData.value.amountUsdt;
  return n % 1 === 0 ? String(n) : n.toFixed(4);
});

const countdownText = computed(() => {
  const s = countdownSeconds.value;
  if (s <= 0) return '0分0秒';
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}分${String(sec).padStart(2, '0')}秒`;
});

const paymentSource = computed<'recharge' | 'order'>(() => {
  const routeSource = route.query.source;
  if (routeSource === 'recharge' || routeSource === 'order') return routeSource;
  if (payData.value?.source === 'recharge' || payData.value?.source === 'order') return payData.value.source;
  if (payData.value?.rechargeId) return 'recharge';
  return 'order';
});

function goBack() {
  navigateTo('/console/payment');
}

function copyAmount() {
  if (!payData.value) return;
  const text = `${amountDisplay.value} USDT`;
  copyToClipboard(text);
}

function copyAddress() {
  if (!payData.value) return;
  copyToClipboard(payData.value.walletAddress);
}

function copyToClipboard(text: string) {
  if (import.meta.client && navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      window.$message?.success(t('usdtPay.copy_success'));
    });
  } else {
    window.$message?.success(t('usdtPay.copy_success'));
  }
}

function stopPolling() {
  if (pollTimer) {
    clearInterval(pollTimer);
    pollTimer = null;
  }
}

function stopCountdown() {
  if (countdownTimer) {
    clearInterval(countdownTimer);
    countdownTimer = null;
  }
}

async function redirectAfterPaid() {
  if (!payData.value || paidRedirectHandled) return;
  paidRedirectHandled = true;

  if (paymentSource.value === 'recharge') {
    await navigateTo('/console/payment', { replace: true });
    return;
  }

  await navigateTo(`/console/orderDetail?id=${payData.value.orderNo}&refresh=${Date.now()}`, { replace: true });
}

async function checkPaymentStatus() {
  if (!payData.value || isPaid.value || pollInFlight) return;
  pollInFlight = true;
  try {
    if (paymentSource.value === 'recharge') {
      const rechargeRecordId = payData.value.rechargeId || payData.value.orderNo;
      if (!rechargeRecordId) return;
      const { data: detailRes } = await useApiFetch('/recharge/detail', {
        params: { id: rechargeRecordId },
      });
      if (detailRes?.code === 200 && Number(detailRes.data?.status) === 2) {
        isPaid.value = true;
      }
    } else {
      const { data: detailRes } = await useApiFetch('/order/detail', {
        params: { orderNo: payData.value.orderNo },
      });
      if (detailRes?.code === 200 && Number(detailRes.data?.orderStatus) === 1) {
        isPaid.value = true;
      }
    }

    if (isPaid.value) {
      stopPolling();
      stopCountdown();
      window.$message?.success(t('usdtPay.payment_successful'));
      await redirectAfterPaid();
    }
  } finally {
    pollInFlight = false;
  }
}

onMounted(() => {
  payData.value = recharge.usdtPayData;
  if (payData.value && !payData.value.source && (route.query.source === 'recharge' || route.query.source === 'order')) {
    payData.value.source = route.query.source;
  }
  if (payData.value) {
    recharge.clearUsdtPayData();
  }
  countdownTimer = setInterval(() => {
    if (countdownSeconds.value > 0) countdownSeconds.value -= 1;
  }, 1000);

  if (payData.value) {
    pollTimer = setInterval(() => {
      checkPaymentStatus();
    }, 3000);
    checkPaymentStatus();
  }
});

onBeforeUnmount(() => {
  stopCountdown();
  stopPolling();
});
</script>

<style scoped>
.usdt-pay-page {
  min-height: calc(100vh - 90px);
}
/* 二维码容器：内边距包裹，确保二维码完整在边框内不贴边 */
.qrcode-wrap {
  min-width: 232px;
  min-height: 232px;
  box-sizing: border-box;
}
.qrcode-wrap :deep(.ray-qrcode) {
  width: 200px !important;
  height: 200px !important;
}
.qrcode-wrap :deep(.ray-qrcode img) {
  width: 200px !important;
  height: 200px !important;
}
</style>
