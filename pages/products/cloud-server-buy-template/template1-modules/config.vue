<template>
  <section 
    class="config-select p-6 bg-white rounded-xl"
    v-loading="loading"
    element-loading-text="加载配置数据中..."
    element-loading-background="rgba(255, 255, 255, 0.9)"
  >
    <h2 class="section-title text-2xl font-bold text-[#1e293b] mb-6 animate-fade-in-up">选择配置</h2>

    <el-card shadow="never">
      <div class="mb-4">
        <div class="config-toolbar">
          <div class="config-toolbar__label">筛选规格：</div>
          <div class="config-toolbar__item config-toolbar__item--select">
            <el-select
              v-model="selectedCpu"
              clearable
              filterable
              placeholder="请选择CPU"
              class="config-filter"
            >
              <el-option
                v-for="cpu in cpuOptions"
                :key="cpu"
                :label="`${cpu}核`"
                :value="String(cpu)"
              />
            </el-select>
          </div>
          <div class="config-toolbar__item config-toolbar__item--select">
            <el-select
              v-model="selectedMemory"
              clearable
              filterable
              placeholder="请选择内存"
              class="config-filter"
            >
              <el-option
                v-for="memory in memoryOptions"
                :key="memory"
                :label="`${memory}GB`"
                :value="String(memory)"
              />
            </el-select>
          </div>
          <div class="config-toolbar__item config-toolbar__item--input">
            <el-input
              v-model="input"
              clearable
              placeholder="规格名称"
              class="config-search"
            >
              <template #suffix>
                <Icon name="mdi:magnify" class="text-base text-gray-400" />
              </template>
            </el-input>
          </div>
        </div>
      </div>
      <template #footer>
        <div class="flex items-center gap-2 text-[13px]">
          <span class="text-gray-500"> 当前已选择:</span>
          <span class="text-primary-light"> {{ currentSpec }}</span>
        </div>
      </template>
      <el-table max-height="300" class="hidden md:block config-spec-table" :data="filteredTableData" style="width: 100%" :row-class-name="getRowClassName">
        <!-- 规格名称，可选中（阿里云风格：空心圆/实心蓝圆+白点） -->
        <el-table-column label="规格名称" min-width="140">
          <template #default="{ row }">
            <el-radio v-model="selectedSpec" :value="row.id" :label="row.name" class="config-radio">{{ row.name }}</el-radio>
          </template>
        </el-table-column>
        <!-- vCPU -->
        <el-table-column prop="vcpu" label="vCPU" align="center" min-width="80">
          <template #default="{ row }">
            <span class="font-semibold text-[#1e293b]">{{ row.vcpu }} H</span>
          </template>
        </el-table-column>

        <!-- 内存 -->
        <el-table-column prop="memory" label="内存" align="center" min-width="90">
          <template #default="{ row }">
            <span class="font-semibold text-[#1e293b]">{{ row.memory }} GB</span>
          </template>
        </el-table-column>

        <el-table-column prop="bandwidth" label="带宽" align="center" min-width="95">
          <template #default="{ row }">
            <span class="font-semibold text-[#1e293b]">{{ row.bandwidth }}<span class="ml-0.5">Mbps</span></span>
          </template>
        </el-table-column>

        <el-table-column prop="downlinkBandwidth" label="下行带宽" align="center" min-width="95">
          <template #default="{ row }">
            <span class="font-semibold text-[#1e293b]">{{ row.downlinkBandwidth }}<span class="ml-0.5">Mbps</span></span>
          </template>
        </el-table-column>

        <el-table-column prop="defense" label="防御" align="center" min-width="85">
          <template #default="{ row }">
            <span class="font-semibold text-[#1e293b]">{{ row.defense }}<span class="ml-0.5">G</span></span>
          </template>
        </el-table-column>

        <!-- 价格预估 -->
        <el-table-column prop="price" label="价格预估" align="center" min-width="105">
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
          v-for="(row, index) in filteredTableData"
          :key="index"
          :class="['rounded-lg border p-3 shadow-sm transition hover:shadow-md', row.id === selectedSpec ? 'border-[#0066ff]/40 bg-[#eff6ff]' : 'border-gray-200 bg-white']"
        >
          <!-- 顶部 标题 + 单选 -->
          <div class="flex items-center justify-between mb-2">
            <div class="text-sm font-semibold text-gray-900 h-full">
              <el-radio v-model="selectedSpec" :label="row.id" size="small" class="config-radio mr-2 h-full">
                <span class="font-bold text-sm"> {{ row.name }}</span>
              </el-radio>
            </div>
          </div>

          <!-- 配置信息 -->
          <div class="grid grid-cols-1 gap-1.5 text-xs text-gray-700">
            <div class="flex justify-between">
              <span class="text-gray-500">vCPU</span>
              <span class="font-semibold text-gray-900">{{ row.vcpu }} H</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-500">内存</span>
              <span class="font-semibold text-gray-900">{{ row.memory }} GB</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-500">带宽</span>
              <span class="font-semibold text-gray-900">{{ row.bandwidth }} Mbps</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-500">下行带宽</span>
              <span class="font-semibold text-gray-900">{{ row.downlinkBandwidth }} Mbps</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-500">防御</span>
              <span class="font-semibold text-gray-900">{{ row.defense }} G</span>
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
        <el-empty v-if="filteredTableData.length === 0" description="暂无匹配配置" :image-size="80" />
      </div>
    </el-card>
  </section>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { serverBuyStore } from '@/store/modules/server-buy/index';

const loading = ref(false); // 加载状态
const serverBuy = serverBuyStore();
let input = ref('');
const selectedCpu = ref('');
const selectedMemory = ref('');

const selectedSpec = ref(''); // 当前选中的规格

const getRowClassName = ({ row }: { row: { id: string } }) => (row.id === selectedSpec.value ? 'config-row-selected' : '');

const tableData: any = computed(() => {
  if (serverBuy.lineDetail) {
    console.log(serverBuy.lineDetail, 'MMMMM');

    if (serverBuy.lineDetail.serverLineSkuList.length !== 0) {
      const bandwidth = serverBuy.lineDetail.bandwidthMinSize ?? '--';
      const downlinkBandwidth = serverBuy.lineDetail.bandwidthInValue ?? '--';
      const defense = serverBuy.lineDetail.defenseFreeSize ?? '--';
      return serverBuy.lineDetail?.serverLineSkuList.map((item: any) => {
        return {
          id: item.id,
          name: item.name,
          vcpu: item.cpu,
          memory: item.ram,
          bandwidth,
          downlinkBandwidth,
          defense,
          price: item.coreMonthPrice,
        };
      });
    }
  }
});

const cpuOptions = computed(() => {
  const data = tableData.value || [];
  return [...new Set(data.map((item: any) => Number(item.vcpu)))].sort((a, b) => a - b);
});

const memoryOptions = computed(() => {
  const data = tableData.value || [];
  return [...new Set(data.map((item: any) => Number(item.memory)))].sort((a, b) => a - b);
});

const filteredTableData = computed(() => {
  const keyword = input.value.trim().toLowerCase();
  const data = tableData.value || [];
  return data.filter((item: any) => {
    const searchText = `${item.name}`.toLowerCase();
    const matchKeyword = !keyword || searchText.includes(keyword);
    const matchCpu = !selectedCpu.value || String(item.vcpu) === selectedCpu.value;
    const matchMemory = !selectedMemory.value || String(item.memory) === selectedMemory.value;
    return matchKeyword && matchCpu && matchMemory;
  });
});

// 当前选择的规格
const currentSpec = computed(() => {
  if (serverBuy.lineDetail && serverBuy.lineDetail.serverLineSkuList.length !== 0) {
    const matchedItem = serverBuy.lineDetail.serverLineSkuList.find((item: any) => item.id === selectedSpec.value);
    if (matchedItem) {
      serverBuy.userServerConf.cpu = matchedItem.cpu;
      serverBuy.userServerConf.ram = matchedItem.ram;
      return `${matchedItem.name} (${matchedItem.cpu}H  ${matchedItem.ram}GB)`;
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

/* 选择配置单选框：阿里云风格（未选空心灰圈，选中蓝实心圆+中心白点）+ 选中行淡蓝高亮 */
:deep(.config-radio.el-radio) {
  margin-right: 0;
  .el-radio__input {
    .el-radio__inner {
      width: 16px;
      height: 16px;
      border: 1px solid #c0c4cc;
      background: #fff;
      transition: border-color 0.2s, background 0.2s;
    }
    .el-radio__inner::after {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #fff;
      transform: translate(-50%, -50%) scale(1);
    }
    &.is-checked .el-radio__inner {
      border-color: #0066ff;
      background: #0066ff;
    }
    &.is-checked .el-radio__inner::after {
      background: #fff;
    }
  }
  .el-radio__label {
    color: #374151;
  }
  &.is-checked .el-radio__label {
    color: #1e293b;
  }
}
:deep(.config-spec-table .config-row-selected) {
  background-color: #eff6ff !important;
}
:deep(.config-spec-table .config-row-selected:hover > td) {
  background-color: #dbeafe !important;
}

:deep(.el-button + .el-button) {
  margin-left: 0;
}
:deep(.el-input-group__append) {
  border-top-right-radius: 18px;
  border-bottom-right-radius: 18px;
}
:deep(.config-toolbar .el-select),
:deep(.config-toolbar .el-input) {
  width: 100%;
}

:deep(.config-toolbar .el-select__wrapper),
:deep(.config-toolbar .el-input__wrapper) {
  min-height: 46px;
  border: none;
  box-shadow: none;
  background: transparent;
}

:deep(.config-toolbar .el-select__placeholder),
:deep(.config-toolbar .el-input__inner),
:deep(.config-toolbar .el-select__selected-item) {
  color: #64748b;
  font-size: 14px;
}

:deep(.config-toolbar .el-input__suffix),
:deep(.config-toolbar .el-select__caret) {
  color: #94a3b8;
}

.config-toolbar {
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  overflow: hidden;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  background: #f8fafc;
}

.config-toolbar__label {
  flex-shrink: 0;
  padding: 0 14px;
  color: #94a3b8;
  font-size: 14px;
  white-space: nowrap;
}

.config-toolbar__item {
  min-width: 0;
  border-left: 1px solid #e5e7eb;
  background: #fff;
}

.config-toolbar__item--select {
  flex: 0 0 160px;
}

.config-toolbar__item--input {
  flex: 0 0 220px;
}

.config-search,
.config-filter {
  width: 100%;
}

@media (max-width: 1400px) {
  .config-toolbar {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    width: 100%;
    border-radius: 12px;
    background: transparent;
    border: none;
    gap: 10px;
  }

  .config-toolbar__label {
    grid-column: 1 / -1;
    padding: 0;
  }

  .config-toolbar__item {
    border: 1px solid #e5e7eb;
    border-radius: 10px;
    background: #fff;
  }

  .config-toolbar__item--select,
  .config-toolbar__item--input {
    flex: none;
  }
}

@media (max-width: 767px) {
  .config-toolbar {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    border-radius: 12px;
    background: transparent;
    border: none;
    gap: 10px;
  }

  .config-toolbar__label {
    padding: 0;
  }

  .config-toolbar__item {
    border: 1px solid #e5e7eb;
    border-radius: 10px;
    background: #fff;
  }

  .config-toolbar__item--select,
  .config-toolbar__item--input {
    flex: none;
  }
}
</style>
