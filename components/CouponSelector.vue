<template>
  <div class="coupon-selector rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-3 md:p-4">
    <div
      class="flex flex-col gap-3"
      :class="mode === 'input' ? 'coupon-selector__input-mode' : 'md:flex-row md:items-center md:justify-between'"
    >
      <div v-if="mode !== 'input'" class="min-w-0">
        <div class="flex items-center gap-2">
          <Icon name="mdi:ticket-percent-outline" class="h-5 w-5 text-orange-500" />
          <span class="text-sm font-medium text-[#1e293b]">优惠券</span>
        </div>
        <div class="mt-1 text-xs text-[#64748b]">
          <template v-if="mode === 'input' && appliedCouponCode">
            已应用券码：{{ appliedCouponCode }}
          </template>
          <template v-else-if="mode === 'input' && selectedCouponCode">
            已输入券码：{{ selectedCouponCode }}，点击“应用优惠券”后重新计价
          </template>
          <template v-else-if="appliedCoupon">
            已应用：{{ appliedCoupon.couponName }}（{{ appliedCoupon.couponCode }}）
          </template>
          <template v-else-if="selectedCoupon">
            已选择：{{ selectedCoupon.couponName }}，点击“应用优惠券”后重新计价
          </template>
          <template v-else>未使用优惠券</template>
        </div>
      </div>

      <div v-if="mode === 'input'" class="coupon-selector__input-wrap">
        <el-input
          class="coupon-selector__input"
          :model-value="selectedCouponCode"
          :placeholder="placeholder"
          clearable
          @update:model-value="handleInputChange"
          @keyup.enter="$emit('apply')"
        />
        <div
          v-if="selectedCouponCode !== appliedCouponCode || selectedCouponCode || appliedCouponCode"
          class="coupon-selector__actions coupon-selector__actions--inline"
        >
          <el-button
            v-if="selectedCouponCode !== appliedCouponCode"
            type="primary"
            class="coupon-selector__action-btn !rounded-lg"
            @click="$emit('apply')"
          >
            应用优惠券
          </el-button>
          <el-button
            v-if="selectedCouponCode || appliedCouponCode"
            plain
            class="coupon-selector__action-btn !rounded-lg !border-[#f59e0b] !text-[#b45309]"
            @click="$emit('clear')"
          >
            清空优惠券
          </el-button>
        </div>
      </div>

      <div v-if="mode === 'input' && appliedCouponCode" class="coupon-selector__status coupon-selector__status--applied">
        <div class="coupon-selector__status-main">
          <Icon name="mdi:check-circle" class="coupon-selector__status-icon" />
          <div class="coupon-selector__status-content">
            <span class="coupon-selector__status-title">已使用优惠券：<span class="coupon-selector__status-code">{{ appliedCouponCode }}</span></span>
          </div>
        </div>
        <span class="coupon-selector__status-tip">当前价格已按该券重新计算</span>
      </div>
      <div
        v-else-if="mode === 'input' && selectedCouponCode"
        class="coupon-selector__status coupon-selector__status--pending"
      >
        <div class="coupon-selector__status-main">
          <Icon name="mdi:ticket-percent-outline" class="coupon-selector__status-icon" />
          <div class="coupon-selector__status-content">
            <span class="coupon-selector__status-title">已输入券码：<span class="coupon-selector__status-code">{{ selectedCouponCode }}</span></span>
          </div>
        </div>
        <span class="coupon-selector__status-tip">点击“应用优惠券”后生效</span>
      </div>

      <div v-if="mode !== 'input'" class="coupon-selector__actions">
        <el-button plain class="coupon-selector__action-btn !rounded-lg" @click="openSelector">选择优惠券</el-button>
        <el-button
          v-if="selectedCoupon && selectedCouponCode !== appliedCouponCode"
          type="primary"
          class="coupon-selector__action-btn !rounded-lg"
          @click="$emit('apply')"
        >
          应用优惠券
        </el-button>
        <el-button
          v-if="appliedCouponCode"
          plain
          class="coupon-selector__action-btn !rounded-lg !border-[#f59e0b] !text-[#b45309]"
          @click="$emit('clear')"
        >
          清空优惠券
        </el-button>
      </div>
    </div>

    <el-dialog
      v-model="dialogVisible"
      title="选择优惠券"
      width="680px"
      class="coupon-dialog"
      append-to-body
      align-center
    >
      <div v-loading="loading" class="flex flex-col gap-3">
        <div
          v-for="item in coupons"
          :key="item.couponCode"
          class="cursor-pointer rounded-xl border p-4 transition-all"
          :class="
            item.couponCode === selectedCouponCode
              ? 'border-primary-500 bg-primary-50'
              : 'border-[#e2e8f0] bg-white hover:border-primary-300'
          "
          @click="$emit('update:selectedCouponCode', item.couponCode)"
        >
          <div class="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-sm font-semibold text-[#1e293b]">{{ item.couponName }}</span>
                <span class="rounded-full bg-[#eef2ff] px-2 py-0.5 text-[11px] text-[#4f46e5]">
                  {{ getCouponTypeName(item.couponType) }}
                </span>
                <span
                  v-if="item.couponCode === appliedCouponCode"
                  class="rounded-full bg-[#ecfdf3] px-2 py-0.5 text-[11px] text-[#15803d]"
                >
                  已应用
                </span>
              </div>
              <div class="mt-2 text-sm font-medium text-[#ef4444]">{{ getCouponValueText(item) }}</div>
              <div class="mt-1 text-xs text-[#64748b]">{{ item.couponDescription || '暂无描述' }}</div>
              <div class="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#94a3b8]">
                <span>券码：{{ item.couponCode }}</span>
                <span>适用产品：{{ getApplyProductTypesText(item.applyProductTypes) }}</span>
                <span>剩余次数：{{ item.remainingUseCount }}</span>
              </div>
            </div>
            <div class="shrink-0 text-xs text-[#94a3b8]">
              到期时间：{{ formatDateTime(item.expireTime) }}
            </div>
          </div>
        </div>

        <el-empty v-if="!loading && !coupons.length" description="暂无可用优惠券" />
      </div>

      <template #footer>
        <div class="flex justify-end gap-2">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" :disabled="!selectedCouponCode" @click="dialogVisible = false">确认选择</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  coupons: {
    type: Array as () => any[],
    default: () => [],
  },
  loading: {
    type: Boolean,
    default: false,
  },
  selectedCouponCode: {
    type: String,
    default: '',
  },
  appliedCouponCode: {
    type: String,
    default: '',
  },
  mode: {
    type: String as () => 'select' | 'input',
    default: 'select',
  },
  placeholder: {
    type: String,
    default: '请输入优惠券码',
  },
});

const emit = defineEmits<{
  (e: 'open'): void;
  (e: 'apply'): void;
  (e: 'clear'): void;
  (e: 'update:selectedCouponCode', value: string): void;
}>();

const dialogVisible = ref(false);

const selectedCoupon = computed(() => props.coupons.find((item: any) => item.couponCode === props.selectedCouponCode));
const appliedCoupon = computed(() => props.coupons.find((item: any) => item.couponCode === props.appliedCouponCode));

const formatAmount = (value?: number | string) => {
  const amount = Number(value ?? 0);
  return Number.isNaN(amount) ? '0.00' : amount.toFixed(2);
};

const formatDateTime = (value?: string) => {
  if (!value) return '-';
  return useDateFormat(value, 'YYYY-MM-DD HH:mm:ss').value || '-';
};

const getCouponTypeName = (couponType?: number) => {
  const map: Record<number, string> = {
    1: '固定金额券',
    2: '折扣券',
    3: '满减券',
  };
  return map[Number(couponType)] || '未知类型';
};

const getCouponValueText = (item: any) => {
  if (item.couponType === 1) return `立减 ${formatAmount(item.reduceAmount)}`;
  if (item.couponType === 2) {
    const rate = Number(item.discountRate ?? 0);
    return rate > 0 ? `${rate} 折` : '-';
  }
  if (item.couponType === 3) return `满 ${formatAmount(item.thresholdAmount)} 减 ${formatAmount(item.reduceAmount)}`;
  return '-';
};

const getApplyProductTypesText = (value?: string) => {
  if (!value) return '全部产品';
  const map: Record<string, string> = {
    '1': '云服务器',
    '2': '独立服务器',
    '3': '域名',
    '4': '云解析DNS',
  };
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => map[item] || item)
    .join(' / ');
};

const openSelector = () => {
  dialogVisible.value = true;
  emit('open');
};

const handleInputChange = (value: string) => {
  emit('update:selectedCouponCode', String(value || '').trim());
};
</script>

<style scoped>
.coupon-selector__input-mode {
  width: 100%;
}

.coupon-selector__status {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  width: 100%;
  border-radius: 10px;
  padding: 10px 12px;
  font-size: 12px;
  line-height: 1.4;
}

.coupon-selector__status--applied {
  border: 1px solid #bbf7d0;
  background: #f0fdf4;
  color: #166534;
}

.coupon-selector__status--pending {
  border: 1px solid #dbeafe;
  background: #eff6ff;
  color: #1d4ed8;
}

.coupon-selector__status-main {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-width: 0;
}

.coupon-selector__status-content {
  display: flex;
  min-width: 0;
}

.coupon-selector__status-title {
  font-weight: 600;
  word-break: break-all;
}

.coupon-selector__status-code {
  font-size: 13px;
}

.coupon-selector__status-icon {
  flex: 0 0 auto;
  font-size: 16px;
}

.coupon-selector__status-tip {
  padding-left: 24px;
  color: inherit;
  opacity: 0.85;
}

.coupon-selector__input-wrap {
  display: flex;
  flex: 1 1 auto;
  flex-wrap: wrap;
  width: 100%;
  min-width: 0;
  gap: 12px;
  align-items: center;
}

.coupon-selector__input {
  flex: 1 1 240px;
  min-width: 0;
  width: 100%;
}

.coupon-selector__input :deep(.el-input) {
  width: 100%;
}

.coupon-selector__input :deep(.el-input__wrapper) {
  height: 40px;
  min-height: 40px;
}

.coupon-selector__input :deep(.el-input__inner) {
  height: 40px;
  line-height: 40px;
}

.coupon-selector__actions {
  display: grid;
  grid-auto-rows: minmax(36px, auto);
  gap: 8px;
  width: 132px;
  flex: 0 0 132px;
}

.coupon-selector__actions--inline {
  display: flex;
  flex: 0 0 auto;
  flex-wrap: wrap;
  justify-content: flex-end;
  width: 100%;
  gap: 8px;
}

.coupon-selector__action-btn {
  width: auto;
  min-width: 112px;
  margin: 0 !important;
}

.coupon-selector :deep(.el-dialog) {
  border-radius: 16px;
}

@media (max-width: 767px) {
  .coupon-selector__status-tip {
    padding-left: 0;
  }

  .coupon-selector__input-wrap {
    display: grid;
    grid-template-columns: 1fr;
    align-items: stretch;
  }

  .coupon-selector__actions {
    width: 100%;
    flex: 1 1 auto;
  }

  .coupon-selector__actions--inline {
    justify-content: stretch;
  }

  .coupon-selector__action-btn {
    width: 100%;
  }

  .coupon-selector :deep(.el-dialog) {
    width: calc(100vw - 24px) !important;
    margin-top: 8vh !important;
  }
}
</style>
