<template>
  <div class="coupon-table rounded-2xl">
    <div class="table-top flex flex-col gap-3 pt-0.5 pb-4 md:flex-row md:items-center md:justify-between">
      <div class="search-bar flex w-full flex-col gap-2 md:w-auto md:flex-row md:flex-wrap md:items-center">
        <el-select
          v-model="pageData.status"
          clearable
          placeholder="优惠券状态"
          class="search-bar-select w-full max-w-[240px] md:!max-w-none md:!w-[160px]"
          size="default"
        >
          <el-option v-for="item in statusOptions" :key="item.value" :label="item.label" :value="item.value" />
        </el-select>
        <el-input
          v-model="pageData.searchKey"
          placeholder="请输入优惠券名称或券码"
          clearable
          class="search-bar-value search-bar-input w-full max-w-[260px] md:!max-w-none md:!w-[280px]"
          size="default"
          @keyup.enter="handleSearch"
        />
        <el-button type="primary" size="default" class="search-bar-btn self-start" @click="handleSearch">
          查询
        </el-button>
      </div>
    </div>

    <el-table ref="tableRef" size="small" v-loading="pageData.loading" :data="pageData.data" style="width: 100%">
      <el-table-column min-width="180" prop="couponName" label="优惠券名称" align="center" show-overflow-tooltip>
        <template #default="{ row }">
          <span class="text-sm text-gray-700">{{ row.couponName }}</span>
        </template>
      </el-table-column>

      <el-table-column min-width="220" prop="couponDescription" label="优惠券描述" align="center" show-overflow-tooltip>
        <template #default="{ row }">
          <span class="text-sm text-gray-600">{{ row.couponDescription || '-' }}</span>
        </template>
      </el-table-column>

      <el-table-column min-width="120" prop="couponTypeName" label="优惠券类型" align="center">
        <template #default="{ row }">
          <span class="coupon-type-tag">
            {{ row.couponTypeName }}
          </span>
        </template>
      </el-table-column>

      <el-table-column min-width="170" prop="couponCode" label="券码" align="center" show-overflow-tooltip>
        <template #default="{ row }">
          <span class="font-mono text-[12px] text-primary-600">{{ row.couponCode || '-' }}</span>
        </template>
      </el-table-column>

      <el-table-column min-width="180" label="优惠力度" align="center">
        <template #default="{ row }">
          <div class="flex flex-col items-center gap-1">
            <span class="text-sm text-gray-700">{{ row.couponValueText }}</span>
            <span class="text-xs text-gray-500">{{ row.thresholdAmountText }}</span>
          </div>
        </template>
      </el-table-column>

      <el-table-column min-width="120" label="适用产品" align="center" show-overflow-tooltip>
        <template #default="{ row }">
          <span class="text-sm text-gray-700">{{ row.applyProductTypesText }}</span>
        </template>
      </el-table-column>

      <el-table-column min-width="190" label="适用线路" align="center" show-overflow-tooltip>
        <template #default="{ row }">
          <button
            v-if="row.hasApplyLines"
            type="button"
            class="enterprise-tag line-view-tag bg-primary-50 text-primary-700 border-primary-200"
            @click="openLineDialog(row)"
          >
            点击查看
          </button>
          <span v-else class="text-sm text-gray-700">全部线路</span>
        </template>
      </el-table-column>

      <el-table-column min-width="110" label="使用次数" align="center">
        <template #default="{ row }">
          <div class="flex flex-col items-center gap-1">
            <span class="text-sm text-gray-900">已用 {{ row.usedCount }}</span>
            <span class="text-xs text-gray-500">剩余 {{ row.remainingUseCount }}</span>
          </div>
        </template>
      </el-table-column>

      <el-table-column min-width="110" label="状态" align="center">
        <template #default="{ row }">
          <span class="enterprise-tag" :class="row.statusMeta.class">
            <span class="enterprise-tag__text">{{ row.statusMeta.text }}</span>
          </span>
        </template>
      </el-table-column>

      <el-table-column min-width="220" align="center">
        <template #header>
          <span class="inline-flex items-center gap-0.5 cursor-pointer select-none" @click="toggleCreateSort">
            创建时间
            <Icon
              :name="pageData.sortOrder === 'DESCEND' ? 'mdi:chevron-down' : 'mdi:chevron-up'"
              class="text-base text-gray-500"
            />
          </span>
        </template>
        <template #default="{ row }">
          <div class="flex flex-col items-center gap-1">
            <span class="text-xs text-gray-900">{{ row.createTime }}</span>
            <span class="text-[11px] text-gray-500">生效: {{ row.effectiveTime }}</span>
            <span class="text-[11px] text-gray-500">过期: {{ row.expireTime }}</span>
          </div>
        </template>
      </el-table-column>

      <el-table-column min-width="180" label="最近使用" align="center" show-overflow-tooltip>
        <template #default="{ row }">
          <span class="text-sm text-gray-700">{{ row.lastUseTime }}</span>
        </template>
      </el-table-column>
    </el-table>

    <div class="flex flex-wrap justify-end gap-2 px-3 py-4 border-t border-gray-100 bg-gray-50/50 md:px-6 md:gap-0">
      <el-pagination
        v-model:current-page="pageData.currentPage"
        v-model:page-size="pageData.pageSize"
        :pager-count="isMobile ? 3 : 5"
        :page-sizes="[10, 20, 30, 50]"
        :layout="isMobile ? 'total, prev, pager, next' : 'total, sizes, prev, pager, next, jumper'"
        :total="pageData.total"
        background
        class="custom-pagination pagination-mobile"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>

    <el-dialog v-model="lineDialogVisible" title="适用线路" width="520px" append-to-body class="coupon-line-dialog">
      <div class="coupon-line-dialog-body">
        <div class="coupon-line-dialog-summary">{{ selectedLineRow?.couponName || '优惠券' }}</div>
        <div v-if="selectedLineRow?.applyCloudLineNames" class="coupon-line-dialog-group">
          <h3>云服务器线路</h3>
          <div>
            <span v-for="name in splitLineNames(selectedLineRow.applyCloudLineNames)" :key="`cloud-${selectedLineRow.id}-${name}`">
              {{ name }}
            </span>
          </div>
        </div>
        <div v-if="selectedLineRow?.applyIndependentLineNames" class="coupon-line-dialog-group">
          <h3>独立服务器线路</h3>
          <div>
            <span
              v-for="name in splitLineNames(selectedLineRow.applyIndependentLineNames)"
              :key="`independent-${selectedLineRow.id}-${name}`"
            >
              {{ name }}
            </span>
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import { nextTick, reactive, ref } from 'vue';
import { useMediaQuery } from '@vueuse/core';

const isMobile = useMediaQuery('(max-width: 767px)');
const tableRef = ref<{ doLayout?: () => void } | null>(null);
const lineDialogVisible = ref(false);
const selectedLineRow = ref<any | null>(null);

const pageData = reactive({
  currentPage: 1,
  pageSize: 10,
  status: '',
  searchKey: '',
  sortField: 'createTime',
  sortOrder: 'DESCEND' as 'ASCEND' | 'DESCEND',
  data: [] as any[],
  loading: false,
  total: 0,
});

const statusOptions = [
  { label: '全部', value: '' },
  { label: '未使用', value: '0' },
  { label: '已锁定', value: '1' },
  { label: '已用尽', value: '2' },
  { label: '已过期', value: '3' },
  { label: '已禁用', value: '4' },
];

const formatDateTime = (value?: string) => {
  if (!value) return '-';
  return useDateFormat(value, 'YYYY-MM-DD HH:mm:ss').value || '-';
};

const formatAmount = (value?: number | string) => {
  if (value === null || value === undefined || value === '') return '0.00';
  const amount = Number(value);
  return Number.isNaN(amount) ? '0.00' : amount.toFixed(2);
};

const getCouponTypeName = (couponType?: number) => {
  const map: Record<number, string> = {
    1: '固定金额券',
    2: '折扣券',
    3: '满减券',
  };
  return map[Number(couponType)] || '未知类型';
};

const getCouponTypeText = (item: any) => {
  if (item.couponType === 1) return `减 ${formatAmount(item.reduceAmount)}`;
  if (item.couponType === 2) {
    const rate = Number(item.discountRate ?? 0);
    return rate > 0 ? `${rate} 折` : '-';
  }
  if (item.couponType === 3) {
    return `满 ${formatAmount(item.thresholdAmount)} 减 ${formatAmount(item.reduceAmount)}`;
  }
  return '-';
};

const getThresholdText = (item: any) => {
  const texts: string[] = [];
  if (Number(item.thresholdAmount ?? 0) > 0) texts.push(`门槛 ${formatAmount(item.thresholdAmount)}`);
  if (Number(item.maxDiscountAmount ?? 0) > 0) texts.push(`最高优惠 ${formatAmount(item.maxDiscountAmount)}`);
  return texts.length ? texts.join(' / ') : '无门槛使用';
};

const getStatusMeta = (status: number) => {
  const map: Record<number, { text: string; class: string }> = {
    0: { text: '未使用', class: 'bg-primary-50 text-primary-700 border-primary-200' },
    1: { text: '已锁定', class: 'bg-warning-50 text-warning-700 border-warning-200' },
    2: { text: '已用尽', class: 'bg-success-50 text-success-700 border-success-200' },
    3: { text: '已过期', class: 'bg-gray-100 text-gray-600 border-gray-200' },
    4: { text: '已禁用', class: 'bg-error-50 text-error-700 border-error-200' },
  };
  return map[status] || { text: '未知', class: 'bg-gray-100 text-gray-600 border-gray-200' };
};

const getApplyProductTypesText = (value?: string) => {
  if (!value) return '全部产品';
  const productTypeMap: Record<string, string> = {
    '1': '云服务器',
    '2': '独立服务器',
    '3': '域名',
    '4': '云解析DNS',
  };
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => productTypeMap[item] || item)
    .join(' / ') || '全部产品';
};

const getApplyLineNamesText = (item: any) => {
  const lines: string[] = [];
  if (item.applyCloudLineNames) lines.push(`云服务器：${item.applyCloudLineNames}`);
  if (item.applyIndependentLineNames) lines.push(`独立服务器：${item.applyIndependentLineNames}`);
  return lines.length ? lines.join(' / ') : '全部线路';
};

const splitLineNames = (value?: string) =>
  String(value || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

const hasApplyLineNames = (item: any) =>
  splitLineNames(item.applyCloudLineNames).length > 0 || splitLineNames(item.applyIndependentLineNames).length > 0;

const openLineDialog = (row: any) => {
  selectedLineRow.value = row;
  lineDialogVisible.value = true;
};

const initTableData = async () => {
  pageData.loading = true;

  const params: Record<string, any> = {
    current: pageData.currentPage,
    size: pageData.pageSize,
    sortField: pageData.sortField,
    sortOrder: pageData.sortOrder,
  };

  if (pageData.status !== '') params.status = pageData.status;
  if (pageData.searchKey.trim()) params.searchKey = pageData.searchKey.trim();

  const { data: res } = await useApiFetch('/marketing/coupon/page', {
    params,
  });

  pageData.loading = false;

  if (res.code !== 200) {
    pageData.data = [];
    pageData.total = 0;
    return;
  }

  pageData.total = res.data?.total || 0;
  pageData.data = (res.data?.records || []).map((item: any) => ({
    id: item.id,
    couponName: item.couponName || '未命名优惠券',
    couponDescription: item.couponDescription || '',
    couponCode: item.couponCode || '',
    couponTypeName: getCouponTypeName(item.couponType),
    couponValueText: getCouponTypeText(item),
    thresholdAmountText: getThresholdText(item),
    applyProductTypesText: getApplyProductTypesText(item.applyProductTypes),
    applyLineNamesText: getApplyLineNamesText(item),
    hasApplyLines: hasApplyLineNames(item),
    applyCloudLineNames: item.applyCloudLineNames || '',
    applyIndependentLineNames: item.applyIndependentLineNames || '',
    usedCount: item.usedCount ?? 0,
    remainingUseCount: item.remainingUseCount ?? 0,
    statusMeta: getStatusMeta(Number(item.status)),
    effectiveTime: formatDateTime(item.effectiveTime),
    expireTime: formatDateTime(item.expireTime),
    createTime: formatDateTime(item.createTime),
    lastUseTime: formatDateTime(item.lastUseTime),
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

const toggleCreateSort = () => {
  pageData.sortOrder = pageData.sortOrder === 'DESCEND' ? 'ASCEND' : 'DESCEND';
  pageData.currentPage = 1;
  initTableData();
};

initTableData();
</script>

<style scoped>
.coupon-table {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.coupon-type-tag {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 24px;
  padding: 2px 9px;
  color: #1d4ed8;
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  border-radius: 2px;
  font-size: 12px;
  font-weight: 700;
  line-height: 1.35;
  white-space: nowrap;
}

.line-view-tag {
  cursor: pointer;
  transition: background-color 0.2s, border-color 0.2s, color 0.2s;
}

.line-view-tag:hover {
  color: #0b5cff;
  background: #eef4ff;
  border-color: #8bb6ff;
}

.coupon-line-dialog-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.coupon-line-dialog-summary {
  padding: 10px 12px;
  color: #334155;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 4px;
  font-size: 13px;
  font-weight: 600;
  text-align: center;
}

.coupon-line-dialog-group h3 {
  margin-bottom: 10px;
  color: #0f172a;
  font-size: 14px;
  font-weight: 700;
}

.coupon-line-dialog-group div {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.coupon-line-dialog-group span {
  display: inline-flex;
  align-items: center;
  min-height: 28px;
  padding: 5px 10px;
  color: #334155;
  background: #fff;
  border: 1px solid #d7dee9;
  border-radius: 4px;
  font-size: 12px;
  word-break: break-all;
}

.search-bar-select {
  min-width: 0;
}

@media (min-width: 768px) {
  .search-bar-select {
    width: 160px;
  }

  .search-bar-value.search-bar-input {
    width: 280px;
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
  overflow: hidden;
  transition: border-color 0.2s, box-shadow 0.2s;
}

:deep(.search-bar .el-input .el-input__wrapper:hover) {
  border-color: #d1d5db;
}

:deep(.search-bar .el-input .el-input__wrapper.is-focus) {
  border-color: var(--el-color-primary, #409eff);
  box-shadow: 0 0 0 1px var(--el-color-primary, #409eff);
}

:deep(.search-bar .el-input__inner),
:deep(.search-bar-value .el-input__inner) {
  font-size: 14px;
  color: #374151;
}

:deep(.search-bar .el-input__inner::placeholder),
:deep(.search-bar-value .el-input__inner::placeholder) {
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
