<!-- components/ServerOverview.vue -->
<template>
  <div class="server-overview bg-white px-3 py-4 md:p-6 rounded-lg shadow-lg">
    <!-- 头部：状态 -->
    <div class="mb-6">
      <div class="flex items-center space-x-1">
        <Icon :name="serverStatusData?.icon" class="text-3xl" :class="serverStatusData?.color" />
        <div>
          <span class="text-lg font-medium text-gray-600">
            <span :class="serverStatusData?.color">{{ $t('server_main.status') }}：{{ serverStatusData?.label }}</span>
          </span>
        </div>
      </div>
    </div>

    <!-- 操作按钮 -->
    <div class="mb-6">
      <div class="flex flex-wrap gap-4">
        <el-button
          v-for="(action, index) in buttonStatuses"
          :key="index"
          :color="action.color"
          size="small"
          :disabled="action.disabled"
          class="action-btn flex items-center justify-center px-3 py-2 rounded-md border text-sm font-normal transition-colors duration-200"
          :class="{
            'power-btn': ['开机', '关机', '重启', '断开电源'].includes(action.label),
            'manage-btn': ['重设密码', 'VNC连接', '重装系统', '同步'].includes(action.label),
            'billing-btn': ['续费', '升级'].includes(action.label),
          }"
          @click="server.btnClick(action.label, route.query.id, appContext)"
        >
          <Icon :name="action.icon" class="mr-1 text-[18px]" />
          <span>{{ action.label }}</span>
        </el-button>
      </div>
    </div>

    <el-divider />
    <!-- 详细信息 -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <!-- 基本信息 -->
      <div class="info-section">
        <h2 class="section-title">
          <Icon name="mdi:information-outline" class="mr-2" />
          {{ $t('server_main.basic_info') }}
        </h2>
        <ul class="space-y-2">
          <li v-for="(item, index) in basicInfo" :key="index">
            <Icon :name="item.icon" class="mr-2 text-blue-500" />
            {{ item.label }}: {{ item.value }}
          </li>
        </ul>
      </div>

      <!-- 配置信息 -->
      <div class="info-section">
        <h2 class="section-title">
          <Icon name="mdi:cog" class="mr-2" />
          {{ $t('server_main.config_info') }}
        </h2>
        <ul class="space-y-2">
          <li v-for="(item, index) in configInfo" :key="index" class="flex items-center">
            <Icon :name="item.icon" class="mr-2 text-green-500" />
            <span>{{ item.label }}: {{ item.value }}</span>
            <!-- 为远程地址和远程密码添加复制按钮 -->
            <button
              v-if="item.label === '远程地址' || item.label === '远程密码'"
              @click="copyToClipboard(item.value)"
              class="ml-2 p-1 text-green-500 hover:text-green-700 focus:outline-none"
              title="复制"
            >
              <Icon name="mdi:content-copy" class="w-4 h-4" />
            </button>
          </li>
        </ul>
      </div>

      <!-- 其他信息 -->
      <div class="info-section">
        <h2 class="section-title">
          <Icon name="mdi:file-document-outline" class="mr-2" />
          {{ $t('server_main.other_info') }}
        </h2>
        <ul class="space-y-2">
          <li v-for="(item, index) in otherInfo" :key="index">
            <Icon :name="item.icon" class="mr-2 text-purple-500" />
            {{ item.label }}: {{ item.value }}
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, getCurrentInstance } from 'vue';
import { useClipboard } from '@vueuse/core';
import { serverStore } from '@/store/modules/server/index';
import { useDateFormat } from '@vueuse/core';
const { t } = useI18n();

const { appContext } = getCurrentInstance()!;

const server = serverStore();
const router = useRouter();
const route = useRoute();
// 初始化云服务器详情
server.getServerDetail(route.query.id as any);
// 服务器状态
const serverStatusData = computed(() => {
  const status = server.serverDetail?.serverStatus;

  const statusMap: Record<string, { label: string; icon: string; color: string }> = {
    CREATING: {
      label: '创建中',
      icon: 'mdi:clock-outline',
      color: 'text-amber-600',
    },
    RUNNING: {
      label: '运行中',
      icon: 'mdi:server',
      color: 'text-green-600',
    },
    STOP: {
      label: '已关机',
      icon: 'mdi:power',
      color: 'text-gray-500',
    },
    LOCKED: {
      label: '锁定',
      icon: 'mdi:lock-outline',
      color: 'text-gray-500',
    },
    REINSTALLING: {
      label: '系统重装中',
      icon: 'mdi:download-outline',
      color: 'text-blue-500',
    },
    REBUILDING: {
      label: '重建中',
      icon: 'mdi:database-cog-outline',
      color: 'text-blue-500',
    },
    DELETING: {
      label: '删除中',
      icon: 'mdi:trash-can-outline',
      color: 'text-red-500',
    },
    UPGRADE: {
      label: '升级中',
      icon: 'mdi:arrow-up-bold',
      color: 'text-indigo-500',
    },
    DEFAULT: {
      label: '异常',
      icon: 'mdi:alert-circle-outline',
      color: 'text-red-600',
    },
  };

  return (
    statusMap[status as string] ?? {
      label: '异常',
      icon: 'tabler:alert-circle',
      color: 'text-red-600',
    }
  );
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
  { label: 'Plus过户', icon: 'mdi-transfer', type: 'default', color: '#1e40af' },
]);

// 状态规则映射表
const stateRules: any = {
  正常: {
    系统重装中: ['同步'],
    重建中: ['同步'],
    创建中: ['同步'],
    已关机: ['开机', '重装系统', '重设密码', '同步', '续费', '升级'],
    升级中: ['同步'],
    锁定: ['同步'],
    运行中: ['开机', '关机', '重设密码', '重启', 'VNC连接', '重装系统', '断开电源', '同步', '续费', '升级', 'Plus过户'],
  },

  过期: {
    已关机: ['续费', '同步'],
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
        label: t('server_main.host_status'),
        value: (() => {
          if (!server.serverDetail?.serverStatus) return '暂无数据';
          switch (server.serverDetail?.serverStatus) {
            case 'CREATING':
              return t('server_main.creating');
            case 'RUNNING':
              return t('server_main.running');
            case 'STOP':
              return t('server_main.stopped');
            case 'LOCKED':
              return t('server_main.locked');
            case 'REINSTALLING':
              return t('server_main.reinstalling');
            case 'REBUILDING':
              return t('server_main.rebuilding');
            case 'DELETING':
              return t('server_main.deleting');
            case 'UPGRADE':
              return t('server_main.upgrading');
            default:
              return t('server_main.abnormal');
          }
        })(),
        icon: (() => {
          if (!server.serverDetail?.serverStatus) return 'mdi:shield-check';
          switch (server.serverDetail?.serverStatus) {
            case 'CREATING':
              return 'mdi:progress-wrench';
            case 'RUNNING':
              return 'mdi:server';
            case 'STOP':
              return 'mdi:progress-close';
            case 'LOCKED':
              return 'mdi:lock';
            case 'REINSTALLING':
              return 'mdi:desktop-classic';
            case 'REBUILDING':
              return 'tabler-refresh-dot';
            case 'DELETING':
              return 'tabler-refresh-dot';
            case 'UPGRADE':
              return 'mdi:progress-wrench';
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
        value: server.serverDetail?.renewPrice ? `${server.serverDetail?.renewPrice.toFixed(2)}元` : '暂无数据',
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

// 操作按钮点击事件
const handleAction = (action: any) => {
  ElMessage.success(`执行操作: ${action}`);
};
</script>

<style scoped>
.server-overview {
  background: #ffffff;
  border: 1px solid #e5e7eb;
}

:deep(.el-button + .el-button) {
  margin-left: 0 !important;
}

.action-btn {
  @apply flex items-center justify-center;
  max-width: 120px;
  /* 最大宽度，限制过长文本 */
  height: 36px;
  /* 正常高度，舒适的点击区域 */
}

.section-title {
  @apply flex items-center text-lg font-semibold text-gray-700 mb-3;
}

.info-section ul li {
  @apply flex items-center text-gray-600;
}
</style>
