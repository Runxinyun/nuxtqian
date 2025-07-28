<template>
  <div class="server-table-container">
    <!-- 顶部操作区域 -->
    <div class="table-top">
      <div class="top-left">
        <el-button
          class="!bg-gradient-to-br !min-h-[36px] !from-[#409eff] !to-[#67c23a] !border-none !transition-all !duration-300 hover:!translate-y-0.5 hover:!shadow-[0_4px_12px_rgba(0,0,0,0.15)] !text-white !rounded-full !px-4 !py-2 !flex !items-center"
          @click="myPush('/products/cloud-server-buy')"
        >
          <div class="!flex !items-center">
            <Icon name="mdi:plus" class="!mr-1 !text-xl" />
            <span class="hidden md:!block">{{ $t('server_list.create_server') }}</span>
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
    <div class="table-main">
      <el-table
        v-loading="pageData.loading"
        :data="pageData.data"
        class="custom-table !max-w-[94vw] md:!max-w-[80vw]"
        stripe
      >
        <el-table-column prop="hostname" :label="$t('server_list.hostname')" min-width="120px" />
        <!-- <el-table-column prop="remark" label="备注" min-width="120px">
          <template #default="{ row }">
            <el-input @blur="blurRemark(row)" v-model="row.remark" placeholder="请输入备注"></el-input>
          </template>
        </el-table-column> -->

        <el-table-column prop="remark" label="备注" min-width="150px">
          <template #default="{ row }">
            <div class="remark-wrapper flex items-center gap-2">
              <!-- 管理员备注：使用 el-popover 展示完整内容 -->
              <el-popover placement="top" trigger="hover" :content="row.remark" popper-class="NPopoverdefault">
                <template #reference>
                  <div class="remark-content">{{ row.remark || '暂无数据' }}</div>
                </template>
              </el-popover>

              <!-- 图标按钮触发备注编辑弹窗 -->
              <Icon name="twemoji:writing-hand" class="!mr-1 !text-xl cursor-pointer" @click="handleEditRemark(row)" />
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="ip" label="IP" />
        <el-table-column prop="lineName" :label="$t('server_list.cloud_line_name')" />
        <el-table-column prop="system" :label="$t('server_list.system')">
          <template #default="{ row }">
            <el-tooltip :content="row.system.name" placement="right">
              <el-button circle>
                <Icon :name="row.system.icon" style="font-size: 23px" />
              </el-button>
            </el-tooltip>
          </template>
        </el-table-column>
        <el-table-column prop="config" :label="$t('server_list.configuration')">
          <template #default="{ row }">
            <ul>
              <li style="color: var(--el-menu-active-color)" class="text-[13px]">
                {{ $t('server_list.specifications') }}: {{ row.cpu || '------' }}核 {{ row.ram || '------' }}G
              </li>
              <li style="color: var(--el-menu-active-color)" class="text-[13px]">
                {{ $t('server_list.bandwidth') }}: {{ row.bandwidth || '------' }}Mbps
              </li>
              <li style="color: var(--el-menu-active-color)" class="text-[13px]">
                {{ $t('server_list.data_disk') }}: {{ row.hardDisks || '------' }}G
              </li>
            </ul>
          </template>
        </el-table-column>
        <el-table-column prop="buyTime" :label="$t('server_list.purchase_time')" />
        <el-table-column prop="endTime" :label="$t('server_list.expiration_time')" />

        <!-- 业务状态 -->
        <el-table-column :label="$t('server_list.business_status')">
          <template #default="{ row }">
            <el-tag :type="row.businessStatus.type">
              {{ row.businessStatus.t }}
            </el-tag>
          </template>
        </el-table-column>

        <!-- 运行状态 -->
        <el-table-column :label="$t('server_list.running_status')">
          <template #default="{ row }">
            <span :style="{ color: row.serverStatus().color }" class="status-text">
              <Icon :name="row.serverStatus().icon" class="mr-1 text-xl" />
              {{ row.serverStatus().t }}
            </span>
          </template>
        </el-table-column>

        <!-- 操作列 -->
        <el-table-column :label="$t('server_list.operation')" width="180" fixed="right">
          <template #default="{ row }">
            <el-button type="text" @click="handleManage(row)">{{ $t('server_list.management') }}</el-button>
            <el-dropdown trigger="click">
              <el-button type="text" @click="openDropdown(row)">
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
    </div>
    <el-divider class="!my-4" />
    <el-pagination
      v-model:current-page="pageData.currentPage"
      size="small"
      :pager-count="3"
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
import { serverStore } from '@/store/modules/server/index';
import AddRemarkDialog from './dialog/addRemarkDialog.vue';

const { appContext } = getCurrentInstance()!;

const server = serverStore();
const router = useRouter();
const route = useRoute();
const props = defineProps({
  activeName: {
    type: String,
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
  const { data: res } = await useApiFetch('/member/cloud/server/page', {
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
      const icon = iconMap[item.osClass] || 'fa-globe'; // 默认使用 'logos:freebsd'
      return {
        availableId: item.availableId,
        cpu: item.cpu,
        ram: item.ram,
        bandwidth: item.bandwidth,
        hardDisks: item.hardDisks,
        lineId: item.lineId,
        defense: item.defense,
        orderNo: item.orderNo,
        remark: item.memberRemark,
        id: item.id,
        shareIp: item.shareIp,
        hostname: item.hostName || '暂无数据',
        ...(item.shareIp === 1 ? { ip: item.masterIp || '暂无数据' } : { ip: item.publicIp || '暂无数据' }),
        lineName: item.lineName || '暂无数据',
        system: {
          icon: icon,
          name: item.osClass,
        },
        config: { cpu: item.cpu, ram: item.ram, bandwidth: item.bandwidth, hardDisks: item.hardDisks },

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
        serverStatus: () => {
          if (item.serverStatus === 'CREATING') {
            return {
              t: '创建中',
              icon: 'mdi:progress-wrench', // 图标表示创建或构建中的状态
              color: '#FFA500', // 橙色，代表进度中或进行中
            };
          } else if (item.serverStatus === 'RUNNING') {
            return {
              t: '运行中',
              icon: 'mdi:server', // 图标表示正常运行的服务器
              color: '#1AC45D', // 绿色，代表健康状态和正常运行
            };
          } else if (item.serverStatus === 'STOP') {
            return {
              t: '已关机',
              icon: 'mdi:progress-close', // 图标表示关机过程中的操作
              color: '#FF6347', // 番茄红，表示关机过程
            };
          } else if (item.serverStatus === 'LOCKED') {
            return {
              t: '锁定',
              icon: 'mdi:lock', // 锁图标表示锁定状态
              color: '#808080', // 灰色，表示不可用或受限制状态
            };
          } else if (item.serverStatus === 'REINSTALLING') {
            return {
              t: '系统重装中',
              icon: 'mdi:desktop-classic', // 表示系统相关操作的图标
              color: '#FFD700', // 金色，表示正在进行重大系统更改
            };
          } else if (item.serverStatus === 'REBUILDING') {
            return {
              t: '重建中',
              icon: 'tabler-refresh-dot', // 锁图标表示锁定状态
              color: '#007bff', // 灰色，表示不可用或受限制状态
            };
          } else if (item.serverStatus === 'DELETING') {
            return {
              t: '删除中',
              icon: 'mdi-delete', // 表示系统相关操作的图标
              color: '#dc3545', // 金色，表示正在进行重大系统更改
            };
          } else if (item.serverStatus === 'UPGRADE') {
            return {
              t: '升级中',
              icon: 'mdi-progress-wrench', // 表示系统相关操作的图标
              color: '#ffc107', // 金色，表示正在进行重大系统更改
            };
          } else {
            return {
              t: '异常',
              icon: 'mdi:alert-circle', // 警告图标表示异常状态
              color: '#FF0000', // 红色，代表错误或异常情况
            };
          }
        },
        osClass: item.osClass || '暂无数据',
      };
    });
  }
};
initTableData();
watch(
  () => props.activeName,
  () => {
    initTableData();
  },
  { immediate: false } // 不立即执行，仅在 activeName 变化时触发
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
  // { label: '升级', value: '升级', icon: 'mdi:arrow-up-bold-circle-outline' },
  { label: 'Plus过户', value: 'Plus过户', icon: 'mdi-transfer' },
]);

const handleManage = (row: any) => {
  myPush(
    `/console/server-admin?id=${row.id}&shareIp=${row.shareIp}&lineId=${row.lineId}&availableId=${row.availableId}`
  );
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
    系统重装中: ['同步'],
    重建中: ['同步'],
    创建中: ['同步'],
    已关机: ['开机', '重装系统', '重设密码', '同步', '续费', '升级'],
    锁定: ['同步'],
    升级中: ['同步'],
    运行中: ['开机', '关机', '重设密码', '重启', 'VNC连接', '重装系统', '断开电源', '同步', '续费', '升级', 'Plus过户'],
  },

  过期: {
    已关机: ['续费', '同步'],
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
const openDropdown = (row: any) => {
  console.log(computeButtonStatus(row.businessStatus.t, row.serverStatus().t), '最终数据');
  dropdownData.value = computeButtonStatus(row.businessStatus.t, row.serverStatus().t);
};
// // 计算按钮状态
const buttonStatuses: any = computed(() => dropdownData.value);

// // 处理按钮点击事件
const HandleClickBtn = async (value: string, row: any) => {
  console.log(row, 'buttonStatusesbuttonStatuses');

  await myPush(
    `/console/cloud-console?id=${row.id}&shareIp=${row.shareIp}&lineId=${row.lineId}&availableId=${row.availableId}`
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

        const { data: res } = await useApiFetch('/member/cloud/server/editRemark', {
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

    .status-text {
      display: flex;
      align-items: center;
      font-weight: 500;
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
