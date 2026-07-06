<template>
  <div class="server-table-container rounded-2xl">
    <!-- 顶部操作区域：手机端垂直堆叠，桌面端横向排列 -->
    <div class="table-top flex flex-col gap-3 pt-0.5 pb-4 md:flex-row md:items-center">
      <div class="top-left w-full md:w-auto">
        <el-button
          size="small"
          class="!h-9 !px-4 !rounded-lg !bg-primary-50 hover:!bg-primary-100 !border !border-primary-200 hover:!border-primary-300 !text-primary-600 hover:!text-primary-700 !font-medium !shadow-none hover:!shadow-sm !transition-all !duration-200"
          @click="myPush('/products/dedicatedCloudServer-buy')"
        >
          <div class="!flex !items-center !gap-1.5">
            <Icon name="mdi:plus" class="!text-base" />
            <span>新建独立服务器</span>
          </div>
        </el-button>
      </div>
      <!-- 查询栏：手机端垂直堆叠、表单项限制最大宽度不拉满屏，桌面端横向排列 -->
      <div class="search-bar flex w-full flex-col gap-2 md:w-auto md:flex-row md:flex-wrap md:items-center">
        <el-select
          v-model="pageData.searchType"
          placeholder="选择类型"
          class="search-bar-select w-full max-w-[240px] md:!max-w-none md:!w-[128px]"
          size="default"
        >
          <el-option label="主机状态" value="status" />
          <el-option label="主机名称" value="hostName" />
          <el-option label="服务器IP" value="serverIp" />
        </el-select>
        <el-select
          v-if="pageData.searchType === 'status'"
          v-model="pageData.status"
          placeholder="请选择主机状态"
          clearable
          class="search-bar-value w-full max-w-[240px] md:!max-w-none md:!w-[160px]"
          size="default"
        >
          <el-option label="创建中" value="CREATING" />
          <el-option label="启动中" value="STARTING" />
          <el-option label="运行中" value="RUNNING" />
          <el-option label="关机中" value="STOPPING" />
          <el-option label="关机" value="STOP" />
          <el-option label="锁定中" value="LOCKING" />
          <el-option label="锁定" value="LOCKED" />
          <el-option label="解锁中" value="UNLOCKING" />
          <el-option label="解锁" value="UNLOCK" />
          <el-option label="系统重装中" value="REINSTALLING" />
          <el-option label="重建中" value="REBUILDING" />
          <el-option label="升级中" value="UPGRADE" />
          <el-option label="删除中" value="DELETING" />
          <el-option label="重启中" value="REBOOTING" />
          <el-option label="断电中" value="POWERING" />
          <el-option label="断电" value="POWER" />
          <el-option label="断网中" value="DISCONNECTING" />
          <el-option label="断网" value="DISCONNECT" />
          <el-option label="断网恢复中" value="CONNECTING" />
          <el-option label="断网恢复" value="CONNECT" />
          <el-option label="未知状态" value="UNKNOWN" />
        </el-select>
        <el-input
          v-else-if="pageData.searchType === 'serverIp'"
          v-model="pageData.serverIp"
          placeholder="请输入服务器IP"
          clearable
          class="search-bar-value search-bar-input w-full max-w-[240px] md:!max-w-none md:!w-[200px]"
          size="default"
          @keyup.enter="handleSearch"
        />
        <el-input
          v-else
          v-model="pageData.hostName"
          placeholder="请输入主机名称"
          clearable
          class="search-bar-value search-bar-input w-full max-w-[240px] md:!max-w-none md:!w-[200px]"
          size="default"
          @keyup.enter="handleSearch"
        />
        <el-button type="primary" size="default" class="search-bar-btn self-start" @click="handleSearch">
          查询
        </el-button>
      </div>
    </div>

    <!-- 表格主体 -->
    <el-table ref="tableRef" size="small" v-loading="pageData.loading" :data="pageData.data" table-layout="auto" style="width: 100%">
      <el-table-column prop="hostname" :label="$t('server_list.hostname')" align="center" />

      <el-table-column prop="remark" label="备注" align="center">
        <template #default="{ row }">
          <div class="remark-row remark-wrapper flex w-full items-center justify-center gap-1">
            <!-- 备注内容显示，不占满宽度以便按钮紧贴文字 -->
            <div class="min-w-0 truncate max-w-full">
              <el-popover
                v-if="row.remark"
                placement="top"
                trigger="hover"
                :content="row.remark"
                :width="300"
                popper-class="remark-popover"
              >
                <template #reference>
                  <div class="remark-content text-gray-700 text-[12px] truncate cursor-pointer hover:text-primary-500 transition-colors">
                    {{ row.remark }}
                  </div>
                </template>
              </el-popover>

              <span v-else class="text-gray-400 text-[12px]">暂无备注</span>
            </div>

            <!-- 编辑图标按钮 -->
            <el-tooltip content="编辑" placement="top">
              <el-button 
                link 
                size="small"
                class="!p-0.5 !min-w-[20px] !h-[20px] hover:!bg-gray-100 !rounded transition-all flex-shrink-0"
                @click.stop="handleEditRemark(row)"
              >
                <Icon name="mdi:pencil-outline" class="text-[14px] text-gray-400 hover:text-primary-500" />
              </el-button>
            </el-tooltip>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="ip" label="IP" align="center" />
      <el-table-column prop="port" label="远程端口" align="center" />
      <el-table-column :label="$t('server_list.dedicated_region_line')" align="center">
        <template #default="{ row }">
          <div class="flex w-full justify-center">
            <span class="text-center text-[12px] leading-snug text-gray-700">{{ row.regionName }} / {{ row.lineName }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column :label="$t('server_list.machine_name')" align="center">
        <template #default="{ row }">
          <div class="flex w-full justify-center">
            <span class="max-w-[200px] truncate text-center text-[12px] leading-snug text-gray-700" :title="row.machineName">
              {{ row.machineName }}
            </span>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="system" :label="$t('server_list.system')" align="center">
        <template #default="{ row }">
          <div class="flex justify-center">
            <el-tooltip :content="row.system.name" placement="right">
              <el-button circle>
                <Icon :name="row.system.icon" style="font-size: 23px" />
              </el-button>
            </el-tooltip>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="config" :label="$t('server_list.configuration')" align="center">
        <template #default="{ row }">
          <div class="flex w-full justify-center">
            <div class="text-[13px]" v-html="row.config" />
          </div>
        </template>
      </el-table-column>

      <el-table-column prop="buyTime" :label="$t('server_list.purchase_time')" align="center" />
      <el-table-column prop="endTime" align="center" min-width="168">
        <template #header>
          <span class="inline-flex items-center gap-0.5 cursor-pointer select-none" @click="toggleExpireSort">
            {{ $t('server_list.expiration_time') }}
            <Icon
              :name="pageData.sortField === 'endTime' && pageData.sortOrder === 'ASCEND' ? 'mdi:chevron-up' : 'mdi:chevron-down'"
              class="text-base"
              :class="pageData.sortField === 'endTime' ? 'text-gray-600' : 'text-gray-300'"
            />
          </span>
        </template>
        <template #default="{ row }">
          <div class="flex flex-col items-center gap-0.5 leading-snug">
            <span>{{ row.endTime }}</span>
            <span
              v-if="row.expireDaysHint"
              class="text-[12px]"
              :class="row.expireHintTone === 'warning' ? 'text-warning-600' : row.expireHintTone === 'danger' ? 'text-error-600' : 'text-gray-500'"
            >
              {{ row.expireDaysHint }}
            </span>
          </div>
        </template>
      </el-table-column>

      <!-- 业务状态 -->
      <el-table-column :label="$t('server_list.business_status')" align="center">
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

      <!-- 运行状态：列宽 + nowrap，避免「运行中」被挤成两行 -->
      <el-table-column :label="$t('server_list.running_status')" align="center">
        <template #default="{ row }">
          <div class="flex w-full justify-center">
            <span
              class="inline-flex max-w-full shrink-0 flex-nowrap items-center gap-1.5 whitespace-nowrap rounded-full border border-gray-200 bg-gray-50 px-2.5 py-0.5"
            >
              <Icon :name="row.serverStatus().icon" class="shrink-0 text-[16px] text-gray-500" />
              <span
                class="shrink-0 whitespace-nowrap text-[12px] font-semibold leading-4"
                :style="{ color: row.serverStatus().color }"
              >
                {{ row.serverStatus().t }}
              </span>
            </span>
          </div>
        </template>
      </el-table-column>

      <!-- 操作列 -->
      <el-table-column v-if="props.activeName !== -2" :label="$t('server_list.operation')" align="center">
        <template #default="{ row }">
          <div class="flex items-center justify-center gap-2">
            <!-- 管理按钮：使用全局样式类 -->
            <el-button class="table-action-btn" @click="handleManage(row)">
              {{ $t('server_list.management') }}
            </el-button>

            <!-- 更多下拉按钮：使用全局样式类 -->
            <el-dropdown
              trigger="click"
              style="z-index: 999999"
              @visible-change="(val) => handleDropdownVisible(val, row)"
            >
              <el-button class="table-action-btn">
                {{ $t('server_list.more') }}
                <Icon name="mdi:chevron-down" class="action-dropdown-icon" />
              </el-button>

              <template #dropdown>
                <el-dropdown-menu class="!rounded-xl !p-1">
                  <el-dropdown-item
                    v-for="(item, index) in buttonStatuses"
                    :key="index"
                    :disabled="item.disabled"
                    class="!rounded-lg"
                    @click="HandleClickBtn(item.value, row)"
                  >
                    <Icon :name="item.icon" class="mr-2" />
                    <span class="text-[13px]">{{ item.label }}</span>
                  </el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>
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
import { ref, computed, getCurrentInstance } from 'vue';
import { useDateFormat } from '@vueuse/core';
import { useMediaQuery } from '@vueuse/core';
import { formatExpireDaysHint, getExpireHintTone } from '@/utils/expireDaysHint';

const { t } = useI18n();
const isMobile = useMediaQuery('(max-width: 767px)');
const { myPush } = useLocaleRouter();
import { serverStore } from '@/store/modules/server/dedserver';
import AddRemarkDialog from './dialog/addRemarkDialog.vue';

const { appContext } = getCurrentInstance()!;

const server = serverStore();
const router = useRouter();
const route = useRoute();
const props = defineProps({
  activeName: {
    type: Number,
    default: 1,
  },
});
// 分页数据
const pageData = reactive({
  currentPage: 1,
  pageSize: 12,
  searchType: 'status' as 'status' | 'hostName' | 'serverIp',
  status: '' as string,
  hostName: '',
  serverIp: '',
  sortField: 'buyTime' as 'buyTime' | 'endTime',
  sortOrder: 'DESCEND' as 'ASCEND' | 'DESCEND',
  data: [],
  loading: false,
  total: 0,
});

// 初始化数据
const initTableData = async () => {
  pageData.loading = true;
  const params: Record<string, any> = {
    current: pageData.currentPage,
    size: pageData.pageSize,
    businessStatus: props.activeName,
    sortField: pageData.sortField,
    sortOrder: pageData.sortOrder,
  };
  if (pageData.searchType === 'status' && pageData.status) params.status = pageData.status;
  if (pageData.searchType === 'hostName' && pageData.hostName?.trim()) params.serverName = pageData.hostName.trim();
  if (pageData.searchType === 'serverIp' && pageData.serverIp?.trim()) params.serverIp = pageData.serverIp.trim();
  const { data: res } = await useApiFetch('/independent/page', {
    params,
  });
  pageData.loading = false;
  if (res.code === 200) {
    console.log(res, 'res');
    pageData.total = res.data.total;
    const iconMap: any = {
      windows: 'devicon:windows8', // Windows
      macos: 'logos:apple', // macOS
      ubuntu: 'logos:ubuntu', // Ubuntu
      debian: 'logos:debian', // Debian
      fedora: 'logos:fedora', // Fedora
      redhat: 'logos:redhat', // Red Hat
      centos: 'logos:centos-icon', // CentOS
      arch: 'logos:archlinux', // Arch Linux
      android: 'devicon:android', // Android
      ios: 'logos:apple', // iOS
      chromeos: 'simple-icons:googlechrome', // Chrome OS
      opensuse: 'logos:opensuse', // openSUSE
      manjaro: 'logos:manjaro', // Manjaro
      linuxmint: 'logos:linux-mint', // Linux Mint
      kali: 'simple-icons:kalilinux', // Kali Linux
      alpine: 'simple-icons:alpinelinux', // Alpine Linux
      oraclelinux: 'logos:oracle', // Oracle Linux
      raspbian: 'logos:raspberry-pi', // Raspbian
      solaris: 'logos:solarwinds', // Solaris (尝试使用 logos 库中的 sun 图标)
      freebsd: 'logos:freebsd', // FreeBSD
    };
    pageData.data = res.data.records.map((item: any) => {
      console.log(item, 'item');
      console.log(iconMap[item.systemClass], 'PPPPPPP');
      const icon = iconMap[item.systemClass] || 'fa-globe'; // 默认使用 'logos:freebsd'
      let str = '';

      if (item?.disksInfo) {
        str = `${item?.disksInfo.split(':')[1]}G ${item?.disksInfo.split(':')[2]}*${item?.disksInfo.split(':')[0]}`;
      } else {
        str = '-';
      }
      return {
        availableId: item.availableId,
        cpu: item.cpuInfo,
        ram: item.ramInfo,
        hardDisks: str,
        bandwidth: item.bandwidth,
        lineId: item.lineId,
        defense: item.defense,
        orderNo: item.orderNo,
        remark: item.memberRemark,
        id: item.id,
        shareIp: item.shareIp,
        hostname: item.serverName || '暂无数据',

        ip: item.serverIp || '暂无数据',

        regionName: item.regionName || '暂无数据',
        lineName: item.lineName || '暂无数据',
        machineName: item.machineName || '暂无数据',
        port: item.port || '暂无数据',
        system: {
          icon: icon,
          name: item.systemName,
        },
        config: `<div class="flex flex-col items-center gap-1.5">
    <span class="inline-flex w-fit items-center whitespace-nowrap rounded-full border border-primary-200 bg-primary-50 px-2.5 py-0.5 text-[11px] leading-4">
      <svg class="mr-1.5" width="13" height="13" viewBox="0 0 24 24"><path fill="#6366f1" d="M6 18h12v2H6zm1-4h10v2H7zm-3-4h16v2H4zm2-4h12v2H6zm-2-4h16v2H4z"/></svg>
      <span class="text-gray-600 mr-1">CPU</span>
      <span class="font-mono font-semibold text-gray-900">${item.cpuInfo || '—'}</span>
    </span>

    <span class="inline-flex w-fit items-center rounded-full border border-gray-200 bg-gray-50 px-2.5 py-0.5 text-[11px] leading-4">
      <svg class="mr-1.5" width="13" height="13" viewBox="0 0 24 24"><path fill="#9ca3af" d="M17 17h7v2h-7zm-10 0h7v2H7zm10-6h7v2h-7zm-10 0h7v2H7zM2 7h2v10H2zm3 0h2v10H5zm3 0h2v10H8zM2 5h10v2H2zm0 12h10v2H2z"/></svg>
      <span class="text-gray-500 mr-1">内存</span>
      <span class="font-mono font-semibold text-gray-900">${item.ramInfo || '—'}</span>
      <span class="font-mono text-gray-600 ml-0.5">G</span>
    </span>

    <span class="inline-flex w-fit items-center rounded-full border border-gray-200 bg-gray-50 px-2.5 py-0.5 text-[11px] leading-4">
      <svg class="mr-1.5" width="13" height="13" viewBox="0 0 24 24"><path fill="#9ca3af" d="M12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4s4 1.79 4 4s-1.79 4-4 4m-6-2.5c0-.28.22-.5.5-.5H8V7c0-.28.22-.5.5-.5s.5.22.5.5v7c0 .28-.22.5-.5.5H6.5c-.28 0-.5-.22-.5-.5m9 0c0 .28.22.5.5.5h1.5c.28 0 .5-.22.5-.5v-7c0-.28-.22-.5-.5-.5s-.5.22-.5.5v6h-1c-.28 0-.5.22-.5.5M12 2A10 10 0 0 0 2 12a10 10 0 0 0 10 10a10 10 0 0 0 10-10A10 10 0 0 0 12 2"/></svg>
      <span class="text-gray-500 mr-1">带宽</span>
      <span class="font-mono font-semibold text-gray-900">${item.bandwidth || '—'}</span>
      <span class="font-mono text-gray-600 ml-0.5">Mbps</span>
    </span>

    <span class="inline-flex w-fit items-center whitespace-nowrap rounded-full border border-gray-200 bg-gray-50 px-2.5 py-0.5 text-[11px] leading-4">
      <svg class="mr-1.5" width="13" height="13" viewBox="0 0 24 24"><path fill="#9ca3af" d="M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2m0 2v16h12V4zm7 14v2h-2v-2zm0-12v10h-2V6z"/></svg>
      <span class="text-gray-500 mr-1">硬盘</span>
      <span class="font-mono font-semibold text-gray-900">${str || '—'}</span>
    </span>
  </div>
`,

        memberNo: item.memberNo || '暂无数据',
        buyTime: item.buyTime ? useDateFormat(item.buyTime, 'YYYY-MM-DD HH:mm:ss') : '暂无数据',
        endTime: item.endTime ? useDateFormat(item.endTime, 'YYYY-MM-DD HH:mm:ss') : '暂无数据',
        expireDaysHint: formatExpireDaysHint(item.endTime, t),
        expireHintTone: getExpireHintTone(item.endTime),
        businessStatus:
          item.businessStatus === 1
            ? { t: '正常', type: 'success' }
            : item.businessStatus === -1
            ? { t: '过期', type: 'warning' }
            : item.businessStatus === -2
            ? { t: '删除', type: 'danger' }
            : { t: '未知状态', type: 'danger' },
        // 创建中 运行中 关机 锁定
        // 创建中 运行中 关机 锁定 等状态的图标（使用 mdi 系列，Iconify 稳定可用）
        serverStatus: () => {
          switch (item.serverStatus) {
            case 'CREATING':
              return {
                t: '创建中',
                icon: 'mdi:progress-wrench',
                color: '#FFA500',
              };
            case 'STARTING':
              return {
                t: '启动中',
                icon: 'mdi:play-circle-outline',
                color: '#17a2b8',
              };
            case 'RUNNING':
              return {
                t: '运行中',
                icon: 'mdi:server',
                color: '#1AC45D',
              };
            case 'STOPPING':
              return {
                t: '关机中',
                icon: 'mdi:progress-close',
                color: '#FF8C00',
              };
            case 'STOP':
              return {
                t: '关机',
                icon: 'mdi:power',
                color: '#FF6347',
              };
            case 'LOCKING':
              return {
                t: '锁定中',
                icon: 'mdi:lock-clock',
                color: '#A9A9A9',
              };
            case 'LOCKED':
              return {
                t: '锁定',
                icon: 'mdi:lock',
                color: '#808080',
              };
            case 'UNLOCKING':
              return {
                t: '解锁中',
                icon: 'mdi:lock-open-variant-outline',
                color: '#6c757d',
              };
            case 'UNLOCK':
              return {
                t: '解锁',
                icon: 'mdi:lock-open-variant',
                color: '#20c997',
              };
            case 'REINSTALLING':
              return {
                t: '系统重装中',
                icon: 'mdi:desktop-classic',
                color: '#FFD700',
              };
            case 'REBUILDING':
              return {
                t: '重建中',
                icon: 'tabler-refresh-dot',
                color: '#007bff',
              };
            case 'DELETING':
              return {
                t: '删除中',
                icon: 'mdi-delete',
                color: '#dc3545',
              };
            case 'UPGRADE':
              return {
                t: '升级中',
                icon: 'mdi:progress-wrench',
                color: '#ffc107',
              };
            case 'REBOOTING':
              return {
                t: '重启中',
                icon: 'mdi:restart',
                color: '#6f42c1',
              };
            case 'POWERING':
              return {
                t: '断电中',
                icon: 'mdi:flash-alert',
                color: '#fd7e14',
              };
            case 'POWER':
              return {
                t: '断电',
                icon: 'mdi:flash-off',
                color: '#343a40',
              };
            case 'DISCONNECTING':
              return {
                t: '断网中',
                icon: 'mdi:lan-disconnect',
                color: '#ff4757',
              };
            case 'DISCONNECT':
              return {
                t: '断网',
                icon: 'mdi:lan-disconnect',
                color: '#e74c3c',
              };
            case 'CONNECTING':
              return {
                t: '断网恢复中',
                icon: 'mdi:lan-connect',
                color: '#00b894',
              };
            case 'CONNECT':
              return {
                t: '断网恢复',
                icon: 'mdi:lan-check',
                color: '#1e90ff',
              };
            case 'UNKNOWN':
              return {
                t: '未知状态',
                icon: 'mdi:help-circle-outline',
                color: '#adb5bd',
              };
            default:
              return {
                t: '异常',
                icon: 'mdi:alert-circle',
                color: '#FF0000',
              };
          }
        },
        osClass: item.osClass || '暂无数据',
      };
    });
  }
  await nextTick();
  tableRef.value?.doLayout?.();
};
const tableRef = ref<{ doLayout: () => void } | null>(null);
watch(
  () => props.activeName,
  () => {
    pageData.sortField = 'buyTime';
    pageData.sortOrder = 'DESCEND';
    pageData.currentPage = 1;
    initTableData();
  },
  { immediate: true },
);
const handleSizeChange = (val: number) => {
  pageData.pageSize = val;
  pageData.currentPage = 1;
  initTableData();
};
const handleCurrentChange = (val: number) => {
  console.log(`current page: ${val}`);
  pageData.currentPage = val;
  initTableData();
};

// 下拉菜单数据
const dropdownData = ref([
  { label: '开机', value: '开机', icon: 'mdi:power' },
  { label: '关机', value: '关机', icon: 'mdi:power-off' },
  // { label: '重设密码', value: '重设密码', icon: 'mdi:lock-reset' },
  { label: '重启', value: '重启', icon: 'mdi:restart' },
  // { label: 'VNC连接', value: 'VNC连接', icon: 'mdi:monitor-eye' },
  // { label: '重装系统', value: '重装系统', icon: 'mdi:desktop-classic' },
  { label: '断开电源', value: '断开电源', icon: 'mdi:power-plug-off' },
  { label: '续费', value: '续费', icon: 'mdi:wallet-plus-outline' },
  { label: '升级', value: '升级', icon: 'mdi:arrow-up-bold-circle-outline' },
  { label: 'PUSH过户', value: 'PUSH过户', icon: 'mdi-transfer' },
]);

const handleManage = (row: any) => {
  myPush(`/console/dedserver-admin?id=${row.id}&lineId=${row.lineId}`);
};

// 查询（类型 + 对应值）
const handleSearch = () => {
  pageData.currentPage = 1;
  initTableData();
};

// 到期时间排序：首次点击切到 endTime 降序，再次点击切换升/降序
const toggleExpireSort = () => {
  if (pageData.sortField !== 'endTime') {
    pageData.sortField = 'endTime';
    pageData.sortOrder = 'DESCEND';
  } else {
    pageData.sortOrder = pageData.sortOrder === 'DESCEND' ? 'ASCEND' : 'DESCEND';
  }
  pageData.currentPage = 1;
  initTableData();
};

// 状态规则：业务状态 + 运行状态共同决定可用操作
const stateRules: Record<string, Record<string, string[]>> = {
  正常: {
    创建中: [],
    启动中: [],
    运行中: ['开机', '关机', '重启', '断开电源', '续费', '升级', 'PUSH过户'],
    关机中: [],
    关机: ['开机', '续费', '升级'],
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
    断电: ['开机', '续费', '升级'],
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
  return dropdownData.value.map((btn) => ({
    ...btn,
    disabled: !enabledButtons.includes(btn.value),
  }));
}
// 按钮状态(使用 ref 而不是 computed,以便在下拉菜单打开时动态修改)
const buttonStatuses: any = ref(dropdownData.value);

// 下拉菜单显示状态变更触发
const handleDropdownVisible = (visible: boolean, row: any) => {
  // visible 为 true 代表下拉菜单正在打开
  if (visible) {
    // 1. 获取计算后的状态
    const statusData = computeButtonStatus(row.businessStatus.t, row.serverStatus().t);

    // 2. 赋值给响应式变量
    buttonStatuses.value = statusData;

    console.log(statusData, '最终数据');
  }
};

// // 处理按钮点击事件
const HandleClickBtn = async (value: string, row: any) => {
  console.log(row, 'buttonStatusesbuttonStatuses');
  const enabledButtons = getEnabledButtons(row.businessStatus.t, row.serverStatus().t);
  if (!enabledButtons.includes(value)) return;

  await myPush(
    `/console/dedcloudServer?id=${row.id}&shareIp=${row.shareIp}&lineId=${row.lineId}&availableId=${row.availableId}`
  );
  // // 初始化云服务器详情页数据
  await server.getServerDetail(route.query.id as any);
  await server.btnClick(value, route.query.id, appContext);
  initTableData();
};

// 显示备注弹窗
const handleEditRemark = (row: any) => {
  window.$messagebox({
    title: '提示',
    message: h(AddRemarkDialog, { remark: row.remark }),
    showCancelButton: true,
    showConfirmButton: true,
    cancelButtonText: '取消',
    confirmButtonText: '确认',
    customClass: 'message-box-custom-class0',
    beforeClose: async (action, instance: any, done) => {
      if (action === 'confirm') {
        instance.confirmButtonLoading = true;
        instance.confirmButtonText = 'Loading...';

        const { data: res } = await useApiFetch('/independent/editRemark', {
          method: 'post',
          body: {
            id: String(row.id),
            memberRemark: instance.message.component.exposed.model.remark,
          },
        });

        if (res.code === 200) {
          window.$message.success('修改备注成功');
          initTableData();

          done();
        }

        instance.confirmButtonText = '确认';
        instance.confirmButtonLoading = false;
      } else {
        done();
      }
    },
  });
};
</script>
<style scoped>
/* 手机端表格容器允许横向滚动，避免挤压布局 */
.server-table-container {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

/* 备注行：撑满单元格并水平居中，避免图标挤压导致偏左 */
.remark-row {
  width: 100%;
  justify-content: center;
}

/* 备注内容样式 */
.remark-content {
  max-width: 100px;
}

/* 搜索栏：与云服务器列表一致；手机端由 Tailwind 控制宽度与最大宽度 */
.search-bar-select {
  min-width: 0;
}
@media (min-width: 768px) {
  .search-bar-select {
    width: 128px;
  }
  .search-bar-value {
    width: 160px;
  }
  .search-bar-value.search-bar-input {
    width: 200px;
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
:deep(.search-bar .el-select),
:deep(.search-bar .el-input) {
  --el-input-height: 36px;
}
:deep(.search-bar .el-select .el-input__wrapper),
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
:deep(.search-bar .el-select .el-input__wrapper:hover),
:deep(.search-bar .el-input .el-input__wrapper:hover) {
  border-color: #d1d5db;
}
:deep(.search-bar .el-select .el-input__wrapper.is-focus),
:deep(.search-bar .el-input .el-input__wrapper.is-focus) {
  border-color: var(--el-color-primary, #409eff);
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.12);
}
:deep(.search-bar .el-input__inner),
:deep(.search-bar .el-select .el-input__inner) {
  font-size: 14px;
  color: #374151;
}
:deep(.search-bar .el-input__inner::placeholder),
:deep(.search-bar .el-select .el-input__inner::placeholder) {
  color: #9ca3af;
}
:deep(.search-bar .el-select .el-input .is-focus .el-input__wrapper) {
  box-shadow: none;
}

/* 备注 popover 样式 */
:deep(.remark-popover) {
  max-width: 300px;
  word-break: break-word;
}

/* 分页定制 */
:deep(.custom-pagination.is-background .el-pager li:not(.is-disabled).is-active) {
  background-color: var(--el-color-primary);
}
:deep(.custom-pagination.is-background .el-pager li) {
  background-color: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
}

/* 手机端分页：共 X 条与页码按钮同一行，可换行避免溢出 */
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
