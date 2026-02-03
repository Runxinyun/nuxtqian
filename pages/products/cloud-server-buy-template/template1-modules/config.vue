<template>
  <section 
    class="config-select p-6 bg-white rounded-xl"
    v-loading="loading"
    element-loading-text="加载配置数据中..."
    element-loading-background="rgba(255, 255, 255, 0.9)"
  >
    <h2 class="section-title text-2xl font-bold text-[#1e293b] mb-6 animate-fade-in-up">选择配置</h2>

    <el-card shadow="never">
      <template #footer>
        <div class="flex items-center gap-2 text-[13px]">
          <span class="text-gray-500"> 当前已选择:</span>
          <span class="text-primary-light"> {{ currentSpec }}</span>
        </div>
      </template>
      <el-table max-height="300" class="hidden md:block" :data="tableData" style="width: 100%">
        <!-- 规格名称，可选中 -->
        <el-table-column label="规格名称">
          <template #default="{ row }">
            <el-radio v-model="selectedSpec" :value="row.id" :label="row.name">{{ row.name }}</el-radio>
          </template>
        </el-table-column>
        <!-- vCPU -->
        <el-table-column prop="vcpu" label="vCPU" align="center" min-width="80">
          <template #default="{ row }">
            <span>{{ row.vcpu }} 核</span>
          </template>
        </el-table-column>

        <!-- 内存 -->
        <el-table-column prop="memory" label="内存" align="center" min-width="100">
          <template #default="{ row }">
            <el-tag type="success" size="small">{{ row.memory }} GB</el-tag>
          </template>
        </el-table-column>

        <!-- 价格预估 -->
        <el-table-column prop="price" label="价格预估" align="center" min-width="120">
          <template #default="{ row }">
            <span class="font-semibold text-[#ef4444] text-base">{{ row.price }}</span>
            <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-xs text-[#94a3b8] ml-1 whitespace-nowrap inline-block">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
            <span class="text-xs text-[#94a3b8] ml-0.5">/月</span>
          </template>
        </el-table-column>
      </el-table>

      <!-- 优化后的移动端规格列表（去除暗黑模式支持） -->
      <!-- 移动端卡片列表：紧凑尺寸 -->
      <div class="space-y-3 block md:hidden">
        <div
          v-for="(row, index) in tableData"
          :key="index"
          class="rounded-lg border border-gray-200 bg-white p-3 shadow-sm transition hover:shadow-md"
        >
          <!-- 顶部 标题 + 单选 -->
          <div class="flex items-center justify-between mb-2">
            <div class="text-sm font-semibold text-gray-900 h-full">
              <el-radio v-model="selectedSpec" :label="row.id" size="small" class="mr-2 h-full">
                <span class="font-bold text-sm"> {{ row.name }}</span>
              </el-radio>
            </div>
          </div>

          <!-- 配置信息 -->
          <div class="grid grid-cols-1 gap-1.5 text-xs text-gray-700">
            <div class="flex justify-between">
              <span class="text-gray-500">vCPU</span>
              <span class="font-medium text-gray-900">{{ row.vcpu }} 核</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-500">内存</span>
              <el-tag type="success" size="small">{{ row.memory }} GB</el-tag>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-500">价格预估</span>
              <span>
                <span class="font-semibold text-[#ef4444] text-sm">{{ row.price }}</span>
                <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-xs text-[#94a3b8] ml-1 whitespace-nowrap inline-block">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
                <span class="text-xs text-[#94a3b8] ml-0.5">/月</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </el-card>
  </section>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { serverBuyStore } from '@/store/modules/server-buy/index';
import type { TabsPaneContext } from 'element-plus';

const loading = ref(false); // 加载状态
const serverBuy = serverBuyStore();
let input = ref('');

const selectedSpec = ref(''); // 当前选中的规格

const tableData: any = computed(() => {
  if (serverBuy.lineDetail) {
    console.log(serverBuy.lineDetail, 'MMMMM');

    if (serverBuy.lineDetail.serverLineSkuList.length !== 0) {
      return serverBuy.lineDetail?.serverLineSkuList.map((item: any) => {
        return {
          id: item.id,
          name: item.name,
          vcpu: item.cpu,
          memory: item.ram,

          price: item.coreMonthPrice,
        };
      });
    }
  }
});

// 当前选择的规格
const currentSpec = computed(() => {
  if (serverBuy.lineDetail && serverBuy.lineDetail.serverLineSkuList.length !== 0) {
    const matchedItem = serverBuy.lineDetail.serverLineSkuList.find((item: any) => item.id === selectedSpec.value);
    if (matchedItem) {
      serverBuy.userServerConf.cpu = matchedItem.cpu;
      serverBuy.userServerConf.ram = matchedItem.ram;
      return `${matchedItem.name} (${matchedItem.cpu}vCPU  ${matchedItem.ram}GB)`;
    }
  }
  return '您还没有选择任何配置';
});

watch(
  () => serverBuy.lineDetail,
  (val) => {
    if (val && val.serverLineSkuList) {
      selectedSpec.value = val.serverLineSkuList[0].id;
    }
  },
  { immediate: true, deep: true }
);

watch(
  () => selectedSpec.value,
  () => {
    console.log('🔄 用户切换配置规格, selectedSpec:', selectedSpec.value);
    if (serverBuy.lineDetail && serverBuy.lineDetail.serverLineSkuList.length !== 0) {
      const matchedItem = serverBuy.lineDetail.serverLineSkuList.find((item: any) => item.id === selectedSpec.value);
      console.log(matchedItem, 'matchedItemccccc');
      if (matchedItem) {
        serverBuy.collectConfig.cpu = matchedItem.cpu;
        serverBuy.collectConfig.ram = matchedItem.ram;
        serverBuy.userServerConf.cpu = matchedItem.cpu;
        serverBuy.userServerConf.ram = matchedItem.ram;
        console.log('✅ 更新 CPU/RAM:', { cpu: matchedItem.cpu, ram: matchedItem.ram });
      }
    }
  },
  { immediate: true }
);
</script>

<style lang="scss" scoped>
.isactive {
  border: 1px solid var(--el-color-primary-light-5);
  background: #f0f7ff;
  color: var(--el-color-primary);
}
:deep(.el-button + .el-button) {
  margin-left: 0;
}
:deep(.el-input-group__append) {
  border-top-right-radius: 18px;
  border-bottom-right-radius: 18px;
}
:deep(.el-input__wrapper) {
  border-top-left-radius: 18px;
  border-bottom-left-radius: 18px;
}
</style>
