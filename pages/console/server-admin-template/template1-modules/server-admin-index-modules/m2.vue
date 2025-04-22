<template>
  <div class="flex-col cardbox grid grid-cols-1 md:grid-cols-2">
    <el-card class="flex-col" shadow="never">
      <div class="containerBox flex-center">
        <img class="h-100 w-full object-cover" :src="img" alt="" />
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
onMounted(async () => {
  const { data: res } = await resource.getSnapshotH(route.query.id);
  if (res.code === 200) {
    console.log(res);
    img.value = `data:image/png;base64,${res.data.pic}`;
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
</style>
