<template>
  <div class="dialog1 flex-col !max-w-[550px]">
    <el-card class="!max-w-[550px]" shadow="never" v-if="!ready">
      <el-skeleton :rows="5" animated />
    </el-card>

    <el-card v-else class="!max-w-[550px]" shadow="never">
      <el-form
        ref="ruleFormRef"
        :model="formData"
        :rules="rules"
        class="!max-w-[550px]"
        label-position="left"
        label-width="140px"
        status-icon
      >
        <!-- 当是配置升级时 -->
        <el-row :gutter="40">
          <el-col :span="24">
            <div class="renew-top-card">
              <el-form-item label="续费时长：" prop="optionV1" class="renew-top-card__field">
                <el-select clearable @change="changeH0" v-model="formData.optionV1" placeholder="请选择续费时长">
                  <el-option
                    :label="item.label"
                    v-for="(item, index) in formData.option1"
                    :key="index"
                    :value="item.value"
                  >
                  </el-option>
                </el-select>
              </el-form-item>

              <div class="renew-info-card">
                <div class="renew-info-item">
                  <span class="renew-info-item__label">到期时间</span>
                  <span class="renew-info-item__value renew-info-item__value--strong">
                    {{ useDateFormat(server.serverDetail?.endTime, 'YYYY-MM-DD HH:mm:ss') }}
                  </span>
                </div>
                <div class="renew-info-item">
                  <span class="renew-info-item__label">续费后到期时间</span>
                  <span class="renew-info-item__value renew-info-item__value--strong">{{ formData.orderExpiresTime }}</span>
                </div>
              </div>
            </div>
          </el-col>
          <el-col :span="24" v-if="token">
            <CouponSelector
              :coupons="couponList"
              :loading="couponLoading"
              :selected-coupon-code="selectedCouponCode"
              :applied-coupon-code="appliedCouponCode"
              @open="handleOpenCoupon"
              @apply="handleApplyCoupon"
              @clear="handleClearCoupon"
              @update:selectedCouponCode="setSelectedCouponCode"
            />
          </el-col>

          <el-col :span="24">
            <div class="renew-summary">
              <div class="renew-summary__item">
                <span>会员ID:</span>
                <span>{{ home.userInfo?.id || '--' }}</span>
              </div>
              <div class="renew-summary__item renew-summary__item--price">
                <span>扣除金额:</span>
                <span class="renew-summary__price text-2xl text-error-500">
                  {{ Number(formData.renewPrice || 0).toFixed(2) }}
                  <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-base ml-1 whitespace-nowrap inline-block">
                    {{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}
                  </span>
                </span>
              </div>
            </div>
          </el-col>
        </el-row>
      </el-form>
    </el-card>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, onUnmounted, reactive, ref, watch } from 'vue';
import { useTimeout } from '@vueuse/core';
const { ready } = useTimeout(1000, { controls: true });
import { useRouter, useRoute } from 'vue-router';
const route = useRoute();
import { useDateFormat } from '@vueuse/core';
import { serverStore } from '@/store/modules/server/dedserver';
import { homeStore } from '@/store/modules/home';
import CouponSelector from '@/components/CouponSelector.vue';
const server = serverStore();
const home = homeStore();
const token = useCookie('token');

import type { FormInstance, FormRules } from 'element-plus';

const ruleFormRef = ref<FormInstance>();

// 续费弹窗的表单
const formData: any = reactive({
  optionV1: 1,
  option1: [
    {
      label: '1个月',
      value: 1,
    },
    {
      label: '2个月',
      value: 2,
    },
    {
      label: '3个月',
      value: 3,
    },
    {
      label: '4个月',
      value: 4,
    },
    {
      label: '5个月',
      value: 5,
    },
    {
      label: '6个月',
      value: 6,
    },
    {
      label: '7个月',
      value: 7,
    },
    {
      label: '8个月',
      value: 8,
    },
    {
      label: '9个月',
      value: 9,
    },
    {
      label: '10个月',
      value: 10,
    },
    {
      label: '11个月',
      value: 11,
    },
    {
      label: '12个月',
      value: 12,
    },
  ],
  // 到期时间
  orderExpiresTime: '' as any,
  orderOriginalPrice: 0,
  renewPrice: 0,
  orderCoupon: 0,
  couponCode: '',
});

const couponLoading = ref(false);
const couponList = ref<any[]>([]);
const selectedCouponCode = ref('');
const appliedCouponCode = ref('');

const isCouponAvailableForIndependent = (item: any) => {
  const status = Number(item?.status);
  const remainingUseCount = Number(item?.remainingUseCount ?? 0);
  const applyTypes = String(item?.applyProductTypes ?? '')
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean);
  const matchProductType = applyTypes.length === 0 || applyTypes.includes('2');
  return status === 0 && remainingUseCount > 0 && matchProductType;
};

const isCouponRelatedError = (msg?: string) => {
  const text = String(msg ?? '');
  return text.includes('优惠券') || text.toLowerCase().includes('coupon');
};

const normalizeCouponItem = (item: any) => ({
  ...item,
  couponName: item?.couponName || '未命名优惠券',
  couponDescription: item?.couponDescription || '',
  couponCode: item?.couponCode || '',
  remainingUseCount: Number(item?.remainingUseCount ?? 0),
  usedCount: Number(item?.usedCount ?? 0),
});

const syncCouponFields = () => {
  formData.orderCoupon = appliedCouponCode.value ? 1 : 0;
  formData.couponCode = appliedCouponCode.value || '';
};

const fetchAvailableCoupons = async () => {
  couponLoading.value = true;
  try {
    const { data: res } = await useApiFetch('/marketing/coupon/page', {
      params: {
        status: '0',
        current: 1,
        size: 100,
        sortField: 'createTime',
        sortOrder: 'DESCEND',
      },
    });

    if (res.code === 200) {
      couponList.value = (res.data?.records || []).filter(isCouponAvailableForIndependent).map(normalizeCouponItem);
      if (selectedCouponCode.value && !couponList.value.some((item: any) => item.couponCode === selectedCouponCode.value)) {
        selectedCouponCode.value = '';
      }
      if (appliedCouponCode.value && !couponList.value.some((item: any) => item.couponCode === appliedCouponCode.value)) {
        appliedCouponCode.value = '';
      }
      syncCouponFields();
      return couponList.value;
    }

    couponList.value = [];
    return [];
  } finally {
    couponLoading.value = false;
  }
};

const setSelectedCouponCode = (couponCode = '') => {
  selectedCouponCode.value = String(couponCode || '').trim();
};

const applyCoupon = async () => {
  const code = selectedCouponCode.value.trim();
  if (!code) {
    window.$message.warning('请选择优惠券');
    return false;
  }
  appliedCouponCode.value = code;
  syncCouponFields();
  return true;
};

const clearCoupon = (silent = false) => {
  selectedCouponCode.value = '';
  appliedCouponCode.value = '';
  syncCouponFields();
  if (!silent) window.$message.success('已清空优惠券');
};

const resetCouponState = () => {
  couponList.value = [];
  clearCoupon(true);
};

const handleCouponFailure = async (msg?: string) => {
  if (appliedCouponCode.value && isCouponRelatedError(msg)) {
    clearCoupon(true);
    window.$message.warning(msg || '优惠券不可用，已为您恢复原价');
    await MyrenewalApiH(false);
  }
};

// 初始化续费
const MyrenewalApiH = async (showError = true) => {
  // 初始化续费价格
  const { data: res } = await useApiFetch('/independent/calculate/renew', {
    method: 'post',
    body: {
      duration: formData.optionV1 || 1,
      serverId: route.query.id,
      orderCoupon: appliedCouponCode.value ? 1 : 0,
      couponCode: appliedCouponCode.value || '',
    },
  });

  if (res.code === 200) {
    // orderData.orderNo = res.data.orderNo
    // console.log(orderData.orderNo, 'HHH')
    // 调用自定义 Hook
    console.log(server.serverDetail?.endTime, Number(formData.optionV1), 'OOOOOOOO');
    const { newDate } = useAddMonthsToDate(server.serverDetail?.endTime, Number(formData.optionV1));
    formData.orderExpiresTime = useDateFormat(newDate.value, 'YYYY-MM-DD HH:mm:ss');
    formData.orderOriginalPrice = res.data.totalPrice || 0;
    formData.renewPrice = res.data.payPrice || 0;
  } else if (showError) {
    await handleCouponFailure(res?.msg);
  }
};

onMounted(async () => {
  MyrenewalApiH();
});
const changeH0 = () => {
  MyrenewalApiH();
};

watch(appliedCouponCode, (value, oldValue) => {
  if (value === oldValue) return;
  syncCouponFields();
  MyrenewalApiH();
});

onUnmounted(() => {
  resetCouponState();
});

const handleOpenCoupon = async () => {
  await fetchAvailableCoupons();
};

const handleApplyCoupon = async () => {
  const applied = await applyCoupon();
  if (applied) {
    window.$message.success('优惠券已应用，正在重新计价');
  }
};

const handleClearCoupon = () => {
  clearCoupon();
};
const validator0 = (rule: any, value: any, callback: any) => {
  if (value === null || value === undefined) {
    callback(new Error('请选择CPU'));
  } else {
    callback();
  }
};

const rules = reactive<FormRules>({
  optionV1: [
    {
      required: true,
      validator: validator0,
      trigger: 'change',
    },
  ],
});

defineExpose({
  ruleFormRef,
  formData,
  lineId: route.query.lineId,
  serverId: route.query.id,
});
</script>

<style lang="scss" scoped>
.isactive {
  border: 2px solid var(--el-color-primary) !important;
  &:hover {
    cursor: pointer;
  }
}
:deep(.el-form-item--label-top .el-form-item__label) {
  font-family: 'han';
}
:deep(.el-form-item--label-left .el-form-item__label) {
  font-family: 'han';
}
:deep(.el-input__inner) {
  font-family: 'han';
}
:deep(.el-select__placeholder) {
  font-family: 'han';
}

.dialog1 {
  min-width: 300px;
  padding: 10px 15px;
  .box1 {
    width: 100%;
    gap: 0 15px;
  }
}

.dialog1 :deep(.el-form-item--label-left .el-form-item__label) {
  white-space: nowrap;
}

.renew-top-card {
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  background: #fff;
  padding: 16px;
}

.renew-top-card__field {
  margin-bottom: 14px;
}

.renew-top-card__field:deep(.el-form-item__content) {
  display: flex;
}

.renew-info-card {
  display: flex;
  flex-direction: column;
  gap: 0;
  padding-top: 14px;
  border-top: 1px solid #eef2f7;
}

.renew-info-item {
  display: grid;
  grid-template-columns: 108px minmax(0, 1fr);
  align-items: center;
  gap: 12px;
  min-height: 48px;
  padding: 0;
  border-bottom: 1px solid #f1f5f9;
}

.renew-info-item:last-child {
  border-bottom: 0;
}

.renew-info-item__label {
  color: #6b7280;
  font-size: 14px;
}

.renew-info-item__value {
  color: #1f2937;
  font-size: 14px;
  text-align: left;
  word-break: break-all;
}

.renew-info-item__value--strong {
  font-weight: 600;
  color: #111827;
}

.renew-summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 4px;
  color: #374151;
  font-size: 14px;
}

.renew-summary__item {
  display: flex;
  align-items: center;
  gap: 4px;
}

.renew-summary__item--price {
  justify-content: flex-end;
}

.renew-summary__price {
  line-height: 1;
}

@media (max-width: 767px) {
  .renew-top-card {
    padding: 14px;
  }

  .renew-info-item {
    grid-template-columns: 92px minmax(0, 1fr);
  }

  .renew-info-item__value {
    text-align: left;
  }

  .renew-summary {
    flex-direction: column;
    align-items: flex-start;
  }

  .renew-summary__item--price {
    justify-content: flex-start;
  }
}
:deep(.el-alert__title.with-description) {
  font-size: var(--font1);
}
.rsc {
  font-family: 'han';
  color: #ff8400;
  gap: 0 20px;
  /* HTML: <div class="loader"></div> */
  .loader {
    width: 15px;
    aspect-ratio: 1;
    border-radius: 50%;
    animation: l5 1s infinite linear alternate;
    margin: 0px 20px 0 10px;
  }

  @keyframes l5 {
    0% {
      box-shadow: 20px 0 #ff7200, -20px 0 rgba(255, 114, 0, 0.13); /* 使用 rgba 来表示透明度 */
      background: #ff7200;
    }
    33% {
      box-shadow: 20px 0 #ff7200, -20px 0 rgba(255, 114, 0, 0.13);
      background: rgba(255, 114, 0, 0.13);
    }
    66% {
      box-shadow: 20px 0 rgba(255, 114, 0, 0.13), -20px 0 #ff7200;
      background: rgba(255, 114, 0, 0.13);
    }
    100% {
      box-shadow: 20px 0 rgba(255, 114, 0, 0.13), -20px 0 #ff7200;
      background: #ff7200;
    }
  }
}
</style>
