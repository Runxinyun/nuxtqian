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
        status-icon
      >
        <!-- 当是配置升级时 -->
        <el-row :gutter="40">
          <el-col :span="24">
            <el-form-item label="续费时长：" prop="optionV1">
              <el-select clearable @change="changeH0" v-model="formData.optionV1" placeholder="请选择续费时长">
                <el-option
                  :label="item.label"
                  v-for="(item, index) in formData.option1"
                  :key="index"
                  :value="item.value"
                >
                </el-option>
              </el-select> </el-form-item
          ></el-col>
          <!-- <el-col :span="24">
            <el-form-item label="IP地址："> {{ server.serverDetail?.publicIp || '暂无数据' }} </el-form-item></el-col
          > -->
          <el-col :span="24">
            <el-form-item label="到期时间：">
              <p class="text-black font-medium mb-3">
                {{ useDateFormat(server.serverDetail?.endTime, 'YYYY-MM-DD HH:mm:ss') }}
              </p></el-form-item
            ></el-col
          >
          <el-col :span="24">
            <el-form-item label="续费后到期时间：">
              <p class="text-black font-medium mb-3">{{ formData.orderExpiresTime }}</p>
            </el-form-item></el-col
          >

          <el-col :span="24">
            <el-form-item label="原价：">
              <p class="text-gray-500 line-through mb-3">{{ formData.orderOriginalPrice }}<span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="ml-1 whitespace-nowrap inline-block">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span></p></el-form-item
            ></el-col
          >
          <el-col :span="24">
            <el-form-item label="费用：">
              <p class="text-xl text-red-600 font-bold">{{ formData.renewPrice }}<span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="ml-1 whitespace-nowrap inline-block">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span></p></el-form-item
            ></el-col
          >
        </el-row>
      </el-form>
    </el-card>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, reactive, ref, watchEffect, computed } from 'vue';
import { useTimeout } from '@vueuse/core';
const { ready } = useTimeout(1000, { controls: true });
import { useRouter, useRoute } from 'vue-router';
const router = useRouter();
const route = useRoute();
import { useDateFormat } from '@vueuse/core';
import { serverStore } from '@/store/modules/server/index';
const server = serverStore();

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
});

// 初始化续费
const MyrenewalApiH = async () => {
  // 初始化续费价格
  const { data: res } = await useApiFetch('/independent/calculate/renew', {
    method: 'post',
    body: {
      duration: formData.optionV1 || 1,
      serverId: route.query.id,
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
  }
};

onMounted(async () => {
  MyrenewalApiH();
});
const changeH0 = (v: any) => {
  console.log(v);
  MyrenewalApiH();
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
