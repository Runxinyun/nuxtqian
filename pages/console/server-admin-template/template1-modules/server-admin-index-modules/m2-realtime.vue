<template>
  <div 
    class="flex-col cardbox grid grid-cols-1 md:grid-cols-2"
    v-loading="loading"
    element-loading-text="加载资源监控数据中..."
    element-loading-background="rgba(255, 255, 255, 0.9)"
  >
    <el-card class="flex-col snapshot-card" shadow="never" body-class="!p-0">
      <div class="containerBox">
        <img class="snapshot-img" :src="img" alt="" />
      </div>
      <template #header>
        <div class="card-header">
          <span>{{ $t('m2.snapshot') }}</span>
        </div>
      </template>
    </el-card>
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>{{ $t('m2.cpu') }}</span>
        </div>
      </template>
      <LineChart1 :timeArr="timeArr" :cpuArr="cpuArr" />
    </el-card>
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>{{ $t('m2.network') }}</span>
        </div>
      </template>
      <LineChart2
        :timeArr="timeArr"
        :BytesSentPersecArr="BytesSentPersecArr"
        :BytesReceivedPersecArr="BytesReceivedPersecArr"
      />
    </el-card>
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>{{ $t('m2.memory') }}</span>
        </div>
      </template>
      <LineChart3 :timeArr="timeArr" :memArr="memArr" />
    </el-card>
  </div>
</template>

<script lang="ts" setup>
import LineChart1 from './charts/line-chart.vue';
import LineChart2 from './charts/line-chart2.vue';
import LineChart3 from './charts/line-chart3.vue';
import { resorceStore } from '@/store/modules/resource/index';
import { useResource } from '@/composables/business/resource';
import { useRoute } from 'vue-router';

const props = defineProps<{
  img: string;
  loading: boolean;
}>();

const route = useRoute();
const resource = resorceStore();

// 初始化资源监控图标数据 - 只在实时监控组件挂载时启动轮询
const { timeArr, cpuArr, memArr, BytesSentPersecArr, BytesReceivedPersecArr } = useResource(
  () => resource.getResourceData(route.query.id) as any,
  100
);
</script>

<style lang="scss" scoped>
.cardbox {
  gap: 30px;
}

.containerBox {
  height: 100%;
  overflow: hidden;
}

.snapshot-card :deep(.el-card__body) {
  height: 300px;
}

.snapshot-img {
  width: 100%;
  height: 100%;
  /* 强制铺满整个区域（允许拉伸变形） */
  object-fit: fill;
}
</style>
