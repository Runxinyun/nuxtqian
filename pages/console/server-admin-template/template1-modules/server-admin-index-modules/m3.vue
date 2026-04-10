<template>
  <div 
    class="network"
    v-loading="loading"
    element-loading-text="加载网络配置中..."
    element-loading-background="rgba(255, 255, 255, 0.9)"
  >
    <!-- top -->
    <div class="netT grid grid-cols-1 md:grid-cols-3 gap-4">
      <el-card shadow="never" class="h-full sm:col-span-2">
        <template #header>
          <span class="flex spanx"> <Icon name="mdi:format-list-bulleted" /> {{ $t('m3.public_ip_list') }}</span>
        </template>
        <div class="chartbox">
          <el-table height="250" :data="t1Data" style="width: 100%">
            <el-table-column prop="v0" label="ID" align="center" />
            <el-table-column prop="v1" label="IP" align="center">
              <template #default="{ row }">
                <div class="flex items-center justify-center gap-2">
                  <el-button class="!p-0" text>{{ row.v1 }}</el-button>
                  <el-button size="small" plain type="primary">{{ row.v4 }}</el-button>
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="v2" :label="$t('m3.subnet_mask_1')" align="center" />
            <el-table-column prop="v3" :label="$t('m3.gateway_1')" align="center" />
          </el-table>
          <el-divider style="margin: 15px 0" />
          <el-pagination
            v-model:current-page="t1.current"
            v-model:page-size="t1.size"
            :page-sizes="[12, 24, 36, 48]"
            :size="size"
            layout="total, sizes, prev, pager, next, jumper"
            :total="t1Total"
            @size-change="handleSizeChange1"
            @current-change="handleCurrentChange1"
          />
        </div>
      </el-card>
      <el-card shadow="never" class="h-full sm:col-span-1">
        <template #header>
          <span class="flex spanx"
            ><Icon name="mdi:swap-horizontal-bold" />

            {{ $t('m3.bandwidth') }}</span
          >
        </template>
        <div class="chartbox">
          <spheRical :upNet="upNet" />
        </div>
      </el-card>
    </div>

    <!-- bottom -->
    <div class="netB grid grid-cols-1 md:grid-cols-3 gap-4">
      <el-card shadow="never" class="h-full sm:col-span-2">
        <template #header>
          <span class="flex spanx"> <Icon name="mdi:shield-network" /> {{ $t('m3.private_ip_list') }}</span>
        </template>
        <div class="chartbox">
          <el-table height="250" :data="t2Data" style="width: 100%">
            <el-table-column prop="v0" label="ID" />
            <el-table-column prop="v1" label="IP" />
            <el-table-column prop="v2" :label="$t('m3.subnet_mask_2')" />
            <el-table-column prop="v3" :label="$t('m3.gateway_2')" />
          </el-table>
          <el-divider style="margin: 15px 0" />
          <el-pagination
            v-model:current-page="t2.current"
            v-model:page-size="t2.size"
            :page-sizes="[12, 24, 36, 48]"
            :size="size"
            layout="total, sizes, prev, pager, next, jumper"
            :total="t2Total"
            @size-change="handleSizeChange2"
            @current-change="handleCurrentChange2"
          />
        </div>
      </el-card>
      <el-card shadow="never" class="h-full sm:col-span-1">
        <template #header>
          <span class="flex spanx"
            ><Icon name="mdi:chart-bar" />

            {{ $t('m3.traffic_usage') }}</span
          >
        </template>
        <div class="chartbox">
          <BandWidth :upLine="upLine" :downLine="downLine" />
        </div>
      </el-card>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, onMounted, reactive, ref } from 'vue';
import { netStore } from '@/store/modules/network/index';
import { useResource } from '@/composables/business/resource';
import BandWidth from './charts/Bandwidth-chart.vue';
import spheRical from './charts/spherical-chart.vue';
const net = netStore();
import { resorceStore } from '@/store/modules/resource/index';
const resource = resorceStore();
import { useRouter, useRoute } from 'vue-router';
import type { ComponentSize } from 'element-plus';
const router = useRouter();
const route = useRoute();
const { timeArr, upNet, upLine, downLine } = useResource(() => resource.getResourceData(route.query.id) as any, 1);

const size = ref<ComponentSize>('small');
const loading = ref(true);

let t1Data = ref<any>([]);
let t2Data = ref<any>([]);

let t1Total = ref<number>(0);
let t2Total = ref<number>(0);
let t1 = reactive({
  current: 1,
  size: 10,
  serverId: route.query.id,
  type: 'PUBLIC',
});
let t2 = reactive({
  current: 1,
  size: 10,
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
  .netT {
    width: 100%;
    gap: 0 20px;

    .spanx {
      gap: 0 10px;
    }

    .chartbox {
      position: relative;
      height: 300px;
      :deep(el-scrollbar) {
        padding-bottom: 15px;
      }
      .containerli {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        .item {
          border: 1px solid var(--el-border-color);
          min-height: 40px;
          padding: 10px;
        }
      }
    }
  }
  .netB {
    margin-top: 30px;
    gap: 0 20px;
    .spanx {
      gap: 0 10px;
    }
    .el-card:nth-child(1) {
      flex: 2;
      height: 100%;
    }
    .el-card:nth-child(2) {
      flex: 1;
      height: 100%;
    }
    .chartbox {
      position: relative;
      height: 300px;
      :deep(el-scrollbar) {
        padding-bottom: 15px;
      }
    }
    .itemB {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      .li {
        border: 1px solid var(--el-border-color);
        min-height: 40px;
        padding: 10px;
      }
    }
  }
}
</style>
