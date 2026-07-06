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
      <!-- 状态指示器：业务状态 + 运行状态（与列表 businessStatus 一致） -->
      <div class="flex items-center gap-2 mb-4 flex-wrap">
        <span
          v-if="server.serverDetail"
          class="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-2.5 py-0.5"
        >
          <span class="text-[11px] text-gray-500">{{ $t('server_list.business_status') }}</span>
          <span class="text-[12px] font-semibold leading-4" :style="{ color: businessStatusDisplay.colorHex }">
            {{ businessStatusDisplay.label }}
          </span>
        </span>
        <span class="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-2.5 py-0.5">
          <Icon :name="serverStatusData?.icon" class="text-[16px] text-gray-500" />
          <span class="text-[12px] font-semibold leading-4" :style="{ color: serverStatusData?.colorHex }">
            {{ serverStatusData?.label }}
          </span>
        </span>
      </div>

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
      </div>
    </div>

    <!-- 详细信息：与云机详情同一套 12 栅格 + 双栏配置 + 样式 -->
    <div class="overview-body px-3 py-4 sm:px-4 lg:px-4 xl:px-5">
      <div class="grid grid-cols-1 gap-3 xl:grid-cols-12 xl:items-start xl:gap-3">
        <!-- 基本信息 -->
        <section class="overview-panel min-w-0 xl:col-span-4">
          <header class="overview-panel__head">
            <Icon name="mdi:information-outline" class="overview-panel__head-icon" />
            <h3 class="overview-panel__title">{{ $t('server_main.basic_info') }}</h3>
          </header>
          <div class="overview-sheet">
            <div v-for="(item, index) in basicInfo" :key="index" class="overview-line">
              <div class="overview-line__inner">
                <template v-if="item.kind === 'hostStatus'">
                  <span class="overview-line__label">{{ item.label }}</span>
                  <div class="overview-line__value">
                    <span
                      v-if="server.serverDetail?.serverStatus"
                      class="overview-pill"
                    >
                      <Icon :name="serverStatusData?.icon" class="text-[14px] text-gray-500" />
                      <span class="text-[12px] font-semibold" :style="{ color: serverStatusData?.colorHex }">
                        {{ serverStatusData?.label }}
                      </span>
                    </span>
                    <span v-else class="text-[13px] text-gray-400">暂无数据</span>
                  </div>
                </template>
                <template v-else-if="item.kind === 'os'">
                  <span class="overview-line__label">{{ item.label }}</span>
                  <div class="overview-line__value overview-line__value--cluster">
                    <Icon v-if="osDetailIcon" :name="osDetailIcon" class="overview-line__os-icon shrink-0 text-slate-500" />
                    <span class="overview-line__text--os">{{ item.value }}</span>
                  </div>
                </template>
                <template v-else-if="item.kind === 'zoneLine'">
                  <span class="overview-line__label">{{ item.label }}</span>
                  <span class="overview-line__text overview-line__text--remote">{{ item.value }}</span>
                </template>
                <template v-else>
                  <span class="overview-line__label">{{ item.label }}</span>
                  <span class="overview-line__text">{{ item.value }}</span>
                </template>
              </div>
            </div>
          </div>
        </section>

        <!-- 配置信息：改为上下分组，避免半栏过窄导致内容折行 -->
        <section class="overview-panel min-w-0 xl:col-span-5">
          <header class="overview-panel__head">
            <Icon name="mdi:cog" class="overview-panel__head-icon" />
            <h3 class="overview-panel__title">{{ $t('server_main.config_info') }}</h3>
          </header>
          <div class="overview-sheet">
            <!-- 上下分组：上「计算与存储」、下「远程连接」 -->
            <div class="overview-config-split">
              <div class="overview-config-split__col">
                <div class="overview-group-head">{{ $t('server_main.spec_section') }}</div>
                <div v-for="(item, index) in configSpecInfo" :key="'s' + index" class="overview-line">
                  <div class="overview-line__inner">
                    <span class="overview-line__label">{{ item.label }}</span>
                    <span class="overview-line__text">{{ item.value }}</span>
                  </div>
                </div>
              </div>
              <div class="overview-config-split__col">
                <div class="overview-group-head">{{ $t('server_main.remote_section') }}</div>
                <div v-for="(item, index) in configRemoteInfo" :key="'r' + index" class="overview-line overview-line--remote">
                  <div class="overview-line__inner">
                    <span class="overview-line__label">{{ item.label }}</span>
                    <div class="overview-line__value overview-line__value--remote">
                      <span class="overview-line__text overview-line__text--remote overview-line__mono">{{ item.value }}</span>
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
            </div>
          </div>
        </section>

        <!-- 其他信息 -->
        <section class="overview-panel xl:col-span-3">
          <header class="overview-panel__head">
            <Icon name="mdi:file-document-outline" class="overview-panel__head-icon" />
            <h3 class="overview-panel__title">{{ $t('server_main.other_info') }}</h3>
          </header>
          <div class="overview-sheet">
            <div v-for="(item, index) in otherInfo" :key="index" class="overview-line">
              <div class="overview-line__inner">
                <span class="overview-line__label">{{ item.label }}</span>
                <span class="overview-line__text">{{ item.value }}</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, getCurrentInstance, watch } from 'vue';
import { useClipboard } from '@vueuse/core';
import { serverStore } from '@/store/modules/server/dedserver';
import { useDateFormat } from '@vueuse/core';
import { resolveOsClassIcon } from '@/composables/osTypeIcon';
const { t } = useI18n();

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

// 操作按钮
const actions: any = ref([
  { label: '开机', icon: 'mdi:power', type: 'default', color: '#1e40af' },
  { label: '关机', icon: 'mdi:power-off', type: 'default', color: '#1e40af' },
  { label: '重启', icon: 'mdi:restart', type: 'default', color: '#1e40af' },
  { label: '断开电源', icon: 'mdi:power-plug-off', type: 'default', color: '#1e40af' },
  { label: '重设密码', icon: 'mdi:lock-reset', type: 'default', color: '#1e40af' },
  // { label: 'VNC连接', icon: 'mdi:monitor', type: 'default', color: '#1e40af' },
  { label: '重装系统', icon: 'mdi:reload', type: 'default', color: '#1e40af' },
  { label: '续费', icon: 'mdi:currency-usd', type: 'default', color: '#1e40af' },
  { label: '升级', icon: 'mdi:arrow-up-bold', type: 'default', color: '#1e40af' },
  { label: 'PUSH过户', icon: 'mdi-transfer', type: 'default', color: '#1e40af' },
]);

// 详情操作按钮：业务状态 + 运行状态共同决定可用操作
const stateRules: Record<string, Record<string, string[]>> = {
  正常: {
    创建中: [],
    启动中: [],
    运行中: ['开机', '关机', '重启', '断开电源', '重设密码', '重装系统', '续费', '升级', 'PUSH过户'],
    关机中: [],
    关机: ['开机', '重设密码', '重装系统', '续费', '升级'],
    系统重装中: [],
    重建中: [],
    升级中: [],
    锁定中: [],
    锁定: [],
    解锁中: [],
    解锁: [],
    删除中: [],
    重启中: [],
    断电中: [],
    断电: ['开机', '重设密码', '重装系统', '续费', '升级'],
    断网中: [],
    断网: [],
    断网恢复中: [],
    断网恢复: [],
    未知状态: [],
  },
  过期: {
    关机: ['续费'],
  },
};
const EXPIRED_FALLBACK = ['续费'];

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

const lockReasonText = computed(() => {
  if (server.serverDetail?.serverStatus !== 'LOCKED') return '';
  return server.serverDetail?.lockReason || '暂无锁定原因';
});

// 基本信息（独立机：地域/线路用 regionName + lineName；与列表 server_list.dedicated_region_line 一致）
const basicInfo = computed(() => {
  if (server.serverDetail) {
    const region = server.serverDetail?.regionName || '暂无数据';
    const line = server.serverDetail?.lineName || '暂无数据';
    return [
      {
        label: t('server_main.hostname'),
        value: server.serverDetail?.serverName || '暂无数据',
      },
      {
        kind: 'zoneLine' as const,
        label: t('server_list.dedicated_region_line'),
        value: `${region} / ${line}`,
      },
      {
        label: t('server_list.machine_name'),
        value: server.serverDetail?.machineName || '暂无数据',
      },
      {
        kind: 'os' as const,
        label: t('server_main.operating_system'),
        value: server.serverDetail?.systemName || '暂无数据',
      },
      {
        kind: 'hostStatus' as const,
        label: t('server_main.host_status'),
        value: '',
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

function formatDedCpuDisplay(d: any) {
  const n = d?.cpu;
  if (n != null && n !== '') return `${n} H`;
  const ci = d?.cpuInfo;
  if (ci == null || ci === '') return '暂无数据';
  const s = String(ci);
  if (/\d\s*核/.test(s)) return s.replace(/(\d+)\s*核/g, '$1 H');
  return s;
}

function formatDiskSpecStr(disksInfo: string | undefined) {
  if (!disksInfo) return '-';
  const parts = disksInfo.split(':');
  if (parts.length >= 3) {
    const raw = `${parts[1]}G ${parts[2]}*${parts[0]}`;
    return raw.replace(/(\d+)(GB|G|M)(?=\s|\*|$|[^\d\w])/gi, '$1 $2');
  }
  return String(disksInfo).replace(/(\d+)(GB|G|M)(?=\s|\*|$|[^\d\w])/gi, '$1 $2');
}

// 配置：计算与存储（单位与云机一致：核心 H、数字与单位空格）
const configSpecInfo = computed(() => {
  if (!server.serverDetail) return [];
  const d = server.serverDetail;
  return [
    {
      label: 'CPU信息',
      value: formatDedCpuDisplay(d),
    },
    {
      label: t('server_main.actual_memory'),
      value: d?.ramInfo != null && d?.ramInfo !== '' ? `${d.ramInfo} G` : '暂无数据',
    },
    {
      label: '硬盘信息',
      value: formatDiskSpecStr(d?.disksInfo),
    },
    {
      label: t('server_main.actual_bandwidth'),
      value: d?.bandwidth ? `${d.bandwidth} M` : '暂无数据',
    },
    {
      label: t('server_main.defense_peak'),
      value: d?.defense != null && d?.defense !== '' ? `${d.defense} GB` : '暂无数据',
    },
    {
      label: '独立IP数量',
      value: d?.ipSize != null && d?.ipSize !== '' ? `${d.ipSize} 个` : '暂无数据',
    },
  ];
});

const configRemoteInfo = computed(() => {
  if (!server.serverDetail) return [];
  const d = server.serverDetail;
  return [
    ...(route.query.shareIp === '1'
      ? [{ label: t('server_main.remote_address'), value: d?.masterIp || d?.serverIp || '暂无数据' }]
      : [{ label: '远程地址', value: d?.serverIp || '暂无数据' }]),
    { label: t('server_main.remote_port'), value: d?.port || '暂无数据' },
    {
      label: t('server_main.remote_username'),
      value: d?.systemUserName || '暂无数据',
    },
    {
      label: t('server_main.remote_password'),
      value: d?.systemPassword || '暂无数据',
    },
    {
      label: t('server_main.sync_physical_machine_time'),
      value: d?.syncTimeFlag === 1 ? '是' : '否',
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
</script>

<style scoped>
.server-overview {
  @apply overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm;
}

.overview-body {
  @apply bg-slate-50/40;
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

/* 移除 Element Plus 按钮默认的 margin */
:deep(.el-button + .el-button) {
  margin-left: 0 !important;
}
</style>

