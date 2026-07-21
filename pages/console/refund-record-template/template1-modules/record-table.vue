<template>
  <div class="refund-record-table rounded-2xl">
    <div class="table-top flex flex-col gap-3 pt-0.5 pb-4 md:flex-row md:items-center md:justify-between">
      <div class="search-bar flex w-full flex-col gap-2 md:w-auto md:flex-row md:flex-wrap md:items-center">
        <el-select
          v-model="pageData.status"
          clearable
          placeholder="退款状态"
          class="search-bar-select w-full max-w-[240px] md:!max-w-none md:!w-[140px]"
          size="default"
        >
          <el-option label="待处理" value="0" />
          <el-option label="已退款" value="1" />
          <el-option label="已拒绝" value="-1" />
        </el-select>
        <el-input
          v-model="pageData.searchKey"
          placeholder="请输入服务器ID、主机名或公网IP"
          clearable
          class="search-bar-value search-bar-input w-full max-w-[260px] md:!max-w-none md:!w-[260px]"
          size="default"
          @keyup.enter="handleSearch"
        />
        <el-button type="primary" size="default" class="search-bar-btn self-start" @click="handleSearch">
          查询
        </el-button>
      </div>
    </div>

    <el-table ref="tableRef" size="small" v-loading="pageData.loading" :data="pageData.data" style="width: 100%">
      <el-table-column min-width="150px" prop="serverId" label="服务器ID" align="center" />
      <el-table-column min-width="140px" prop="serverName" label="主机名" align="center" />
      <el-table-column min-width="130px" prop="publicIp" label="公网IP" align="center">
        <template #default="{ row }">
          <span class="text-primary-500">{{ row.publicIp || '暂无数据' }}</span>
        </template>
      </el-table-column>
      <el-table-column min-width="110px" prop="productTypeText" label="服务器类型" align="center" />
      <el-table-column min-width="110px" prop="refundAmountText" label="退款金额" align="center" />
      <el-table-column min-width="100px" label="状态" align="center">
        <template #default="{ row }">
          <span
            class="enterprise-tag"
            :class="[
              row.statusType === 'pending' && 'bg-warning-50 text-warning-700 border-warning-200',
              row.statusType === 'success' && 'bg-success-50 text-success-700 border-success-200',
              row.statusType === 'danger' && 'bg-error-50 text-error-700 border-error-200',
            ]"
          >
            <Icon :name="row.statusIcon" class="enterprise-tag__icon" />
            <span class="enterprise-tag__text">{{ row.statusText }}</span>
          </span>
        </template>
      </el-table-column>
      <el-table-column min-width="180px" prop="createTime" align="center">
        <template #header>
          <span class="inline-flex items-center gap-0.5 cursor-pointer select-none" @click="toggleCreateSort">
            创建时间
            <Icon
              :name="pageData.sortOrder === 'DESCEND' ? 'mdi:chevron-down' : 'mdi:chevron-up'"
              class="text-base text-gray-500"
            />
          </span>
        </template>
      </el-table-column>
      <el-table-column min-width="180px" prop="updateTime" label="更新时间" align="center" />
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
import { nextTick, reactive, ref } from 'vue';
import { useMediaQuery } from '@vueuse/core';

const isMobile = useMediaQuery('(max-width: 767px)');
const tableRef = ref<{ doLayout?: () => void } | null>(null);

const pageData = reactive({
  currentPage: 1,
  pageSize: 12,
  status: '',
  searchKey: '',
  sortOrder: 'DESCEND' as 'ASCEND' | 'DESCEND',
  data: [] as any[],
  loading: false,
  total: 0,
});

const formatAmount = (value: number | string | undefined) => {
  const amount = Number(value ?? 0);
  return Number.isNaN(amount) ? '-' : amount.toFixed(2);
};

const getStatusMeta = (status: number) => {
  if (status === 1) return { text: '已退款', type: 'success', icon: 'mdi:check-circle' };
  if (status === -1) return { text: '已拒绝', type: 'danger', icon: 'mdi:close-circle-outline' };
  return { text: '待处理', type: 'pending', icon: 'mdi:clock-outline' };
};

const initTableData = async () => {
  pageData.loading = true;

  const params: Record<string, any> = {
    current: pageData.currentPage,
    size: pageData.pageSize,
    sortField: 'createTime',
    sortOrder: pageData.sortOrder,
  };

  if (pageData.status !== '') params.status = pageData.status;
  if (pageData.searchKey.trim()) params.searchKey = pageData.searchKey.trim();

  const { data: res } = await useApiFetch('/order/server/refund/record/page', {
    params,
  });

  pageData.loading = false;

  if (res.code !== 200) {
    pageData.data = [];
    pageData.total = 0;
    return;
  }

  pageData.total = res.data?.total || 0;
  pageData.data = (res.data?.records || []).map((item: any) => {
    const statusMeta = getStatusMeta(item.status);
    return {
      id: item.id,
      memberNo: item.memberNo,
      serverId: item.serverId || '暂无数据',
      serverName: item.serverName || '暂无数据',
      publicIp: item.publicIp || '暂无数据',
      productTypeText: item.productType === 1 ? '云服务器' : item.productType === 2 ? '独立服务器' : '未知',
      refundAmountText: formatAmount(item.refundAmount),
      statusText: statusMeta.text,
      statusType: statusMeta.type,
      statusIcon: statusMeta.icon,
      createTime: item.createTime || '暂无数据',
      updateTime: item.updateTime || '暂无数据',
    };
  });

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
.refund-record-table {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.search-bar-select {
  min-width: 0;
}

@media (min-width: 768px) {
  .search-bar-select {
    width: 140px;
  }

  .search-bar-value {
    width: 180px;
  }

  .search-bar-value.search-bar-input {
    width: 260px;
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
