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

    <el-table :data="log.tableData" border style="width: 100%">
      <el-table-column prop="v0" :label="$t('m8.operation_time')" />
      <el-table-column prop="v1" :label="$t('m8.operation')" />
      <el-table-column prop="v2" :label="$t('m8.operation_result')" />
      <el-table-column prop="v3" :label="$t('m8.operator')" />
    </el-table>
    <el-divider />

    <el-pagination
      v-model:current-page="log.pageObj.currentPage"
      v-model:page-size="log.pageObj.pageSize"
      :page-sizes="[12, 24, 36, 48]"
      layout="total, sizes, prev, pager, next, jumper"
      :total="log.pageObj.total"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    />
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue';
import { logStore } from '@/store/modules/log/index';
const log = logStore();

const loading = ref(false);

const handleSizeChange = (val: number) => {
  console.log(`${val} items per page`);
};
const handleCurrentChange = (val: number) => {
  console.log(`current page: ${val}`);
};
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
