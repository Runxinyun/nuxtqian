<template>
  <el-row :gutter="40">
    <el-col :span="24">
      <el-form-item :label="`当前带宽是：${server.serverDetail?.bandwidth || 0}M`" prop="optionV4">
        <el-input-number
          style="width: 100%"
          v-model="upCpu.ruleForm.bandwidth"
          :min="upCpu.ruleForm.detail?.bandwidthMinSize"
          :max="upCpu.ruleForm.detail?.bandwidthMaxSize"
          placeholder="请输入带宽"
          @change="reCount"
        />

        <div class="flex items-center text-gray-500 space-x-2">
          <span class="text-xs my-2">
            最大可升级到 <span>{{ upCpu.ruleForm.bandwidthMaxSize }}M</span>
          </span>
        </div>
      </el-form-item>
    </el-col>
  </el-row>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
const props = defineProps(['reCount']);
import { upCpuStore } from '@/store/modules/update/dedcpu';
import { serverStore } from '@/store/modules/server/dedserver';
const server = serverStore();
const upCpu = upCpuStore();
</script>

<style lang="scss" scoped></style>
