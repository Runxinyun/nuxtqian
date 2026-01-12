<template>
  <el-card 
    class="flex-1"
    v-loading="loading"
    element-loading-text="加载防火墙策略中..."
    element-loading-background="rgba(255, 255, 255, 0.9)"
  >
    <div class="m7box">
      <div class="m7t grid grid-cols-1 md:grid-cols-5 gap-3 flex-wrap">
        <el-button @click="conf.addConfig" class="m7btn" type="primary">
          <template #icon>
            <el-icon>
              <Icon name="ion-shield-outline" />
            </el-icon>
          </template>
          {{ $t('m7.add_config') }}
        </el-button>
        <el-select
          v-for="(item, index) in conf.topData.select"
          :key="index"
          v-model="item.v0"
          :placeholder="item.placeholder"
        >
          <el-option v-for="(item1, index1) in item.Options" :key="index1" :label="item1.label" :value="item1.value" />
        </el-select>
        <el-input v-model="conf.topData.inputV" :placeholder="$t('m7.enter_search_keyword')">
          <template #append>
            <el-button class="m7btn" type="primary">
              <template #icon>
                <el-icon>
                  <Icon name="oui:search" />
                </el-icon>
              </template>
            </el-button>
          </template>
        </el-input>
      </div>
      <el-divider />
      <!-- 表格 -->
      <el-table :data="conf.tableData" border style="width: 100%">
        <el-table-column prop="v0" :label="$t('m7.protocol_type')" />
        <el-table-column prop="v1" :label="$t('m7.direction')" />
        <el-table-column prop="v2" :label="$t('m7.strategy')" />
        <el-table-column prop="v3" :label="$t('m7.port')" />
        <el-table-column prop="v4" label="IP" />
        <el-table-column prop="v5" :label="$t('m7.priority')" />
        <el-table-column prop="v6" :label="$t('m7.operation')">
          <template #default="{ row }">
            <el-button type="danger">{{ $t('m7.delete') }}</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-divider />

      <el-pagination
        v-model:current-page="conf.pageObj.currentPage"
        v-model:page-size="conf.pageObj.pageSize"
        :page-sizes="[12, 24, 36, 48]"
        layout="total, sizes, prev, pager, next, jumper"
        :total="conf.pageObj.total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>
  </el-card>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue';
import { confStore } from '@/store/modules/conf/index';
const conf = confStore();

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
    :deep(.el-select__wrapper) {
      min-height: 34px;
    }
    .m7btn {
      min-height: 34px;
    }
  }
}
</style>
<style>
.message-box-custom-class {
  width: 600px !important;
}
</style>
