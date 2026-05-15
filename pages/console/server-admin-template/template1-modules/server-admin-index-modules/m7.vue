<template>
  <el-card 
    class="flex-1"
    v-loading="loading"
    element-loading-text="加载防火墙策略中..."
    element-loading-background="rgba(255, 255, 255, 0.9)"
  >
    <div class="m7box">
      <div class="m7t grid grid-cols-1 md:grid-cols-5 gap-3 flex-wrap">
        <el-button @click="conf.addConfig(route.query.id)" class="m7btn" type="primary">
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
        <el-table-column :label="$t('m7.protocol_type')">
          <template #default="{ row }">{{ formatProtocol(row) }}</template>
        </el-table-column>
        <el-table-column :label="$t('m7.direction')">
          <template #default="{ row }">{{ formatDirection(row) }}</template>
        </el-table-column>
        <el-table-column :label="$t('m7.strategy')">
          <template #default="{ row }">{{ formatAction(row) }}</template>
        </el-table-column>
        <el-table-column :label="$t('m7.port')">
          <template #default="{ row }">{{ row.v3 ?? row.port ?? '暂无数据' }}</template>
        </el-table-column>
        <el-table-column label="IP">
          <template #default="{ row }">{{ row.v4 ?? row.ip ?? '暂无数据' }}</template>
        </el-table-column>
        <el-table-column :label="$t('m7.operation')" width="160">
          <template #default="{ row }">
            <el-button type="primary" @click="conf.editConfig(row, route.query.id)">编辑</el-button>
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
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import { confStore } from '@/store/modules/conf/index';
const conf = confStore();
const route = useRoute();

const loading = ref(false);

const formatProtocol = (row: any) => {
  const value = row.v0 ?? row.protocol;
  const protocol = String(value ?? '').toLowerCase();
  if (protocol === 'tcp') return 'TCP';
  if (protocol === 'udp') return 'UDP';
  if (protocol === 'icmp') return 'ICMP';
  if (protocol === 'any' || protocol === 'all') return '全部协议';
  return value || '暂无数据';
};

const formatDirection = (row: any) => {
  const value = row.v1 ?? row.direction;
  if (value === 1 || value === '1') return '入';
  if (value === 2 || value === '2') return '出';
  return value || '暂无数据';
};

const formatAction = (row: any) => {
  const value = row.v2 ?? row.action;
  if (value === 1 || value === '1') return '允许';
  if (value === 2 || value === '2') return '拒绝';
  return value || '暂无数据';
};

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
