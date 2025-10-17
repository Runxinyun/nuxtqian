<template>
  <el-scrollbar max-height="400px" class="overflow-x-hidden">
    <el-row>
      <el-col :span="24">
        <el-form-item v-if="upCpu.ruleForm.systemDisk" :label="`当前系统盘盘是：${server.serverDetail?.systemDisk}GB`">
          <el-input-number
            v-model="upCpu.ruleForm.systemDisk"
            :min="upCpu.ruleForm.detail.systemDiskMinSize"
            :max="upCpu.ruleForm.detail.systemDiskMaxSize"
            :step="upCpu.ruleForm.detail.systemDiskStep"
            step-strictly
            @change="reCount"
          />
          <div class="flex items-center text-gray-500 space-x-2">
            <span class="text-xs my-2">
              最大可升级到 <span>{{ upCpu.ruleForm.detail.systemDiskMaxSize }}GB</span>
            </span>
          </div>
        </el-form-item>
      </el-col>
      <el-divider v-if="upCpu.ruleForm.systemDisk" />

      <!-- 数据盘 -->

      <el-col :span="24" v-for="(item, index) in upCpu.ruleForm.optionV3" :key="index">
        <el-form-item v-if="upCpu.ruleForm.optionV3.length > 0" :label="`当前数据盘是：${item}GB`">
          <el-input-number
            v-model="upCpu.ruleForm.optionV3[index]"
            :min="upCpu.ruleForm.detail.dataDiskMinSize"
            :max="upCpu.ruleForm.detail.dataDiskMaxSize"
            :step="upCpu.ruleForm.detail.dataDiskStep"
            step-strictly
            @change="reCount"
          />
          <div class="flex items-center text-gray-500 space-x-2">
            <span class="text-xs my-2">
              最大可升级到 <span>{{ upCpu.ruleForm.detail.dataDiskMaxSize }}GB</span>
            </span>
          </div>
        </el-form-item>
      </el-col>
    </el-row>
  </el-scrollbar>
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
