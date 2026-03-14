<template>
  <div class="domain-table-container rounded-2xl">
    <!-- 搜索栏：按类型搜索，与云服务器一致 -->
    <div class="table-top flex flex-col gap-3 pt-0.5 pb-4 md:flex-row md:items-center">
      <div class="top-left w-full md:w-auto">
        <el-button
          size="small"
          class="!h-9 !px-4 !rounded-lg !bg-primary-50 hover:!bg-primary-100 !border !border-primary-200 hover:!border-primary-300 !text-primary-600 hover:!text-primary-700 !font-medium !shadow-none hover:!shadow-sm !transition-all !duration-200"
          @click="myPush('/domain')"
        >
          <div class="!flex !items-center !gap-1.5">
            <Icon name="mdi:plus" class="!text-base" />
            <span>{{ $t('domain_list.register_domain') }}</span>
          </div>
        </el-button>
      </div>
      <div class="search-bar flex w-full flex-col gap-2 md:w-auto md:flex-row md:flex-wrap md:items-center">
        <el-select
          v-model="pageData.searchType"
          :placeholder="$t('domain_list.select_type')"
          class="search-bar-select w-full max-w-[240px] md:!max-w-none md:!w-[128px]"
          size="default"
        >
          <el-option :label="$t('domain_list.type_status')" value="status" />
          <el-option :label="$t('domain_list.type_keyword')" value="searchKey" />
        </el-select>
        <el-select
          v-if="pageData.searchType === 'status'"
          v-model="pageData.status"
          :placeholder="$t('domain_list.select_status')"
          clearable
          class="search-bar-value w-full max-w-[240px] md:!max-w-none md:!w-[160px]"
          size="default"
        >
          <el-option :label="$t('domain_list.status_normal')" :value="1" />
          <el-option :label="$t('domain_list.status_expiring')" :value="0" />
          <el-option :label="$t('domain_list.status_expired')" :value="-1" />
          <el-option :label="$t('domain_list.status_locked')" :value="2" />
        </el-select>
        <el-input
          v-else
          v-model="pageData.searchKey"
          :placeholder="$t('domain_list.search_placeholder')"
          clearable
          class="search-bar-value search-bar-input w-full max-w-[240px] md:!max-w-none md:!w-[200px]"
          size="default"
          @keyup.enter="handleSearch"
        />
        <el-button type="primary" size="default" class="search-bar-btn self-start" @click="handleSearch">
          {{ $t('domain_list.query') }}
        </el-button>
      </div>
    </div>

    <el-table ref="tableRef" size="small" v-loading="pageData.loading" :data="pageData.data" style="width: 100%">
      <el-table-column min-width="180" prop="domainName" :label="$t('domain_list.domainName')" align="center">
        <template #default="{ row }">
          <span class="text-primary-600 font-medium">{{ row.domainName || '--' }}</span>
        </template>
      </el-table-column>
      <el-table-column min-width="80" prop="tld" :label="$t('domain_list.tld')" align="center" />
      <el-table-column min-width="150" prop="templateName" :label="$t('domain_list.templateName')" align="center" show-overflow-tooltip />
      <el-table-column min-width="120" prop="registrar" :label="$t('domain_list.registrar')" align="center" />
      <el-table-column min-width="100" prop="status" :label="$t('domain_list.status')" align="center">
        <template #default="{ row }">
          <span
            class="inline-flex items-center rounded-full border px-2 py-0.5 text-[12px] font-semibold leading-5"
            :class="statusClass(row.status)"
          >
            {{ statusText(row.status) }}
          </span>
        </template>
      </el-table-column>
      <el-table-column min-width="120" prop="registrationStatus" :label="$t('domain_list.registration_status')" align="center">
        <template #default="{ row }">
          <span
            v-if="row.registrationStatusLabel != null || (row.registrationStatus !== undefined && row.registrationStatus !== null)"
            class="inline-flex items-center rounded-full border px-2 py-0.5 text-[12px] font-semibold leading-5"
            :class="registrationStatusClass(row.registrationStatus)"
          >
            {{ row.registrationStatusLabel ?? registrationStatusDisplayText(row.registrationStatus) }}
          </span>
          <span v-else class="text-gray-400">--</span>
        </template>
      </el-table-column>
      <el-table-column min-width="200" prop="expireTime" :label="$t('domain_list.expireTime')" align="center">
        <template #default="{ row }">
          {{ formatTime(row.expireTime) }}
        </template>
      </el-table-column>
      <el-table-column :label="$t('domain_list.operation')" min-width="200" align="center" fixed="right">
        <template #default="{ row }">
          <div class="flex items-center justify-center gap-2">
            <el-button class="table-action-btn" @click="goResolve">
              {{ $t('domain_list.resolve') }}
            </el-button>
            <el-dropdown trigger="click" style="z-index: 999999" @command="(cmd) => handleMoreCommand(cmd, row)">
              <el-button class="table-action-btn">
                {{ $t('domain_list.more') }}
                <Icon name="mdi:chevron-down" class="ml-0.5 align-middle" />
              </el-button>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item command="createStatus" :disabled="createStatusLoadingId === row.id">
                    <Icon name="mdi:clipboard-search-outline" class="mr-1.5 align-middle text-base" />
                    {{ $t('domain_list.query_registration_status') }}
                  </el-dropdown-item>
                  <el-dropdown-item command="managementPwd">
                    <Icon name="mdi:key-variant" class="mr-1.5 align-middle text-base" />
                    {{ $t('domain_list.get_panel_password') }}
                  </el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>
        </template>
      </el-table-column>
    </el-table>

    <div class="flex justify-end mt-4">
      <el-pagination
        v-model:current-page="pageData.currentPage"
        v-model:page-size="pageData.pageSize"
        :page-sizes="[10, 20, 50]"
        :total="pageData.total"
        layout="total, sizes, prev, pager, next"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>

    <!-- 获取面板密码弹窗 -->
    <el-dialog
      v-model="panelPwdVisible"
      :title="$t('domain_list.get_panel_password')"
      width="420px"
      align-center
      destroy-on-close
      class="panel-pwd-dialog"
      @close="panelPwdResult = null"
    >
      <div v-if="panelPwdResult" class="panel-pwd-body">
        <div class="panel-pwd-row">
          <span class="panel-pwd-label">{{ $t('domain_list.domainName') }}</span>
          <span class="panel-pwd-value">{{ panelPwdResult.domainName || '--' }}</span>
        </div>
        <div class="panel-pwd-row">
          <span class="panel-pwd-label">{{ $t('domain_list.panel_password') }}</span>
          <span class="panel-pwd-value">{{ panelPwdResult.password ?? '--' }}</span>
        </div>
      </div>
      <template #footer>
        <div class="panel-pwd-footer">
          <el-button type="primary" @click="panelPwdVisible = false">确定</el-button>
        </div>
      </template>
    </el-dialog>

    <!-- 注册状态查询结果弹窗 -->
    <el-dialog
      v-model="registrationStatusDialogVisible"
      :title="$t('domain_list.registration_status')"
      width="420px"
      align-center
      destroy-on-close
      class="panel-pwd-dialog"
      @close="registrationStatusResult = null"
    >
      <div v-if="registrationStatusResult" class="panel-pwd-body">
        <div class="panel-pwd-row">
          <span class="panel-pwd-label">{{ $t('domain_list.domainName') }}</span>
          <span class="panel-pwd-value">{{ registrationStatusResult.domainName || '--' }}</span>
        </div>
        <div class="panel-pwd-row">
          <span class="panel-pwd-label">{{ $t('domain_list.registration_status') }}</span>
          <span class="panel-pwd-value">{{ registrationStatusResult.statusLabel ?? '--' }}</span>
        </div>
      </div>
      <template #footer>
        <div class="panel-pwd-footer">
          <el-button type="primary" @click="registrationStatusDialogVisible = false">确定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue';
import { useDateFormat } from '@vueuse/core';

const { myPush } = useLocaleRouter();
const { t: $t } = useI18n();

interface DomainRow {
  id: string;
  memberId: string;
  domainName: string;
  tld: string;
  registrar: string;
  status: number;
  /** 注册状态：分页为 create-waiting/create-success 等；查询回写为 0/1/2 或保留字符串 */
  registrationStatus?: number | string;
  /** 新网注册状态中文（createStatus 接口回写）：注册中/注册成功 等 */
  registrationStatusLabel?: string;
  expireTime: string;
  templateId?: string;
  templateName?: string;
  remark: string;
}

const pageData = reactive({
  currentPage: 1,
  pageSize: 12,
  searchType: 'status' as 'status' | 'searchKey',
  status: undefined as number | undefined,
  searchKey: '',
  data: [] as DomainRow[],
  loading: false,
  total: 0,
});

const statusText = (status: number) => {
  const map: Record<number, string> = {
    1: '正常',
    0: '即将到期',
    [-1]: '已过期',
    2: '锁定',
  };
  return map[status] ?? '--';
};

const statusClass = (status: number) => {
  switch (status) {
    case 1:
      return 'bg-success-50 text-success-700 border-success-200';
    case 0:
      return 'bg-warning-50 text-warning-700 border-warning-200';
    case -1:
      return 'bg-error-50 text-error-700 border-error-200';
    case 2:
      return 'bg-gray-100 text-gray-700 border-gray-200';
    default:
      return 'bg-gray-50 text-gray-600 border-gray-200';
  }
};

/** 注册状态展示：支持 number(0/1/2) 与 string(create-waiting/create-success 等) */
const registrationStatusDisplayText = (v: number | string | undefined): string => {
  if (v === undefined || v === null) return '--';
  if (typeof v === 'number') {
    const map: Record<number, string> = {
      0: $t('domain_list.registration_status_processing'),
      1: $t('domain_list.registration_status_success'),
      2: $t('domain_list.registration_status_failed'),
    };
    return map[v] ?? '--';
  }
  const s = String(v).toLowerCase();
  if (s === 'create-waiting') return $t('domain_list.registration_status_registering');
  if (s === 'create-success') return $t('domain_list.registration_status_register_success');
  if (s.includes('fail') || s.includes('error')) return $t('domain_list.registration_status_failed');
  return $t('domain_list.registration_status_registering');
};

/** 注册状态样式：统一转为 0/1/2 */
const registrationStatusClass = (v: number | string | undefined): string => {
  const num = registrationStatusToNumber(v);
  switch (num) {
    case 0:
      return 'bg-warning-50 text-warning-700 border-warning-200';
    case 1:
      return 'bg-success-50 text-success-700 border-success-200';
    case 2:
      return 'bg-error-50 text-error-700 border-error-200';
    default:
      return 'bg-gray-50 text-gray-600 border-gray-200';
  }
};

const registrationStatusToNumber = (v: number | string | undefined): number => {
  if (v === undefined || v === null) return 0;
  if (typeof v === 'number') return v;
  const s = String(v).toLowerCase();
  if (s.includes('success')) return 1;
  if (s.includes('fail') || s.includes('error')) return 2;
  return 0;
};

const formatTime = (v: string) => {
  if (!v) return '--';
  try {
    return useDateFormat(v, 'YYYY-MM-DD HH:mm').value || v;
  } catch {
    return v;
  }
};

const initTableData = async () => {
  pageData.loading = true;
  const params: Record<string, any> = {
    current: pageData.currentPage,
    size: pageData.pageSize,
  };
  if (pageData.searchType === 'status' && typeof pageData.status === 'number') {
    params.status = pageData.status;
  }
  if (pageData.searchType === 'searchKey' && pageData.searchKey?.trim()) {
    params.searchKey = pageData.searchKey.trim();
  }
  try {
    const { data: res } = await useApiFetch<{ code: number; data?: { records?: DomainRow[]; total?: number }; msg?: string }>(
      '/domain/page',
      { params }
    );
    if (res?.code === 200 && res?.data) {
      const list = res.data.records ?? (res.data as any).list ?? [];
      pageData.data = list;
      pageData.total = res.data.total ?? list.length;
    } else {
      pageData.data = [];
      pageData.total = 0;
    }
  } catch (e) {
    console.error('域名列表加载失败', e);
    pageData.data = [];
    pageData.total = 0;
  } finally {
    pageData.loading = false;
    await nextTick();
    tableRef.value?.doLayout?.();
  }
};

const tableRef = ref<{ doLayout: () => void } | null>(null);

onMounted(() => {
  initTableData();
});

const handleSearch = () => {
  pageData.currentPage = 1;
  initTableData();
};

const handleSizeChange = () => {
  pageData.currentPage = 1;
  initTableData();
};

const handleCurrentChange = () => {
  initTableData();
};

const DCP_XINNET_URL = 'https://dcp.xinnet.com';

const goResolve = () => {
  if (import.meta.client) {
    window.open(DCP_XINNET_URL, '_blank', 'noopener,noreferrer');
  }
};

const managementPwdLoading = ref(false);
const panelPwdVisible = ref(false);
const panelPwdResult = ref<{ domainName: string; password: string } | null>(null);

const createStatusLoadingId = ref<string | number | null>(null);
const registrationStatusDialogVisible = ref(false);
const registrationStatusResult = ref<{ domainName: string; statusLabel: string } | null>(null);

const handleMoreCommand = async (command: string, row: DomainRow) => {
  if (command === 'createStatus') {
    await fetchCreateStatus(row);
  } else if (command === 'managementPwd') {
    await fetchManagementPwd(row.domainName);
  }
};

/** 新网 createStatus 返回结构 */
interface CreateStatusRes {
  code: string;
  msg?: string;
  requestId?: string;
  domainName?: string;
  /** 新网 state 原值：create-waiting / create-success 等 */
  status?: string;
  /** 注册状态中文：注册中/注册成功 等 */
  statusLabel?: string;
}

/** 根据新网 status 映射为 0/1/2，用于样式 */
const mapCreateStatusToNumber = (status: string | undefined): number => {
  if (!status) return 0;
  const s = status.toLowerCase();
  if (s.includes('success')) return 1;
  if (s.includes('fail') || s.includes('error')) return 2;
  return 0; // waiting、processing 等
};

/** GET /domain/createStatus?domainName=xxx，回写当前行 registrationStatus + registrationStatusLabel */
const fetchCreateStatus = async (row: DomainRow) => {
  const domainName = row.domainName?.trim();
  if (!domainName) {
    window.$message?.warning('域名不能为空');
    return;
  }
  createStatusLoadingId.value = row.id;
  try {
    const { data: res } = await useApiFetch<{ code: number; data?: CreateStatusRes; msg?: string }>(
      '/domain/createStatus',
      { params: { domainName } }
    );
    if (res?.code === 200 && res?.data) {
      const data = res.data as CreateStatusRes;
      const isSuccess = data.code === 0 || data.code === '0';
      if (!isSuccess) {
        window.$message?.warning(data.msg ?? '查询失败');
        return;
      }
      const item = pageData.data.find((d) => d.id === row.id || d.domainName === domainName);
      if (item) {
        item.registrationStatus = mapCreateStatusToNumber(data.status);
        item.registrationStatusLabel = data.statusLabel ?? undefined;
      }
      registrationStatusResult.value = {
        domainName: data.domainName ?? domainName,
        statusLabel: data.statusLabel ?? registrationStatusDisplayText(data.status),
      };
      registrationStatusDialogVisible.value = true;
    }
  } catch (e) {
    console.error('查询注册状态失败', e);
  } finally {
    createStatusLoadingId.value = null;
  }
};

interface ManagementPwdRes {
  domainName: string;
  password: string;
}

const fetchManagementPwd = async (domainName: string) => {
  if (!domainName?.trim()) {
    window.$message?.warning('域名不能为空');
    return;
  }
  managementPwdLoading.value = true;
  panelPwdResult.value = null;
  try {
    const { data: res } = await useApiFetch<{ code: number; data?: ManagementPwdRes; msg?: string }>(
      '/domain/managementPwd',
      { params: { domainName: domainName.trim() } }
    );
    if (res?.code === 200 && res?.data) {
      panelPwdResult.value = {
        domainName: res.data.domainName ?? domainName,
        password: res.data.password ?? '--',
      };
      panelPwdVisible.value = true;
    }
  } catch (e) {
    console.error('获取面板密码失败', e);
  } finally {
    managementPwdLoading.value = false;
  }
};
</script>

<style lang="scss" scoped>
/* 精准修复：统一表头与单元格对齐，消除 Element 自动布局下的像素级偏差 */
.domain-table-container :deep(.el-table) th,
.domain-table-container :deep(.el-table) td {
  text-align: center !important;
  vertical-align: middle !important;
  padding: 12px 0 !important;
  line-height: 1.5 !important;
}

.domain-table-container :deep(.el-table) th {
  font-weight: 600;
  padding-top: 12px !important;
  padding-bottom: 12px !important;
}

.search-bar-select,
.search-bar-value,
.search-bar-input {
  :deep(.el-input__wrapper) {
    border-radius: 0.5rem;
  }
}

/* 获取面板密码弹窗 */
.panel-pwd-dialog {
  :deep(.el-dialog__body) {
    padding: 20px 24px 8px;
  }
}
.panel-pwd-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.panel-pwd-row {
  display: flex;
  align-items: baseline;
  gap: 12px;
  line-height: 1.5;
}
.panel-pwd-label {
  flex-shrink: 0;
  width: 88px;
  color: var(--el-text-color-regular);
  font-size: 14px;
}
.panel-pwd-value {
  color: var(--el-text-color-primary);
  font-size: 14px;
  font-weight: 500;
  word-break: break-all;
}
.panel-pwd-footer {
  display: flex;
  justify-content: center;
  padding-top: 8px;
}
</style>
