<template>
  <div class="dialog1 flex-col w-[300px] md:w-[600px]">
    <el-card shadow="never" v-if="!ready">
      <el-skeleton :rows="5" animated />
    </el-card>

    <el-card v-else shadow="never">
      <div v-if="!isLastStep" class="grid grid-cols-2 gap-3">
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
        label-position="left"
        status-icon
      >
        <!-- 当是配置升级时 -->
        <el-row :gutter="40" v-if="flag === 0">
          <el-col :span="24">
            <el-form-item :label="`当前CPU核数是：${server.serverDetail?.cpu}核`" prop="optionV1">
              <el-select clearable @change="changeH0" v-model="upCpu.ruleForm.optionV1" placeholder="请选择CPU">
                <el-option
                  :label="item.label"
                  v-for="(item, index) in upCpu.ruleForm.option1"
                  :key="index"
                  :value="item.value"
                  :disabled="item.disabled"
                >
                  <div v-if="!item.disabled" class="flex items-center">
                    {{ item.label }}
                  </div>
                  <div v-else class="flex items-center gap-x-3">
                    <span>{{ item.label }}</span>
                    <el-tag type="warning" size="small">不能选择比现在小的配置</el-tag>
                  </div>
                </el-option>
              </el-select>
            </el-form-item></el-col
          >
          <el-col :span="24">
            <el-form-item :label="`当前内存配置是：${server.serverDetail?.ram || 0}G`" prop="optionV2">
              <el-select clearable @change="changeH1" v-model="upCpu.ruleForm.optionV2" placeholder="请选择内存">
                <el-option
                  :label="item.label"
                  v-for="(item, index) in upCpu.ruleForm.option2"
                  :key="index"
                  :value="item.value"
                  :disabled="item.disabled"
                >
                  <div v-if="!item.disabled" class="flex items-center">
                    {{ item.label }}
                  </div>
                  <div v-else class="flex items-center gap-x-3">
                    <span>{{ item.label }}</span>
                    <el-tag type="warning" size="small">不能选择比现在小的配置</el-tag>
                  </div>
                </el-option>
              </el-select>
            </el-form-item></el-col
          >
        </el-row>
        <!-- 当是带宽升级时 -->
        <el-row :gutter="40" v-else-if="flag === 1">
          <el-col :span="24">
            <el-form-item :label="`当前带宽是：${server.serverDetail?.bandwidth || 0}M`" prop="optionV4">
              <el-input-number
                style="width: 100%"
                v-model="upCpu.ruleForm.optionV4"
                :min="server.serverDetail?.bandwidth"
                :max="upCpu.ruleForm.bandwidthMaxSize"
                placeholder="请输入带宽"
                @change="reCount"
              />

              <div class="flex items-center text-gray-500 space-x-2">
                <!-- 文本内容 -->
                <span>
                  最大可升级到 <span>{{ upCpu.ruleForm.bandwidthMaxSize }}M</span>
                </span>
              </div>
            </el-form-item></el-col
          >
        </el-row>
        <!-- 当是磁盘升级时 -->
        <el-row :gutter="40" v-else-if="flag === 2">
          <el-col :span="24">
            <el-form-item :label="`当前硬盘是：${server.serverDetail?.hardDisks || 0}GB`" prop="optionV3">
              <el-input-number
                style="width: 100%"
                v-model="upCpu.ruleForm.optionV3"
                :min="server.serverDetail?.hardDisks"
                :max="upCpu.ruleForm.hardDiskMaxSize"
                placeholder="请输入硬盘"
                :step="upCpu.ruleForm.hardDiskStep"
                step-strictly
                @change="reCount"
              />
              <div class="flex items-center text-gray-500 space-x-2">
                <!-- 文本内容 -->
                <span>
                  最大可升级到 <span>{{ upCpu.ruleForm.hardDiskMaxSize }}GB</span>
                </span>
              </div>
            </el-form-item></el-col
          >
        </el-row>
        <!-- 当是防御升级时 -->

        <el-row :gutter="40" v-else-if="flag === 3">
          <el-col :span="24">
            <el-form-item :label="`当前防御选项是：${server.serverDetail?.defense || 0}G`" prop="optionV5">
              <el-select
                @change="reCount"
                style="width: 100%"
                v-model="upCpu.ruleForm.optionV5"
                placeholder="请选择防御"
              >
                <el-option
                  v-for="item in upCpu.ruleForm.defenseSize"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select> </el-form-item
          ></el-col>
        </el-row>
        <el-divider />

        <el-row>
          <el-col :span="8">
            <el-form-item label="会员ID:"> {{ userInfo?.id }} </el-form-item></el-col
          >

          <el-col :span="16">
            <el-form-item label="扣除金额:" prop="reducePrice">
              <div>
                <span style="color: #ff0000" class="text-3xl" v-show="!loading"
                  >{{ upCpu.ruleForm.reducePrice.toFixed(2) }} <span class="text-base">元</span></span
                >

                <!-- 费用计算中 -->
                <div class="rsc text-base !md:text-[26px] flex items-center flex-center" v-show="loading">
                  费用计算中
                  <div class="loader"></div>
                </div>
              </div> </el-form-item
          ></el-col>
        </el-row>
      </el-form>
    </el-card>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, reactive, ref, defineExpose, watchEffect, computed } from 'vue';

import { useTimeout } from '@vueuse/core';
const { ready } = useTimeout(1000, { controls: true });
import { upCpuStore } from '@/store/modules/update/cpu';
const upCpu = upCpuStore();
import { useRouter, useRoute } from 'vue-router';
const router = useRouter();
const route = useRoute();
const userInfo: any = computed(() => useState('userInfo').value);
import { serverStore } from '@/store/modules/server/index';
const server = serverStore();
let isLastStep = ref(false);
// 监听是否是下一步进行查询线路详情
watchEffect(async () => {
  if (isLastStep.value) {
    // 初始化线路
    await upCpu.getLineDetail(
      route.query.lineId as string,
      server.serverDetail?.cpu,
      server.serverDetail?.ram,
      server.serverDetail?.bandwidth,
      server.serverDetail?.hardDisks,
      server.serverDetail?.defense
    );
    // 选择cpu
    await upCpu.cpuClickH({
      cpu: server.serverDetail?.cpu,
      lineId: route.query.lineId,
      ram: server.serverDetail?.ram,
      routeCpu: server.serverDetail?.cpu,
    });
    upCpu.ruleForm.optionV1 = server.serverDetail?.cpu;
    upCpu.ruleForm.optionV2 = server.serverDetail?.ram;
  }
});
let flag = ref(0);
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

const changeH0 = async (v: any) => {
  console.log(v);

  await upCpu.cpuClickH({
    cpu: v,
    lineId: route.query.lineId,
    ram: server.serverDetail?.ram,
    routeCpu: server.serverDetail?.cpu,
  });
  reCount();
};
// 选择内存
const changeH1 = () => {
  reCount();
};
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
          serverId: route.query.id,
          bandwidth: Number(upCpu.ruleForm.optionV4),
        });
        console.log('带宽升级计算价格');
        loading.value = false;
      } else if (flag.value === 2) {
        // 磁盘升级计算价格
        await upCpu.computedhardDisksPriceH({
          serverId: route.query.id,
          harddisks: Number(upCpu.ruleForm.optionV3),
        });
        loading.value = false;
      } else if (flag.value === 3) {
        // 防御升级计算价格
        await upCpu.computeddefensesPriceH({
          serverId: route.query.id,
          defense: Number(upCpu.ruleForm.optionV5),
        });
        loading.value = false;
      }
    }
  }
}, 1500);
// 重新计价
const reCount = async () => {
  loading.value = true;
  await debouncedFn();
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
    console.log('带宽升级计算价格');
    return res;
  } else if (flag.value === 2) {
    // 磁盘升级计算价格
    console.log('磁盘升级计算价格');
    const res = await upCpu.uphardDisksH({
      harddisks: upCpu.ruleForm.optionV3,
      serverId: route.query.id,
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
  padding: 10px 15px;
  gap: 25px 0;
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
