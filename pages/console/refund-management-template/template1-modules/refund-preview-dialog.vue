<template>
  <div class="refund-preview">
    <div class="refund-preview__amount">
      <div class="refund-preview__label">预计退款金额</div>
      <div class="refund-preview__value">{{ formatAmount(data.refundAmount) }}</div>
    </div>

    <div class="refund-preview__grid">
      <div class="refund-preview__item">
        <span class="refund-preview__item-label">退款模式</span>
        <span class="refund-preview__item-value">{{ refundModeText }}</span>
      </div>
      <div class="refund-preview__item">
        <span class="refund-preview__item-label">产品类型</span>
        <span class="refund-preview__item-value">{{ productTypeText }}</span>
      </div>
      <div class="refund-preview__item">
        <span class="refund-preview__item-label">订单实付总金额</span>
        <span class="refund-preview__item-value">{{ formatAmount(data.sumPayPrice) }}</span>
      </div>
      <div class="refund-preview__item">
        <span class="refund-preview__item-label">参与订单数</span>
        <span class="refund-preview__item-value">{{ data.orderCount ?? 0 }}</span>
      </div>
      <div class="refund-preview__item">
        <span class="refund-preview__item-label">购买时间</span>
        <span class="refund-preview__item-value">{{ formatDate(data.buyTime) }}</span>
      </div>
      <div class="refund-preview__item">
        <span class="refund-preview__item-label">到期时间</span>
        <span class="refund-preview__item-value">{{ formatDate(data.endTime) }}</span>
      </div>
      <div class="refund-preview__item">
        <span class="refund-preview__item-label">试算时间</span>
        <span class="refund-preview__item-value">{{ formatDate(data.now) }}</span>
      </div>
      <div class="refund-preview__item">
        <span class="refund-preview__item-label">剩余时长</span>
        <span class="refund-preview__item-value">{{ formatDuration(data.leftMillis) }}</span>
      </div>
    </div>

    <div class="refund-preview__orders">
      <div class="refund-preview__section-title">参与计价订单</div>
      <div class="refund-preview__order-list">
        <span v-for="orderNo in data.orderNos || []" :key="orderNo" class="refund-preview__tag">
          {{ orderNo }}
        </span>
        <span v-if="!data.orderNos || data.orderNos.length === 0" class="refund-preview__empty">暂无数据</span>
      </div>
    </div>

    <div v-if="data.hint" class="refund-preview__hint">
      {{ data.hint }}
    </div>
  </div>
</template>

<script lang="ts" setup>
const props = defineProps<{
  data: Record<string, any>;
}>();

const formatAmount = (value: number | string | undefined) => {
  const amount = Number(value ?? 0);
  if (Number.isNaN(amount)) return '-';
  return amount.toFixed(2);
};

const formatDate = (value?: string) => value || '-';

const formatDuration = (value?: number) => {
  if (!value || value <= 0) return '0 天';
  const days = Math.floor(value / (24 * 60 * 60 * 1000));
  const hours = Math.floor((value % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
  return `${days} 天 ${hours} 小时`;
};

const productTypeText = computed(() => {
  if (props.data?.productTypeResolved === 1) return '云服务器';
  if (props.data?.productTypeResolved === 2) return '独立服务器';
  return '-';
});

const refundModeText = computed(() => {
  if (props.data?.refundMode === 'PRORATED') return '按天退款';
  return props.data?.refundMode || '-';
});
</script>

<style scoped>
.refund-preview {
  min-width: 520px;
  max-width: 680px;
}

.refund-preview__amount {
  padding: 16px;
  border-radius: 12px;
  background: linear-gradient(135deg, #eff6ff 0%, #eef2ff 100%);
  margin-bottom: 16px;
}

.refund-preview__label {
  font-size: 13px;
  color: #6b7280;
  margin-bottom: 6px;
}

.refund-preview__value {
  font-size: 28px;
  line-height: 1;
  font-weight: 700;
  color: #2563eb;
}

.refund-preview__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.refund-preview__item {
  padding: 12px 14px;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  background: #fff;
}

.refund-preview__item-label {
  display: block;
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 6px;
}

.refund-preview__item-value {
  display: block;
  font-size: 13px;
  color: #111827;
  word-break: break-all;
}

.refund-preview__orders {
  margin-top: 16px;
}

.refund-preview__section-title {
  font-size: 13px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 10px;
}

.refund-preview__order-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.refund-preview__tag {
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: 999px;
  background: #f3f4f6;
  color: #374151;
  font-size: 12px;
}

.refund-preview__empty {
  color: #9ca3af;
  font-size: 12px;
}

.refund-preview__hint {
  margin-top: 16px;
  padding: 12px 14px;
  border-radius: 10px;
  background: #fffbeb;
  color: #92400e;
  font-size: 13px;
  line-height: 1.6;
}

@media (max-width: 767px) {
  .refund-preview {
    min-width: 0;
    max-width: 100%;
  }

  .refund-preview__grid {
    grid-template-columns: 1fr;
  }
}
</style>
