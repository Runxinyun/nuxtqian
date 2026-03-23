<template>
  <div class="flex-col cardbox grid grid-cols-1 md:grid-cols-2">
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
import { onMounted, ref } from 'vue';
import LineChart1 from './charts/line-chart.vue';
import LineChart2 from './charts/line-chart2.vue';
import LineChart3 from './charts/line-chart3.vue';
import { resorceStore } from '@/store/modules/resource/index';
// 初始化资源监控图标数据
import { useResource } from '@/composables/business/resource';
const resource = resorceStore();
import { useRouter, useRoute } from 'vue-router';

const router = useRouter();
const route = useRoute();
let img = ref('');

const resolveSnapshotSrc = (payload: any) => {
  if (typeof payload === 'string') {
    const directValue = payload.trim();
    if (!directValue) return '';
    if (/^data:image\//i.test(directValue)) return directValue;
    if (/^https?:\/\//i.test(directValue) || directValue.startsWith('/')) return directValue;
    return `data:image/png;base64,${directValue}`;
  }

  const raw =
    payload?.pic ??
    payload?.snapshot ??
    payload?.image ??
    payload?.url ??
    payload?.src ??
    '';
  if (!raw || typeof raw !== 'string') return '';
  const value = raw.trim();
  if (!value) return '';
  if (/^data:image\//i.test(value)) return value;
  if (/^https?:\/\//i.test(value) || value.startsWith('/')) return value;
  return `data:image/png;base64,${value}`;
};

onMounted(async () => {
  const { data: res } = await resource.getSnapshotH(route.query.id);
  if (res.code === 200) {
    img.value = resolveSnapshotSrc(res.data);
  }
});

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
