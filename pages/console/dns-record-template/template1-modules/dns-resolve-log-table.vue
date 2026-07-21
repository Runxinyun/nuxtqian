<template>
  <div class="dns-resolve-log-table-container rounded-2xl">
    <div class="table-top flex flex-col gap-3 pt-0.5 pb-4 md:flex-row md:items-center">
      <div class="search-bar flex w-full flex-col gap-2 md:w-auto md:flex-row md:flex-wrap md:items-center">
        <el-select
          v-model="pageData.searchType"
          placeholder="选择类型"
          class="search-bar-select w-full max-w-[240px] md:!max-w-none md:!w-[128px]"
          size="default"
          @change="handleSearchTypeChange"
        >
          <el-option label="关键词" value="searchKey" />
          <el-option label="完整解析记录" value="recordName" />
          <el-option label="记录类型" value="recordType" />
          <el-option label="操作类型" value="operateType" />
        </el-select>

        <el-select
          v-if="pageData.searchType === 'recordType'"
          v-model="pageData.recordType"
          placeholder="请选择记录类型"
          clearable
          class="search-bar-value w-full max-w-[240px] md:!max-w-none md:!w-[160px]"
          size="default"
        >
          <el-option v-for="item in recordTypeOptions" :key="item" :label="item" :value="item" />
        </el-select>

        <el-select
          v-else-if="pageData.searchType === 'operateType'"
          v-model="pageData.operateType"
          placeholder="请选择操作类型"
          clearable
          class="search-bar-value w-full max-w-[240px] md:!max-w-none md:!w-[160px]"
          size="default"
        >
          <el-option v-for="item in operateTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
        </el-select>

        <el-input
          v-else
          v-model="searchInputValue"
          :placeholder="searchPlaceholder"
          clearable
          class="search-bar-value search-bar-input w-full max-w-[280px] md:!max-w-none md:!w-[280px]"
          size="default"
          @keyup.enter="handleSearch"
        >
          <template #prefix>
            <Icon name="mdi:magnify" class="text-gray-400 text-lg" />
          </template>
        </el-input>

        <el-date-picker
          v-model="pageData.operateTimeRange"
          type="datetimerange"
          start-placeholder="开始日期时间"
          end-placeholder="结束日期时间"
          value-format="YYYY-MM-DD HH:mm:ss"
          class="search-bar-value w-full max-w-[360px] md:!max-w-none md:!w-[360px]"
          size="default"
        />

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
      cell-class-name="dns-resolve-log-table-cell"
      header-cell-class-name="dns-resolve-log-table-cell"
    >
      <el-table-column prop="operateTime" label="操作时间" min-width="160" align="center">
        <template #default="{ row }">{{ formatTime(row.operateTime) }}</template>
      </el-table-column>
      <el-table-column prop="recordName" label="完整解析记录" min-width="190" align="center" show-overflow-tooltip />
      <el-table-column prop="recordType" label="记录类型" min-width="90" align="center">
        <template #default="{ row }">
          <span class="enterprise-tag bg-blue-50 text-blue-700 border-blue-200">
            <span class="enterprise-tag__text">{{ row.recordType || '--' }}</span>
          </span>
        </template>
      </el-table-column>
      <el-table-column prop="recordValue" label="记录值" min-width="210" align="center" show-overflow-tooltip>
        <template #default="{ row }">{{ row.recordValue || '--' }}</template>
      </el-table-column>
      <el-table-column prop="ttl" label="TTL" min-width="90" align="center">
        <template #default="{ row }">{{ row.ttl == null ? '--' : `${row.ttl}秒` }}</template>
      </el-table-column>
      <el-table-column prop="priority" label="优先级" min-width="80" align="center">
        <template #default="{ row }">{{ row.priority ?? '--' }}</template>
      </el-table-column>
      <el-table-column prop="line" label="解析线路" min-width="110" align="center">
        <template #default="{ row }">{{ lineName(row.line) }}</template>
      </el-table-column>
      <el-table-column prop="enabled" label="记录状态" min-width="90" align="center">
        <template #default="{ row }">
          <span class="enterprise-tag" :class="enabledClass(row.enabled)">
            <span class="enterprise-tag__text">{{ Number(row.enabled) === 1 ? '启用' : '暂停' }}</span>
          </span>
        </template>
      </el-table-column>
      <el-table-column prop="operateType" label="操作类型" min-width="100" align="center">
        <template #default="{ row }">
          <span class="enterprise-tag" :class="operateTypeClass(row.operateType)">
            <span class="enterprise-tag__text">{{ operateTypeText(row.operateType) }}</span>
          </span>
        </template>
      </el-table-column>
      <el-table-column prop="operateSource" label="操作来源" min-width="100" align="center">
        <template #default="{ row }">{{ operateSourceText(row.operateSource) }}</template>
      </el-table-column>
      <el-table-column prop="remark" label="备注" min-width="140" align="center" show-overflow-tooltip>
        <template #default="{ row }">{{ row.remark || '--' }}</template>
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
  </div>
</template>

<script lang="ts" setup>
import { computed, nextTick, reactive, ref } from 'vue';
import { useDateFormat } from '@vueuse/core';

interface DnsResolveLogRow {
  id: string;
  recordName: string;
  recordType: string;
  recordValue: string;
  ttl?: number;
  priority?: number;
  line: string;
  enabled: number;
  operateType: 'ADD' | 'EDIT' | 'STATUS' | 'DELETE' | string;
  operateSource: 'MEMBER' | 'ADMIN' | string;
  operateTime: string;
  remark?: string;
  createTime: string;
}

interface GeoLineOption {
  id: string;
  name: string;
}

const route = useRoute();
const tableRef = ref<{ doLayout: () => void } | null>(null);
const zoneId = computed(() => String(route.query.zoneId || ''));
const lineOptions = ref<GeoLineOption[]>([]);
const defaultLineOptions: GeoLineOption[] = [
  { id: 'default', name: '默认' },
  { id: 'telecom', name: '中国电信' },
  { id: 'unicom', name: '中国联通' },
  { id: 'mobile', name: '中国移动' },
  { id: 'overseas', name: '海外' },
];
const recordTypeOptions = ['A', 'AAAA', 'CNAME', 'MX', 'NS', 'PTR', 'TXT'];
const operateTypeOptions = [
  { label: '新增', value: 'ADD' },
  { label: '编辑', value: 'EDIT' },
  { label: '状态变更', value: 'STATUS' },
  { label: '删除', value: 'DELETE' },
];

const pageData = reactive({
  currentPage: 1,
  pageSize: 10,
  searchType: 'searchKey' as 'searchKey' | 'recordName' | 'recordType' | 'operateType',
  searchKey: '',
  recordName: '',
  recordType: '',
  operateType: '',
  operateTimeRange: [] as string[],
  sortField: 'operateTime',
  data: [] as DnsResolveLogRow[],
  loading: false,
  total: 0,
});

const searchInputValue = computed({
  get() {
    if (pageData.searchType === 'recordName') return pageData.recordName;
    return pageData.searchKey;
  },
  set(value: string) {
    if (pageData.searchType === 'recordName') pageData.recordName = value;
    else pageData.searchKey = value;
  },
});

const searchPlaceholder = computed(() => {
  const map: Record<string, string> = {
    searchKey: '请输入托管域名、解析记录或记录值',
    recordName: '请输入完整解析记录',
  };
  return map[pageData.searchType] || '请输入搜索内容';
});

const formatTime = (value: string | undefined | null) => {
  if (!value) return '--';
  return useDateFormat(value, 'YYYY-MM-DD HH:mm:ss').value || value;
};

const lineName = (line?: string) => {
  if (!line) return '--';
  return lineOptions.value.find((item) => item.id === line)?.name
    || defaultLineOptions.find((item) => item.id === line)?.name
    || line;
};

const fetchLines = async () => {
  try {
    const res = await $fetch<{ items?: GeoLineOption[] }>('https://dnsapi.reckonkvm.com/api/v1/geo/lines', {
      headers: {
        Authorization: 'Bearer dnsgo-line-query-token-123456',
      },
    });
    lineOptions.value = res.items?.length ? res.items : defaultLineOptions;
  } catch {
    lineOptions.value = defaultLineOptions;
  }
};

const enabledClass = (enabled: number) => {
  return Number(enabled) === 1
    ? 'bg-success-50 text-success-700 border-success-200'
    : 'bg-gray-100 text-gray-700 border-gray-200';
};

const operateTypeText = (value: string) => {
  const map: Record<string, string> = {
    ADD: '新增',
    EDIT: '编辑',
    STATUS: '状态变更',
    DELETE: '删除',
  };
  return map[value] || value || '--';
};

const operateTypeClass = (value: string) => {
  const map: Record<string, string> = {
    ADD: 'bg-success-50 text-success-700 border-success-200',
    EDIT: 'bg-primary-50 text-primary-700 border-primary-200',
    STATUS: 'bg-warning-50 text-warning-700 border-warning-200',
    DELETE: 'bg-error-50 text-error-700 border-error-200',
  };
  return map[value] || 'bg-gray-50 text-gray-700 border-gray-200';
};

const operateSourceText = (value: string) => {
  const map: Record<string, string> = {
    MEMBER: '会员端',
    ADMIN: '后台',
  };
  return map[value] || value || '--';
};

const getPageData = async () => {
  if (!zoneId.value) {
    pageData.data = [];
    pageData.total = 0;
    return;
  }

  pageData.loading = true;
  const params: Record<string, string | number> = {
    current: pageData.currentPage,
    size: pageData.pageSize,
    zoneId: zoneId.value,
    sortField: pageData.sortField,
  };

  if (pageData.searchType === 'searchKey' && pageData.searchKey.trim()) params.searchKey = pageData.searchKey.trim();
  if (pageData.searchType === 'recordName' && pageData.recordName.trim()) params.recordName = pageData.recordName.trim();
  if (pageData.searchType === 'recordType' && pageData.recordType) params.recordType = pageData.recordType;
  if (pageData.searchType === 'operateType' && pageData.operateType) params.operateType = pageData.operateType;
  if (pageData.operateTimeRange?.length === 2) {
    params.startTime = pageData.operateTimeRange[0];
    params.endTime = pageData.operateTimeRange[1];
  }

  try {
    const { data: res } = await useApiFetch<{ code: number; data?: { records?: DnsResolveLogRow[]; total?: number }; msg?: string }>(
      '/dns/resolve-log/page',
      { params },
    );
    if (res?.code === 200 && res?.data) {
      const records = res.data.records ?? [];
      pageData.data = records;
      pageData.total = Number(res.data.total ?? records.length);
    } else {
      pageData.data = [];
      pageData.total = 0;
    }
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
  pageData.searchKey = '';
  pageData.recordName = '';
  pageData.recordType = '';
  pageData.operateType = '';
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

defineExpose({
  refresh: getPageData,
});

fetchLines();
</script>

<style scoped>
.dns-resolve-log-table-container {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.dns-resolve-log-table-container :deep(.el-table) th,
.dns-resolve-log-table-container :deep(.el-table) td {
  text-align: center !important;
  vertical-align: middle !important;
  padding: 12px 0 !important;
  line-height: 1.5 !important;
}

.dns-resolve-log-table-container :deep(.el-table) th {
  font-weight: 600;
  padding-top: 12px !important;
  padding-bottom: 12px !important;
}

.dns-resolve-log-table-container :deep(.el-table .cell) {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  text-align: center !important;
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

.search-bar-btn {
  height: 36px;
  padding-left: 18px;
  padding-right: 18px;
  font-size: 14px;
  border-radius: 8px;
  font-weight: 500;
}

:deep(.custom-pagination.is-background .el-pager li:not(.is-disabled).is-active) {
  background-color: var(--el-color-primary);
}

:deep(.custom-pagination.is-background .el-pager li) {
  background-color: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
}
</style>

<style>
.dns-resolve-log-table-cell {
  text-align: center !important;
}

.dns-resolve-log-table-cell .cell {
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  width: 100% !important;
  text-align: center !important;
}
</style>
