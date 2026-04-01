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
          @click="server.btnClick(action.label, route.query.id, appContext)"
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

    <!-- 详细信息 -->
    <div class="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-gray-100">
      <!-- 基本信息 -->
      <div class="px-5 py-4">
        <div class="flex items-center gap-2 mb-3 pb-2 border-b border-gray-100">
          <Icon name="mdi:information-outline" class="text-base text-primary-500" />
          <h3 class="text-sm font-semibold text-gray-800">{{ $t('server_main.basic_info') }}</h3>
        </div>
        <dl class="space-y-2.5">
          <div v-for="(item, index) in basicInfo" :key="index" class="flex items-start gap-2 text-xs">
            <Icon :name="item.icon" class="text-sm text-gray-400 mt-0.5 flex-shrink-0" />
            <div class="flex-1 min-w-0">
              <dt class="inline text-gray-500 font-medium">{{ item.label }}:</dt>
              <dd class="inline ml-1 text-gray-800 break-all">{{ item.value }}</dd>
            </div>
          </div>
        </dl>
      </div>

      <!-- 配置信息 -->
      <div class="px-5 py-4">
        <div class="flex items-center gap-2 mb-3 pb-2 border-b border-gray-100">
          <Icon name="mdi:cog" class="text-base text-primary-500" />
          <h3 class="text-sm font-semibold text-gray-800">{{ $t('server_main.config_info') }}</h3>
        </div>
        <dl class="space-y-2.5">
          <div v-for="(item, index) in configInfo" :key="index" class="flex items-start gap-2 text-xs">
            <Icon :name="item.icon" class="text-sm text-gray-400 mt-0.5 flex-shrink-0" />
            <div class="flex-1 min-w-0 flex items-center gap-1.5">
              <div class="flex-1 min-w-0">
                <dt class="inline text-gray-500 font-medium">{{ item.label }}:</dt>
                <dd class="inline ml-1 text-gray-800 break-all">{{ item.value }}</dd>
              </div>
              <!-- 复制按钮 -->
              <button
                v-if="['远程地址', t('server_main.remote_password')].includes(item.label)"
                @click="copyToClipboard(item.value)"
                class="p-1 text-gray-400 hover:text-primary-500 hover:bg-primary-50 rounded transition-all flex-shrink-0"
                title="复制"
              >
                <Icon name="mdi:content-copy" class="text-xs" />
              </button>
            </div>
          </div>
        </dl>
      </div>

      <!-- 其他信息 -->
      <div class="px-5 py-4">
        <div class="flex items-center gap-2 mb-3 pb-2 border-b border-gray-100">
          <Icon name="mdi:file-document-outline" class="text-base text-primary-500" />
          <h3 class="text-sm font-semibold text-gray-800">{{ $t('server_main.other_info') }}</h3>
        </div>
        <dl class="space-y-2.5">
          <div v-for="(item, index) in otherInfo" :key="index" class="flex items-start gap-2 text-xs">
            <Icon :name="item.icon" class="text-sm text-gray-400 mt-0.5 flex-shrink-0" />
            <div class="flex-1 min-w-0">
              <dt class="inline text-gray-500 font-medium">{{ item.label }}:</dt>
              <dd class="inline ml-1 text-gray-800 break-all">{{ item.value }}</dd>
            </div>
          </div>
        </dl>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, getCurrentInstance, watch } from 'vue';
import { useClipboard } from '@vueuse/core';
import { serverStore } from '@/store/modules/server/index';
import { useDateFormat } from '@vueuse/core';
const { t } = useI18n();

const { appContext } = getCurrentInstance()!;

const server = serverStore();
const router = useRouter();
const route = useRoute();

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
      label: '已关机',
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
      label: '已解锁',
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
      label: '已断电',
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
      label: '已断网',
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
  { label: 'VNC连接', icon: 'mdi:monitor', type: 'default', color: '#1e40af' },
  { label: '重装系统', icon: 'mdi:reload', type: 'default', color: '#1e40af' },
  { label: '同步', icon: 'mdi:sync', type: 'default', color: '#1e40af' },
  { label: '续费', icon: 'mdi:currency-usd', type: 'default', color: '#1e40af' },
  { label: '升级', icon: 'mdi:arrow-up-bold', type: 'default', color: '#1e40af' },
  { label: 'PUSH过户', icon: 'mdi-transfer', type: 'default', color: '#1e40af' },
]);

// 状态规则映射表
const stateRules: any = {
  正常: {
    // 所有 “xxx中” 统一只有【同步】
    创建中: ['同步'],
    启动中: ['同步'],
    关机中: ['同步'],
    系统重装中: ['同步'],
    重建中: ['同步'],
    升级中: ['同步'],
    锁定中: ['同步'],
    解锁中: ['同步'],
    删除中: ['同步'],
    重启中: ['同步'],
    断电中: ['同步'],
    断网中: ['同步'],
    断网恢复中: ['同步'],

    // 非 “中” 状态，保留原来逻辑
    已关机: ['开机', '重装系统', '重设密码', '同步', '续费', '升级'],
    已断电: ['开机', '重装系统', '重设密码', '同步', '续费', '升级'],

    锁定: ['同步'],
    运行中: ['开机', '关机', '重设密码', '重启', 'VNC连接', '重装系统', '断开电源', '同步', '续费', '升级', 'PUSH过户'],
  },

  过期: {
    已关机: ['续费', '同步'],
    // 如果以后有 “xxx中” 的过期状态，同样只给 ['同步'] 就行
  },
};
function computeButtonStatus(businessStatus: string, runStatus: string) {
  console.log(businessStatus, runStatus);
  // 获取允许启用的按钮
  const enabledButtons = stateRules[businessStatus]?.[runStatus] || [];
  console.log(enabledButtons);
  // 遍历按钮数据，计算每个按钮的禁用状态
  return actions.value.map((btn: any) => ({
    ...btn,
    disabled: !enabledButtons.includes(btn.label), // 不在启用列表则禁用
  }));
}

// // 计算按钮状态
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
    return computeButtonStatus(str, serverStatusData.value.label as any);
  }
});

// 基本信息
const basicInfo = computed(() => {
  if (server.serverDetail) {
    return [
      {
        label: t('server_main.hostname'),
        value: server.serverDetail?.hostName || '暂无数据',
        icon: 'mdi:desktop-classic',
      },
      { label: t('server_main.region'), value: server.serverDetail?.areaName || '暂无数据', icon: 'mdi:map-marker' },
      { label: t('server_main.network_line'), value: server.serverDetail?.lineName || '暂无数据', icon: 'mdi:network' },
      {
        label: t('server_main.operating_system'),
        value: server.serverDetail?.systemName || '暂无数据',
        icon: 'mdi:windows',
      },
      {
        label: '主机状态',
        value: (() => {
          const s = server.serverDetail?.serverStatus;
          if (!s) return '暂无数据';

          switch (s) {
            case 'CREATING':
              return '创建中';
            case 'STARTING':
              return '启动中';
            case 'RUNNING':
              return '运行中';
            case 'STOPPING':
              return '关机中';
            case 'STOP':
              return '已关机';
            case 'LOCKING':
              return '锁定中';
            case 'LOCKED':
              return '锁定';
            case 'UNLOCKING':
              return '解锁中';
            case 'UNLOCK':
              return '已解锁';
            case 'REINSTALLING':
              return '系统重装中';
            case 'REBUILDING':
              return '重建中';
            case 'DELETING':
              return '删除中';
            case 'UPGRADE':
              return '升级中';
            case 'REBOOTING':
              return '重启中';
            case 'POWERING':
              return '断电中';
            case 'POWER':
              return '已断电';
            case 'DISCONNECTING':
              return '断网中';
            case 'DISCONNECT':
              return '已断网';
            case 'CONNECTING':
              return '断网恢复中';
            case 'CONNECT':
              return '断网恢复';
            case 'UNKNOWN':
              return '未知状态';
            default:
              return '异常';
          }
        })(),
        icon: (() => {
          const s = server.serverDetail?.serverStatus;
          if (!s) return 'mdi:shield-check';

          switch (s) {
            case 'CREATING':
              return 'mdi:progress-wrench';
            case 'STARTING':
              return 'mdi:play-circle-outline';
            case 'RUNNING':
              return 'mdi:server';
            case 'STOPPING':
              return 'mdi:progress-close';
            case 'STOP':
              return 'mdi:power';
            case 'LOCKING':
              return 'mdi:lock-clock';
            case 'LOCKED':
              return 'mdi:lock';
            case 'UNLOCKING':
              return 'mdi:lock-open-variant-outline';
            case 'UNLOCK':
              return 'mdi:lock-open-variant';
            case 'REINSTALLING':
              return 'mdi:desktop-classic';
            case 'REBUILDING':
              return 'tabler-refresh-dot';
            case 'DELETING':
              return 'mdi:delete';
            case 'UPGRADE':
              return 'mdi:progress-wrench';
            case 'REBOOTING':
              return 'mdi:restart';
            case 'POWERING':
              return 'mdi:flash-alert';
            case 'POWER':
              return 'mdi:flash-off';
            case 'DISCONNECTING':
              return 'mdi:lan-disconnect';
            case 'DISCONNECT':
              return 'mdi:lan-disconnect';
            case 'CONNECTING':
              return 'mdi:lan-connect';
            case 'CONNECT':
              return 'mdi:lan-check';
            case 'UNKNOWN':
              return 'mdi:help-circle-outline';
            default:
              return 'mdi:alert-circle';
          }
        })(),
      },
    ];
  }
  return [];
});

// 配置信息
const configInfo = computed(() => {
  if (server.serverDetail) {
    return [
      {
        label: t('server_main.core_count'),
        value: server.serverDetail?.cpu ? `${server.serverDetail?.cpu}核` : '暂无数据',
        icon: 'mdi:cpu-64-bit',
      },
      {
        label: t('server_main.actual_memory'),
        value: server.serverDetail?.ram ? `${server.serverDetail?.ram}G` : '暂无数据',
        icon: 'mdi:memory',
      },
      {
        label: t('server_main.actual_bandwidth'),
        value: server.serverDetail?.bandwidth ? `${server.serverDetail?.bandwidth}M` : '暂无数据',
        icon: 'mdi:speedometer',
      },
      {
        label: t('server_main.data_disk'),
        value: Array.isArray(server.serverDetail?.dataDisks) ? `${server.serverDetail?.dataDisks[0]}GB` : '暂无数据',
        icon: 'mdi:harddisk',
      },
      {
        label: '系统盘',
        value: server.serverDetail.systemDisk ? `${server.serverDetail.systemDisk}GB` : '暂无数据',
        icon: 'mdi:harddisk',
      },
      {
        label: t('server_main.defense_peak'),
        value: `${server.serverDetail?.defense}GB`,
        icon: 'mdi:shield',
      },
      ...(route.query.shareIp === '1'
        ? [
            {
              label: t('server_main.remote_address'),
              value: server.serverDetail?.masterIp || '暂无数据',
              icon: 'mdi:ip',
            },
          ]
        : [{ label: '远程地址', value: server.serverDetail?.publicIp || '暂无数据', icon: 'mdi:ip' }]),
      { label: t('server_main.remote_port'), value: server.serverDetail?.port || '暂无数据', icon: 'mdi:door' },
      {
        label: t('server_main.remote_username'),
        value: server.serverDetail?.systemUserName || '暂无数据',
        icon: 'mdi:account',
      },
      {
        label: t('server_main.remote_password'),
        value: server.serverDetail?.systemPassword || '暂无数据',
        icon: 'mdi:key',
      },
      {
        label: t('server_main.sync_physical_machine_time'),
        value: server.serverDetail?.syncTimeFlag === 1 ? '是' : '否',
        icon: 'mdi:clock',
      },
    ];
  }
  return [];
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
        icon: 'mdi:calendar-start',
      },
      {
        label: t('server_main.expiration_date'),
        value: server.serverDetail?.endTime
          ? useDateFormat(server.serverDetail?.endTime, 'YYYY-MM-DD HH:mm:ss').value
          : '暂无数据',
        icon: 'mdi:calendar-end',
      },
      {
        label: t('server_main.member_id'),
        value: server.serverDetail?.memberNo || '暂无数据',
        icon: 'mdi:account-box',
      },
      {
        label: t('server_main.renewal_price'),
        value: server.serverDetail?.renewPrice ? `${server.serverDetail?.renewPrice.toFixed(2)}${useSysBaseConfig('PAYMENT_AMOUNT_UNIT') ? ' ' + useSysBaseConfig('PAYMENT_AMOUNT_UNIT') : ''}` : '暂无数据',
        icon: 'mdi:cash',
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

// 操作按钮点击事件
const handleAction = (action: any) => {
  ElMessage.success(`执行操作: ${action}`);
};
</script>

<style scoped>
.server-overview {
  @apply bg-white rounded-lg border border-gray-200;
}

/* 移除 Element Plus 按钮默认的 margin */
:deep(.el-button + .el-button) {
  margin-left: 0 !important;
}
</style>

