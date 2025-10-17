<template>
  <el-row :gutter="40">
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
</template>

<script lang="ts" setup>
import { ref } from 'vue';
const props = defineProps(['changeH0', 'changeH1']);
import { upCpuStore } from '@/store/modules/update/cpu';
import { serverStore } from '@/store/modules/server/index';
const server = serverStore();
const upCpu = upCpuStore();
</script>

<style lang="scss" scoped></style>
