<template>
  <el-row :gutter="40">
    <el-col :span="24">
      <el-form-item :label="`当前防御选项是：${upCpu.ruleForm.optionV5 || 0}G`" prop="optionV5">
        <el-select @change="reCount" style="width: 100%" v-model="upCpu.ruleForm.optionV5" placeholder="请选择防御">
          <el-option
            v-for="item in upCpu.ruleForm.defenseSize"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select> </el-form-item
    ></el-col>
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
