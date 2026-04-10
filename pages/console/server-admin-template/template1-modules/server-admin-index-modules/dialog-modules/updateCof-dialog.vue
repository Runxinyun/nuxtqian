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
        <!-- 当是配置升级时 -->

        <ConfigUpgradePanel :reCount="reCount" v-if="flag === 0" />
        <!-- 当是带宽升级时 -->

        <BandwidthUpgradePanel :reCount="reCount" v-else-if="flag === 1" />
        <!-- 当是磁盘升级时 -->

        <DiskUpgradePanel :reCount="reCount" v-else-if="flag === 2" />
        <!-- 当是防御升级时 -->

        <DefenseUpgradePanel :reCount="reCount" v-else-if="flag === 3" />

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
import { onMounted, onUnmounted, reactive, ref, watch, watchEffect, computed } from 'vue';
import ConfigUpgradePanel from './updateCof-dialog-modules/ConfigUpgradePanel.vue';
import BandwidthUpgradePanel from './updateCof-dialog-modules/BandwidthUpgradePanel.vue';
import DiskUpgradePanel from './updateCof-dialog-modules/DiskUpgradePanel.vue';
import DefenseUpgradePanel from './updateCof-dialog-modules/DefenseUpgradePanel.vue';
import CouponSelector from '@/components/CouponSelector.vue';
import { upCpuStore } from '@/store/modules/update/cpu';
import { useTimeout } from '@vueuse/core';
import { useRouter, useRoute } from 'vue-router';
import { serverStore } from '@/store/modules/server/index';
import { homeStore } from '@/store/modules/home';

const home = homeStore();
const { ready } = useTimeout(1000, { controls: true });
const upCpu = upCpuStore();
const router = useRouter();
const route = useRoute();
const server = serverStore();
const token = useCookie('token');
let isLastStep = ref(false);

// 监听是否是下一步进行查询线路详情
watchEffect(async () => {
  if (isLastStep.value) {
    // 初始化线路
    await upCpu.getLineDetail(
      route.query.lineId || route.query.orderNo,
      server.serverDetail?.cpu,
      server.serverDetail?.ram,
      server.serverDetail?.bandwidth,
      server.serverDetail?.dataDisks,
      server.serverDetail?.defense,
      server.serverDetail?.systemDisk
    );
    // 选择cpu
    upCpu.ruleForm.optionV1 = null;
    upCpu.ruleForm.optionV2 = null;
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
    title: '配置升级',
    content: '支持 CPU 和内存配置升级，让云服务器更高效。',
    action: '立即配置升级',
    icon: 'mdi:cpu-64-bit', // 配置升级图标
  },
  {
    value: 2,
    title: '带宽升级',
    content: '升级云服务器带宽，满足更高网络需求。',
    action: '立即带宽升级',
    icon: 'mdi:network', // 带宽升级图标
  },
  {
    value: 3,
    title: '硬盘升级',
    content: '扩展云服务器磁盘容量，满足更多存储需求。',
    action: '立即磁盘升级',
    icon: 'mdi:harddisk', // 磁盘升级图标
  },
  {
    value: 4,
    title: '防御升级',
    content: '提升云服务器的安全性，添加高级防火墙防御。',
    action: '立即防御升级',
    icon: 'mdi:shield-lock', // 防御升级图标
  },
];

import type { ComponentSize, FormInstance, FormRules } from 'element-plus';

const formSize = ref<ComponentSize>('default');
const ruleFormRef = ref();

const validator0 = (rule: any, value: any, callback: any) => {
  if (value === null || value === undefined) {
    callback(new Error('请选择CPU'));
  } else {
    callback();
  }
};
const validator1 = (rule: any, value: any, callback: any) => {
  if (value === null || value === undefined) {
    callback(new Error('请选择内存'));
  } else {
    callback();
  }
};
const validator2 = (rule: any, value: any, callback: any) => {
  if (value === null) {
    callback(new Error('请输入CPU磁盘'));
  } else {
    callback();
  }
};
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
  optionV1: [
    {
      required: true,
      validator: validator0,
      trigger: 'change',
    },
  ],
  optionV2: [
    {
      required: true,
      validator: validator1,
      trigger: 'change',
    },
  ],
  optionV3: [
    {
      required: true,
      trigger: 'change',
      validator: validator2,
    },
  ],
  optionV4: [
    {
      required: true,
      trigger: 'change',
      validator: validator3,
    },
  ],
  optionV5: [
    {
      required: true,
      trigger: 'change',
      validator: validator4,
    },
  ],
  reducePrice: [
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
        console.log('DDDDDDDDDDDDDDDDDDD');

        // 配置升级计算价格
        await upCpu.computedCpuPriceH({
          serverId: route.query.id,
          lineId: route.query.lineId,
          cpu: upCpu.ruleForm.optionV1,
          ram: upCpu.ruleForm.optionV2,
        });
        loading.value = false;
      } else if (flag.value === 1) {
        // 带宽升级计算价格
        await upCpu.computedbandwidthPriceH({
          lineId: route.query.lineId,
          serverId: route.query.id,
          bandwidth: Number(upCpu.ruleForm.optionV4),
        });
        console.log('带宽升级计算价格');
        loading.value = false;
      } else if (flag.value === 2) {
        // 磁盘升级计算价格
        await upCpu.computedhardDisksPriceH({
          lineId: route.query.lineId,
          serverId: route.query.id,
          dataDisks: upCpu.ruleForm.optionV3,
          systemDisk: upCpu.ruleForm.systemDisk || 0,
        });
        loading.value = false;
      } else if (flag.value === 3) {
        // 防御升级计算价格
        await upCpu.computeddefensesPriceH({
          serverId: route.query.id,
          defense: Number(upCpu.ruleForm.optionV5),
          lineId: route.query.lineId,
        });
        loading.value = false;
      }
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
    // 配置升级计算价格

    const res = await upCpu.upCpuH({
      serverId: route.query.id,
      lineId: route.query.lineId,
      cpu: upCpu.ruleForm.optionV1,
      ram: upCpu.ruleForm.optionV2,
    });
    return res;
  } else if (flag.value === 1) {
    // 带宽升级计算价格
    const res = await upCpu.upbandwidthH({
      bandwidth: upCpu.ruleForm.optionV4,
      serverId: route.query.id,
    });
    console.log('带宽升级计算价格', res);
    return res;
  } else if (flag.value === 2) {
    // 磁盘升级计算价格
    console.log('磁盘升级计算价格');
    const res = await upCpu.uphardDisksH({
      dataDisks: upCpu.ruleForm.optionV3,
      serverId: route.query.id,
      systemDisk: upCpu.ruleForm.systemDisk || 0,
    });
    return res;
  } else if (flag.value === 3) {
    // 防御升级计算价格
    console.log('防御升级计算价格');
    const res = await upCpu.updefenseH({
      defense: upCpu.ruleForm.optionV5,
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
