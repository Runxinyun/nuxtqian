<template>
  <!-- 订单信息 -->
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 !text-sm">
    <div
      v-for="(item, index) in orderInfo"
      :key="index"
      class="flex items-center text-gray-700"
      :class="[
        item.valueClass || 'text-gray-800',
        item.label === t('order_detail.order_number') && props.payStatusValue === '已支付' ? 'md:col-span-2' : '',
      ]"
    >
      <span>{{ item.label }}:</span>
      <span class="ml-1">{{ item.value }}</span>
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
    return 'text-blue-500';
  } else if (props.detail.orderStatus === -3) {
    // 退款中
    return 'text-orange-500';
  } else {
    // 状态异常
    return 'text-red-500';
  }
});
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
      ];
    }
  }
});
</script>

<style lang="scss" scoped></style>
