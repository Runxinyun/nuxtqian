<template>
  <div
    class="rk-monitor"
    v-loading="loading"
    element-loading-text="加载资源监控数据中..."
    element-loading-background="rgba(255, 255, 255, 0.9)"
  >
    <div class="rk-monitor__filter-card">
      <div class="rk-monitor__filter-head">
        <div>
          <h3 class="rk-monitor__title">资源监控</h3>
        </div>
      </div>

      <div class="rk-monitor__toolbar">
        <div class="rk-monitor__field rk-monitor__field--compact">
          <el-select v-model="query.dateType" size="small" class="rk-monitor__select" placeholder="粒度">
            <el-option v-for="item in dateTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </div>
        <div class="rk-monitor__field rk-monitor__field--range rk-monitor__field--compact">
          <el-date-picker
            v-model="dateRange"
            size="small"
            type="datetimerange"
            range-separator="至"
            start-placeholder="开始时间"
            end-placeholder="结束时间"
            value-format="YYYY-MM-DD HH:mm:ss"
            class="rk-monitor__range"
          />
        </div>
        <div class="rk-monitor__field rk-monitor__field--compact">
          <el-select v-model="query.sort" size="small" class="rk-monitor__select" placeholder="排序">
            <el-option label="升序" value="asc" />
            <el-option label="降序" value="desc" />
          </el-select>
        </div>
        <el-button type="primary" size="small" class="rk-monitor__query-btn" :loading="loading" @click="loadMonitorData">
          <Icon name="mdi:magnify" class="text-[14px]" />
          查询
        </el-button>
      </div>
    </div>

    <el-empty v-if="!loading && !hasChartData" description="暂无监控数据" />

    <div v-else class="rk-monitor__grid">
      <el-card shadow="never" class="rk-monitor__card">
        <template #header>
          <div class="rk-monitor__card-head">
            <Icon name="mdi:cpu-64-bit" class="rk-monitor__card-icon" />
            <span class="rk-monitor__card-title">CPU / 分配内存</span>
          </div>
        </template>
        <RkMonitorLineChart :time-arr="stateTimeArr" :series="stateSeries" />
      </el-card>

      <el-card shadow="never" class="rk-monitor__card">
        <template #header>
          <div class="rk-monitor__card-head">
            <Icon name="mdi:access-point-network" class="rk-monitor__card-icon" />
            <span class="rk-monitor__card-title">网络带宽</span>
          </div>
        </template>
        <RkMonitorLineChart :time-arr="networkTimeArr" :series="bandwidthSeries" :unit="bandwidthUnit.label" />
      </el-card>

      <el-card shadow="never" class="rk-monitor__card">
        <template #header>
          <div class="rk-monitor__card-head">
            <Icon name="mdi:harddisk" class="rk-monitor__card-icon" />
            <span class="rk-monitor__card-title">磁盘读写</span>
          </div>
        </template>
        <RkMonitorLineChart :time-arr="diskTimeArr" :series="diskIoSeries" :unit="diskIoUnit.label" />
      </el-card>

      <el-card shadow="never" class="rk-monitor__card">
        <template #header>
          <div class="rk-monitor__card-head">
            <Icon name="mdi:chart-timeline-variant" class="rk-monitor__card-icon" />
            <span class="rk-monitor__card-title">流量统计</span>
          </div>
        </template>
        <RkMonitorLineChart :time-arr="networkTimeArr" :series="trafficSeries" :unit="trafficUnit.label" />
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import dayjs from 'dayjs';
import RkMonitorLineChart from './charts/rk-monitor-line-chart.vue';
import { serverStore } from '@/store/modules/server/index';

type ApiResponse<T> = {
  code?: number;
  msg?: string;
  data?: T;
};

type NetworkData = {
  bytesSentPersec?: number;
  bytesReceivedPersec?: number;
  trafficOut?: number;
  trafficIn?: number;
  exBytes?: number;
  exBytesReceived?: number;
  exBytesSent?: number;
  inBytes?: number;
  inBytesReceived?: number;
  inBytesSent?: number;
  getTime?: string;
};

type DiskStats = {
  diskUsedBytes?: number;
  diskUsedGb?: number;
  readBytes?: number;
  writeBytes?: number;
  getTime?: string;
};

type StateData = {
  cpuStats?: number;
  memoryAssigned?: number;
  vmState?: number;
  getTime?: string;
};

type MonitorResult = {
  ioData?: DiskStats[];
  networkData?: NetworkData[];
  stateData?: StateData[];
};

const route = useRoute();
const server = serverStore();

const loading = ref(false);
const monitorData = ref<MonitorResult | null>(null);
const dateRange = ref<[string, string] | null>(null);
const query = reactive({
  dateType: 2,
  sort: 'asc',
});

const dateTypeOptions = [
  { label: '分', value: 2 },
  { label: '时', value: 3 },
  { label: '日', value: 4 },
  { label: '月', value: 5 },
  { label: '年', value: 6 },
];

const toNumber = (value: unknown) => {
  const numberValue = Number(value);
  return Number.isFinite(numberValue) ? numberValue : 0;
};

const toPercent = (value: unknown) => Number(toNumber(value).toFixed(2));
const parseMemoryGb = (value: unknown) => {
  if (typeof value === 'string') {
    const match = value.match(/[\d.]+/);
    return match ? toNumber(match[0]) : 0;
  }
  return toNumber(value);
};
const currentServerMemoryMb = computed(() => {
  const memoryGb = parseMemoryGb(server.serverDetail?.ram);
  return memoryGb > 0 ? memoryGb * 1024 : undefined;
});
const currentServerMemoryInterval = computed(() =>
  currentServerMemoryMb.value ? currentServerMemoryMb.value / 4 : undefined,
);

const byteUnits = ['B', 'KB', 'MB', 'GB', 'TB'];
const resolveByteUnit = (values: unknown[], suffix = '') => {
  const maxValue = Math.max(...values.map((value) => Math.abs(toNumber(value))), 0);
  let index = 0;
  let divisor = 1;

  while (maxValue / divisor >= 1024 && index < byteUnits.length - 1) {
    index += 1;
    divisor *= 1024;
  }

  return {
    label: `${byteUnits[index]}${suffix}`,
    divisor,
  };
};
const scaleByUnit = (value: unknown, divisor: number) => Number((toNumber(value) / divisor).toFixed(2));
const formatRequestTime = (value?: string) => (value ? dayjs(value).format('YYYYMMDDHHmmss') : '');
const formatLabelTime = (value?: string) => {
  if (!value) return '';
  const parsed = dayjs(value);
  return parsed.isValid() ? parsed.format('MM-DD HH:mm:ss') : value;
};

const getSeriesTime = <T extends { getTime?: string }>(items: T[]) => items.map((item) => formatLabelTime(item.getTime));
const stateData = computed(() => monitorData.value?.stateData ?? []);
const networkData = computed(() => monitorData.value?.networkData ?? []);
const diskData = computed(() => monitorData.value?.ioData ?? []);

const stateTimeArr = computed(() => getSeriesTime(stateData.value));
const networkTimeArr = computed(() => getSeriesTime(networkData.value));
const diskTimeArr = computed(() => getSeriesTime(diskData.value));

const stateSeries = computed(() => [
  {
    name: 'CPU',
    data: stateData.value.map((item) => toPercent(item.cpuStats)),
    color: '#8e9dff',
    unit: '%',
  },
  {
    name: '分配内存',
    data: stateData.value.map((item) => toNumber(item.memoryAssigned)),
    color: '#26deca',
    unit: 'MB',
    max: currentServerMemoryMb.value,
    interval: currentServerMemoryInterval.value,
  },
]);

const bandwidthUnit = computed(() =>
  resolveByteUnit(
    networkData.value.flatMap((item) => [item.bytesSentPersec, item.bytesReceivedPersec]),
    '/s',
  ),
);

const bandwidthSeries = computed(() => [
  {
    name: '上行',
    data: networkData.value.map((item) => scaleByUnit(item.bytesSentPersec, bandwidthUnit.value.divisor)),
    color: '#8e9dff',
  },
  {
    name: '下行',
    data: networkData.value.map((item) => scaleByUnit(item.bytesReceivedPersec, bandwidthUnit.value.divisor)),
    color: '#26deca',
  },
]);

const diskIoUnit = computed(() =>
  resolveByteUnit(
    diskData.value.flatMap((item) => [item.readBytes, item.writeBytes]),
    '/s',
  ),
);

const diskIoSeries = computed(() => [
  {
    name: '读取',
    data: diskData.value.map((item) => scaleByUnit(item.readBytes, diskIoUnit.value.divisor)),
    color: '#8e9dff',
  },
  {
    name: '写入',
    data: diskData.value.map((item) => scaleByUnit(item.writeBytes, diskIoUnit.value.divisor)),
    color: '#26deca',
  },
]);

const trafficUnit = computed(() =>
  resolveByteUnit(networkData.value.flatMap((item) => [item.trafficOut, item.trafficIn])),
);

const trafficSeries = computed(() => [
  {
    name: '上行',
    data: networkData.value.map((item) => scaleByUnit(item.trafficOut, trafficUnit.value.divisor)),
    color: '#8e9dff',
  },
  {
    name: '下行',
    data: networkData.value.map((item) => scaleByUnit(item.trafficIn, trafficUnit.value.divisor)),
    color: '#26deca',
  },
]);

const hasChartData = computed(
  () => stateData.value.length > 0 || networkData.value.length > 0 || diskData.value.length > 0,
);

const loadMonitorData = async () => {
  const id = route.query.id;
  if (!id) {
    window.$message?.warning('缺少云服务器ID');
    return;
  }

  loading.value = true;
  try {
    const { data: res } = await useApiFetch<ApiResponse<MonitorResult>>('/cloud/server/monitor', {
      method: 'POST',
      body: {
        id,
        dateType: query.dateType,
        minDateTime: formatRequestTime(dateRange.value?.[0]),
        maxDateTime: formatRequestTime(dateRange.value?.[1]),
        sort: query.sort,
      },
    });

    if (res?.code === 200) {
      monitorData.value = res.data ?? null;
    } else {
      monitorData.value = null;
      window.$message?.error(res?.msg || '监控数据加载失败');
    }
  } finally {
    loading.value = false;
  }
};

onMounted(loadMonitorData);
</script>

<style scoped lang="scss">
.rk-monitor {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-height: 480px;
}

.rk-monitor__filter-card {
  border: 1px solid #e8edf3;
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
  padding: 14px 16px 12px;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.04);
}

.rk-monitor__filter-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 12px;
}

.rk-monitor__title {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  color: #0f172a;
}

.rk-monitor__toolbar {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: nowrap;
  width: 100%;
  min-width: 0;
}

.rk-monitor__field {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.rk-monitor__field--range {
  flex: 0 1 460px;
}

.rk-monitor__field-label {
  font-size: 12px;
  font-weight: 500;
  color: #64748b;
  white-space: nowrap;
}

.rk-monitor__select {
  width: 96px;
  flex: 0 0 96px;
}

.rk-monitor__range {
  width: 100%;
  flex: 1 1 auto;
  min-width: 320px;
  max-width: 460px;
}

.rk-monitor__query-btn {
  flex: 0 0 auto;
  align-self: center;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 78px;
  border-radius: 8px;
  font-weight: 600;
}

@media (max-width: 768px) {
  .rk-monitor__toolbar {
    flex-wrap: wrap;
  }

  .rk-monitor__range {
    flex-basis: 100%;
    min-width: 100%;
  }

  .rk-monitor__field,
  .rk-monitor__field--range {
    flex: 1 1 100%;
    align-items: flex-start;
    flex-direction: column;
  }

  .rk-monitor__select {
    width: 100%;
    flex-basis: auto;
  }

  .rk-monitor__filter-head {
    flex-direction: column;
  }
}

.rk-monitor__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;

  @media (min-width: 1024px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.rk-monitor__card {
  border-color: #edf2f7;
  border-radius: 14px;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.035);
}

.rk-monitor__card :deep(.el-card__header) {
  padding: 14px 16px;
  border-bottom-color: #edf2f7;
}

.rk-monitor__card :deep(.el-card__body) {
  padding: 12px 16px 16px;
}

.rk-monitor__card-head {
  display: flex;
  align-items: center;
  gap: 8px;
}

.rk-monitor__card-icon {
  display: inline-flex;
  color: #4f46e5;
  font-size: 18px;
}

.rk-monitor__card-title {
  font-size: 14px;
  font-weight: 600;
  color: #0f172a;
}
</style>
