<template>
  <div 
    class="network"
    v-loading="loading"
    element-loading-text="加载网络配置中..."
    element-loading-background="rgba(255, 255, 255, 0.9)"
  >
    <div class="ip-card-grid">
      <el-card shadow="never" class="ip-card">
        <template #header>
          <span class="card-title"> <Icon name="mdi:format-list-bulleted" /> {{ $t('m3.public_ip_list') }}</span>
        </template>
        <div class="table-wrap">
          <el-table height="120" :data="t1Data" style="width: 100%">
            <el-table-column prop="v0" label="ID" align="center" min-width="150" />
            <el-table-column prop="v1" label="IP" align="center" min-width="120">
              <template #default="{ row }">
                <div class="flex items-center justify-center gap-2">
                  <el-button class="!p-0" text>{{ row.v1 }}</el-button>
                  <el-button size="small" plain type="primary">{{ row.v4 }}</el-button>
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="v2" :label="$t('m3.subnet_mask_1')" align="center" min-width="120" />
            <el-table-column prop="v3" :label="$t('m3.gateway_1')" align="center" min-width="120" />
          </el-table>
          <el-pagination
            v-model:current-page="t1.current"
            v-model:page-size="t1.size"
            :page-sizes="[6, 12, 24, 36]"
            :size="size"
            layout="total, sizes, prev, pager, next"
            :total="t1Total"
            @size-change="handleSizeChange1"
            @current-change="handleCurrentChange1"
          />
        </div>
      </el-card>

      <el-card shadow="never" class="ip-card">
        <template #header>
          <span class="card-title"> <Icon name="mdi:shield-network" /> {{ $t('m3.private_ip_list') }}</span>
        </template>
        <div class="table-wrap">
          <el-table height="120" :data="t2Data" style="width: 100%">
            <el-table-column prop="v0" label="ID" align="center" min-width="150" />
            <el-table-column prop="v1" label="IP" align="center" min-width="120" />
            <el-table-column prop="v2" :label="$t('m3.subnet_mask_2')" align="center" min-width="120" />
            <el-table-column prop="v3" :label="$t('m3.gateway_2')" align="center" min-width="120" />
          </el-table>
          <el-pagination
            v-model:current-page="t2.current"
            v-model:page-size="t2.size"
            :page-sizes="[6, 12, 24, 36]"
            :size="size"
            layout="total, sizes, prev, pager, next"
            :total="t2Total"
            @size-change="handleSizeChange2"
            @current-change="handleCurrentChange2"
          />
        </div>
      </el-card>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, reactive, ref } from 'vue';
import { netStore } from '@/store/modules/network/index';
const net = netStore();
import { useRoute } from 'vue-router';
import type { ComponentSize } from 'element-plus';
const route = useRoute();

const size = ref<ComponentSize>('small');
const loading = ref(true);

let t1Data = ref<any>([]);
let t2Data = ref<any>([]);

let t1Total = ref<number>(0);
let t2Total = ref<number>(0);
let t1 = reactive({
  current: 1,
  size: 6,
  serverId: route.query.id,
  type: 'PUBLIC',
});
let t2 = reactive({
  current: 1,
  size: 6,
  serverId: route.query.id,
  type: 'PRIVATE',
});

// 请求公网ip
const getPublicPage = async () => {
  const { data: res } = await net.getNetPageH(t1);
  if (res.code === 200) {
    console.log(res, '?????????');
    t1Data.value = res.data.records.map((item: any) => {
      return {
        v0: item.id || '暂无数据',
        v1: item.ip || '暂无数据',
        v2: item.mask || '暂无数据',
        v3: item.gateway || '暂无数据',
        v4: item.isMain === 1 ? '主IP' : '副IP',
      };
    });
    t1Total.value = res.data.total;
  }
};
// 请求私网ip
const getPrivatePage = async () => {
  const { data: res } = await net.getNetPageH(t2);
  if (res.code === 200) {
    console.log(res, '?????????');
    t2Data.value = res.data.records.map((item: any) => {
      return {
        v0: item.id || '暂无数据',
        v1: item.ip || '暂无数据',
        v2: item.mask || '暂无数据',
        v3: item.gateway || '暂无数据',
        v4: item.isMain === 1 ? '主IP' : '副IP',
      };
    });
    t2Total.value = res.data.total;
  }
};

onMounted(async () => {
  try {
    await Promise.all([getPublicPage(), getPrivatePage()]);
  } finally {
    loading.value = false;
  }
});
const handleSizeChange1 = (val: number) => {
  console.log(`${val} items per page`);
  t1.size = val;
  getPublicPage();
};
const handleCurrentChange1 = (val: number) => {
  console.log(`current page: ${val}`);
  t1.current = val;
  getPublicPage();
};
const handleSizeChange2 = (val: number) => {
  console.log(`${val} items per page`);
  t2.size = val;
  getPrivatePage();
};
const handleCurrentChange2 = (val: number) => {
  console.log(`current page: ${val}`);
  t2.current = val;
  getPrivatePage();
};
</script>

<style lang="scss" scoped>
.network {
  .ip-card-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
  }

  .ip-card {
    min-width: 0;
    border-radius: 8px;
  }

  .card-title {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    font-weight: 500;
    color: #1f2937;
  }

  .table-wrap {
    min-width: 0;
  }

  :deep(.el-card__header) {
    padding: 14px 16px;
    border-bottom-color: #f0f2f5;
  }

  :deep(.el-card__body) {
    padding: 14px 16px 12px;
  }

  :deep(.el-table th.el-table__cell) {
    background-color: #fafafa;
    color: #606266;
    font-weight: 500;
  }

  :deep(.el-pagination) {
    margin-top: 12px;
    justify-content: flex-start;
  }

  @media (max-width: 1024px) {
    .ip-card-grid {
      grid-template-columns: 1fr;
    }
  }
}
</style>
