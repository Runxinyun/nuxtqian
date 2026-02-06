<template>
  <div 
    class="flex-col cardbox grid grid-cols-1 md:grid-cols-2"
    v-loading="loading"
    element-loading-text="加载历史监控数据中..."
    element-loading-background="rgba(255, 255, 255, 0.9)"
  >
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>{{ $t('m2.cpu') }}</span>
        </div>
      </template>
      <LineChart1 :timeArr="cpuTimeArr" :cpuArr="cpuValueArr" />
    </el-card>
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>{{ $t('m2.network') }}</span>
        </div>
      </template>
      <LineChart2
        :timeArr="networkTimeArr"
        :BytesSentPersecArr="networkSentArr"
        :BytesReceivedPersecArr="networkReceivedArr"
      />
    </el-card>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import LineChart1 from './charts/line-chart.vue';
import LineChart2 from './charts/line-chart2.vue';
import { resorceStore } from '@/store/modules/resource/index';
import { useRoute } from 'vue-router';

const route = useRoute();
const resource = resorceStore();

const loading = ref(true);

// CPU历史数据
const cpuTimeArr = ref<string[]>([]);
const cpuValueArr = ref<number[]>([]);

// 网络历史数据
const networkTimeArr = ref<string[]>([]);
const networkSentArr = ref<number[]>([]);
const networkReceivedArr = ref<number[]>([]);

// 格式化时间：显示年月日+时间（与接口返回的 optime 格式一致）
const formatTime = (timeStr: string) => {
  if (!timeStr) return '';
  try {
    const date = new Date(timeStr);
    if (Number.isNaN(date.getTime())) return timeStr;
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    const h = String(date.getHours()).padStart(2, '0');
    const min = String(date.getMinutes()).padStart(2, '0');
    const s = String(date.getSeconds()).padStart(2, '0');
    return `${y}-${m}-${d} ${h}:${min}:${s}`;
  } catch (e) {
    return timeStr;
  }
};

// 加载历史数据
const loadHistoryData = async () => {
  loading.value = true;
  try {
    const id = route.query.id as string;
    if (!id) {
      console.error('缺少服务器ID');
      loading.value = false;
      return;
    }
    
    // 并行加载CPU和网络历史数据
    const [cpuResponse, networkResponse] = await Promise.all([
      resource.getCpuHistory(id),
      resource.getNetworkHistory(id)
    ]);
    
    console.log('CPU历史数据响应:', cpuResponse);
    console.log('网络历史数据响应:', networkResponse);
    
    // useApiFetch 返回 { data: ... }，所以需要访问 data
    const cpuRes = cpuResponse?.data;
    const networkRes = networkResponse?.data;
    
    console.log('CPU数据:', cpuRes);
    console.log('网络数据:', networkRes);
    
    // 处理CPU数据 - 直接使用返回的百分比值
    if (cpuRes && (cpuRes.code === 0 || cpuRes.code === 200) && Array.isArray(cpuRes.data)) {
      cpuTimeArr.value = cpuRes.data.map((item: any) => formatTime(item.optime));
      cpuValueArr.value = cpuRes.data.map((item: any) => {
        const value = parseFloat(item.vm_value || '0');
        // 返回的值已经是百分比，直接使用，确保在0-100范围内
        return isNaN(value) ? 0 : Math.max(0, Math.min(100, value));
      });
      console.log('CPU数据已处理，数量:', cpuTimeArr.value.length);
    } else {
      console.warn('CPU历史数据格式不正确或为空:', cpuRes);
    }
    
    // 处理网络数据
    if (networkRes && (networkRes.code === 0 || networkRes.code === 200) && Array.isArray(networkRes.data)) {
      networkTimeArr.value = networkRes.data.map((item: any) => formatTime(item.optime));
      
      // 处理网络数据：尝试解析 vm_value 为 JSON，如果失败则按单个值处理
      networkSentArr.value = networkRes.data.map((item: any) => {
        try {
          // 尝试解析为 JSON 对象
          const parsed = typeof item.vm_value === 'string' ? JSON.parse(item.vm_value) : item.vm_value;
          if (typeof parsed === 'object' && parsed !== null) {
            // 如果是对象，尝试获取上行数据（可能是 BytesSentPersec 或其他字段）
            return parseFloat(parsed.BytesSentPersec || parsed.sent || parsed.up || parsed[0] || '0') || 0;
          }
          // 如果不是对象，直接解析为数字
          const value = parseFloat(item.vm_value || '0');
          return isNaN(value) ? 0 : value;
        } catch (e) {
          // 解析失败，按单个值处理
          const value = parseFloat(item.vm_value || '0');
          return isNaN(value) ? 0 : value;
        }
      });
      
      networkReceivedArr.value = networkRes.data.map((item: any) => {
        try {
          // 尝试解析为 JSON 对象
          const parsed = typeof item.vm_value === 'string' ? JSON.parse(item.vm_value) : item.vm_value;
          if (typeof parsed === 'object' && parsed !== null) {
            // 如果是对象，尝试获取下行数据（可能是 BytesReceivedPersec 或其他字段）
            return parseFloat(parsed.BytesReceivedPersec || parsed.received || parsed.down || parsed[1] || '0') || 0;
          }
          // 如果不是对象，返回0（因为单个值已经用于上行）
          return 0;
        } catch (e) {
          // 解析失败，返回0
          return 0;
        }
      });
      console.log('网络数据已处理，数量:', networkTimeArr.value.length);
    } else {
      console.warn('网络历史数据格式不正确或为空:', networkRes);
    }
  } catch (error) {
    console.error('加载历史监控数据失败:', error);
  } finally {
    // 确保无论什么情况都关闭 loading
    loading.value = false;
    console.log('加载完成，loading设置为false');
  }
};

onMounted(() => {
  loadHistoryData();
});
</script>

<style lang="scss" scoped>
.cardbox {
  gap: 30px;
}
</style>
