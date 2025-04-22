<template>
  <div class="flex w-full h-full justify-center items-center flex-col gap-y-6" v-loading="resource.loading">
    <el-card style="width: 100%; height: 100%" shadow="never">
      <template #header>
        <div class="card-header">上行流量</div>
      </template>
      <el-button text type="primary" style="width: 100%; height: 100%">
        <span class="font-bold text-2xl"> {{ props.downLine }}MB </span>
      </el-button>
    </el-card>
    <el-card style="width: 100%; height: 100%" shadow="never">
      <template #header>
        <div class="card-header">下行流量</div>
      </template>
      <el-button text type="primary" style="width: 100%; height: 100%">
        <span class="font-bold text-2xl"> {{ props.upLine }}MB </span>
      </el-button>
    </el-card>
  </div>
</template>

<script lang="ts" setup>
import { ref, watchEffect } from 'vue';
import { resorceStore } from '@/store/modules/resource/index';
const resource = resorceStore();
const props = defineProps({
  upLine: {
    type: Number,
    default: 0,
  },
  downLine: {
    type: Number,
    default: 0,
  },
});
resource.loading = true;
</script>

<style lang="scss" scoped></style>
