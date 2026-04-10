<template>
  <div class="dialog1 flex-col w-[300px] sm:w-[440px] md:w-[600px]">
    <el-card shadow="never">
      <div v-if="!isLastStep" class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <el-card
          shadow="never"
          v-for="(item, index) in upgradeOptions"
          :key="index"
          @click="flag = index"
          :class="flag === index ? 'isactive' : ''"
        >
          <template #header>
            <div class="card-header flex items-center gap-3">
              <span>
                <Icon :name="item.icon" class="text-[22px]" />
              </span>

              <span class="text-[18px] font-[600]">{{ item.title }}</span>
            </div>
          </template>
          {{ item.content }}
          <template #footer>{{ item.action }}</template>
        </el-card>
      </div>
      <el-form
        v-else
        ref="ruleFormRef"
        :model="upCpu.ruleForm"
        :rules="rules"
        class="demo-upCpu.ruleForm"
        :size="formSize"
        label-position="top"
        status-icon
      >
        <!-- 当是带宽升级时 -->
        <BandwidthUpgradePanel :reCount="reCount" v-if="flag === 0" />
        <!-- 当是硬盘升级时 -->
        <DiskUpgradePanel :reCount="reCount" v-else-if="flag === 1" />
        <!-- 当是防御升级时 -->
        <DefenseUpgradePanel :reCount="reCount" v-else-if="flag === 2" />

        <CouponSelector
          v-if="token"
          class="mb-4"
          :coupons="upCpu.couponList"
          :loading="upCpu.couponLoading"
          :selected-coupon-code="upCpu.selectedCouponCode"
          :applied-coupon-code="upCpu.appliedCouponCode"
          @open="handleOpenCoupon"
          @apply="handleApplyCoupon"
          @clear="handleClearCoupon"
          @update:selectedCouponCode="upCpu.setSelectedCouponCode"
        />

        <div class="flex flex-col md:flex-row md:items-center md:justify-between">
          <el-form-item>
            <div class="flex items-center gap-1">
              <span>会员ID:</span>
              <span> {{ home.userInfo?.id }}</span>
            </div>
          </el-form-item>
          <el-form-item prop="reducePrice">
            <div class="flex items-center gap-1 w-full">
              <span> 扣除金额:</span>
              <div>
                <span class="text-2xl text-error-500" v-show="!loading"
                  >{{ upCpu.ruleForm.reducePrice.toFixed(2) }}<span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-base ml-1 whitespace-nowrap inline-block">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span></span
                >

                <!-- 费用计算中 -->
                <div class="rsc text-base !md:text-[26px] flex items-center flex-center" v-show="loading">
                  费用计算中
                  <div class="loader"></div>
                </div>
              </div>
            </div>
          </el-form-item>
        </div>
      </el-form>
    </el-card>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, onUnmounted, reactive, ref, watch, watchEffect } from 'vue';
import BandwidthUpgradePanel from './updateCof-dialog-modules/BandwidthUpgradePanel.vue';
import DiskUpgradePanel from './updateCof-dialog-modules/addIpUpgradePanel.vue';
import DefenseUpgradePanel from './updateCof-dialog-modules/DefenseUpgradePanel.vue';
import type { ComponentSize, FormInstance, FormRules } from 'element-plus';
import { upCpuStore } from '@/store/modules/update/dedcpu';
import { useRouter, useRoute } from 'vue-router';
import { serverStore } from '@/store/modules/server/dedserver';
import { useTimeout } from '@vueuse/core';
import { homeStore } from '@/store/modules/home';
import CouponSelector from '@/components/CouponSelector.vue';

const home = homeStore();
const upCpu = upCpuStore();
const route = useRoute();
const server = serverStore();
const token = useCookie('token');
const formSize = ref<ComponentSize>('default');
const ruleFormRef = ref();
let isLastStep = ref(false);

// 监听是否是下一步进行查询线路详情
watchEffect(async () => {
  if (isLastStep.value) {
    // 初始化机型详情777777777777777777777
    await upCpu.getLineDetail(server.serverDetail?.machineId);
  }
});
let flag = ref(0);

watch(flag, (newValue, oldValue) => {
  if (newValue === oldValue) return;
  upCpu.clearCoupon(true);
  upCpu.ruleForm.reducePrice = 0;
});

watch(
  () => upCpu.appliedCouponCode,
  (value, oldValue) => {
    if (!isLastStep.value || value === oldValue) return;
    reCount();
  }
);

onMounted(() => {
  upCpu.resetCouponState();
});

onUnmounted(() => {
  upCpu.resetCouponState();
});
// 升级选项
const upgradeOptions = [
  {
    value: 1,
    title: '带宽升级',
    content: '升级云服务器带宽，满足更高网络需求。',
    action: '立即带宽升级',
    icon: 'mdi:network', // 带宽升级图标
  },
  {
    value: 2,
    title: '增加IP',
    content: '为裸金属服务器增加公网IP，提升网络接入与业务扩展能力。',
    action: '立即增加IP',
    icon: 'mdi:lan', // 增加IP相关图标
  },
  {
    value: 3,
    title: '防御升级',
    content: '提升云服务器的安全性，添加高级防火墙防御。',
    action: '立即防御升级',
    icon: 'mdi:shield-lock', // 防御升级图标
  },
];

const validator3 = (rule: any, value: any, callback: any) => {
  if (value === null) {
    callback(new Error('请输入带宽'));
  } else {
    callback();
  }
};
const validator4 = (rule: any, value: any, callback: any) => {
  if (value === null) {
    callback(new Error('请输入防御'));
  } else {
    callback();
  }
};
const validator5 = (rule: any, value: any, callback: any) => {
  if (value === null) {
    callback(new Error('请输入自定义价格'));
  } else {
    callback();
  }
};

const rules = reactive<FormRules>({
  bandwidth: [
    {
      required: true,
      trigger: 'change',
      validator: validator3,
    },
  ],
  defense: [
    {
      required: true,
      trigger: 'change',
      validator: validator4,
    },
  ],
  ipFreeSize: [
    {
      required: true,
      trigger: 'change',
      validator: validator5,
    },
  ],
});

import { useDebounceFn } from '@vueuse/core';
let loading = ref(false);

// 重新计价防抖
const debouncedFn = useDebounceFn(async () => {
  console.log('数据变化了');
  // 计算属性之是否通过校验
  if (isLastStep.value) {
    const isPass = await ruleFormRef.value.validate((valid: any, fields: any) => {
      new Promise((resolve, reject) => {
        if (valid) {
          resolve(true);
        } else {
          resolve(false);
        }
      });
    });
    // 通过校验才开始计算价格
    if (isPass) {
      if (flag.value === 0) {
        // 带宽升级计算价格
        await upCpu.computedbandwidthPriceH({
          serverId: route.query.id,
          bandwidth: Number(upCpu.ruleForm.bandwidth),
        });
        console.log('带宽升级计算价格');
      } else if (flag.value === 1) {
        // 增加IP计算价格
        await upCpu.computedhardDisksPriceH({
          ipSize: upCpu.ruleForm.ipFreeSize,
          serverId: route.query.id,
        });
      } else if (flag.value === 2) {
        // 防御升级计算价格
        await upCpu.computeddefensesPriceH({
          serverId: route.query.id,
          defense: Number(upCpu.ruleForm.defense),
        });
      }
      loading.value = false;
    }
  }
}, 1500);
// 重新计价
const reCount = async () => {
  console.log(888);
  loading.value = true;
  await debouncedFn();
};

const handleOpenCoupon = async () => {
  await upCpu.fetchAvailableCoupons();
};

const handleApplyCoupon = async () => {
  const applied = await upCpu.applyCoupon();
  if (applied) {
    window.$message.success('优惠券已应用，正在重新计价');
  }
};

const handleClearCoupon = () => {
  upCpu.clearCoupon();
};

// 动态计算最终确认的处理函数

const handlerConfirm = async () => {
  if (flag.value === 0) {
    // 带宽升级计算价格
    const res = await upCpu.upbandwidthH({
      bandwidth: upCpu.ruleForm.bandwidth,
      serverId: route.query.id,
    });
    console.log('带宽升级计算价格', res);
    return res;
  } else if (flag.value === 1) {
    // 增加IP计算价格
    console.log('增加IP计算价格');
    const res = await upCpu.uphardDisksH({
      ipSize: upCpu.ruleForm.ipFreeSize,
      serverId: route.query.id,
    });
    return res;
  } else if (flag.value === 2) {
    // 防御升级计算价格
    console.log('防御升级计算价格');
    const res = await upCpu.updefenseH({
      defense: upCpu.ruleForm.defense,
      serverId: route.query.id,
    });
    return res;
  }
};

defineExpose({
  ruleFormRef,
  ruleForm: upCpu.ruleForm,
  handlerConfirm,
  lineId: route.query.lineId,
  serverId: route.query.id,
  isLastStep,
});
</script>

<style lang="scss" scoped>
:deep(.el-input-number) {
  width: 100% !important;
}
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
  .box1 {
    width: 100%;
    gap: 0 15px;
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
