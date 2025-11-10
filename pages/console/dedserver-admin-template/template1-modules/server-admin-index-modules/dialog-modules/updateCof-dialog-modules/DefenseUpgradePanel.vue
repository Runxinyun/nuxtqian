<template>
  <el-row :gutter="40">
    <el-col :span="24">
      <el-form-item :label="`当前防御选项是：${server.serverDetail?.defense || 0}G`" prop="defense">
        <el-select @change="reCount" style="width: 100%" v-model="upCpu.ruleForm.defense" placeholder="请选择防御">
          <el-option
            v-for="item in upCpu.ruleForm.defenseMaxSize"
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
import { upCpuStore } from '@/store/modules/update/dedcpu';
import { serverStore } from '@/store/modules/server/dedserver';
const server = serverStore();
const upCpu = upCpuStore();
</script>

<style lang="scss" scoped></style>
