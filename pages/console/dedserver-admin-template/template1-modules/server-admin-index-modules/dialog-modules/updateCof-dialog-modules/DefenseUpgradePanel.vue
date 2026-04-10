<template>
  <div class="space-y-4">
    <div class="rounded-xl border border-[#e5e7eb] bg-[#f8fafc] px-4 py-3">
      <div class="text-sm text-[#64748b]">当前防御</div>
      <div class="mt-1 text-lg font-semibold text-[#1e293b]">{{ server.serverDetail?.defense || 0 }}G</div>
    </div>

    <el-form-item label="请选择升级防御" prop="defense" class="mb-0">
      <div class="defense-panel w-full overflow-hidden rounded-xl border border-[#e5e7eb]">
        <div class="grid grid-cols-1 gap-3 p-3 sm:grid-cols-2">
          <div
            v-for="item in defenseOptions"
            :key="item.value"
            :class="[
              'cursor-pointer rounded-xl border px-4 py-4 transition-all',
              item.value === currentValue ? 'border-primary-500 bg-primary-50' : 'border-[#e5e7eb] bg-white hover:border-primary-300 hover:bg-[#f8fbff]',
            ]"
            @click="selectDefense(item.value)"
          >
            <div class="flex items-center justify-between gap-3">
              <div>
                <div class="text-sm text-[#64748b]">防御档位</div>
                <div class="mt-1 text-lg font-semibold text-[#1e293b]">{{ item.label }}</div>
              </div>
              <el-radio :model-value="currentValue" :value="item.value" @change="selectDefense(item.value)" />
            </div>
          </div>
        </div>
      </div>
    </el-form-item>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
const props = defineProps(['reCount']);
import { upCpuStore } from '@/store/modules/update/dedcpu';
import { serverStore } from '@/store/modules/server/dedserver';
const server = serverStore();
const upCpu = upCpuStore();

const defenseOptions = computed(() => upCpu.ruleForm.defenseMaxSize || []);
const currentValue = computed(() => String(upCpu.ruleForm.defense ?? ''));

const selectDefense = (value: string | number) => {
  if (String(upCpu.ruleForm.defense ?? '') === String(value)) return;
  upCpu.ruleForm.defense = value;
  props.reCount();
};
</script>

<style lang="scss" scoped>
::deep(.el-radio) {
  margin-right: 0;
}

::deep(.el-radio__label) {
  display: none;
}
</style>
