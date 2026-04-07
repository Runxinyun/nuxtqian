<template>
  <!-- 订单信息网格 -->
  <div class="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
    <div
      v-for="(item, index) in orderInfo"
      :key="index"
      class="flex items-center gap-3"
      :class="[
        item.label === t('order_detail.order_number') && props.payStatusValue === '已支付' ? 'md:col-span-2' : '',
      ]"
    >
      <!-- 图标 -->
      <div class="flex-shrink-0 w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center">
        <Icon :name="item.icon" class="w-4 h-4 text-primary-500" />
      </div>

      <!-- 标签和值 -->
      <div class="flex-1 min-w-0">
        <div class="text-xs text-gray-500 font-medium mb-0.5">{{ item.label }}</div>
        <div class="text-sm font-semibold truncate" :class="item.valueClass || 'text-gray-800'">
          {{ item.value }}
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
const { t } = useI18n();

const props = defineProps({
  detail: {
    type: Object,
    default: {},
  },
  orderTypeMap: {
    type: Object,
    default: {},
  },
  payStatusValue: {
    type: String,
    default: '',
  },
});

// 支付状态动态样式
const payStatusStyle = computed(() => {
  // 订单状态 (0: 未支付, -1: 已取消, 1: 已支付, -2:已退款, -3:退款中)
  if (props.detail.orderStatus === 0) {
    // 未支付
    return 'text-yellow-500';
  } else if (props.detail.orderStatus === -1) {
    // 已取消
    return 'text-gray-500';
  } else if (props.detail.orderStatus === 1) {
    // 已支付
    return 'text-green-500';
  } else if (props.detail.orderStatus === -2) {
    // 已退款
    return 'text-red-500';
  } else if (props.detail.orderStatus === -3) {
    // 退款中
    return 'text-orange-500';
  } else {
    // 状态异常
    return 'text-red-500';
  }
});

const formatCouponPrice = (value: string | number | undefined | null) => {
  if (value === '' || value === undefined || value === null) return '0.00';
  const amount = Number(value);
  return Number.isNaN(amount) ? '0.00' : amount.toFixed(2);
};
// 订单信息动态数据
const orderInfo = computed(() => {
  if (props.detail) {
    if (props.detail?.orderStatus === 0) {
      return [
        {
          label: t('order_detail.order_number'),
          value: props.detail?.orderNo,
          icon: 'mdi:numeric',
          iconColor: 'text-blue-500',
        },
        {
          label: t('order_detail.create_time'),
          value: useDateFormat(props.detail?.createTime, 'YYYY-MM-DD HH:mm:ss'),
          icon: 'mdi:calendar-clock',
          iconColor: 'text-blue-500',
        },

        {
          label: t('order_detail.order_type'),
          value: props.orderTypeMap[props.detail?.orderType],
          icon: 'mdi:tag-outline',
          iconColor: 'text-blue-500',
        },
        {
          label: t('order_detail.payment_status'),
          value: props.payStatusValue,
          icon: 'mdi:cash-check',
          iconColor: 'text-blue-500',
          valueClass: payStatusStyle.value,
        },
        {
          label: '优惠券编码',
          value: props.detail?.couponCode || '------',
          icon: 'mdi:ticket-percent-outline',
          iconColor: 'text-blue-500',
        },
        {
          label: '优惠券抵扣金额',
          value: formatCouponPrice(props.detail?.couponPrice),
          icon: 'mdi:cash-minus',
          iconColor: 'text-blue-500',
        },
      ];
    } else {
      return [
        {
          label: t('order_detail.order_number'),
          value: props.detail?.orderNo,
          icon: 'mdi:numeric',
          iconColor: 'text-blue-500',
        },
        {
          label: t('order_detail.create_time'),
          value: useDateFormat(props.detail?.createTime, 'YYYY-MM-DD HH:mm:ss'),
          icon: 'mdi:calendar-clock',
          iconColor: 'text-blue-500',
        },
        {
          label: t('order_detail.order_type'),
          value: props.orderTypeMap[props.detail?.orderType],
          icon: 'mdi:tag-outline',
          iconColor: 'text-blue-500',
        },

        {
          label: t('order_detail.payment_time'),
          value: props.detail?.payTime ? useDateFormat(props.detail?.payTime, 'YYYY-MM-DD HH:mm:ss') : '------',
          icon: 'mdi:clock-check-outline',
          iconColor: 'text-blue-500',
        },
        {
          label: t('order_detail.payment_status'),
          value: props.payStatusValue,
          icon: 'mdi:cash-check',
          iconColor: 'text-blue-500',
          valueClass: payStatusStyle.value,
        },
        {
          label: '优惠券编码',
          value: props.detail?.couponCode || '------',
          icon: 'mdi:ticket-percent-outline',
          iconColor: 'text-blue-500',
        },
        {
          label: '优惠券抵扣金额',
          value: formatCouponPrice(props.detail?.couponPrice),
          icon: 'mdi:cash-minus',
          iconColor: 'text-blue-500',
        },
      ];
    }
  }
});
</script>

<style lang="scss" scoped></style>
