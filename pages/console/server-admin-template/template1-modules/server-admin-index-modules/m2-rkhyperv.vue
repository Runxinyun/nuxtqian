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
        <el-button
          v-if="monitorAiEnabled"
          type="success"
          size="small"
          class="rk-monitor__ai-btn"
          :loading="aiDiagnosing"
          @click="handleAiDiagnosis"
        >
          <Icon name="mdi:robot-outline" class="text-[14px]" />
          AI诊断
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
        <RkMonitorLineChart :time-arr="networkTimeArr" :series="bandwidthSeries" unit="Mbps" />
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
        <RkMonitorLineChart :time-arr="networkTimeArr" :series="trafficSeries" unit="MB" />
      </el-card>
    </div>

    <el-dialog v-model="aiDiagnosisVisible" width="860px" class="rk-monitor__ai-dialog" destroy-on-close>
      <template #header>
        <div class="rk-monitor__ai-dialog-header">
          <div class="rk-monitor__ai-dialog-icon">
            <Icon name="mdi:chart-line-variant" />
          </div>
          <div>
            <h3>AI资源诊断</h3>
            <p>基于当前服务器资源监控数据生成风险分析和优化建议</p>
          </div>
        </div>
      </template>

      <div v-loading="aiDiagnosing" class="rk-monitor__ai-panel">
        <template v-if="aiDiagnosisResult">
          <div class="rk-monitor__ai-layout">
            <div class="rk-monitor__ai-report">
              <div class="rk-monitor__ai-summary">
                <div class="rk-monitor__ai-summary-head">
                  <div>
                    <span class="rk-monitor__ai-summary-title">诊断摘要</span>
                    <p class="rk-monitor__ai-summary-sub">CPU、内存、网络与磁盘趋势综合评估</p>
                  </div>
                  <el-tag :type="aiLevelMeta.type" effect="light">{{ aiLevelMeta.label }}</el-tag>
                </div>
                <p class="rk-monitor__ai-summary-text">{{ aiDiagnosisResult.summary || '暂无诊断摘要' }}</p>
                <span v-if="aiDiagnosisResult.generatedAt" class="rk-monitor__ai-time">
                  生成时间：{{ aiDiagnosisResult.generatedAt }}
                </span>
              </div>

              <div class="rk-monitor__ai-section">
                <h4>异常点</h4>
                <el-empty v-if="!aiDiagnosisResult.anomalies?.length" description="未发现明显异常" :image-size="80" />
                <ul v-else class="rk-monitor__ai-list">
                  <li v-for="item in aiDiagnosisResult.anomalies" :key="item">{{ item }}</li>
                </ul>
              </div>

              <div class="rk-monitor__ai-section">
                <h4>处理建议</h4>
                <el-empty v-if="!aiDiagnosisResult.suggestions?.length" description="暂无处理建议" :image-size="80" />
                <ul v-else class="rk-monitor__ai-list">
                  <li v-for="item in aiDiagnosisResult.suggestions" :key="item">{{ item }}</li>
                </ul>
              </div>
            </div>

            <div class="rk-monitor__ai-section rk-monitor__ai-chat">
              <h4>继续追问</h4>
              <div class="rk-monitor__ai-chat-messages">
                <div v-if="!aiChatMessages.length" class="rk-monitor__ai-chat-empty">
                  可以继续询问“为什么没有监控数据？”或“CPU 波动是否正常？”
                </div>
                <div
                  v-for="(message, index) in aiChatMessages"
                  :key="`${message.role}-${index}`"
                  class="rk-monitor__ai-chat-message"
                  :class="[`rk-monitor__ai-chat-message--${message.role}`, { 'rk-monitor__ai-chat-message--pending': message.pending }]"
                >
                  <span class="rk-monitor__ai-chat-role">{{ message.role === 'user' ? '我' : 'AI' }}</span>
                  <div>
                    <p>
                      <span v-if="message.pending" class="rk-monitor__ai-chat-typing">
                        <i></i>
                        <i></i>
                        <i></i>
                      </span>
                      <span>{{ message.content }}</span>
                    </p>
                    <span v-if="message.generatedAt">{{ message.generatedAt }}</span>
                  </div>
                </div>
              </div>
              <div class="rk-monitor__ai-chat-input">
                <el-input
                  v-model="aiChatInput"
                  type="textarea"
                  :rows="2"
                  resize="none"
                  maxlength="300"
                  show-word-limit
                  :disabled="aiChatLoading"
                  placeholder="继续向 AI 提问..."
                  @keydown.enter.exact.prevent="handleAiChat"
                />
                <el-button type="primary" :loading="aiChatLoading" @click="handleAiChat">发送</el-button>
              </div>
            </div>
          </div>
        </template>

        <el-empty v-else description="点击 AI诊断 后生成资源分析报告" />
      </div>

      <template #footer>
        <div class="rk-monitor__ai-dialog-footer">
          <el-button @click="aiDiagnosisVisible = false">关闭</el-button>
          <el-button type="primary" :loading="aiDiagnosing" @click="handleAiDiagnosis">重新诊断</el-button>
        </div>
      </template>
    </el-dialog>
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

type MonitorAiDiagnosisResult = {
  level?: 'normal' | 'warning' | 'critical' | string;
  summary?: string;
  anomalies?: string[];
  suggestions?: string[];
  generatedAt?: string;
};

type MonitorAiChatResult = {
  answer?: string;
  generatedAt?: string;
};

type AiChatMessage = {
  role: 'user' | 'assistant';
  content: string;
  generatedAt?: string;
  pending?: boolean;
};

const route = useRoute();
const server = serverStore();

const loading = ref(false);
const aiDiagnosing = ref(false);
const aiDiagnosisVisible = ref(false);
const monitorData = ref<MonitorResult | null>(null);
const aiDiagnosisResult = ref<MonitorAiDiagnosisResult | null>(null);
const aiChatLoading = ref(false);
const aiChatInput = ref('');
const aiChatMessages = ref<AiChatMessage[]>([]);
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
const formatMonitorValue = (value: unknown) => Number(toNumber(value).toFixed(2));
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

const bandwidthSeries = computed(() => [
  {
    name: '上行',
    data: networkData.value.map((item) => formatMonitorValue(item.bytesSentPersec)),
    color: '#8e9dff',
  },
  {
    name: '下行',
    data: networkData.value.map((item) => formatMonitorValue(item.bytesReceivedPersec)),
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

const trafficSeries = computed(() => [
  {
    name: '上行',
    data: networkData.value.map((item) => formatMonitorValue(item.trafficOut)),
    color: '#8e9dff',
  },
  {
    name: '下行',
    data: networkData.value.map((item) => formatMonitorValue(item.trafficIn)),
    color: '#26deca',
  },
]);

const hasChartData = computed(
  () => stateData.value.length > 0 || networkData.value.length > 0 || diskData.value.length > 0,
);
const monitorAiApiUrl = computed(() => useSysBaseConfig('RUNXIN_MONITOR_AI_API_URL') || '/cloud/server/monitor/ai/diagnose');
const monitorAiEnabled = computed(() => useSysBaseConfig('RUNXIN_MONITOR_AI_ENABLED') === '1');
const aiLevelMeta = computed(() => {
  const level = aiDiagnosisResult.value?.level;
  const metaMap: Record<string, { label: string; type: 'success' | 'warning' | 'danger' | 'info' }> = {
    normal: { label: '正常', type: 'success' },
    warning: { label: '警告', type: 'warning' },
    critical: { label: '严重', type: 'danger' },
  };

  return metaMap[String(level || '').toLowerCase()] ?? { label: level || '未知', type: 'info' };
});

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

const handleAiDiagnosis = async () => {
  const id = route.query.id;
  if (!id) {
    window.$message?.warning('缺少云服务器ID');
    return;
  }

  if (!monitorAiApiUrl.value) {
    window.$message?.warning('AI诊断接口未配置');
    return;
  }

  aiDiagnosisVisible.value = true;
  aiDiagnosisResult.value = null;
  aiChatMessages.value = [];
  aiChatInput.value = '';
  aiDiagnosing.value = true;
  try {
    const { data: res } = await useApiFetch<ApiResponse<MonitorAiDiagnosisResult>>(monitorAiApiUrl.value, {
      method: 'POST',
      body: {
        server: {
          id,
          cpu: server.serverDetail?.cpu,
          ram: server.serverDetail?.ram,
          bandwidth: server.serverDetail?.bandwidth,
          status: server.serverDetail?.serverStatus,
          hostName: server.serverDetail?.hostName,
          publicIp: server.serverDetail?.publicIp,
        },
        source: 'resourceMonitor',
        query: {
          dateType: query.dateType,
          minDateTime: formatRequestTime(dateRange.value?.[0]),
          maxDateTime: formatRequestTime(dateRange.value?.[1]),
          sort: query.sort,
        },
        metrics: {
          hasData: hasChartData.value,
          stateData: stateData.value,
          networkData: networkData.value,
          ioData: diskData.value,
        },
      },
    });

    if (res?.code === 200) {
      aiDiagnosisResult.value = res.data ?? null;
    } else {
      window.$message?.error(res?.msg || 'AI诊断失败');
    }
  } finally {
    aiDiagnosing.value = false;
  }
};

const buildMonitorAiContext = () => ({
  source: 'resourceMonitor',
  server: {
    id: route.query.id,
    cpu: server.serverDetail?.cpu,
    ram: server.serverDetail?.ram,
    bandwidth: server.serverDetail?.bandwidth,
    status: server.serverDetail?.serverStatus,
    hostName: server.serverDetail?.hostName,
    publicIp: server.serverDetail?.publicIp,
  },
  query: {
    dateType: query.dateType,
    minDateTime: formatRequestTime(dateRange.value?.[0]),
    maxDateTime: formatRequestTime(dateRange.value?.[1]),
    sort: query.sort,
  },
  metrics: {
    hasData: hasChartData.value,
    stateData: stateData.value,
    networkData: networkData.value,
    ioData: diskData.value,
  },
});

const handleAiChat = async () => {
  const question = aiChatInput.value.trim();
  if (!question) {
    window.$message?.warning('请输入要追问的问题');
    return;
  }

  if (!aiDiagnosisResult.value) {
    window.$message?.warning('请先生成诊断报告');
    return;
  }

  aiChatMessages.value.push({ role: 'user', content: question });
  const pendingMessage: AiChatMessage = { role: 'assistant', content: '正在分析并生成回复...', pending: true };
  aiChatMessages.value.push(pendingMessage);
  aiChatInput.value = '';
  aiChatLoading.value = true;
  try {
    const { data: res } = await useApiFetch<ApiResponse<MonitorAiChatResult>>('/cloud/server/monitor/ai/chat', {
      method: 'POST',
      body: {
        ...buildMonitorAiContext(),
        question,
        diagnosis: aiDiagnosisResult.value,
        messages: aiChatMessages.value,
      },
    });

    if (res?.code === 200) {
      pendingMessage.content = res.data?.answer || '暂无回复内容';
      pendingMessage.generatedAt = res.data?.generatedAt;
      pendingMessage.pending = false;
    } else {
      pendingMessage.content = res?.msg || 'AI回复失败，请稍后重试';
      pendingMessage.pending = false;
      window.$message?.error(res?.msg || 'AI回复失败');
    }
  } finally {
    aiChatLoading.value = false;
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

.rk-monitor__ai-btn {
  flex: 0 0 auto;
  align-self: center;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 86px;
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

:deep(.rk-monitor__ai-dialog) {
  overflow: hidden;
  border-radius: 18px;
}

:deep(.rk-monitor__ai-dialog .el-dialog__header) {
  margin: 0;
  padding: 16px 20px;
  border-bottom: 1px solid #f1f5f9;
  background: linear-gradient(90deg, #eef2ff 0%, #f0f9ff 50%, #ecfdf5 100%);
}

:deep(.rk-monitor__ai-dialog .el-dialog__body) {
  padding: 16px 20px;
}

:deep(.rk-monitor__ai-dialog .el-dialog__footer) {
  padding: 12px 20px;
  border-top: 1px solid #f1f5f9;
}

.rk-monitor__ai-dialog-header {
  display: flex;
  align-items: center;
  gap: 12px;

  h3 {
    margin: 0;
    font-size: 16px;
    font-weight: 700;
    color: #0f172a;
  }

  p {
    margin: 4px 0 0;
    font-size: 12px;
    color: #64748b;
  }
}

.rk-monitor__ai-dialog-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  flex: 0 0 40px;
  border-radius: 14px;
  background: #ffffff;
  color: #4f46e5;
  font-size: 20px;
  box-shadow: 0 6px 16px rgba(79, 70, 229, 0.12);
}

.rk-monitor__ai-dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

.rk-monitor__ai-panel {
  min-height: 300px;
}

.rk-monitor__ai-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 320px;
  gap: 16px;
}

.rk-monitor__ai-report {
  min-width: 0;
}

.rk-monitor__ai-summary {
  border: 1px solid #e0e7ff;
  border-radius: 18px;
  padding: 16px;
  background: linear-gradient(180deg, #ffffff 0%, rgba(238, 242, 255, 0.45) 100%);
  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.04);
}

.rk-monitor__ai-summary-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}

.rk-monitor__ai-summary-title {
  font-size: 14px;
  font-weight: 700;
  color: #0f172a;
}

.rk-monitor__ai-summary-sub {
  margin: 4px 0 0;
  font-size: 12px;
  color: #94a3b8;
}

.rk-monitor__ai-summary-text {
  margin: 0;
  padding: 12px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.82);
  font-size: 13px;
  line-height: 1.7;
  color: #334155;
}

.rk-monitor__ai-time {
  display: inline-block;
  margin-top: 12px;
  padding: 4px 10px;
  border-radius: 999px;
  background: #ffffff;
  font-size: 12px;
  color: #94a3b8;
  box-shadow: inset 0 0 0 1px #f1f5f9;
}

.rk-monitor__ai-section {
  margin-top: 18px;
  padding: 16px;
  border: 1px solid #f1f5f9;
  border-radius: 18px;
  background: #ffffff;
  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.035);

  h4 {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0 0 12px;
    font-size: 14px;
    font-weight: 700;
    color: #0f172a;

    &::before {
      width: 4px;
      height: 14px;
      border-radius: 999px;
      background: #4f46e5;
      content: '';
    }
  }
}

.rk-monitor__ai-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;

  li {
    position: relative;
    padding: 12px 12px 12px 32px;
    border: 1px solid #f1f5f9;
    border-radius: 12px;
    background: rgba(248, 250, 252, 0.82);
    font-size: 13px;
    line-height: 1.6;
    color: #334155;

    &::before {
      position: absolute;
      top: 18px;
      left: 14px;
      width: 8px;
      height: 8px;
      border-radius: 999px;
      background: #4f46e5;
      box-shadow: 0 0 0 4px #e0e7ff;
      content: '';
    }
  }
}

.rk-monitor__ai-chat {
  position: sticky;
  top: 0;
  display: flex;
  flex-direction: column;
  max-height: 560px;
  margin-top: 0;
  background: rgba(248, 250, 252, 0.62);
}

.rk-monitor__ai-chat-messages {
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 8px;
  min-height: 260px;
  overflow-y: auto;
  padding: 12px;
  border: 1px solid #f1f5f9;
  border-radius: 14px;
  background: #ffffff;
}

.rk-monitor__ai-chat-empty {
  padding: 16px 0;
  text-align: center;
  font-size: 12px;
  color: #94a3b8;
}

.rk-monitor__ai-chat-message {
  display: flex;
  gap: 8px;
}

.rk-monitor__ai-chat-message--user {
  justify-content: flex-end;
}

.rk-monitor__ai-chat-message--assistant {
  justify-content: flex-start;
}

.rk-monitor__ai-chat-role {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  flex: 0 0 24px;
  margin-top: 4px;
  border-radius: 999px;
  background: #eef2ff;
  color: #4f46e5;
  font-size: 12px;
  font-weight: 700;
}

.rk-monitor__ai-chat-message--user .rk-monitor__ai-chat-role {
  order: 2;
  background: #ecfdf5;
  color: #059669;
}

.rk-monitor__ai-chat-message > div {
  max-width: 82%;
  padding: 8px 12px;
  border: 1px solid #f1f5f9;
  border-radius: 12px;
  background: #f8fafc;
}

.rk-monitor__ai-chat-message--user > div {
  background: #eef2ff;
}

.rk-monitor__ai-chat-message--pending > div {
  background: #ffffff;
}

.rk-monitor__ai-chat-message p {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  white-space: pre-wrap;
  font-size: 13px;
  line-height: 1.6;
  color: #334155;
}

.rk-monitor__ai-chat-message span:not(.rk-monitor__ai-chat-role) {
  display: inline-block;
  margin-top: 4px;
  font-size: 11px;
  color: #94a3b8;
}

.rk-monitor__ai-chat-input {
  position: relative;
  margin-top: 12px;
  padding: 10px 82px 10px 12px;
  border: 1px solid #dbeafe;
  border-radius: 16px;
  background: #ffffff;
  box-shadow: 0 10px 26px rgba(37, 99, 235, 0.08);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.rk-monitor__ai-chat-input:focus-within {
  border-color: #60a5fa;
  box-shadow: 0 12px 28px rgba(37, 99, 235, 0.14);
}

.rk-monitor__ai-chat-input :deep(.el-textarea__inner) {
  min-height: 44px !important;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  color: #334155;
  font-size: 13px;
  line-height: 1.7;
}

.rk-monitor__ai-chat-input :deep(.el-textarea__inner:focus) {
  box-shadow: none;
}

.rk-monitor__ai-chat-input :deep(.el-input__count) {
  right: 0;
  bottom: -4px;
  background: transparent;
  color: #cbd5e1;
  font-size: 11px;
}

.rk-monitor__ai-chat-input .el-button {
  position: absolute;
  right: 10px;
  bottom: 10px;
  min-width: 58px;
  height: 34px;
  border-radius: 12px;
  font-weight: 600;
}

@media (max-width: 900px) {
  .rk-monitor__ai-layout {
    grid-template-columns: 1fr;
  }

  .rk-monitor__ai-chat {
    position: static;
    max-height: none;
  }
}

.rk-monitor__ai-chat-typing {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.rk-monitor__ai-chat-typing i {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: #4f46e5;
  animation: rk-monitor-ai-typing 1s infinite ease-in-out;
}

.rk-monitor__ai-chat-typing i:nth-child(2) {
  animation-delay: 0.15s;
}

.rk-monitor__ai-chat-typing i:nth-child(3) {
  animation-delay: 0.3s;
}

@keyframes rk-monitor-ai-typing {
  0%,
  80%,
  100% {
    opacity: 0.35;
    transform: translateY(0);
  }

  40% {
    opacity: 1;
    transform: translateY(-3px);
  }
}
</style>
