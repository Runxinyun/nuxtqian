<template>
  <div class="dns-domain-table-container rounded-2xl">
    <div class="table-top flex flex-col gap-3 pt-0.5 pb-4 md:flex-row md:items-center">
      <div class="top-left w-full md:w-auto">
        <el-button
          size="small"
          class="!h-9 !px-4 !rounded-lg !bg-primary-50 hover:!bg-primary-100 !border !border-primary-200 hover:!border-primary-300 !text-primary-600 hover:!text-primary-700 !font-medium !shadow-none hover:!shadow-sm !transition-all !duration-200"
          @click="openAddDialog"
        >
          <div class="!flex !items-center !gap-1.5">
            <Icon name="mdi:plus" class="!text-base" />
            <span>新增托管域名</span>
          </div>
        </el-button>
      </div>

      <div class="search-bar flex w-full flex-col gap-2 md:w-auto md:flex-row md:flex-wrap md:items-center">
        <el-select
          v-model="pageData.searchType"
          placeholder="选择类型"
          class="search-bar-select w-full max-w-[240px] md:!max-w-none md:!w-[128px]"
          size="default"
          @change="handleSearchTypeChange"
        >
          <el-option label="状态筛选" value="status" />
          <el-option label="关键词" value="searchKey" />
          <el-option label="套餐实例ID" value="packageInstanceId" />
        </el-select>
        <el-select
          v-if="pageData.searchType === 'status'"
          v-model="pageData.status"
          placeholder="请选择状态"
          clearable
          class="search-bar-value w-full max-w-[240px] md:!max-w-none md:!w-[160px]"
          size="default"
        >
          <el-option label="正常" :value="1" />
          <el-option label="暂停" :value="0" />
        </el-select>
        <el-input
          v-else-if="pageData.searchType === 'packageInstanceId'"
          v-model="pageData.packageInstanceId"
          placeholder="请输入套餐实例ID"
          clearable
          class="search-bar-value search-bar-input w-full max-w-[240px] md:!max-w-none md:!w-[220px]"
          size="default"
          @keyup.enter="handleSearch"
        >
          <template #prefix>
            <Icon name="mdi:identifier" class="text-gray-400 text-lg" />
          </template>
        </el-input>
        <el-input
          v-else
          v-model="pageData.searchKey"
          placeholder="请输入域名或邮箱"
          clearable
          class="search-bar-value search-bar-input w-full max-w-[240px] md:!max-w-none md:!w-[220px]"
          size="default"
          @keyup.enter="handleSearch"
        >
          <template #prefix>
            <Icon name="mdi:magnify" class="text-gray-400 text-lg" />
          </template>
        </el-input>
        <el-button type="primary" size="default" class="search-bar-btn self-start" @click="handleSearch">
          查询
        </el-button>
      </div>
    </div>

    <el-table
      ref="tableRef"
      size="small"
      v-loading="pageData.loading"
      :data="pageData.data"
      table-layout="fixed"
      style="width: 100%"
      cell-class-name="dns-domain-table-cell"
      header-cell-class-name="dns-domain-table-cell"
    >
      <el-table-column prop="domainName" label="托管域名" min-width="170" align="center">
        <template #default="{ row }">
          <span class="font-semibold text-primary-600">{{ row.domainName || '--' }}</span>
        </template>
      </el-table-column>
      <el-table-column prop="email" label="联系人邮箱" min-width="190" align="center" show-overflow-tooltip>
        <template #default="{ row }">{{ row.email || '--' }}</template>
      </el-table-column>
      <el-table-column prop="packageInstanceName" label="绑定套餐" min-width="160" align="center" show-overflow-tooltip>
        <template #default="{ row }">
          <span class="font-medium text-gray-700">{{ row.packageInstanceName || '--' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="NS域名" min-width="170" align="center">
        <template #default="{ row }">
          <el-popover placement="top" trigger="click" width="420" popper-class="dns-ns-popover">
            <template #reference>
              <div class="dns-domain-ns-stack">
                <div class="dns-domain-ns-stack__item">
                  <strong>{{ row.primaryNs || '--' }}</strong>
                </div>
                <div class="dns-domain-ns-stack__item">
                  <strong>{{ row.secondaryNs || '--' }}</strong>
                </div>
                <span class="dns-domain-ns-stack__status" :class="isNsMatched(row) ? 'is-success' : 'is-warning'">
                  <Icon :name="isNsMatched(row) ? 'mdi:check-circle' : 'mdi:alert-circle'" />
                  {{ nsStatusText(row) }}
                </span>
              </div>
            </template>

            <div class="dns-ns-check-card">
              <div class="dns-ns-check-card__status" :class="isNsMatched(row) ? 'is-success' : 'is-warning'">
                <Icon :name="isNsMatched(row) ? 'mdi:check-circle' : 'mdi:alert-circle'" class="text-base" />
                <span>{{ nsStatusText(row) }}</span>
              </div>
              <div class="dns-ns-check-card__table">
                <div class="dns-ns-check-card__head">
                  <span>查询的NS地址</span>
                  <span>云解析系统分配的NS地址</span>
                </div>
                <div
                  v-for="(item, index) in nsCompareRows(row)"
                  :key="`${row.id}-${index}`"
                  class="dns-ns-check-card__row"
                >
                  <span>{{ item.current || '-' }}</span>
                  <span>
                    {{ item.assigned || '-' }}
                    <el-button
                      v-if="item.assigned"
                      link
                      type="primary"
                      class="!ml-1 !p-0"
                      @click="copyText(item.assigned)"
                    >
                      复制
                    </el-button>
                  </span>
                </div>
              </div>
              <div v-if="nsRecordMap[row.domainName]?.errorMessage" class="dns-ns-check-card__error">
                {{ nsRecordMap[row.domainName].errorMessage }}
              </div>
            </div>
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column prop="status" label="状态" min-width="90" align="center">
        <template #default="{ row }">
          <span
            class="inline-flex items-center rounded-full border px-2 py-0.5 text-[12px] font-semibold leading-5"
            :class="statusClass(row.status)"
          >
            {{ statusText(row.status) }}
          </span>
        </template>
      </el-table-column>
      <el-table-column prop="remark" label="备注" min-width="160" align="center" show-overflow-tooltip>
        <template #default="{ row }">{{ row.remark || '--' }}</template>
      </el-table-column>
      <el-table-column prop="createTime" label="创建时间" min-width="160" align="center">
        <template #default="{ row }">{{ formatTime(row.createTime) }}</template>
      </el-table-column>
      <el-table-column prop="updateTime" label="更新时间" min-width="160" align="center">
        <template #default="{ row }">{{ formatTime(row.updateTime) }}</template>
      </el-table-column>
      <el-table-column label="操作" min-width="130" align="center" fixed="right">
        <template #default="{ row }">
          <div class="flex items-center justify-center gap-2">
            <el-button class="table-action-btn" @click="goRecordPage(row)">解析</el-button>
            <el-button class="table-action-btn" @click="handleDelete(row)">删除</el-button>
          </div>
        </template>
      </el-table-column>
    </el-table>

    <div class="flex flex-wrap justify-end gap-2 px-3 py-4 border-t border-gray-100 bg-gray-50/50 md:px-6 md:gap-0">
      <el-pagination
        v-model:current-page="pageData.currentPage"
        v-model:page-size="pageData.pageSize"
        :pager-count="5"
        :page-sizes="[10, 20, 50]"
        :total="pageData.total"
        background
        class="custom-pagination"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>

    <el-dialog
      v-model="addDialog.visible"
      title="新增DNS托管域名"
      width="560px"
      append-to-body
      destroy-on-close
      @closed="resetAddDialog"
    >
      <el-form ref="addFormRef" :model="addDialog.form" :rules="addRules" label-position="top">
        <el-form-item label="DNS套餐实例ID" prop="packageInstanceId">
          <el-select
            v-model="addDialog.form.packageInstanceId"
            placeholder="请选择DNS套餐实例"
            clearable
            filterable
            class="!w-full"
            :loading="packageInstanceLoading"
          >
            <el-option
              v-for="item in packageInstanceOptions"
              :key="item.id"
              :label="`${item.packageName || '未命名套餐'}（${item.usedQuota || 0}/${item.domainQuota || 0}）`"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="托管域名" prop="domainName">
          <el-input v-model="addDialog.form.domainName" placeholder="例如 example.com" clearable />
        </el-form-item>
        <el-form-item label="联系人邮箱" prop="email">
          <el-input v-model="addDialog.form.email" placeholder="请输入联系人邮箱" clearable />
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="addDialog.form.remark" type="textarea" :rows="3" placeholder="请输入备注" clearable />
        </el-form-item>
      </el-form>

      <template #footer>
        <div class="flex justify-end gap-2">
          <el-button @click="addDialog.visible = false">取消</el-button>
          <el-button type="primary" :loading="addDialog.loading" @click="submitAddDomain">确认新增</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import { nextTick, reactive, ref } from 'vue';
import { useDateFormat } from '@vueuse/core';
import type { FormInstance, FormRules } from 'element-plus';
import { ElMessageBox } from 'element-plus';

const { myPush } = useLocaleRouter();

interface DnsDomainRow {
  id: string;
  memberId: string;
  packageInstanceId: string;
  packageInstanceName?: string;
  minTtl?: number;
  primaryNs?: string;
  secondaryNs?: string;
  domainName: string;
  email: string;
  status: number;
  remark: string;
  createTime: string;
  updateTime: string;
}

interface DnsNsRecordResult {
  domainName: string;
  dnsServer: string;
  success: boolean;
  nsRecords: string[];
  errorMessage?: string;
}

interface DnsPackageInstanceOption {
  id: string;
  packageName: string;
  domainQuota: number;
  usedQuota: number;
  status: number;
}

const tableRef = ref<{ doLayout: () => void } | null>(null);
const addFormRef = ref<FormInstance>();
const packageInstanceLoading = ref(false);
const packageInstanceOptions = ref<DnsPackageInstanceOption[]>([]);
const nsRecordMap = reactive<Record<string, DnsNsRecordResult>>({});

const pageData = reactive({
  currentPage: 1,
  pageSize: 10,
  searchType: 'status' as 'status' | 'searchKey' | 'packageInstanceId',
  status: undefined as number | undefined,
  searchKey: '',
  packageInstanceId: '',
  sortField: 'createTime',
  sortOrder: 'DESCEND' as 'ASCEND' | 'DESCEND',
  data: [] as DnsDomainRow[],
  loading: false,
  total: 0,
});

const addDialog = reactive({
  visible: false,
  loading: false,
  form: {
    packageInstanceId: '',
    domainName: '',
    email: '',
    remark: '',
  },
});

const addRules = reactive<FormRules>({
  packageInstanceId: [{ required: true, message: '请选择DNS套餐实例', trigger: 'change' }],
  domainName: [{ required: true, message: '请输入托管域名', trigger: 'blur' }],
  email: [
    { required: true, message: '请输入联系人邮箱', trigger: 'blur' },
    { type: 'email', message: '邮箱格式不正确', trigger: ['blur', 'change'] },
  ],
});

const statusText = (status: number) => {
  const map: Record<number, string> = {
    1: '正常',
    0: '暂停',
  };
  return map[Number(status)] ?? '--';
};

const statusClass = (status: number) => {
  switch (Number(status)) {
    case 1:
      return 'bg-success-50 text-success-700 border-success-200';
    case 0:
      return 'bg-gray-100 text-gray-700 border-gray-200';
    default:
      return 'bg-gray-50 text-gray-600 border-gray-200';
  }
};

const formatTime = (value: string | undefined | null) => {
  if (!value) return '--';
  try {
    return useDateFormat(value, 'YYYY-MM-DD HH:mm').value || value;
  } catch {
    return value;
  }
};

const normalizeNs = (value: string | undefined | null) => String(value || '').trim().replace(/\.$/, '').toLowerCase();

const assignedNsList = (row: DnsDomainRow) => [row.primaryNs, row.secondaryNs].filter(Boolean).map((item) => String(item));

const queriedNsList = (row: DnsDomainRow) => nsRecordMap[row.domainName]?.nsRecords || [];

const isNsMatched = (row: DnsDomainRow) => {
  const assigned = assignedNsList(row).map(normalizeNs).filter(Boolean);
  const queried = queriedNsList(row).map(normalizeNs).filter(Boolean);
  if (!assigned.length || !queried.length) return false;
  return assigned.every((item) => queried.includes(item));
};

const nsStatusText = (row: DnsDomainRow) => {
  const result = nsRecordMap[row.domainName];
  if (!result) return '查询中';
  if (!result.success) return '查询失败';
  return isNsMatched(row) ? '正常' : 'NS未配置正确';
};

const nsCompareRows = (row: DnsDomainRow) => {
  const queried = queriedNsList(row);
  const assigned = assignedNsList(row);
  const max = Math.max(queried.length, assigned.length, 2);
  return Array.from({ length: max }, (_, index) => ({
    current: queried[index] || '',
    assigned: assigned[index] || '',
  }));
};

const copyText = async (value: string) => {
  if (!value) return;
  try {
    await navigator.clipboard?.writeText(value);
    window.$message?.success?.('复制成功');
  } catch {
    window.$message?.warning?.('复制失败，请手动复制');
  }
};

const fetchNsRecords = async (records: DnsDomainRow[]) => {
  const domainNames = records.map((item) => item.domainName).filter(Boolean);
  if (!domainNames.length) return;
  try {
    const { data: res } = await useApiFetch<{ code: number; data?: DnsNsRecordResult[]; msg?: string }>(
      '/dns/domain/ns-record',
      {
        method: 'POST',
        body: {
          domainNames,
          dnsServer: '8.8.8.8',
        },
      },
    );
    if (res?.code === 200 && Array.isArray(res.data)) {
      res.data.forEach((item) => {
        if (item.domainName) nsRecordMap[item.domainName] = item;
      });
    }
  } catch (error) {
    console.error('批量查询域名NS记录失败', error);
  }
};

const getPageData = async () => {
  pageData.loading = true;
  const params: Record<string, string | number> = {
    current: pageData.currentPage,
    size: pageData.pageSize,
    sortField: pageData.sortField,
    sortOrder: pageData.sortOrder,
  };
  if (pageData.searchType === 'status' && pageData.status !== undefined && pageData.status !== null) {
    params.status = pageData.status;
  }
  if (pageData.searchType === 'searchKey' && pageData.searchKey.trim()) {
    params.searchKey = pageData.searchKey.trim();
  }
  if (pageData.searchType === 'packageInstanceId' && pageData.packageInstanceId.trim()) {
    params.packageInstanceId = pageData.packageInstanceId.trim();
  }

  try {
    const { data: res } = await useApiFetch<{ code: number; data?: { records?: DnsDomainRow[]; total?: number }; msg?: string }>(
      '/dns/domain/page',
      { params },
    );
    if (res?.code === 200 && res?.data) {
      const records = res.data.records ?? [];
      pageData.data = records;
      pageData.total = Number(res.data.total ?? records.length);
      fetchNsRecords(records);
    } else {
      pageData.data = [];
      pageData.total = 0;
    }
  } catch (error) {
    console.error('权威域名解析列表加载失败', error);
    pageData.data = [];
    pageData.total = 0;
  } finally {
    pageData.loading = false;
    await nextTick();
    tableRef.value?.doLayout?.();
  }
};

const handleSearch = () => {
  pageData.currentPage = 1;
  getPageData();
};

const handleSearchTypeChange = () => {
  pageData.status = undefined;
  pageData.searchKey = '';
  pageData.packageInstanceId = '';
  handleSearch();
};

const handleSizeChange = (val: number) => {
  pageData.pageSize = val;
  pageData.currentPage = 1;
  getPageData();
};

const handleCurrentChange = (val: number) => {
  pageData.currentPage = val;
  getPageData();
};

const openAddDialog = () => {
  addDialog.visible = true;
  if (packageInstanceOptions.value.length === 0) {
    fetchPackageInstanceOptions();
  }
};

const resetAddDialog = () => {
  addDialog.loading = false;
  addDialog.form.packageInstanceId = '';
  addDialog.form.domainName = '';
  addDialog.form.email = '';
  addDialog.form.remark = '';
  addFormRef.value?.clearValidate?.();
};

const submitAddDomain = async () => {
  const valid = await addFormRef.value?.validate?.().catch(() => false);
  if (!valid) return;

  addDialog.loading = true;
  try {
    const { data: res } = await useApiFetch<{ code: number; msg?: string }>('/dns/domain/add', {
      method: 'POST',
      body: {
        packageInstanceId: addDialog.form.packageInstanceId.trim(),
        domainName: addDialog.form.domainName.trim(),
        email: addDialog.form.email.trim(),
        remark: addDialog.form.remark.trim(),
      },
    });
    if (res?.code === 200) {
      window.$message?.success?.('新增托管域名成功');
      addDialog.visible = false;
      getPageData();
    }
  } finally {
    addDialog.loading = false;
  }
};

const fetchPackageInstanceOptions = async () => {
  packageInstanceLoading.value = true;
  try {
    const { data: res } = await useApiFetch<{ code: number; data?: { records?: DnsPackageInstanceOption[] }; msg?: string }>(
      '/dns/package-instance/page',
      {
        params: {
          current: 1,
          size: 100,
          status: 1,
          sortField: 'nextDueTime',
          sortOrder: 'ASCEND',
        },
      },
    );
    if (res?.code === 200) {
      packageInstanceOptions.value = res.data?.records || [];
    } else {
      packageInstanceOptions.value = [];
    }
  } finally {
    packageInstanceLoading.value = false;
  }
};

const handleDelete = async (row: DnsDomainRow) => {
  try {
    await ElMessageBox.confirm(`确定删除托管域名 ${row.domainName || ''} 吗？`, '删除确认', {
      confirmButtonText: '确认删除',
      cancelButtonText: '取消',
      type: 'warning',
    });
    const { data: res } = await useApiFetch<{ code: number; msg?: string }>('/dns/domain/delete', {
      method: 'POST',
      body: [{ id: row.id }],
    });
    if (res?.code === 200) {
      window.$message?.success?.('删除成功');
      getPageData();
    }
  } catch {
    // 用户取消删除或接口异常已由全局请求提示处理。
  }
};

const goRecordPage = (row: DnsDomainRow) => {
  if (!row.id) return;
  const query = new URLSearchParams({
    zoneId: row.id,
    domainName: row.domainName || '',
    packageInstanceName: row.packageInstanceName || '免费版',
  });
  if (row.minTtl != null) query.set('minTtl', String(row.minTtl));
  myPush(`/console/dns-record?${query.toString()}`);
};

getPageData();
</script>

<style scoped>
.dns-domain-table-container {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.dns-domain-table-container :deep(.el-table) th,
.dns-domain-table-container :deep(.el-table) td {
  text-align: center !important;
  vertical-align: middle !important;
  padding: 12px 0 !important;
  line-height: 1.5 !important;
}

.dns-domain-table-container :deep(.el-table) th {
  font-weight: 600;
  padding-top: 12px !important;
  padding-bottom: 12px !important;
}

.dns-domain-table-container :deep(.el-table .cell) {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  text-align: center !important;
}

.dns-domain-ns-stack {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  text-align: center;
}

.dns-domain-ns-stack__item {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-width: 0;
  font-size: 12px;
  line-height: 16px;
}

.dns-domain-ns-stack__item span {
  flex: 0 0 auto;
  color: #94a3b8;
}

.dns-domain-ns-stack__item strong {
  min-width: 0;
  color: #334155;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;
  font-weight: 600;
  word-break: break-all;
}

.dns-domain-ns-stack__status {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  margin-top: 2px;
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
  cursor: pointer;
}

.dns-domain-ns-stack__status.is-success {
  color: #16a34a;
}

.dns-domain-ns-stack__status.is-warning {
  color: #d97706;
}

::deep(.search-bar .el-select .el-input__wrapper),
::deep(.search-bar .el-input .el-input__wrapper) {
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

::deep(.search-bar .el-select .el-input__wrapper:hover),
::deep(.search-bar .el-input .el-input__wrapper:hover) {
  border-color: #d1d5db;
}

::deep(.search-bar .el-select .el-input__wrapper.is-focus),
::deep(.search-bar .el-input .el-input__wrapper.is-focus) {
  border-color: var(--el-color-primary, #409eff);
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.12);
}

.search-bar-btn {
  height: 36px;
  padding-left: 18px;
  padding-right: 18px;
  font-size: 14px;
  border-radius: 8px;
  font-weight: 500;
}

::deep(.custom-pagination.is-background .el-pager li:not(.is-disabled).is-active) {
  background-color: var(--el-color-primary);
}

::deep(.custom-pagination.is-background .el-pager li) {
  background-color: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
}
</style>

<style>
.dns-domain-table-cell {
  text-align: center !important;
}

.dns-domain-table-cell .cell {
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  width: 100% !important;
  text-align: center !important;
}

.dns-ns-check-card {
  min-width: 360px;
}

.dns-ns-check-card__status {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 10px;
  font-size: 13px;
  font-weight: 600;
}

.dns-ns-check-card__status.is-success {
  color: #16a34a;
}

.dns-ns-check-card__status.is-warning {
  color: #d97706;
}

.dns-ns-check-card__table {
  overflow: hidden;
  border: 1px solid #e5e7eb;
  border-radius: 4px;
}

.dns-ns-check-card__head,
.dns-ns-check-card__row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 12px;
  min-height: 34px;
  padding: 0 10px;
  font-size: 12px;
}

.dns-ns-check-card__head {
  background: #eef2f7;
  color: #111827;
  font-weight: 600;
}

.dns-ns-check-card__row {
  border-top: 1px solid #e5e7eb;
  color: #334155;
}

.dns-ns-check-card__error {
  margin-top: 8px;
  color: #dc2626;
  font-size: 12px;
}
</style>
