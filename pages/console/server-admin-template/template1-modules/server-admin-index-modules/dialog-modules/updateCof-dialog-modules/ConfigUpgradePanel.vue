<template>
  <div class="space-y-4">
    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <div class="rounded-xl border border-[#e5e7eb] bg-[#f8fafc] px-4 py-3">
        <div class="text-sm text-[#64748b]">当前CPU</div>
        <div class="mt-1 text-lg font-semibold text-[#1e293b]">{{ server.serverDetail?.cpu || 0 }}核</div>
      </div>
      <div class="rounded-xl border border-[#e5e7eb] bg-[#f8fafc] px-4 py-3">
        <div class="text-sm text-[#64748b]">当前内存</div>
        <div class="mt-1 text-lg font-semibold text-[#1e293b]">{{ server.serverDetail?.ram || 0 }}G</div>
      </div>
    </div>

    <el-form-item label="请选择升级规格" prop="optionV1" class="mb-0">
      <div class="spec-panel w-full overflow-hidden rounded-xl border border-[#e5e7eb]">
        <div class="hidden grid-cols-[2fr_1fr_1fr_1.2fr] gap-4 bg-[#f8fafc] px-4 py-3 text-sm font-medium text-[#64748b] md:grid">
          <div>规格名称</div>
          <div class="text-center">vCPU</div>
          <div class="text-center">内存</div>
          <div class="text-center">价格预估</div>
        </div>

        <div
          v-for="item in availableSpecs"
          :key="item.key"
          :class="[
            'spec-row border-t border-[#eef2f7] px-4 py-3 transition-colors first:border-t-0',
            item.disabled ? 'cursor-not-allowed bg-[#fafafa] text-[#94a3b8]' : 'cursor-pointer hover:bg-[#f8fbff]',
            selectedKey === item.key && !item.disabled ? 'bg-[#eff6ff]' : '',
          ]"
          @click="selectSpec(item)"
        >
          <div class="hidden items-center gap-4 md:grid md:grid-cols-[2fr_1fr_1fr_1.2fr]">
            <div class="flex items-center gap-3">
              <el-radio :model-value="selectedKey" :value="item.key" :disabled="item.disabled" @change="selectSpec(item)" />
              <div>
                <div class="font-medium text-[#1e293b]">{{ item.name }}</div>
                <div v-if="item.tag" class="mt-1 text-xs text-[#f59e0b]">{{ item.tag }}</div>
              </div>
            </div>
            <div class="text-center font-medium">{{ item.cpu }} H</div>
            <div class="text-center font-medium">{{ item.ram }} G</div>
            <div class="text-center font-semibold text-[#ef4444]">
              {{ item.price }}
              <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="ml-1 text-xs font-normal text-[#94a3b8]">
                {{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}
              </span>
              <span class="ml-0.5 text-xs font-normal text-[#94a3b8]">/月</span>
            </div>
          </div>

          <div class="space-y-2 md:hidden">
            <div class="flex items-start justify-between gap-3">
              <div class="flex items-start gap-3">
                <el-radio :model-value="selectedKey" :value="item.key" :disabled="item.disabled" @change="selectSpec(item)" />
                <div>
                  <div class="font-medium text-[#1e293b]">{{ item.name }}</div>
                  <div v-if="item.tag" class="mt-1 text-xs text-[#f59e0b]">{{ item.tag }}</div>
                </div>
              </div>
              <div class="text-right text-sm font-semibold text-[#ef4444]">
                {{ item.price }}
                <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="ml-1 text-xs font-normal text-[#94a3b8]">
                  {{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}
                </span>
                <span class="ml-0.5 text-xs font-normal text-[#94a3b8]">/月</span>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-2 text-sm">
              <div class="rounded-lg bg-[#f8fafc] px-3 py-2 text-[#64748b]">vCPU：<span class="font-medium text-[#1e293b]">{{ item.cpu }} H</span></div>
              <div class="rounded-lg bg-[#f8fafc] px-3 py-2 text-[#64748b]">内存：<span class="font-medium text-[#1e293b]">{{ item.ram }} G</span></div>
            </div>
          </div>
        </div>
      </div>
    </el-form-item>

    <div class="text-sm text-[#64748b]">
      当前已选：
      <span class="font-medium text-[#2563eb]">{{ currentSpecLabel }}</span>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, watch } from 'vue';
import { upCpuStore } from '@/store/modules/update/cpu';
import { serverStore } from '@/store/modules/server/index';

const props = defineProps<{
  reCount: () => void;
}>();

const server = serverStore();
const upCpu = upCpuStore();

const currentCpu = computed(() => Number(server.serverDetail?.cpu || 0));
const currentRam = computed(() => Number(server.serverDetail?.ram || 0));

const availableSpecs = computed(() => {
  const list = upCpu.ruleForm.detail?.serverLineSkuList || [];
  return list.map((item: any) => {
    const disabled = item.cpu < currentCpu.value || (item.cpu === currentCpu.value && item.ram <= currentRam.value);
    let tag = '';
    if (item.cpu === currentCpu.value && item.ram === currentRam.value) {
      tag = '当前配置';
    } else if (disabled) {
      tag = '不可降配';
    }
    return {
      key: `${item.cpu}-${item.ram}`,
      name: item.name || `${item.cpu}H${item.ram}G`,
      cpu: Number(item.cpu),
      ram: Number(item.ram),
      price: item.coreMonthPrice ?? '--',
      disabled,
      tag,
    };
  });
});

const selectedKey = computed(() => {
  if (upCpu.ruleForm.optionV1 == null || upCpu.ruleForm.optionV2 == null) return '';
  return `${upCpu.ruleForm.optionV1}-${upCpu.ruleForm.optionV2}`;
});

const currentSpecLabel = computed(() => {
  const item = availableSpecs.value.find((spec: any) => spec.key === selectedKey.value);
  if (!item) return '请选择升级规格';
  return `${item.name}（${item.cpu}H ${item.ram}G）`;
});

const selectSpec = (item: any) => {
  if (item.disabled) return;
  if (selectedKey.value === item.key) return;
  upCpu.ruleForm.optionV1 = item.cpu;
  upCpu.ruleForm.optionV2 = item.ram;
  props.reCount();
};

watch(
  availableSpecs,
  (list) => {
    if (!list.length) return;
    const activeSpec = list.find((item: any) => item.key === selectedKey.value && !item.disabled);
    if (activeSpec) return;
    const firstEnabled = list.find((item: any) => !item.disabled);
    if (!firstEnabled) return;
    upCpu.ruleForm.optionV1 = firstEnabled.cpu;
    upCpu.ruleForm.optionV2 = firstEnabled.ram;
    props.reCount();
  },
  { immediate: true, deep: true }
);
</script>

<style lang="scss" scoped>
.spec-row + .spec-row {
  border-top: 1px solid #eef2f7;
}

:deep(.el-radio) {
  margin-right: 0;
}

:deep(.el-radio__label) {
  display: none;
}
</style>
