<template>
  <div class="server-table-container">
    <!-- 顶部操作区域 -->
    <div class="table-top pr-4">
      <div class="top-left">
        <el-button
          class="!bg-gradient-to-br !min-h-[36px] !from-[#409eff] !to-[#67c23a] !border-none !transition-all !duration-300 hover:!translate-y-0.5 hover:!shadow-[0_4px_12px_rgba(0,0,0,0.15)] !text-white !rounded-full !px-4 !py-2 !flex !items-center"
          @click="myPush('/products/dedicatedCloudServer-buy')"
        >
          <div class="!flex !items-center">
            <Icon name="mdi:plus" class="!mr-1 !text-xl" />
            <span class="hidden md:!block">新建独立服务器</span>
          </div>
        </el-button>
      </div>
      <div class="top-right">
        <el-input
          v-model="pageData.searchKey"
          @input="inputH"
          :placeholder="$t('server_list.search_hostname_ip')"
          clearable
          class="search-input md:w-[300px]"
        >
          <template #prefix>
            <Icon name="mdi:magnify" class="search-icon" />
          </template>
        </el-input>
      </div>
    </div>

    <el-divider class="!my-4" />

    <!-- 表格主体 -->
    <el-table v-loading="pageData.loading" :data="pageData.data" stripe>
      <el-table-column min-width="150px" prop="hostname" :label="$t('server_list.hostname')" />

      <el-table-column prop="remark" label="备注" min-width="150px">
        <template #default="{ row }">
          <div class="remark-wrapper flex items-center gap-2">
            <!-- 管理员备注：使用 el-popover 展示完整内容 -->
            <el-popover
              v-if="row.remark"
              placement="top"
              trigger="hover"
              :content="row.remark"
              popper-class="NPopoverdefault"
            >
              <template #reference>
                <div class="remark-content">{{ row.remark || '暂无数据' }}</div>
              </template>
            </el-popover>

            <span v-else>暂无数据</span>

            <!-- 图标按钮触发备注编辑弹窗 -->
            <Icon name="twemoji:writing-hand" class="!mr-1 !text-xl cursor-pointer" @click="handleEditRemark(row)" />
          </div>
        </template>
      </el-table-column>
      <el-table-column min-width="110px" prop="ip" label="IP" />
      <el-table-column min-width="110px" prop="port" label="远程端口" />
      <el-table-column min-width="110px" prop="lineName" label="线路名称" />
      <el-table-column prop="system" :label="$t('server_list.system')">
        <template #default="{ row }">
          <el-tooltip :content="row.system.name" placement="right">
            <el-button circle>
              <Icon :name="row.system.icon" style="font-size: 23px" />
            </el-button>
          </el-tooltip>
        </template>
      </el-table-column>
      <el-table-column min-width="150px" prop="config" :label="$t('server_list.configuration')">
        <template #default="{ row }">
          <ul>
            <li style="color: var(--el-menu-active-color)" class="text-[13px]" v-html="row.config"></li>
          </ul>
        </template>
      </el-table-column>

      <el-table-column min-width="180px" prop="buyTime" :label="$t('server_list.purchase_time')" />
      <el-table-column min-width="180px" prop="endTime" :label="$t('server_list.expiration_time')" />

      <!-- 业务状态 -->
      <el-table-column min-width="90px" fixed="right" :label="$t('server_list.business_status')">
        <template #default="{ row }">
          <el-button text :type="row.businessStatus.type">
            {{ row.businessStatus.t }}
          </el-button>
        </template>
      </el-table-column>

      <!-- 运行状态 -->
      <el-table-column min-width="120px" fixed="right" :label="$t('server_list.running_status')">
        <template #default="{ row }">
          <span :style="{ color: row.serverStatus().color }" class="flex items-center gap-1">
            <Icon :name="row.serverStatus().icon" class="text-xl" />
            <span> {{ row.serverStatus().t }}</span>
          </span>
        </template>
      </el-table-column>

      <!-- 操作列 -->
      <el-table-column v-if="props.activeName !== -2" :label="$t('server_list.operation')" width="120" fixed="right">
        <template #default="{ row }">
          <el-button type="text" @click="handleManage(row)"> {{ $t('server_list.management') }}</el-button>

          <el-dropdown
            trigger="click"
            style="z-index: 999999"
            @visible-change="(val) => handleDropdownVisible(val, row)"
          >
            <el-button type="text">
              {{ $t('server_list.more') }}
              <Icon name="mdi:chevron-down" class="ml-1" />
            </el-button>

            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item
                  v-for="(item, index) in buttonStatuses"
                  :key="index"
                  :disabled="item.disabled"
                  @click="HandleClickBtn(item.value, row)"
                >
                  <Icon :name="item.icon" class="mr-1" />
                  {{ item.label }}
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </template>
      </el-table-column>
    </el-table>
    <el-divider class="!my-4" />
    <el-pagination
      v-model:current-page="pageData.currentPage"
      v-model:page-size="pageData.pageSize"
      :page-sizes="[12, 24, 36, 48]"
      layout="total, sizes, prev, pager, next"
      :total="pageData.total"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    />
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, getCurrentInstance } from 'vue';
import { useDateFormat, useDebounceFn } from '@vueuse/core';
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
  searchKey: '',
  data: [],
  loading: false,
  total: 0,
});

// 初始化数据
const initTableData = async () => {
  pageData.loading = true;
  const { data: res } = await useApiFetch('/independent/page', {
    params: {
      current: pageData.currentPage,
      size: pageData.pageSize,
      ...(pageData.searchKey ? { searchKey: pageData.searchKey } : {}),
      businessStatus: props.activeName,
    },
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

        lineName: item.lineName || '暂无数据',
        port: item.port || '暂无数据',
        system: {
          icon: icon,
          name: item.systemName,
        },
        config: `
CPU：${item.cpuInfo || '0'}<br/>
内存：${item.ramInfo || '0'}G <br/>
带宽：${item.bandwidth || '0'}Mbps <br/>
硬盘：${str}
          `,
        memberNo: item.memberNo || '暂无数据',
        buyTime: item.buyTime ? useDateFormat(item.buyTime, 'YYYY-MM-DD HH:mm:ss') : '暂无数据',
        endTime: item.endTime ? useDateFormat(item.endTime, 'YYYY-MM-DD HH:mm:ss') : '暂无数据',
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
                t: '已关机',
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
                t: '已解锁',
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
                t: '已断电',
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
                t: '已断网',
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
};
watch(
  () => props.activeName,
  () => {
    console.log(props.activeName);
    initTableData();
  },
  { immediate: true } // 不立即执行，仅在 activeName 变化时触发
);
const handleSizeChange = (val: number) => {
  console.log(`${val} items per page`);
  pageData.pageSize = val;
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
  { label: '同步', value: '同步', icon: 'mdi:sync' },
  { label: '续费', value: '续费', icon: 'mdi:wallet-plus-outline' },
  { label: '升级', value: '升级', icon: 'mdi:arrow-up-bold-circle-outline' },
  { label: 'Plus过户', value: 'Plus过户', icon: 'mdi-transfer' },
]);

const handleManage = (row: any) => {
  myPush(`/console/dedserver-admin?id=${row.id}&lineId=${row.lineId}`);
};

const debouncedFn = useDebounceFn(() => {
  initTableData();
}, 1000);
// 搜索
const inputH = () => {
  debouncedFn();
};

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
    运行中: ['开机', '关机', '重设密码', '重启', 'VNC连接', '重装系统', '断开电源', '同步', '续费', '升级', 'Plus过户'],
  },

  过期: {
    已关机: ['续费', '同步'],
    // 如果以后有 “xxx中” 的过期状态，同样只给 ['同步'] 就行
  },
};
function computeButtonStatus(businessStatus: string, runStatus: string) {
  console.log(businessStatus, runStatus, '/////');
  // 获取允许启用的按钮
  const enabledButtons = stateRules[businessStatus]?.[runStatus] || [];
  console.log(enabledButtons, 'enabledButtons');
  // 遍历按钮数据，计算每个按钮的禁用状态
  return dropdownData.value.map((btn) => ({
    ...btn,
    disabled: !enabledButtons.includes(btn.value), // 不在启用列表则禁用
  }));
}
// 打开下拉
// 下拉菜单显示状态变更触发
const handleDropdownVisible = (visible: boolean, row: any) => {
  // visible 为 true 代表下拉菜单正在打开
  if (visible) {
    // console.log('菜单打开，计算数据...');

    // 1. 获取计算后的状态
    const statusData = computeButtonStatus(row.businessStatus.t, row.serverStatus().t);

    // 2. 赋值给响应式变量
    // 【重要】请确保这里的变量名与你 template 中 v-for 遍历的变量名一致！
    // 根据你提供的 Template，这里应该是 buttonStatuses
    buttonStatuses.value = statusData;

    console.log(statusData, '最终数据');
  }
};

// // 计算按钮状态
const buttonStatuses: any = computed(() => dropdownData.value);

// // 处理按钮点击事件
const HandleClickBtn = async (value: string, row: any) => {
  console.log(row, 'buttonStatusesbuttonStatuses');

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

        const { data: res } = await useApiFetch('/cloud/server/editRemark', {
          method: 'post',
          body: {
            id: row.id,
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

<style lang="scss" scoped>
:deep(.el-table--fit) {
  width: 100%;
}

.server-table-container {
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.table-top {
  display: flex;
  justify-content: space-between;
  align-items: center;

  .top-left {
    .el-button {
      background: linear-gradient(135deg, #409eff, #67c23a);
      border: none;
      transition: all 0.3s;

      &:hover {
        transform: translateY(2px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      }
    }
  }

  .top-right {
    .search-input {
      .search-icon {
        color: #909399;
      }
    }
  }
}

.table-main {
  .custom-table {
    border-radius: 8px;

    background: #fff;

    :deep(.el-table__header) {
      background: #eef1f6;

      th {
        background: #eef1f6;
        color: #303133;
        font-weight: 600;
      }
    }
  }
}

.el-dropdown {
  margin-left: 10px;
}

.mr-1 {
  margin-right: 4px;
}

.ml-1 {
  margin-left: 4px;
}
</style>
