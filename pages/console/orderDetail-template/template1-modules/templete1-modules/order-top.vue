<template>
  <div class="grid grid-cols-1 lg:grid-cols-2 gap-3">
    <div
      v-for="(item, index) in orderInfo"
      :key="index"
      class="flex items-center gap-3 rounded-lg border border-gray-100 bg-white px-4 py-3 transition-colors hover:border-primary-100"
      :class="item.fullWidth ? 'lg:col-span-2' : ''"
    >
      <span class="h-2 w-2 flex-shrink-0 rounded-full bg-primary-300"></span>
      <div class="min-w-[88px] flex-shrink-0 text-sm text-gray-500">{{ item.label }}</div>
      <div class="min-w-0 flex-1 text-sm">
        <span v-if="item.isTag" class="enterprise-tag" :class="item.valueClass">
          <span class="enterprise-tag__text">{{ item.value }}</span>
        </span>
        <span v-else class="break-all font-medium" :class="item.valueClass || 'text-gray-800'">
          {{ item.value }}
        </span>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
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
  productTypeMap: {
    type: Object,
    default: {},
  },
  upgradeItemMap: {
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
    return 'bg-warning-50 text-warning-700 border-warning-200';
  } else if (props.detail.orderStatus === -1) {
    // 已取消
    return 'bg-gray-100 text-gray-600 border-gray-200';
  } else if (props.detail.orderStatus === 1) {
    // 已支付
    return 'bg-success-50 text-success-700 border-success-200';
  } else if (props.detail.orderStatus === -2) {
    // 已退款
    return 'bg-error-50 text-error-700 border-error-200';
  } else if (props.detail.orderStatus === -3) {
    // 退款中
    return 'bg-warning-50 text-warning-700 border-warning-200';
  } else {
    // 状态异常
    return 'bg-error-50 text-error-700 border-error-200';
  }
});

const formatCouponPrice = (value: string | number | undefined | null) => {
  if (value === '' || value === undefined || value === null) return '0.00';
  const amount = Number(value);
  return Number.isNaN(amount) ? '0.00' : amount.toFixed(2);
};

const amountUnit = computed(() => useSysBaseConfig('PAYMENT_AMOUNT_UNIT') || '');

// 订单信息动态数据
const orderInfo = computed(() => {
  if (props.detail) {
    const commonItems = [
      {
        label: t('order_detail.order_number'),
        value: props.detail?.orderNo,
        valueClass: 'text-primary-600',
      },
      {
        label: '产品类型',
        value: props.productTypeMap[props.detail?.productType] || '未知产品',
        valueClass: 'bg-primary-50 text-primary-700 border-primary-200',
        isTag: true,
      },
      {
        label: t('order_detail.order_type'),
        value: props.orderTypeMap[props.detail?.orderType] || '------',
        valueClass: 'bg-primary-50 text-primary-700 border-primary-200',
        isTag: true,
      },
      {
        label: t('order_detail.payment_status'),
        value: props.payStatusValue,
        valueClass: payStatusStyle.value,
        isTag: true,
      },
      {
        label: t('order_detail.create_time'),
        value: useDateFormat(props.detail?.createTime, 'YYYY-MM-DD HH:mm:ss'),
      },
      {
        label: t('order_detail.payment_time'),
        value: props.detail?.payTime ? useDateFormat(props.detail?.payTime, 'YYYY-MM-DD HH:mm:ss') : '------',
      },
      ...(props.detail?.orderType === 2
        ? [
            {
              label: '升级项目',
              value: props.upgradeItemMap[props.detail?.upgradeItem] || '------',
              valueClass: 'text-primary-600',
            },
          ]
        : []),
      {
        label: '优惠券抵扣金额',
        value: `${formatCouponPrice(props.detail?.couponPrice)}${amountUnit.value ? ` ${amountUnit.value}` : ''}`,
      },
      {
        label: '优惠券编码',
        value: props.detail?.couponCode || '暂无数据',
        valueClass: 'text-primary-600',
      },
    ];

    if (props.detail?.orderStatus === 0) {
      return [
        commonItems[0],
        commonItems[1],
        commonItems[2],
        commonItems[3],
        commonItems[4],
        ...commonItems.slice(6),
      ];
    }

    return commonItems;
  }
  return [];
});
</script>

<style lang="scss" scoped></style>
