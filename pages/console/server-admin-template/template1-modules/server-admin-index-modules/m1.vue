<!-- components/ServerOverview.vue -->
<template>
  <div 
    class="server-overview bg-white rounded-lg border border-gray-200"
    v-loading="loading"
    element-loading-text="加载服务器概览中..."
    element-loading-background="rgba(255, 255, 255, 0.9)"
  >
    <!-- 头部：状态 + 按钮 -->
    <div class="px-5 py-4 border-b border-gray-100">
      <!-- 操作按钮 -->
      <div class="flex flex-wrap gap-2">
        <button
          v-for="(action, index) in buttonStatuses"
          :key="index"
          :disabled="action.disabled"
          @click="handleActionClick(action)"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-200 border"
          :class="{
            // 启用状态 - 统一淡蓝色风格
            'bg-primary-50 border-primary-300 text-primary-600 hover:bg-primary-100 hover:border-primary-400': !action.disabled,
            // 禁用状态
            'bg-gray-50 border-gray-100 text-gray-400 cursor-not-allowed': action.disabled
          }"
        >
          <Icon :name="action.icon" class="text-sm" />
          <span>{{ action.label }}</span>
        </button>
        <button
          v-if="serverAiEnabled"
          type="button"
          :disabled="aiDiagnosing || !server.serverDetail"
          @click="handleAiDiagnosis"
          class="overview-ai-btn"
          :class="{ 'cursor-not-allowed opacity-60': aiDiagnosing || !server.serverDetail }"
        >
          <Icon name="mdi:robot-outline" class="text-sm" />
          <span>{{ aiDiagnosing ? '诊断中' : 'AI诊断' }}</span>
        </button>
      </div>
    </div>

    <div class="overview-body">
      <div class="overview-dashboard">
        <div class="overview-status-grid">
          <section v-for="item in statusCards" :key="item.title" class="overview-status-card">
            <div class="overview-status-card__head">
              <span class="overview-status-card__icon" :class="item.iconClass">
                <Icon :name="item.icon" />
              </span>
              <span class="overview-status-card__title">{{ item.title }}</span>
            </div>
            <div class="overview-status-card__value" :style="{ color: item.color }">{{ item.value }}</div>
            <div class="overview-status-card__desc">{{ item.desc }}</div>
          </section>
        </div>

        <div class="overview-dashboard-grid">
          <div class="overview-dashboard-col">
            <section class="overview-card">
              <header class="overview-card__head">
                <Icon name="mdi:information-outline" />
                <span>{{ $t('server_main.basic_info') }}</span>
              </header>
              <div class="overview-list">
                <div v-for="(item, index) in basicInfo" :key="index" class="overview-row">
                  <span class="overview-row__label">{{ item.label }}</span>
                  <div class="overview-row__value">
                    <template v-if="item.kind === 'os'">
                      <Icon v-if="osDetailIcon" :name="osDetailIcon" class="text-[16px] text-slate-500" />
                      <span>{{ item.value }}</span>
                    </template>
                    <span v-else>{{ item.value }}</span>
                  </div>
                </div>
              </div>
            </section>

            <section class="overview-card">
              <header class="overview-card__head">
                <Icon name="mdi:calendar-clock-outline" />
                <span>{{ $t('server_main.other_info') }}</span>
              </header>
              <div class="overview-list">
                <div v-for="(item, index) in otherInfo" :key="index" class="overview-row">
                  <span class="overview-row__label">{{ item.label }}</span>
                  <span class="overview-row__value">{{ item.value }}</span>
                </div>
              </div>
            </section>

            <section class="overview-card">
              <header class="overview-card__head">
                <Icon name="mdi:ip-network-outline" />
                <span>IP 信息</span>
              </header>
              <div v-loading="ipPreviewLoading" class="overview-ip-grid">
                <div class="overview-ip-box">
                  <div class="overview-ip-box__head">
                    <span>公网 IP</span>
                    <div class="overview-ip-box__actions">
                      <span class="overview-ip-box__count">{{ publicIpTotal }}</span>
                      <button v-if="publicIpTotal > 1" type="button" @click="openIpDialog('PUBLIC')">查看更多</button>
                    </div>
                  </div>
                  <div class="overview-ip-box__value">
                    <span>{{ publicIpPreview?.ip || server.serverDetail?.publicIp || '暂无数据' }}</span>
                    <button
                      v-if="publicIpPreview?.ip || server.serverDetail?.publicIp"
                      type="button"
                      @click="copyToClipboard(publicIpPreview?.ip || server.serverDetail?.publicIp)"
                      class="overview-copy-btn"
                      title="复制"
                    >
                      <Icon name="mdi:content-copy" class="text-sm" />
                    </button>
                  </div>
                </div>
                <div class="overview-ip-box">
                  <div class="overview-ip-box__head">
                    <span>内网 IP</span>
                    <div class="overview-ip-box__actions">
                      <span class="overview-ip-box__count">{{ privateIpTotal }}</span>
                      <button v-if="privateIpTotal > 1" type="button" @click="openIpDialog('PRIVATE')">查看更多</button>
                    </div>
                  </div>
                  <div class="overview-ip-box__value">
                    <span>{{ privateIpPreview?.ip || '暂无数据' }}</span>
                    <button
                      v-if="privateIpPreview?.ip"
                      type="button"
                      @click="copyToClipboard(privateIpPreview.ip)"
                      class="overview-copy-btn"
                      title="复制"
                    >
                      <Icon name="mdi:content-copy" class="text-sm" />
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <section class="overview-card overview-config-card">
            <header class="overview-card__head">
              <Icon name="mdi:cog-outline" />
              <span>{{ $t('server_main.config_info') }}</span>
            </header>
            <div class="overview-config-section">
              <div class="overview-section-title">{{ $t('server_main.spec_section') }}</div>
              <div class="overview-list">
                <div v-for="(item, index) in configSpecInfo" :key="'s' + index" class="overview-row">
                  <span class="overview-row__label">{{ item.label }}</span>
                  <span class="overview-row__value">{{ item.value }}</span>
                </div>
              </div>
            </div>
            <div class="overview-config-section">
              <div class="overview-section-title">{{ $t('server_main.remote_section') }}</div>
              <div class="overview-list">
                <div v-for="(item, index) in configRemoteInfo" :key="'r' + index" class="overview-row">
                  <span class="overview-row__label">{{ item.label }}</span>
                  <div class="overview-row__value overview-row__value--copy">
                    <span>{{ item.value }}</span>
                    <button
                      v-if="isCopyableConfigLabel(item.label)"
                      type="button"
                      @click="copyToClipboard(item.value)"
                      class="overview-copy-btn"
                      title="复制"
                    >
                      <Icon name="mdi:content-copy" class="text-sm" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>

    <el-dialog v-model="ipDialogVisible" :title="ipDialogTitle" width="760px" destroy-on-close>
      <el-table v-loading="ipDialogLoading" :data="ipDialogData" style="width: 100%">
        <el-table-column prop="id" label="ID" min-width="160" />
        <el-table-column prop="ip" label="IP" min-width="150">
          <template #default="{ row }">
            <div class="flex items-center gap-2">
              <span class="font-mono text-slate-700">{{ row.ip }}</span>
              <el-tag v-if="row.isMain === 1" size="small" type="primary" effect="light">主IP</el-tag>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="mask" label="子网掩码" min-width="140" />
        <el-table-column prop="gateway" label="网关" min-width="140" />
      </el-table>
      <div class="mt-4 flex justify-end">
        <el-pagination
          v-model:current-page="ipDialogPager.current"
          v-model:page-size="ipDialogPager.size"
          :page-sizes="[6, 12, 24, 36]"
          layout="total, sizes, prev, pager, next"
          :total="ipDialogTotal"
          background
          @size-change="handleIpDialogSizeChange"
          @current-change="handleIpDialogCurrentChange"
        />
      </div>
    </el-dialog>

    <el-dialog v-model="aiDiagnosisVisible" width="860px" class="overview-ai-dialog" destroy-on-close>
      <template #header>
        <div class="overview-ai-dialog__header">
          <div class="overview-ai-dialog__icon">
            <Icon name="mdi:robot-outline" />
          </div>
          <div>
            <h3>AI服务器诊断</h3>
            <p>基于当前服务器详情生成风险分析和处理建议</p>
          </div>
        </div>
      </template>

      <div v-loading="aiDiagnosing" class="overview-ai-panel">
        <template v-if="aiDiagnosisResult">
          <div class="overview-ai-layout">
            <div class="overview-ai-report">
              <div class="overview-ai-summary">
                <div class="overview-ai-summary__head">
                  <div>
                    <span class="overview-ai-summary__title">诊断摘要</span>
                    <p class="overview-ai-summary__sub">当前服务器状态与配置综合评估</p>
                  </div>
                  <el-tag :type="aiLevelMeta.type" effect="light">{{ aiLevelMeta.label }}</el-tag>
                </div>
                <p class="overview-ai-summary__text">{{ aiDiagnosisResult.summary || '暂无诊断摘要' }}</p>
                <span v-if="aiDiagnosisResult.generatedAt" class="overview-ai-time">
                  生成时间：{{ aiDiagnosisResult.generatedAt }}
                </span>
              </div>

              <div class="overview-ai-section">
                <h4>异常点</h4>
                <el-empty v-if="!aiDiagnosisResult.anomalies?.length" description="未发现明显异常" :image-size="80" />
                <ul v-else class="overview-ai-list">
                  <li v-for="item in aiDiagnosisResult.anomalies" :key="item">{{ item }}</li>
                </ul>
              </div>

              <div class="overview-ai-section">
                <h4>处理建议</h4>
                <el-empty v-if="!aiDiagnosisResult.suggestions?.length" description="暂无处理建议" :image-size="80" />
                <ul v-else class="overview-ai-list">
                  <li v-for="item in aiDiagnosisResult.suggestions" :key="item">{{ item }}</li>
                </ul>
              </div>
            </div>

            <div class="overview-ai-section overview-ai-chat">
              <h4>继续追问</h4>
              <div class="overview-ai-chat__messages">
                <div v-if="!aiChatMessages.length" class="overview-ai-chat__empty">
                  可以继续询问“这台服务器适合跑什么业务？”或“现在需要处理什么？”
                </div>
                <div
                  v-for="(message, index) in aiChatMessages"
                  :key="`${message.role}-${index}`"
                  class="overview-ai-chat__message"
                  :class="[`overview-ai-chat__message--${message.role}`, { 'overview-ai-chat__message--pending': message.pending }]"
                >
                  <span class="overview-ai-chat__role">{{ message.role === 'user' ? '我' : 'AI' }}</span>
                  <div>
                    <p>
                      <span v-if="message.pending" class="overview-ai-chat__typing">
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
              <div class="overview-ai-chat__input">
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

        <el-empty v-else description="点击 AI诊断 后生成服务器分析报告" />
      </div>

      <template #footer>
        <div class="overview-ai-dialog__footer">
          <el-button @click="aiDiagnosisVisible = false">关闭</el-button>
          <el-button type="primary" :loading="aiDiagnosing" @click="handleAiDiagnosis">重新诊断</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, getCurrentInstance, watch, reactive } from 'vue';
import { useClipboard } from '@vueuse/core';
import { serverStore } from '@/store/modules/server/index';
import { useDateFormat } from '@vueuse/core';
import { resolveOsClassIcon } from '@/composables/osTypeIcon';
const { t } = useI18n();

type ApiResponse<T> = {
  code?: number;
  msg?: string;
  data?: T;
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

type IpType = 'PUBLIC' | 'PRIVATE';

type IpRecord = {
  id?: string | number;
  ip?: string;
  mask?: string;
  gateway?: string;
  isMain?: number;
};

function isCopyableConfigLabel(label: string) {
  return (
    label === '远程地址' ||
    label === t('server_main.remote_address') ||
    label === t('server_main.remote_port') ||
    label === t('server_main.remote_username') ||
    label === t('server_main.remote_password')
  );
}

const { appContext } = getCurrentInstance()!;

const server = serverStore();
const router = useRouter();
const route = useRoute();

const osDetailIcon = computed(() =>
  resolveOsClassIcon(String(server.serverDetail?.systemClass || server.serverDetail?.systemName || ''))
);

const loading = ref(false);
const aiDiagnosing = ref(false);
const aiDiagnosisVisible = ref(false);
const aiDiagnosisResult = ref<MonitorAiDiagnosisResult | null>(null);
const aiChatLoading = ref(false);
const aiChatInput = ref('');
const aiChatMessages = ref<AiChatMessage[]>([]);
const publicIpPreview = ref<IpRecord | null>(null);
const privateIpPreview = ref<IpRecord | null>(null);
const publicIpTotal = ref(0);
const privateIpTotal = ref(0);
const ipPreviewLoading = ref(false);
const ipDialogVisible = ref(false);
const ipDialogLoading = ref(false);
const ipDialogType = ref<IpType>('PUBLIC');
const ipDialogData = ref<IpRecord[]>([]);
const ipDialogTotal = ref(0);
const ipDialogPager = reactive({
  current: 1,
  size: 6,
});

const normalizeIpRecord = (item: any): IpRecord => ({
  id: item?.id || '暂无数据',
  ip: item?.ip || '',
  mask: item?.mask || '暂无数据',
  gateway: item?.gateway || '暂无数据',
  isMain: Number(item?.isMain),
});

const fetchIpPage = async (type: IpType, current = 1, size = 1) => {
  if (!route.query.id) return { records: [] as IpRecord[], total: 0 };

  const { data: res } = await useApiFetch('/server/ip/page', {
    params: {
      current,
      size,
      serverId: route.query.id,
      type,
    },
  });

  if (res?.code !== 200) return { records: [] as IpRecord[], total: 0 };
  return {
    records: (res.data?.records || []).map(normalizeIpRecord),
    total: Number(res.data?.total || 0),
  };
};

const loadIpPreviews = async () => {
  if (!route.query.id) return;
  ipPreviewLoading.value = true;
  try {
    const [publicResult, privateResult] = await Promise.all([
      fetchIpPage('PUBLIC', 1, 1),
      fetchIpPage('PRIVATE', 1, 1),
    ]);
    publicIpPreview.value = publicResult.records[0] || null;
    publicIpTotal.value = publicResult.total;
    privateIpPreview.value = privateResult.records[0] || null;
    privateIpTotal.value = privateResult.total;
  } finally {
    ipPreviewLoading.value = false;
  }
};

const ipDialogTitle = computed(() => (ipDialogType.value === 'PUBLIC' ? '公网 IP 列表' : '内网 IP 列表'));

const loadIpDialogPage = async () => {
  ipDialogLoading.value = true;
  try {
    const result = await fetchIpPage(ipDialogType.value, ipDialogPager.current, ipDialogPager.size);
    ipDialogData.value = result.records;
    ipDialogTotal.value = result.total;
  } finally {
    ipDialogLoading.value = false;
  }
};

const openIpDialog = async (type: IpType) => {
  ipDialogType.value = type;
  ipDialogPager.current = 1;
  ipDialogVisible.value = true;
  await loadIpDialogPage();
};

const handleIpDialogSizeChange = (size: number) => {
  ipDialogPager.size = size;
  ipDialogPager.current = 1;
  loadIpDialogPage();
};

const handleIpDialogCurrentChange = (current: number) => {
  ipDialogPager.current = current;
  loadIpDialogPage();
};

// 服务器状态
const serverStatusData = computed(() => {
  const status = server.serverDetail?.serverStatus;

  const statusMap: Record<string, { label: string; icon: string; color: string; colorHex: string }> = {
    CREATING: {
      label: '创建中',
      icon: 'mdi:progress-wrench',
      color: 'text-amber-500',
      colorHex: '#FFA500',
    },
    STARTING: {
      label: '启动中',
      icon: 'mdi:play-circle-outline',
      color: 'text-sky-500',
      colorHex: '#17a2b8',
    },
    RUNNING: {
      label: '运行中',
      icon: 'mdi:server',
      color: 'text-green-600',
      colorHex: '#1AC45D',
    },
    STOPPING: {
      label: '关机中',
      icon: 'mdi:progress-close',
      color: 'text-orange-500',
      colorHex: '#FF7043',
    },
    STOP: {
      label: '关机',
      icon: 'mdi:power',
      color: 'text-red-400',
      colorHex: '#dc3545',
    },
    LOCKING: {
      label: '锁定中',
      icon: 'mdi:lock-clock',
      color: 'text-gray-400',
      colorHex: '#6c757d',
    },
    LOCKED: {
      label: '锁定',
      icon: 'mdi:lock',
      color: 'text-gray-500',
      colorHex: '#6c757d',
    },
    UNLOCKING: {
      label: '解锁中',
      icon: 'mdi:lock-open-variant-outline',
      color: 'text-gray-400',
      colorHex: '#6c757d',
    },
    UNLOCK: {
      label: '解锁',
      icon: 'mdi:lock-open-variant',
      color: 'text-emerald-500',
      colorHex: '#10b981',
    },
    REINSTALLING: {
      label: '系统重装中',
      icon: 'mdi:desktop-classic',
      color: 'text-yellow-400',
      colorHex: '#FFC107',
    },
    REBUILDING: {
      label: '重建中',
      icon: 'tabler-refresh-dot',
      color: 'text-blue-500',
      colorHex: '#3b82f6',
    },
    DELETING: {
      label: '删除中',
      icon: 'mdi:delete',
      color: 'text-red-500',
      colorHex: '#ef4444',
    },
    UPGRADE: {
      label: '升级中',
      icon: 'mdi:progress-wrench',
      color: 'text-amber-400',
      colorHex: '#fbbf24',
    },
    REBOOTING: {
      label: '重启中',
      icon: 'mdi:restart',
      color: 'text-purple-500',
      colorHex: '#a855f7',
    },
    POWERING: {
      label: '断电中',
      icon: 'mdi:flash-alert',
      color: 'text-orange-500',
      colorHex: '#f97316',
    },
    POWER: {
      label: '断电',
      icon: 'mdi:flash-off',
      color: 'text-gray-700',
      colorHex: '#374151',
    },
    DISCONNECTING: {
      label: '断网中',
      icon: 'mdi:lan-disconnect',
      color: 'text-red-500',
      colorHex: '#ef4444',
    },
    DISCONNECT: {
      label: '断网',
      icon: 'mdi:lan-disconnect',
      color: 'text-red-600',
      colorHex: '#dc2626',
    },
    CONNECTING: {
      label: '断网恢复中',
      icon: 'mdi:lan-connect',
      color: 'text-emerald-500',
      colorHex: '#10b981',
    },
    CONNECT: {
      label: '断网恢复',
      icon: 'mdi:lan-check',
      color: 'text-sky-500',
      colorHex: '#0ea5e9',
    },
    UNKNOWN: {
      label: '未知状态',
      icon: 'mdi:help-circle-outline',
      color: 'text-gray-400',
      colorHex: '#9ca3af',
    },
    DEFAULT: {
      label: '异常',
      icon: 'mdi:alert-circle',
      color: 'text-red-600',
      colorHex: '#dc2626',
    },
  };

  return (
    statusMap[status as string] ?? {
      label: '异常',
      icon: 'tabler:alert-circle',
      color: 'text-red-600',
      colorHex: '#dc2626',
    }
  );
});

const businessStatusDisplay = computed(() => {
  const bs = server.serverDetail?.businessStatus;
  if (bs === 1) return { label: '正常', colorHex: '#16a34a' };
  if (bs === -1) return { label: '过期', colorHex: '#d97706' };
  if (bs === -2) return { label: '删除', colorHex: '#dc2626' };
  return { label: '未知状态', colorHex: '#6b7280' };
});

const statusCards = computed(() => [
  {
    title: '实例状态',
    value: serverStatusData.value?.label || '暂无数据',
    desc: server.serverDetail?.hostName || '当前云服务器',
    icon: serverStatusData.value?.icon || 'mdi:server',
    iconClass: 'bg-emerald-50 text-emerald-600',
    color: serverStatusData.value?.colorHex || '#64748b',
  },
  {
    title: '业务状态',
    value: businessStatusDisplay.value.label,
    desc: '服务交付与续费状态',
    icon: 'mdi:check-decagram-outline',
    iconClass: 'bg-blue-50 text-blue-600',
    color: businessStatusDisplay.value.colorHex,
  },
  {
    title: '资源配置',
    value: `${server.serverDetail?.cpu || 0} H / ${server.serverDetail?.ram || 0} G`,
    desc: `公网带宽 ${server.serverDetail?.bandwidth || 0} M`,
    icon: 'mdi:memory',
    iconClass: 'bg-violet-50 text-violet-600',
    color: '#334155',
  },
  {
    title: '到期时间',
    value: server.serverDetail?.endTime ? useDateFormat(server.serverDetail.endTime, 'YYYY-MM-DD HH:mm:ss').value : '暂无数据',
    desc: server.serverDetail?.renewPrice ? `续费价 ${server.serverDetail.renewPrice.toFixed(2)}${useSysBaseConfig('PAYMENT_AMOUNT_UNIT') ? ' ' + useSysBaseConfig('PAYMENT_AMOUNT_UNIT') : ''}` : '暂无续费价格',
    icon: 'mdi:calendar-clock-outline',
    iconClass: 'bg-rose-50 text-rose-600',
    color: '#334155',
  },
]);
const serverAiApiUrl = computed(() => useSysBaseConfig('RUNXIN_MONITOR_AI_API_URL') || '/cloud/server/monitor/ai/diagnose');
const serverAiEnabled = computed(() => useSysBaseConfig('RUNXIN_MONITOR_AI_ENABLED') === '1');
const aiLevelMeta = computed(() => {
  const level = aiDiagnosisResult.value?.level;
  const metaMap: Record<string, { label: string; type: 'success' | 'warning' | 'danger' | 'info' }> = {
    normal: { label: '正常', type: 'success' },
    warning: { label: '警告', type: 'warning' },
    critical: { label: '严重', type: 'danger' },
  };

  return metaMap[String(level || '').toLowerCase()] ?? { label: level || '未知', type: 'info' };
});

// 操作按钮
const actions: any = ref([
  { label: '开机', icon: 'mdi:power', type: 'default', color: '#1e40af' },
  { label: '关机', icon: 'mdi:power-off', type: 'default', color: '#1e40af' },
  { label: '重启', icon: 'mdi:restart', type: 'default', color: '#1e40af' },
  { label: '断开电源', icon: 'mdi:power-plug-off', type: 'default', color: '#1e40af' },
  { label: '重设密码', icon: 'mdi:lock-reset', type: 'default', color: '#1e40af' },
  { label: 'VNC连接', icon: 'mdi:monitor', type: 'default', color: '#1e40af' },
  { label: '重装系统', icon: 'mdi:reload', type: 'default', color: '#1e40af' },
  { label: '同步', icon: 'mdi:sync', type: 'default', color: '#1e40af' },
  { label: '续费', icon: 'mdi:currency-usd', type: 'default', color: '#1e40af' },
  { label: '升级', icon: 'mdi:arrow-up-bold', type: 'default', color: '#1e40af' },
  { label: 'PUSH过户', icon: 'mdi-transfer', type: 'default', color: '#1e40af' },
]);

// 详情操作按钮：业务状态 + 运行状态共同决定可用操作
const stateRules: Record<string, Record<string, string[]>> = {
  正常: {
    创建中: ['同步'],
    启动中: ['同步'],
    运行中: ['开机', '关机', '重启', '断开电源', '重设密码', 'VNC连接', '重装系统', '同步', '续费', '升级', 'PUSH过户'],
    关机中: ['同步'],
    关机: ['开机', '重设密码', '重装系统', '同步', '续费', '升级'],
    系统重装中: ['同步'],
    重建中: ['同步'],
    升级中: ['同步'],
    锁定中: [],
    锁定: [],
    解锁中: ['同步'],
    解锁: ['同步'],
    删除中: ['同步'],
    重启中: ['同步'],
    断电中: ['同步'],
    断电: ['开机', '重设密码', '重装系统', '同步', '续费', '升级'],
    断网中: ['同步'],
    断网: ['同步'],
    断网恢复中: ['同步'],
    断网恢复: ['同步'],
    未知状态: [],
  },
  过期: {
    关机: ['续费', '同步'],
  },
};
const EXPIRED_FALLBACK = ['续费', '同步'];

function getEnabledButtons(businessStatus: string, runStatus: string) {
  const rules = stateRules[businessStatus];
  if (!rules) return [];
  if (rules[runStatus] !== undefined) return rules[runStatus];
  if (businessStatus === '过期') return EXPIRED_FALLBACK;
  return [];
}

function computeButtonStatus(businessStatus: string, runStatus: string) {
  const enabledButtons = getEnabledButtons(businessStatus, runStatus);
  return actions.value.map((btn: any) => ({
    ...btn,
    disabled: !enabledButtons.includes(btn.label),
  }));
}

// 计算按钮状态
const buttonStatuses: any = computed(() => {
  let str = '';
  if (server.serverDetail) {
    if (server.serverDetail?.businessStatus === 1) {
      str = '正常';
    } else if (server.serverDetail.businessStatus === -1) {
      str = '过期';
    } else if (server.serverDetail.businessStatus === -2) {
      str = '删除';
    }
    return computeButtonStatus(str, serverStatusData.value?.label || '');
  }
  return actions.value.map((btn: any) => ({ ...btn, disabled: true }));
});

const handleActionClick = (action: any) => {
  if (action.disabled) return;
  const enabledButtons = getEnabledButtons(
    businessStatusDisplay.value.label,
    serverStatusData.value?.label || '',
  );
  if (!enabledButtons.includes(action.label)) return;
  server.btnClick(action.label, route.query.id, appContext);
};

const buildSafeServerDetail = () => {
  const detail = { ...(server.serverDetail || {}) } as Record<string, any>;
  delete detail.systemPassword;
  delete detail.password;
  return detail;
};
const isPasswordInfo = (label: string) => label === '远程密码' || label === t('server_main.remote_password');

const handleAiDiagnosis = async () => {
  if (!server.serverDetail) {
    window.$message?.warning('暂无可诊断的服务器详情');
    return;
  }

  if (!serverAiApiUrl.value) {
    window.$message?.warning('AI诊断接口未配置');
    return;
  }

  aiDiagnosisVisible.value = true;
  aiDiagnosisResult.value = null;
  aiChatMessages.value = [];
  aiChatInput.value = '';
  aiDiagnosing.value = true;
  try {
    const { data: res } = await useApiFetch<ApiResponse<MonitorAiDiagnosisResult>>(serverAiApiUrl.value, {
      method: 'POST',
      body: {
        source: 'serverOverview',
        server: buildSafeServerDetail(),
        overview: {
          businessStatus: businessStatusDisplay.value.label,
          serverStatus: serverStatusData.value?.label,
          basicInfo: basicInfo.value,
          configSpecInfo: configSpecInfo.value,
          configRemoteInfo: configRemoteInfo.value.filter((item) => !isPasswordInfo(item.label)),
          otherInfo: otherInfo.value,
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
        source: 'serverOverview',
        question,
        server: buildSafeServerDetail(),
        diagnosis: aiDiagnosisResult.value,
        messages: aiChatMessages.value,
        overview: {
          businessStatus: businessStatusDisplay.value.label,
          serverStatus: serverStatusData.value?.label,
          basicInfo: basicInfo.value,
          configSpecInfo: configSpecInfo.value,
          configRemoteInfo: configRemoteInfo.value.filter((item) => !isPasswordInfo(item.label)),
          otherInfo: otherInfo.value,
        },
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

const lockReasonText = computed(() => {
  if (server.serverDetail?.serverStatus !== 'LOCKED') return '';
  return server.serverDetail?.lockReason || '暂无锁定原因';
});

// 基本信息
const basicInfo = computed(() => {
  if (server.serverDetail) {
    const zone = server.serverDetail?.areaName || '暂无数据';
    const line = server.serverDetail?.lineName || '暂无数据';
    return [
      {
        label: t('server_main.hostname'),
        value: server.serverDetail?.hostName || '暂无数据',
      },
      {
        kind: 'zoneLine' as const,
        label: t('server_list.cloud_line_name'),
        value: `${zone} / ${line}`,
      },
      {
        kind: 'os' as const,
        label: t('server_main.operating_system'),
        value: server.serverDetail?.systemName || '暂无数据',
      },
      ...(lockReasonText.value
        ? [
            {
              label: '锁定原因',
              value: lockReasonText.value,
            },
          ]
        : []),
    ];
  }
  return [];
});

// 配置信息：规格与远程拆栏，避免单栏过长
const configSpecInfo = computed(() => {
  if (!server.serverDetail) return [];
  return [
    {
      label: t('server_main.core_count'),
      value: server.serverDetail?.cpu ? `${server.serverDetail?.cpu} H` : '暂无数据',
    },
    {
      label: t('server_main.actual_memory'),
      value: server.serverDetail?.ram ? `${server.serverDetail?.ram} G` : '暂无数据',
    },
    {
      label: t('server_main.actual_bandwidth'),
      value: server.serverDetail?.bandwidth ? `${server.serverDetail?.bandwidth} M` : '暂无数据',
    },
    {
      label: t('server_main.data_disk'),
      value: Array.isArray(server.serverDetail?.dataDisks) ? `${server.serverDetail?.dataDisks[0]} GB` : '暂无数据',
    },
    {
      label: '系统盘',
      value: server.serverDetail.systemDisk ? `${server.serverDetail.systemDisk} GB` : '暂无数据',
    },
    {
      label: t('server_main.defense_peak'),
      value: `${server.serverDetail?.defense} GB`,
    },
    {
      label: '弹性IP数量',
      value: server.serverDetail?.ipNum ? `${server.serverDetail?.ipNum} 个` : '暂无数据',
    },
  ];
});

const configRemoteInfo = computed(() => {
  if (!server.serverDetail) return [];
  return [
    {
      label: t('server_main.remote_address'),
      value: publicIpPreview.value?.ip || server.serverDetail?.publicIp || '暂无数据',
    },
    { label: t('server_main.remote_port'), value: server.serverDetail?.port || '暂无数据' },
    {
      label: t('server_main.remote_username'),
      value: server.serverDetail?.systemUserName || '暂无数据',
    },
    {
      label: t('server_main.remote_password'),
      value: server.serverDetail?.systemPassword || '暂无数据',
    },
    {
      label: t('server_main.sync_physical_machine_time'),
      value: server.serverDetail?.syncTimeFlag === 1 ? '是' : '否',
    },
  ];
});

// 其他信息
const otherInfo = computed(() => {
  if (server.serverDetail) {
    return [
      {
        label: t('server_main.activation_date'),
        value: server.serverDetail?.buyTime
          ? useDateFormat(server.serverDetail?.buyTime, 'YYYY-MM-DD HH:mm:ss').value
          : '暂无数据',
      },
      {
        label: t('server_main.expiration_date'),
        value: server.serverDetail?.endTime
          ? useDateFormat(server.serverDetail?.endTime, 'YYYY-MM-DD HH:mm:ss').value
          : '暂无数据',
      },
      {
        label: t('server_main.member_id'),
        value: server.serverDetail?.memberNo || '暂无数据',
      },
      {
        label: t('server_main.renewal_price'),
        value: server.serverDetail?.renewPrice ? `${server.serverDetail?.renewPrice.toFixed(2)}${useSysBaseConfig('PAYMENT_AMOUNT_UNIT') ? ' ' + useSysBaseConfig('PAYMENT_AMOUNT_UNIT') : ''}` : '暂无数据',
      },
    ];
  }
  return [];
});
// 使用 useClipboard 实现复制
const { copy, copied } = useClipboard();

// 复制方法
const copyToClipboard = async (value: any) => {
  await copy(value);
  if (copied.value) {
    window.$message.success('复制成功');
  }
};

// 监听 serverDetail 变化，控制 loading 状态
watch(
  () => server.serverDetail,
  (newVal) => {
    if (newVal !== null) {
      loading.value = false;
    }
  },
  { immediate: true }
);

watch(
  () => route.query.id,
  () => {
    loadIpPreviews();
  },
  { immediate: true }
);

// 操作按钮点击事件
const handleAction = (action: any) => {
  ElMessage.success(`执行操作: ${action}`);
};
</script>

<style scoped>
.server-overview {
  @apply overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm;
}

.overview-body {
  @apply bg-slate-50/40;
}

.overview-dashboard {
  @apply space-y-4 p-3 sm:p-4 xl:p-5;
}

.overview-status-grid {
  @apply grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4;
}

.overview-status-card {
  @apply rounded-xl border border-slate-100 bg-white p-4 shadow-sm;
}

.overview-status-card__head {
  @apply mb-3 flex items-center gap-2;
}

.overview-status-card__icon {
  @apply flex h-8 w-8 items-center justify-center rounded-lg text-lg;
}

.overview-status-card__title {
  @apply text-xs font-semibold text-slate-500;
}

.overview-status-card__value {
  @apply text-base font-bold text-slate-800;
}

.overview-status-card__desc {
  @apply mt-1 text-xs text-slate-400;
}

.overview-dashboard-grid {
  @apply grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.45fr)];
}

.overview-dashboard-col {
  @apply flex min-w-0 flex-col gap-4;
}

.overview-card {
  @apply min-w-0 overflow-hidden rounded-xl border border-slate-100 bg-white p-4 shadow-sm;
}

.overview-config-card {
  @apply min-h-full;
}

.overview-card__head {
  @apply mb-3 flex items-center gap-2 border-b border-slate-100 pb-3 text-sm font-bold text-slate-800;
}

.overview-card__head svg,
.overview-card__head :deep(svg) {
  @apply text-primary-500;
}

.overview-list {
  @apply overflow-hidden rounded-lg border border-slate-100;
}

.overview-row {
  @apply flex min-h-[42px] items-center justify-between gap-3 border-b border-slate-100 px-3 py-2 text-sm last:border-b-0 hover:bg-slate-50/70;
}

.overview-row__label {
  @apply shrink-0 text-xs text-slate-500 sm:min-w-[7.5rem];
}

.overview-row__value {
  @apply flex min-w-0 items-center justify-end gap-1.5 overflow-x-auto whitespace-nowrap text-right text-xs font-medium text-slate-700;
}

.overview-row__value--copy {
  @apply font-mono;
}

.overview-config-section + .overview-config-section {
  @apply mt-4;
}

.overview-section-title {
  @apply mb-2 text-xs font-semibold text-slate-500;
}

.overview-ip-grid {
  @apply grid grid-cols-1 gap-3 sm:grid-cols-2;
}

.overview-ip-box {
  @apply rounded-xl border border-slate-100 bg-slate-50/60 p-3;
}

.overview-ip-box__head {
  @apply mb-2 flex items-center justify-between gap-2 text-xs font-semibold text-slate-500;
}

.overview-ip-box__actions {
  @apply flex items-center gap-2;
}

.overview-ip-box__count {
  @apply inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary-50 px-1.5 text-xs font-bold text-primary-600;
}

.overview-ip-box__head button {
  @apply rounded-md px-2 py-1 text-xs font-medium text-primary-600 hover:bg-primary-50;
}

.overview-ip-box__value {
  @apply flex items-center justify-between gap-2 rounded-lg bg-white px-3 py-2 font-mono text-xs text-slate-700 ring-1 ring-slate-100;
}

.overview-panel {
  @apply rounded-xl border border-gray-200 bg-white p-3 sm:p-4;
}

.overview-panel__head {
  @apply mb-3 flex items-center gap-2 border-b border-gray-100 pb-3;
}

.overview-panel__head-icon {
  @apply shrink-0 text-lg text-primary-500;
}

.overview-panel__title {
  @apply text-sm font-semibold tracking-tight text-gray-800;
}

/* 表格式内容区 */
.overview-sheet {
  @apply overflow-hidden rounded-lg border border-gray-100 bg-white;
}

.overview-group-head {
  @apply border-b border-gray-100 bg-slate-50 px-3 py-2 text-xs font-semibold text-gray-600 sm:px-3.5;
}

.overview-config-split {
  @apply flex flex-col;
}

.overview-config-split__col {
  @apply min-w-0;
}

.overview-config-split__col:first-child {
  @apply border-b border-gray-100;
}

.overview-config-split__col:last-child {
  @apply pl-0;
}

.overview-line {
  @apply border-b border-gray-100 last:border-b-0;
}

.overview-line__inner {
  @apply flex min-h-[2.4rem] items-center justify-between gap-3 px-3 py-2 sm:px-3.5;
}

.overview-line:hover .overview-line__inner {
  @apply bg-slate-50/70;
}

.overview-line__label {
  @apply min-w-[6.5rem] max-w-[46%] shrink-0 text-[13px] leading-snug text-gray-500 sm:min-w-[8.25rem] sm:max-w-[40%];
}

.overview-line__text {
  @apply min-w-0 flex-1 overflow-x-auto break-normal whitespace-nowrap text-right text-[13px] leading-snug text-gray-800;
}

.overview-line__value {
  @apply flex min-w-0 flex-1 items-center justify-end;
}

.overview-line__value--cluster {
  @apply max-w-full flex-nowrap justify-end gap-1 overflow-x-auto;
}

/* 操作系统：图标与文案紧挨（不用 .overview-line__text 的 flex-1 + 右对齐） */
.overview-line__text--os {
  @apply min-w-0 flex-none overflow-x-auto break-normal whitespace-nowrap text-left text-[13px] leading-snug text-gray-800;
}

.overview-line__os-icon {
  @apply text-[18px];
}

.overview-line__value--remote {
  @apply gap-1.5;
}

.overview-line__mono {
  @apply font-mono text-[12px] text-gray-800;
}

/* 远程连接：半栏较窄时不要用 break-all 拆 IP/账号；单行溢出横向滚动 */
.overview-line--remote .overview-line__label {
  @apply max-w-[40%] min-w-0 shrink-0 sm:max-w-[38%] sm:min-w-[4.75rem];
}

.overview-line__text.overview-line__text--remote {
  @apply max-w-full flex-1 overflow-x-auto break-normal text-right whitespace-nowrap;
}

.overview-pill {
  @apply inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-2.5 py-0.5;
}

.overview-copy-btn {
  @apply shrink-0 rounded p-1 text-gray-400 transition-colors hover:bg-primary-50 hover:text-primary-600;
}

.overview-ai-btn {
  @apply inline-flex items-center gap-1.5 rounded-md border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 transition-all duration-200 hover:border-emerald-400 hover:bg-emerald-100;
}

:deep(.overview-ai-dialog) {
  @apply overflow-hidden rounded-2xl;
}

:deep(.overview-ai-dialog .el-dialog__header) {
  @apply m-0 border-b border-slate-100 bg-gradient-to-r from-indigo-50 via-sky-50 to-emerald-50 px-5 py-4;
}

:deep(.overview-ai-dialog .el-dialog__body) {
  @apply px-5 py-4;
}

:deep(.overview-ai-dialog .el-dialog__footer) {
  @apply border-t border-slate-100 px-5 py-3;
}

.overview-ai-dialog__header {
  @apply flex items-center gap-3;
}

.overview-ai-dialog__header h3 {
  @apply m-0 text-base font-bold text-slate-900;
}

.overview-ai-dialog__header p {
  @apply m-0 mt-1 text-xs text-slate-500;
}

.overview-ai-dialog__icon {
  @apply flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-xl text-primary-600 shadow-sm ring-1 ring-primary-100;
}

.overview-ai-dialog__footer {
  @apply flex justify-end gap-2;
}

.overview-ai-panel {
  @apply min-h-[300px];
}

.overview-ai-layout {
  @apply grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px];
}

.overview-ai-report {
  @apply min-w-0;
}

.overview-ai-summary {
  @apply rounded-2xl border border-primary-100 bg-gradient-to-b from-white to-primary-50/40 p-4 shadow-sm;
}

.overview-ai-summary__head {
  @apply mb-3 flex items-start justify-between gap-3;
}

.overview-ai-summary__title {
  @apply text-sm font-bold text-slate-900;
}

.overview-ai-summary__sub {
  @apply m-0 mt-1 text-xs text-slate-400;
}

.overview-ai-summary__text {
  @apply m-0 rounded-xl bg-white/80 p-3 text-[13px] leading-7 text-slate-700;
}

.overview-ai-time {
  @apply mt-3 inline-flex rounded-full bg-white px-2.5 py-1 text-xs text-slate-400 ring-1 ring-slate-100;
}

.overview-ai-section {
  @apply mt-5 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm;
}

.overview-ai-section h4 {
  @apply mb-3 mt-0 flex items-center gap-2 text-sm font-bold text-slate-900;
}

.overview-ai-section h4::before {
  @apply h-3.5 w-1 rounded-full bg-primary-500 content-[''];
}

.overview-ai-list {
  @apply m-0 flex list-none flex-col gap-2 p-0;
}

.overview-ai-list li {
  @apply relative rounded-xl border border-slate-100 bg-slate-50/80 py-3 pl-8 pr-3 text-[13px] leading-6 text-slate-700;
}

.overview-ai-list li::before {
  @apply absolute left-3 top-[18px] h-2 w-2 rounded-full bg-primary-500 ring-4 ring-primary-100 content-[''];
}

.overview-ai-chat {
  @apply sticky top-0 mt-0 flex max-h-[560px] flex-col bg-slate-50/60;
}

.overview-ai-chat__messages {
  @apply flex min-h-[260px] flex-1 flex-col gap-2 overflow-y-auto rounded-xl border border-slate-100 bg-white p-3;
}

.overview-ai-chat__empty {
  @apply py-4 text-center text-xs text-slate-400;
}

.overview-ai-chat__message {
  @apply flex gap-2;
}

.overview-ai-chat__message--user {
  @apply justify-end;
}

.overview-ai-chat__message--assistant {
  @apply justify-start;
}

.overview-ai-chat__role {
  @apply mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-50 text-xs font-semibold text-primary-600;
}

.overview-ai-chat__message--user .overview-ai-chat__role {
  @apply order-2 bg-emerald-50 text-emerald-600;
}

.overview-ai-chat__message div {
  @apply max-w-[82%] rounded-xl border border-slate-100 bg-slate-50 px-3 py-2;
}

.overview-ai-chat__message--user div {
  @apply bg-primary-50;
}

.overview-ai-chat__message--pending div {
  @apply bg-white;
}

.overview-ai-chat__message p {
  @apply m-0 flex items-center gap-2 whitespace-pre-wrap text-[13px] leading-6 text-slate-700;
}

.overview-ai-chat__message span:not(.overview-ai-chat__role) {
  @apply mt-1 inline-block text-[11px] text-slate-400;
}

.overview-ai-chat__input {
  @apply relative mt-3 rounded-2xl border border-blue-100 bg-white py-2.5 pl-3 pr-[82px] shadow-[0_10px_26px_rgba(37,99,235,0.08)] transition-all duration-200;
}

.overview-ai-chat__input:focus-within {
  @apply border-blue-300 shadow-[0_12px_28px_rgba(37,99,235,0.14)];
}

.overview-ai-chat__input :deep(.el-textarea__inner) {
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

.overview-ai-chat__input :deep(.el-textarea__inner:focus) {
  box-shadow: none;
}

.overview-ai-chat__input :deep(.el-input__count) {
  right: 0;
  bottom: -4px;
  background: transparent;
  color: #cbd5e1;
  font-size: 11px;
}

.overview-ai-chat__input .el-button {
  @apply absolute bottom-2.5 right-2.5 h-[34px] min-w-[58px] rounded-xl font-semibold;
}

@media (max-width: 900px) {
  .overview-ai-layout {
    @apply grid-cols-1;
  }

  .overview-ai-chat {
    @apply static max-h-none;
  }
}

.overview-ai-chat__typing {
  @apply inline-flex items-center gap-1;
}

.overview-ai-chat__typing i {
  @apply h-1.5 w-1.5 rounded-full bg-primary-400;
  animation: overview-ai-typing 1s infinite ease-in-out;
}

.overview-ai-chat__typing i:nth-child(2) {
  animation-delay: 0.15s;
}

.overview-ai-chat__typing i:nth-child(3) {
  animation-delay: 0.3s;
}

@keyframes overview-ai-typing {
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

/* 移除 Element Plus 按钮默认的 margin */
:deep(.el-button + .el-button) {
  margin-left: 0 !important;
}
</style>

