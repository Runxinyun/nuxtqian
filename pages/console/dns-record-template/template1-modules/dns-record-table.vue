<template>
  <div class="dns-record-table-container rounded-2xl">
    <div class="table-top flex flex-col gap-3 pt-0.5 pb-4 md:flex-row md:items-center">
      <div class="top-left w-full md:w-auto">
        <el-button
          size="small"
          class="!h-9 !px-4 !rounded-lg !bg-primary-50 hover:!bg-primary-100 !border !border-primary-200 hover:!border-primary-300 !text-primary-600 hover:!text-primary-700 !font-medium !shadow-none hover:!shadow-sm !transition-all !duration-200"
          @click="openAddDialog"
        >
          <div class="!flex !items-center !gap-1.5">
            <Icon name="mdi:plus" class="!text-base" />
            <span>新增解析记录</span>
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
          <el-option label="关键词" value="searchKey" />
          <el-option label="记录类型" value="type" />
          <el-option label="启用状态" value="enabled" />
        </el-select>
        <el-select
          v-if="pageData.searchType === 'type'"
          v-model="pageData.type"
          placeholder="请选择记录类型"
          clearable
          class="search-bar-value w-full max-w-[240px] md:!max-w-none md:!w-[160px]"
          size="default"
        >
          <el-option v-for="item in recordTypeOptions" :key="item.value" :label="item.value" :value="item.value" />
        </el-select>
        <el-select
          v-else-if="pageData.searchType === 'enabled'"
          v-model="pageData.enabled"
          placeholder="请选择状态"
          clearable
          class="search-bar-value w-full max-w-[240px] md:!max-w-none md:!w-[160px]"
          size="default"
        >
          <el-option label="启用" :value="1" />
          <el-option label="暂停" :value="0" />
        </el-select>
        <el-input
          v-else
          v-model="pageData.searchKey"
          placeholder="请输入主机记录、完整域名或记录值"
          clearable
          class="search-bar-value search-bar-input w-full max-w-[260px] md:!max-w-none md:!w-[260px]"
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
      cell-class-name="dns-record-table-cell"
      header-cell-class-name="dns-record-table-cell"
    >
      <el-table-column prop="host" label="主机记录" min-width="100" align="center">
        <template #default="{ row }">
          <span class="font-mono font-semibold text-primary-600">{{ row.host || '--' }}</span>
        </template>
      </el-table-column>
      <el-table-column prop="name" label="完整域名" min-width="190" align="center" show-overflow-tooltip />
      <el-table-column prop="type" label="类型" min-width="80" align="center">
        <template #default="{ row }">
          <span class="enterprise-tag bg-blue-50 text-blue-700 border-blue-200">
            <span class="enterprise-tag__text">{{ row.type || '--' }}</span>
          </span>
        </template>
      </el-table-column>
      <el-table-column prop="value" label="记录值" min-width="220" align="center" show-overflow-tooltip />
      <el-table-column prop="ttl" label="TTL" min-width="90" align="center">
        <template #default="{ row }">{{ row.ttl ?? '--' }}秒</template>
      </el-table-column>
      <el-table-column prop="priority" label="优先级" min-width="90" align="center">
        <template #default="{ row }">{{ row.priority ?? '--' }}</template>
      </el-table-column>
      <el-table-column label="线路" min-width="150" align="center">
        <template #default="{ row }">
          <div class="dns-record-line-cell">
            <span class="dns-record-line-cell__name">{{ lineName(row.line) }}</span>
            <span class="dns-record-line-cell__condition">{{ geoConditionText(row) }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="enabled" label="状态" min-width="90" align="center">
        <template #default="{ row }">
          <el-switch
            :model-value="Number(row.enabled)"
            :active-value="1"
            :inactive-value="0"
            :loading="statusLoadingId === row.id"
            active-text="启用"
            inactive-text="暂停"
            inline-prompt
            @change="() => toggleRecordStatus(row)"
          />
        </template>
      </el-table-column>
      <el-table-column prop="remark" label="备注" min-width="140" align="center" show-overflow-tooltip>
        <template #default="{ row }">{{ row.remark || '--' }}</template>
      </el-table-column>
      <el-table-column prop="createTime" label="创建时间" min-width="155" align="center">
        <template #default="{ row }">{{ formatTime(row.createTime) }}</template>
      </el-table-column>
      <el-table-column label="操作" min-width="150" align="center" fixed="right">
        <template #default="{ row }">
          <div class="flex items-center justify-center gap-2">
            <el-button class="table-action-btn" @click="openEditDialog(row)">编辑</el-button>
            <el-button class="table-action-btn" @click="handleDeleteRecord(row)">删除</el-button>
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
      :title="addDialog.mode === 'edit' ? '编辑记录' : '添加记录'"
      width="800px"
      append-to-body
      destroy-on-close
      @closed="resetAddDialog"
    >
      <div class="aliyun-record-form">
        <div class="aliyun-record-field">
          <label>记录类型</label>
          <el-select v-model="addDialog.form.type" class="aliyun-record-control" placeholder="请选择记录类型">
            <el-option
              v-for="item in recordTypeOptions"
              :key="item.value"
              :label="`${item.value} -- ${item.description}`"
              :value="item.value"
            />
          </el-select>
        </div>

        <div class="aliyun-record-field">
          <label><span class="text-error-500">*</span> 主机记录</label>
          <el-input v-model="addDialog.form.host" class="aliyun-record-control" placeholder="请输入主机记录" clearable>
            <template #append>{{ domainSuffix }}</template>
          </el-input>
        </div>

        <div class="aliyun-record-field">
          <label>
            <span class="text-error-500">*</span> 解析请求来源
            <el-tooltip content="选择解析线路来源，默认线路适用于全部访问来源。" placement="top">
              <Icon name="mdi:help-circle-outline" class="inline-block text-gray-400" />
            </el-tooltip>
          </label>
          <el-select
            v-model="addDialog.form.line"
            class="aliyun-record-control"
            :loading="lineLoading"
            @change="handleLineChange"
          >
            <el-option v-for="item in lineOptions" :key="item.id" :label="item.name" :value="item.id" />
          </el-select>
        </div>

        <div v-if="showSubLineSelect" class="aliyun-record-field">
          <label>线路条件</label>
          <el-select
            v-model="addDialog.form.geoValue"
            class="aliyun-record-control"
            clearable
            filterable
            :loading="subLineLoading"
            placeholder="请选择线路条件"
          >
            <el-option v-for="item in subLineOptions" :key="item.id" :label="item.name" :value="item.id" />
          </el-select>
        </div>

        <button class="aliyun-record-advanced" type="button" @click="addDialog.advancedVisible = !addDialog.advancedVisible">
          <Icon :name="addDialog.advancedVisible ? 'mdi:chevron-down' : 'mdi:chevron-right'" class="text-base" />
          <span>TTL时间｜记录值负载策略（默认值）</span>
        </button>

        <div v-if="addDialog.advancedVisible" class="aliyun-record-advanced-panel">
          <div class="aliyun-record-field aliyun-record-field--inline">
            <label>TTL时间</label>
            <el-input-number v-model="addDialog.form.ttl" :min="defaultTtl" :step="1" :precision="0" controls-position="right" />
            <span class="text-xs text-gray-400">秒，当前套餐最低 TTL：{{ defaultTtl }} 秒</span>
          </div>
          <div class="aliyun-record-field aliyun-record-field--inline">
            <label>MX优先级</label>
            <el-input-number v-model="addDialog.form.priority" :min="0" :step="1" :precision="0" controls-position="right" />
          </div>
        </div>

        <div class="aliyun-record-values">
          <div class="aliyun-record-values__head">
            <span>记录值</span>
            <span>状态</span>
            <span>备注</span>
          </div>
          <div class="aliyun-record-values__row">
            <el-input v-model="addDialog.form.value" placeholder="请输入记录值" clearable />
            <el-switch v-model="addDialog.form.enabled" :active-value="1" :inactive-value="0" />
            <el-input v-model="addDialog.form.remark" maxlength="50" show-word-limit placeholder="请输入备注" clearable />
          </div>
        </div>
      </div>

      <template #footer>
        <div class="flex justify-end gap-2">
          <el-button @click="addDialog.visible = false">取消</el-button>
          <el-button type="primary" :loading="addDialog.loading" @click="submitRecord">
            {{ addDialog.mode === 'edit' ? '确认保存' : '确认新增' }}
          </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import { computed, nextTick, reactive, ref } from 'vue';
import { useDateFormat } from '@vueuse/core';
import { ElMessageBox } from 'element-plus';

interface DnsRecordRow {
  id: string;
  zoneId: string;
  host: string;
  name: string;
  type: string;
  value: string;
  ttl: number;
  priority?: number;
  enabled: number;
  line: string;
  country?: string;
  region?: string;
  province?: string;
  city?: string;
  isp?: string;
  remark?: string;
  createTime: string;
  updateTime: string;
}

interface GeoLineOption {
  id: string;
  name: string;
  country?: string;
  region?: string;
  province?: string;
  city?: string;
  isp?: string;
}

const route = useRoute();
const tableRef = ref<{ doLayout: () => void } | null>(null);
const recordTypeOptions = [
  { value: 'A', description: '将域名指向一个IPv4地址' },
  { value: 'AAAA', description: '将域名指向一个IPv6地址' },
  { value: 'CNAME', description: '将域名指向另一个域名' },
  { value: 'MX', description: '将域名指向邮件服务器地址' },
  { value: 'NS', description: '将子域名指定其他DNS服务器解析' },
  { value: 'PTR', description: '反向解析记录' },
  { value: 'TXT', description: '文本记录，常用于验证和SPF' },
];
const zoneId = computed(() => String(route.query.zoneId || ''));
const domainSuffix = computed(() => String(route.query.domainName || ''));
const defaultTtl = computed(() => {
  const value = Number(route.query.minTtl ?? 0);
  return Number.isNaN(value) ? 0 : value;
});

const pageData = reactive({
  currentPage: 1,
  pageSize: 10,
  searchType: 'searchKey' as 'searchKey' | 'type' | 'enabled',
  searchKey: '',
  type: '',
  enabled: undefined as number | undefined,
  sortField: 'createTime',
  sortOrder: 'DESCEND' as 'ASCEND' | 'DESCEND',
  data: [] as DnsRecordRow[],
  loading: false,
  total: 0,
});

const addDialog = reactive({
  visible: false,
  loading: false,
  mode: 'add' as 'add' | 'edit',
  editId: '',
  advancedVisible: false,
  form: {
    host: '',
    type: 'A',
    value: '',
    ttl: defaultTtl.value,
    priority: 0,
    enabled: 1,
    line: 'default',
    geoValue: '',
    remark: '',
  },
});

const defaultLineOptions: GeoLineOption[] = [
  { id: 'default', name: '默认' },
  { id: 'telecom', name: '中国电信' },
  { id: 'unicom', name: '中国联通' },
  { id: 'mobile', name: '中国移动' },
  { id: 'overseas', name: '海外' },
];
const lineOptions = ref<GeoLineOption[]>([...defaultLineOptions]);
const subLineOptions = ref<GeoLineOption[]>([]);
const lineLoading = ref(false);
const subLineLoading = ref(false);
const lineLoaded = ref(false);
const statusLoadingId = ref<string | null>(null);
const showSubLineSelect = computed(() => addDialog.form.line && addDialog.form.line !== 'default');
const lineApiBaseUrl = 'https://dnsapi.reckonkvm.com/api/v1/geo/lines';
const lineApiHeaders = {
  Authorization: 'Bearer dnsgo-line-query-token-123456',
};
const geoFieldKeys = ['country', 'region', 'province', 'city', 'isp'] as const;

type GeoFieldKey = typeof geoFieldKeys[number];
type GeoLineApiItem = Partial<Record<GeoFieldKey | 'id' | 'name' | 'value' | 'label', string>>;

const formatTime = (value: string | undefined | null) => {
  if (!value) return '--';
  return useDateFormat(value, 'YYYY-MM-DD HH:mm').value || value;
};

const enabledText = (enabled: number) => {
  const map: Record<number, string> = {
    1: '启用',
    0: '暂停',
  };
  return map[Number(enabled)] ?? '--';
};

const enabledClass = (enabled: number) => {
  switch (Number(enabled)) {
    case 1:
      return 'bg-success-50 text-success-700 border-success-200';
    case 0:
      return 'bg-gray-100 text-gray-700 border-gray-200';
    default:
      return 'bg-gray-50 text-gray-600 border-gray-200';
  }
};

const lineName = (line?: string) => {
  if (!line) return '--';
  return lineOptions.value.find((item) => item.id === line)?.name
    || defaultLineOptions.find((item) => item.id === line)?.name
    || line;
};

const geoConditionText = (row: DnsRecordRow) => {
  const parts = [row.country, row.region, row.province, row.city, row.isp]
    .map((item) => String(item || '').trim())
    .filter(Boolean);
  return parts.length ? parts.join(' / ') : '-';
};

const normalizeGeoLineOption = (item: GeoLineApiItem, index: number): GeoLineOption | null => {
  const geoPayload = geoFieldKeys.reduce((payload, key) => {
    const value = String(item[key] || '').trim();
    if (value) payload[key] = value;
    return payload;
  }, {} as Partial<Record<GeoFieldKey, string>>);
  const geoParts = geoFieldKeys.map((key) => geoPayload[key]).filter(Boolean);
  const id = String(item.id || item.value || geoFieldKeys.map((key) => `${key}:${geoPayload[key] || ''}`).filter((part) => !part.endsWith(':')).join('|') || `geo-${index}`).trim();
  const name = String(item.name || item.label || geoParts.join(' / ') || id).trim();

  if (!id || !name) return null;
  return { id, name, ...geoPayload };
};

const normalizeGeoLineOptions = (items: GeoLineApiItem[] | undefined) => (
  items?.map((item, index) => normalizeGeoLineOption(item, index)).filter((item): item is GeoLineOption => Boolean(item)) || []
);

const resolveGeoValueFromRecord = (record: DnsRecordRow) => {
  const recordGeoPayload = geoFieldKeys.reduce((payload, key) => {
    const value = String(record[key] || '').trim();
    if (value) payload[key] = value;
    return payload;
  }, {} as Partial<Record<GeoFieldKey, string>>);
  const recordGeoKeys = geoFieldKeys.filter((key) => recordGeoPayload[key]);
  const matchedOption = subLineOptions.value.find((option) => (
    recordGeoKeys.length > 0
    && recordGeoKeys.every((key) => option[key] === recordGeoPayload[key])
  ));

  return matchedOption?.id || record.province || record.country || record.region || record.city || record.isp || '';
};

const fetchLines = async () => {
  lineLoading.value = true;
  try {
    const res = await $fetch<{ items?: GeoLineApiItem[] }>(lineApiBaseUrl, {
      headers: lineApiHeaders,
    });
    const options = normalizeGeoLineOptions(res.items);
    lineOptions.value = options.length ? options : defaultLineOptions;
    lineLoaded.value = true;
  } catch {
    lineOptions.value = defaultLineOptions;
    lineLoaded.value = true;
  } finally {
    lineLoading.value = false;
  }
};

const fetchSubLines = async (line: string) => {
  if (!line || line === 'default') {
    subLineOptions.value = [];
    return;
  }
  subLineLoading.value = true;
  try {
    const res = await $fetch<{ items?: GeoLineApiItem[] }>(
      `${lineApiBaseUrl}/${line}`,
      {
        headers: lineApiHeaders,
        params: { page: 1, pageSize: 200 },
      },
    );
    subLineOptions.value = normalizeGeoLineOptions(res.items);
  } catch {
    subLineOptions.value = [];
  } finally {
    subLineLoading.value = false;
  }
};

const handleLineChange = (line: string) => {
  addDialog.form.geoValue = '';
  fetchSubLines(line);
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
    sortField: pageData.sortField,
    sortOrder: pageData.sortOrder,
    zoneId: zoneId.value,
  };
  if (pageData.searchType === 'searchKey' && pageData.searchKey.trim()) params.searchKey = pageData.searchKey.trim();
  if (pageData.searchType === 'type' && pageData.type) params.type = pageData.type;
  if (pageData.searchType === 'enabled' && pageData.enabled !== undefined && pageData.enabled !== null) params.enabled = pageData.enabled;

  try {
    const { data: res } = await useApiFetch<{ code: number; data?: { records?: DnsRecordRow[]; total?: number }; msg?: string }>(
      '/dns/record/page',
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
  pageData.type = '';
  pageData.enabled = undefined;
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
  if (!zoneId.value) {
    window.$message?.warning?.('缺少托管域名ID');
    return;
  }
  addDialog.mode = 'add';
  addDialog.editId = '';
  addDialog.visible = true;
  if (!lineLoaded.value) fetchLines();
};

const resetAddDialog = () => {
  addDialog.loading = false;
  addDialog.mode = 'add';
  addDialog.editId = '';
  addDialog.advancedVisible = false;
  addDialog.form.host = '';
  addDialog.form.type = 'A';
  addDialog.form.value = '';
  addDialog.form.ttl = defaultTtl.value;
  addDialog.form.priority = 0;
  addDialog.form.enabled = 1;
  addDialog.form.line = 'default';
  addDialog.form.geoValue = '';
  addDialog.form.remark = '';
  subLineOptions.value = [];
};

const buildGeoPayload = () => {
  const line = addDialog.form.line;
  const value = addDialog.form.geoValue;
  if (!value || line === 'default') return {};
  const selectedOption = subLineOptions.value.find((item) => item.id === value);
  if (selectedOption) {
    const payload = geoFieldKeys.reduce((geoPayload, key) => {
      const fieldValue = selectedOption[key];
      if (fieldValue) geoPayload[key] = fieldValue;
      return geoPayload;
    }, {} as Partial<Record<GeoFieldKey, string>>);
    if (line === 'overseas' && payload.country && !payload.region) payload.region = payload.country;
    return payload;
  }
  if (line === 'overseas') return { country: value, region: value };
  return { province: value };
};

const isValidIpv4 = (value: string) => {
  const parts = value.split('.');
  if (parts.length !== 4) return false;
  return parts.every((part) => {
    if (!/^\d+$/.test(part)) return false;
    if (part.length > 1 && part.startsWith('0')) return false;
    const num = Number(part);
    return num >= 0 && num <= 255;
  });
};

const isValidIpv6 = (value: string) => {
  if (!value.includes(':')) return false;
  return /^(([0-9a-fA-F]{1,4}:){1,7}:?|:)(([0-9a-fA-F]{1,4}:){0,6}[0-9a-fA-F]{1,4})?$/.test(value);
};

const isValidDomainValue = (value: string) => {
  const normalized = value.endsWith('.') ? value.slice(0, -1) : value;
  if (normalized.length > 253) return false;
  const labels = normalized.split('.');
  if (labels.length < 2) return false;
  return labels.every((label) => /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/.test(label));
};

const validateRecordValueByType = (type: string, value: string) => {
  const recordType = String(type || '').toUpperCase();
  if (recordType === 'A' && !isValidIpv4(value)) return 'A记录的记录值必须是合法 IPv4 地址';
  if (recordType === 'AAAA' && !isValidIpv6(value)) return 'AAAA记录的记录值必须是合法 IPv6 地址';
  if (['CNAME', 'MX', 'NS', 'PTR'].includes(recordType) && !isValidDomainValue(value)) {
    return `${recordType}记录的记录值必须是合法域名`;
  }
  return '';
};

const validateAddRecord = () => {
  if (!addDialog.form.host.trim()) {
    window.$message?.warning?.('请输入主机记录');
    return false;
  }
  if (!addDialog.form.type) {
    window.$message?.warning?.('请选择记录类型');
    return false;
  }
  if (!addDialog.form.line) {
    window.$message?.warning?.('请选择解析请求来源');
    return false;
  }
  if (Number(addDialog.form.ttl || 0) < defaultTtl.value) {
    window.$message?.warning?.(`TTL时间不能小于当前套餐最低 TTL：${defaultTtl.value} 秒`);
    return false;
  }
  if (!addDialog.form.value.trim()) {
    window.$message?.warning?.('请输入记录值');
    return false;
  }
  const valueError = validateRecordValueByType(addDialog.form.type, addDialog.form.value.trim());
  if (valueError) {
    window.$message?.warning?.(valueError);
    return false;
  }
  return true;
};

const buildRecordPayload = () => ({
  zoneId: zoneId.value,
  host: addDialog.form.host.trim(),
  type: addDialog.form.type,
  value: addDialog.form.value.trim(),
  ttl: Number(addDialog.form.ttl || 0),
  priority: Number(addDialog.form.priority || 0),
  enabled: addDialog.form.enabled,
  line: addDialog.form.line || 'default',
  ...buildGeoPayload(),
  remark: addDialog.form.remark.trim(),
});

const submitRecord = async () => {
  if (!validateAddRecord()) return;
  addDialog.loading = true;
  try {
    const isEdit = addDialog.mode === 'edit';
    const { data: res } = await useApiFetch<{ code: number; msg?: string }>(isEdit ? '/dns/record/edit' : '/dns/record/add', {
      method: 'POST',
      body: {
        ...buildRecordPayload(),
        ...(isEdit ? { id: addDialog.editId } : {}),
      },
    });
    if (res?.code === 200) {
      window.$message?.success?.(isEdit ? '编辑解析记录成功' : '新增解析记录成功');
      addDialog.visible = false;
      getPageData();
    }
  } finally {
    addDialog.loading = false;
  }
};

const openEditDialog = async (row: DnsRecordRow) => {
  addDialog.mode = 'edit';
  addDialog.editId = row.id;
  addDialog.visible = true;
  if (!lineLoaded.value) fetchLines();
  let data = row;
  try {
    const { data: res } = await useApiFetch<{ code: number; data?: DnsRecordRow; msg?: string }>('/dns/record/detail', {
      params: { id: row.id },
    });
    if (res?.code === 200 && res.data) data = res.data;
  } catch {
    data = row;
  }
  addDialog.form.host = data.host || '';
  addDialog.form.type = data.type || 'A';
  addDialog.form.value = data.value || '';
  addDialog.form.ttl = Number(data.ttl ?? defaultTtl.value);
  addDialog.form.priority = Number(data.priority ?? 0);
  addDialog.form.enabled = Number(data.enabled ?? 1);
  addDialog.form.line = data.line || 'default';
  addDialog.form.remark = data.remark || '';
  addDialog.advancedVisible = true;

  if (addDialog.form.line !== 'default') {
    await fetchSubLines(addDialog.form.line);
    addDialog.form.geoValue = resolveGeoValueFromRecord(data);
  } else {
    addDialog.form.geoValue = '';
  }
};

const handleDeleteRecord = async (row: DnsRecordRow) => {
  try {
    await ElMessageBox.confirm(`确定删除解析记录 ${row.name || row.host || ''} 吗？`, '删除确认', {
      confirmButtonText: '确认删除',
      cancelButtonText: '取消',
      type: 'warning',
    });
    const { data: res } = await useApiFetch<{ code: number; msg?: string }>('/dns/record/delete', {
      method: 'POST',
      body: [{ id: row.id }],
    });
    if (res?.code === 200) {
      window.$message?.success?.('删除成功');
      getPageData();
    }
  } catch {
    // 用户取消删除。
  }
};

const toggleRecordStatus = async (row: DnsRecordRow) => {
  const nextEnabled = Number(row.enabled) === 1 ? 0 : 1;
  statusLoadingId.value = row.id;
  try {
    const { data: res } = await useApiFetch<{ code: number; msg?: string }>('/dns/record/status', {
      method: 'POST',
      body: {
        id: row.id,
        enabled: nextEnabled,
      },
    });
    if (res?.code === 200) {
      window.$message?.success?.(`${nextEnabled === 1 ? '启用' : '暂停'}成功`);
      row.enabled = nextEnabled;
    }
  } finally {
    statusLoadingId.value = null;
  }
};

fetchLines();
getPageData();
</script>

<style scoped>
.dns-record-table-container {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.dns-record-table-container :deep(.el-table) th,
.dns-record-table-container :deep(.el-table) td {
  text-align: center !important;
  vertical-align: middle !important;
  padding: 12px 0 !important;
  line-height: 1.5 !important;
}

.dns-record-table-container :deep(.el-table) th {
  font-weight: 600;
  padding-top: 12px !important;
  padding-bottom: 12px !important;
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

.search-bar-btn {
  height: 36px;
  padding-left: 18px;
  padding-right: 18px;
  font-size: 14px;
  border-radius: 8px;
  font-weight: 500;
}

.dns-record-line-cell {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  line-height: 1.4;
}

.dns-record-line-cell__name {
  color: #111827;
  font-size: 12px;
  font-weight: 600;
}

.dns-record-line-cell__condition {
  color: #64748b;
  font-size: 12px;
  word-break: break-all;
}

.aliyun-record-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.aliyun-record-field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.aliyun-record-field label {
  color: #1f2937;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
}

.aliyun-record-control {
  width: 100%;
}

.aliyun-record-control :deep(.el-input__wrapper),
.aliyun-record-control :deep(.el-select__wrapper) {
  min-height: 36px;
}

.aliyun-record-field--inline {
  flex-direction: row;
  align-items: center;
  gap: 12px;
}

.aliyun-record-field--inline label {
  width: 80px;
  flex-shrink: 0;
}

.aliyun-record-advanced {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  width: fit-content;
  border: 0;
  background: transparent;
  padding: 0;
  color: #64748b;
  font-size: 14px;
  cursor: pointer;
}

.aliyun-record-advanced:hover {
  color: var(--el-color-primary);
}

.aliyun-record-advanced-panel {
  display: flex;
  flex-direction: column;
  gap: 12px;
  border-radius: 8px;
  background: #f8fafc;
  padding: 12px 14px;
}

.aliyun-record-values {
  border-bottom: 1px solid #e5e7eb;
}

.aliyun-record-values__head,
.aliyun-record-values__row {
  display: grid;
  grid-template-columns: minmax(220px, 1fr) 80px minmax(180px, 300px);
  align-items: center;
  gap: 16px;
}

.aliyun-record-values__head {
  min-height: 36px;
  background: #eef2f7;
  padding: 0 10px;
  color: #111827;
  font-size: 13px;
  font-weight: 600;
}

.aliyun-record-values__row {
  min-height: 56px;
  border-top: 1px solid #e5e7eb;
  padding: 8px 10px;
}

@media (max-width: 767px) {
  .aliyun-record-values__head,
  .aliyun-record-values__row {
    grid-template-columns: 1fr;
  }

  .aliyun-record-values__head {
    display: none;
  }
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
.dns-record-table-cell {
  text-align: center !important;
}

.dns-record-table-cell .cell {
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  width: 100% !important;
  text-align: center !important;
}
</style>
