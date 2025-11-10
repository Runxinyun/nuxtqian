<template>
  <!-- 独立IP -->
  <el-form-item :label="`当前IP数量：${server.serverDetail?.ipSize || 0}个`" prop="ipFreeSize">
    <div class="flex flex-col gap-3 w-full mb-3">
      <el-slider
        v-model="upCpu.ruleForm.ipFreeSize"
        :min="upCpu.ruleForm.ipMinSize"
        :max="upCpu.ruleForm.ipMaxSize"
        show-input
        @change="reCount"
      />
      <p class="bg-[#f8fafc] text-[#1e293b] text-sm">
        最小可选择：
        <el-button type="primary" text size="small">{{ upCpu.ruleForm.ipMinSize }}个</el-button>
        最大可选择
        <el-button type="primary" text size="small">{{ upCpu.ruleForm.ipMaxSize || 0 }}个</el-button>
      </p>
    </div>
  </el-form-item>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
const props = defineProps(['reCount']);
import { upCpuStore } from '@/store/modules/update/dedcpu';
import { serverStore } from '@/store/modules/server/dedserver';
const server = serverStore();
const upCpu = upCpuStore();
</script>

<style lang="scss" scoped>
:deep(.el-input-number) {
  max-width: 150px;
}
</style>
<style>
.el-slider__runway {
  width: 300px;
  min-height: 32px !important;
}
.el-slider__bar {
  min-height: 32px;
}
.el-slider__button {
  position: relative;
  height: 39px;
  border-radius: 3px;
  &::after {
    content: '|||';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    color: var(--el-color-primary);
  }
}
.el-slider__runway {
  background-color: transparent;
  border: 1px solid var(--el-border-color);
}
.el-slider__button-wrapper {
  width: max-content;
}
.el-slider__button-wrapper {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
}
.el-slider__stop {
  bottom: 0px;
}
.el-slider__marks-text {
  margin-top: 42px;
}
</style>
