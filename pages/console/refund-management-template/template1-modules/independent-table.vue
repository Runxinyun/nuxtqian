<template>
  <div class="server-table-container rounded-2xl">
    <div class="table-top flex flex-col gap-3 pt-0.5 pb-4 md:flex-row md:items-center">
      <div class="search-bar flex w-full flex-col gap-2 md:w-auto md:flex-row md:flex-wrap md:items-center">
        <el-input
          v-model="pageData.serverIp"
          placeholder="请输入服务器IP"
          clearable
          class="search-bar-value search-bar-input w-full max-w-[240px] md:!max-w-none md:!w-[220px]"
          size="default"
          @keyup.enter="handleSearch"
        />
        <el-button type="primary" size="default" class="search-bar-btn self-start" @click="handleSearch">
          查询
        </el-button>
      </div>
    </div>

    <el-table ref="tableRef" size="small" v-loading="pageData.loading" :data="pageData.data" style="width: 100%">
      <el-table-column min-width="150px" prop="hostname" :label="$t('server_list.hostname')" align="center" />

      <el-table-column prop="remark" label="备注" min-width="120px" max-width="150px" align="center">
        <template #default="{ row }">
          <div class="remark-row flex w-full items-center justify-center gap-1">
            <div class="min-w-0 truncate max-w-full">
              <div v-if="row.remark" class="remark-content text-gray-700 text-[12px] truncate">
                {{ row.remark }}
              </div>
              <span v-else class="text-gray-400 text-[12px]">暂无备注</span>
            </div>
          </div>
        </template>
      </el-table-column>

      <el-table-column min-width="110px" prop="ip" label="IP" align="center" />
      <el-table-column min-width="110px" prop="port" label="远程端口" align="center" />
      <el-table-column min-width="110px" prop="lineName" label="线路名称" align="center" />
      <el-table-column min-width="70px" prop="system" :label="$t('server_list.system')" align="center">
        <template #default="{ row }">
          <div class="flex justify-center">
            <el-tooltip :content="row.system.name || '暂无数据'" placement="right">
              <el-button circle>
                <Icon :name="row.system.icon" style="font-size: 23px" />
              </el-button>
            </el-tooltip>
          </div>
        </template>
      </el-table-column>
      <el-table-column min-width="210px" prop="config" :label="$t('server_list.configuration')" align="center">
        <template #default="{ row }">
          <div class="flex flex-col gap-1.5 items-center">
            <span
              class="inline-flex w-fit items-center rounded-full border border-primary-200 bg-primary-50 px-2.5 py-0.5 text-[11px] leading-4"
            >
              <Icon name="mdi:cpu-64-bit" class="mr-1.5 text-[13px] text-primary-500" />
              <span class="text-gray-600 mr-1">CPU</span>
              <span class="font-mono font-semibold text-gray-900">{{ row.cpu || '—' }}</span>
            </span>

            <span
              class="inline-flex w-fit items-center rounded-full border border-gray-200 bg-gray-50 px-2.5 py-0.5 text-[11px] leading-4"
            >
              <Icon name="mdi:memory" class="mr-1.5 text-[13px] text-gray-400" />
              <span class="text-gray-500 mr-1">内存</span>
              <span class="font-mono font-semibold text-gray-900">{{ row.ram || '—' }}</span>
              <span class="font-mono text-gray-600 ml-0.5">G</span>
            </span>

            <span
              class="inline-flex w-fit items-center rounded-full border border-gray-200 bg-gray-50 px-2.5 py-0.5 text-[11px] leading-4"
            >
              <Icon name="mdi:speedometer" class="mr-1.5 text-[13px] text-gray-400" />
              <span class="text-gray-500 mr-1">{{ $t('server_list.bandwidth') }}</span>
              <span class="font-mono font-semibold text-gray-900">{{ row.bandwidth || '—' }}</span>
              <span class="font-mono text-gray-600 ml-0.5">Mbps</span>
            </span>

            <span
              class="inline-flex w-fit items-center rounded-full border border-gray-200 bg-gray-50 px-2.5 py-0.5 text-[11px] leading-4"
            >
              <Icon name="mdi:harddisk" class="mr-1.5 text-[13px] text-gray-400" />
              <span class="text-gray-500 mr-1">硬盘</span>
              <span class="font-mono font-semibold text-gray-900">{{ row.hardDisks || '—' }}</span>
            </span>
          </div>
        </template>
      </el-table-column>

      <el-table-column min-width="180px" prop="buyTime" :label="$t('server_list.purchase_time')" align="center" />
      <el-table-column min-width="180px" prop="endTime" align="center">
        <template #header>
          <span class="inline-flex items-center gap-0.5 cursor-pointer select-none" @click="toggleExpireSort">
            {{ $t('server_list.expiration_time') }}
            <Icon
              :name="pageData.sortOrder === 'DESCEND' ? 'mdi:chevron-down' : 'mdi:chevron-up'"
              class="text-base text-gray-500"
            />
          </span>
        </template>
      </el-table-column>

      <el-table-column min-width="100px" :label="$t('server_list.business_status')" align="center">
        <template #default="{ row }">
          <span
            class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-[12px] font-semibold leading-4"
            :class="[
              row.businessStatus.type === 'success' && 'bg-success-50 text-success-700 border-success-200',
              row.businessStatus.type === 'warning' && 'bg-warning-50 text-warning-700 border-warning-200',
              (row.businessStatus.type === 'danger' || row.businessStatus.type === 'error') &&
                'bg-error-50 text-error-700 border-error-200',
            ]"
          >
            {{ row.businessStatus.t }}
          </span>
        </template>
      </el-table-column>

      <el-table-column min-width="100px" :label="$t('server_list.running_status')" align="center">
        <template #default="{ row }">
          <span class="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-2.5 py-0.5">
            <Icon :name="row.serverStatus().icon" class="text-[16px] text-gray-500" />
            <span class="text-[12px] font-semibold leading-4" :style="{ color: row.serverStatus().color }">
              {{ row.serverStatus().t }}
            </span>
          </span>
        </template>
      </el-table-column>

      <el-table-column label="操作" width="120" align="center" fixed="right">
        <template #default="{ row }">
          <el-button
            class="table-action-btn"
            :loading="pageData.refundLoadingId === row.id"
            @click="handlePreviewRefund(row)"
          >
            申请退款
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <div class="flex flex-wrap justify-end gap-2 px-3 py-4 border-t border-gray-100 bg-gray-50/50 md:px-6 md:gap-0">
      <el-pagination
        v-model:current-page="pageData.currentPage"
        v-model:page-size="pageData.pageSize"
        :pager-count="isMobile ? 3 : 5"
        :page-sizes="[12, 24, 36, 48]"
        :layout="isMobile ? 'total, prev, pager, next' : 'total, sizes, prev, pager, next, jumper'"
        :total="pageData.total"
        background
        class="custom-pagination pagination-mobile"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { h, nextTick, reactive, ref } from 'vue';
import { useDateFormat, useMediaQuery } from '@vueuse/core';
import RefundPreviewDialog from './refund-preview-dialog.vue';

const isMobile = useMediaQuery('(max-width: 767px)');
const tableRef = ref<{ doLayout?: () => void } | null>(null);

const pageData = reactive({
  currentPage: 1,
  pageSize: 12,
  serverIp: '',
  sortOrder: 'DESCEND' as 'ASCEND' | 'DESCEND',
  data: [] as any[],
  loading: false,
  total: 0,
  refundLoadingId: '' as string | number,
});

const iconMap: Record<string, string> = {
  windows: 'devicon:windows8',
  macos: 'logos:apple',
  ubuntu: 'logos:ubuntu',
  debian: 'logos:debian',
  fedora: 'logos:fedora',
  redhat: 'logos:redhat',
  centos: 'logos:centos-icon',
  arch: 'logos:archlinux',
  android: 'devicon:android',
  ios: 'logos:apple',
  chromeos: 'simple-icons:googlechrome',
  opensuse: 'logos:opensuse',
  manjaro: 'logos:manjaro',
  linuxmint: 'logos:linux-mint',
  kali: 'simple-icons:kalilinux',
  alpine: 'simple-icons:alpinelinux',
  oraclelinux: 'logos:oracle',
  raspbian: 'logos:raspberry-pi',
  solaris: 'logos:solarwinds',
  freebsd: 'logos:freebsd',
};

const getRunningStatus = (status: string) => {
  switch (status) {
    case 'CREATING':
      return { t: '创建中', icon: 'mdi:progress-wrench', color: '#FFA500' };
    case 'STARTING':
      return { t: '启动中', icon: 'mdi:play-circle-outline', color: '#17a2b8' };
    case 'RUNNING':
      return { t: '运行中', icon: 'mdi:server', color: '#1AC45D' };
    case 'STOPPING':
      return { t: '关机中', icon: 'mdi:progress-close', color: '#FF8C00' };
    case 'STOP':
      return { t: '已关机', icon: 'mdi:power', color: '#FF6347' };
    case 'LOCKING':
      return { t: '锁定中', icon: 'mdi:lock-clock', color: '#A9A9A9' };
    case 'LOCKED':
      return { t: '锁定', icon: 'mdi:lock', color: '#808080' };
    case 'UNLOCKING':
      return { t: '解锁中', icon: 'mdi:lock-open-variant-outline', color: '#6c757d' };
    case 'UNLOCK':
      return { t: '已解锁', icon: 'mdi:lock-open-variant', color: '#20c997' };
    case 'REINSTALLING':
      return { t: '系统重装中', icon: 'mdi:desktop-classic', color: '#FFD700' };
    case 'REBUILDING':
      return { t: '重建中', icon: 'tabler-refresh-dot', color: '#007bff' };
    case 'DELETING':
      return { t: '删除中', icon: 'mdi-delete', color: '#dc3545' };
    case 'UPGRADE':
      return { t: '升级中', icon: 'mdi:progress-wrench', color: '#ffc107' };
    case 'REBOOTING':
      return { t: '重启中', icon: 'mdi:restart', color: '#6f42c1' };
    case 'POWERING':
      return { t: '断电中', icon: 'mdi:flash-alert', color: '#fd7e14' };
    case 'POWER':
      return { t: '已断电', icon: 'mdi:flash-off', color: '#343a40' };
    case 'DISCONNECTING':
      return { t: '断网中', icon: 'mdi:lan-disconnect', color: '#ff4757' };
    case 'DISCONNECT':
      return { t: '已断网', icon: 'mdi:lan-disconnect', color: '#e74c3c' };
    case 'CONNECTING':
      return { t: '断网恢复中', icon: 'mdi:lan-connect', color: '#00b894' };
    case 'CONNECT':
      return { t: '断网恢复', icon: 'mdi:lan-check', color: '#1e90ff' };
    case 'UNKNOWN':
      return { t: '未知状态', icon: 'mdi:help-circle-outline', color: '#adb5bd' };
    default:
      return { t: '异常', icon: 'mdi:alert-circle', color: '#FF0000' };
  }
};

const formatDisk = (disksInfo: string) => {
  if (!disksInfo) return '—';
  const [count, size, type] = disksInfo.split(':');
  if (!count || !size || !type) return '—';
  return `${size}G ${type}*${count}`;
};

const initTableData = async () => {
  pageData.loading = true;
  const params: Record<string, any> = {
    current: pageData.currentPage,
    size: pageData.pageSize,
    businessStatus: 1,
    sortField: 'buyTime',
    sortOrder: pageData.sortOrder,
  };

  if (pageData.serverIp.trim()) {
    params.serverIp = pageData.serverIp.trim();
  }

  const { data: res } = await useApiFetch('/independent/page', { params });
  pageData.loading = false;

  if (res.code !== 200) {
    pageData.data = [];
    pageData.total = 0;
    return;
  }

  pageData.total = res.data.total || 0;
  pageData.data = (res.data.records || []).map((item: any) => ({
    cpu: item.cpuInfo,
    ram: item.ramInfo,
    hardDisks: formatDisk(item.disksInfo),
    bandwidth: item.bandwidth,
    orderNo: item.orderNo,
    remark: item.memberRemark,
    id: item.id,
    shareIp: item.shareIp,
    hostname: item.serverName || '暂无数据',
    ip: item.serverIp || '暂无数据',
    lineName: item.lineName || '暂无数据',
    port: item.port || '暂无数据',
    system: {
      icon: iconMap[item.systemClass] || 'fa-globe',
      name: item.systemName || '暂无数据',
    },
    buyTime: item.buyTime ? useDateFormat(item.buyTime, 'YYYY-MM-DD HH:mm:ss').value : '暂无数据',
    endTime: item.endTime ? useDateFormat(item.endTime, 'YYYY-MM-DD HH:mm:ss').value : '暂无数据',
    businessStatus:
      item.businessStatus === 1
        ? { t: '正常', type: 'success' }
        : item.businessStatus === -1
        ? { t: '过期', type: 'warning' }
        : item.businessStatus === -2
        ? { t: '删除', type: 'danger' }
        : { t: '未知状态', type: 'danger' },
    serverStatus: () => getRunningStatus(item.serverStatus),
  }));

  await nextTick();
  tableRef.value?.doLayout?.();
};

const handleSearch = () => {
  pageData.currentPage = 1;
  initTableData();
};

const handleSizeChange = (val: number) => {
  pageData.pageSize = val;
  initTableData();
};

const handleCurrentChange = (val: number) => {
  pageData.currentPage = val;
  initTableData();
};

const toggleExpireSort = () => {
  pageData.sortOrder = pageData.sortOrder === 'DESCEND' ? 'ASCEND' : 'DESCEND';
  pageData.currentPage = 1;
  initTableData();
};

const handlePreviewRefund = async (row: any) => {
  pageData.refundLoadingId = row.id;
  const { data: res } = await useApiFetch('/order/server/refund/preview', {
    method: 'post',
    body: {
      serverId: row.id,
      productType: 2,
    },
  });
  pageData.refundLoadingId = '';

  if (res.code !== 200) {
    window.$message?.error(res.msg || '退款试算失败');
    return;
  }

  window.$messagebox({
    title: `退款试算 - ${row.hostname || row.ip || row.id}`,
    message: h(RefundPreviewDialog, {
      data: res.data || {},
    }),
    showCancelButton: true,
    showConfirmButton: true,
    cancelButtonText: '取消',
    confirmButtonText: '申请退款',
    customClass: 'message-box-custom-class0',
    beforeClose: async (action: string, instance: any, done: () => void) => {
      if (action !== 'confirm') {
        done();
        return;
      }

      instance.confirmButtonLoading = true;
      instance.confirmButtonText = '申请中...';

      const { data: executeRes } = await useApiFetch('/order/server/refund/execute', {
        method: 'post',
        body: {
          serverId: row.id,
          productType: 2,
        },
      });

      instance.confirmButtonLoading = false;
      instance.confirmButtonText = '申请退款';

      if (executeRes.code !== 200) {
        window.$message?.error(executeRes.msg || '申请退款失败');
        return;
      }

      window.$message?.success(executeRes.msg || '申请退款成功');
      done();
      initTableData();
    },
  });
};

initTableData();
</script>

<style scoped>
.server-table-container {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.remark-row {
  width: 100%;
  justify-content: center;
}

.remark-content {
  max-width: 100px;
}

.search-bar-value.search-bar-input {
  min-width: 0;
}

@media (min-width: 768px) {
  .search-bar-value.search-bar-input {
    width: 220px;
  }
}

.search-bar-btn {
  height: 36px;
  padding-left: 18px;
  padding-right: 18px;
  font-size: 14px;
  border-radius: 8px;
  font-weight: 500;
}

:deep(.search-bar .el-input) {
  --el-input-height: 36px;
}

:deep(.search-bar .el-input .el-input__wrapper) {
  height: 36px;
  min-height: 36px;
  padding-left: 12px;
  padding-right: 12px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  background-color: #fff;
  box-shadow: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}

:deep(.search-bar .el-input .el-input__wrapper:hover) {
  border-color: #d1d5db;
}

:deep(.search-bar .el-input .el-input__wrapper.is-focus) {
  border-color: var(--el-color-primary, #409eff);
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.12);
}

:deep(.search-bar .el-input__inner) {
  font-size: 14px;
  color: #374151;
}

:deep(.search-bar .el-input__inner::placeholder) {
  color: #9ca3af;
}

:deep(.custom-pagination.is-background .el-pager li:not(.is-disabled).is-active) {
  background-color: var(--el-color-primary);
}

:deep(.custom-pagination.is-background .el-pager li) {
  background-color: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
}

@media (max-width: 767px) {
  :deep(.pagination-mobile.el-pagination) {
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px;
  }

  :deep(.pagination-mobile .el-pager) {
    margin: 0;
  }
}
</style>
