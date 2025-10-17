<template>
  <el-row :gutter="40">
    <el-col :span="24">
      <el-form-item :label="`当前带宽是：${server.serverDetail?.bandwidth || 0}M`" prop="optionV4">
        <el-input-number
          style="width: 100%"
          v-model="upCpu.ruleForm.optionV4"
          :min="upCpu.ruleForm.bandwidthMinSize"
          :max="upCpu.ruleForm.bandwidthMaxSize"
          placeholder="请输入带宽"
          @change="reCount"
        />

        <div class="flex items-center text-gray-500 space-x-2">
          <!-- 文本内容 -->
          <span class="text-xs my-2">
            最大可升级到 <span>{{ upCpu.ruleForm.bandwidthMaxSize }}M</span>
          </span>
        </div>
      </el-form-item></el-col
    >
  </el-row>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
const props = defineProps(['reCount']);
import { upCpuStore } from '@/store/modules/update/cpu';
import { serverStore } from '@/store/modules/server/index';
const server = serverStore();
const upCpu = upCpuStore();
</script>

<style lang="scss" scoped></style>
