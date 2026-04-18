<template>
  <div 
    class="m7box"
    v-loading="loading"
    element-loading-text="加载操作日志中..."
    element-loading-background="rgba(255, 255, 255, 0.9)"
  >
    <div class="m7t flex">
      <el-alert :title="$t('m8.operation_log_notice')" type="success" :closable="false" show-icon />
    </div>
    <el-divider />
    <!-- 表格 -->

    <el-table :data="tableData" border style="width: 100%">
      <el-table-column prop="v0" :label="$t('m8.operation_time')" min-width="180" />
      <el-table-column prop="v1" :label="$t('m8.operation')" min-width="220" />
      <el-table-column prop="v2" :label="$t('m8.operation_result')" min-width="160" />
      <el-table-column prop="v3" :label="$t('m8.operator')" min-width="140" />
      <el-table-column prop="v4" label="操作人身份" min-width="160" />
    </el-table>
    <el-divider />

    <el-pagination
      v-model:current-page="pageObj.currentPage"
      v-model:page-size="pageObj.pageSize"
      :page-sizes="[12, 24, 36, 48]"
      layout="total, sizes, prev, pager, next, jumper"
      :total="pageObj.total"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    />
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive, watch } from 'vue';
import { useDateFormat } from '@vueuse/core';

const loading = ref(false);
const route = useRoute();

const tableData = ref<any[]>([]);
const pageObj = reactive({
  currentPage: 1,
  pageSize: 12,
  total: 0,
});

const getServerId = () => {
  const id = route.query.id;
  return Array.isArray(id) ? id[0] : id;
};

const loadLogs = async () => {
  const serverId = getServerId();
  if (!serverId) {
    tableData.value = [];
    pageObj.total = 0;
    return;
  }

  loading.value = true;
  try {
    const { data: res } = await useApiFetch('/tools/cloud/server/log/page', {
      params: {
        serverId,
        current: pageObj.currentPage,
        size: pageObj.pageSize,
        category: 'OPERATE',
        sortField: 'operationTime',
        sortOrder: 'DESCEND',
      },
    });

    if (res?.code === 200) {
      const data = res.data || {};
      const records = Array.isArray(data.records) ? data.records : [];
      pageObj.total = Number(data.total || 0);
      tableData.value = records.map((item: any) => ({
        id: item.id,
        v0: item.operationTime ? useDateFormat(item.operationTime, 'YYYY-MM-DD HH:mm:ss').value : '-',
        v1: item.operationContent || '-',
        v2: item.operationType || '-',
        v3: item.operatorName || '-',
        v4: item.operatorIdentity || '-',
      }));
    } else {
      tableData.value = [];
      pageObj.total = 0;
    }
  } catch (_error) {
    tableData.value = [];
    pageObj.total = 0;
  } finally {
    loading.value = false;
  }
};

const handleSizeChange = (val: number) => {
  pageObj.pageSize = val;
  pageObj.currentPage = 1;
  loadLogs();
};

const handleCurrentChange = (val: number) => {
  pageObj.currentPage = val;
  loadLogs();
};

watch(
  () => route.query.id,
  () => {
    pageObj.currentPage = 1;
    loadLogs();
  },
  { immediate: true }
);
</script>

<style lang="scss" scoped>
.m7box {
  width: 100%;
  .m7t {
    gap: 0 12px;
    :deep(.el-select__wrapper) {
      min-height: 34px;
    }
    .m7btn {
      min-height: 34px;
    }
  }
}
</style>
