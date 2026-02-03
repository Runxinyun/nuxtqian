<template>
  <section 
    class="region-select p-6 bg-white rounded-xl shadow-sm w-full relative z-0"
    v-loading="loading"
    element-loading-text="加载区域数据中..."
    element-loading-background="rgba(255, 255, 255, 0.9)"
  >
    <h2 class="section-title text-2xl font-bold text-[#1e293b] mb-6 animate-fade-in-up">选择区域</h2>

    <!-- 统一渲染选择组 -->
    <div v-for="(group, groupIndex) in independent.selectGroups" :key="group.label" class="select-group mb-6">
      <!-- 规格 -->
      <div
        class="select-options flex flex-col md:flex-row gap-4 mb-6"
        v-if="group.key === 'conf' && group.options.length !== 0"
      >
        <div class="option-label min-w-[70px] text-sm text-[#64748b] pt-4">{{ group.label }}：</div>
        <div class="block md:hidden">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 w-full">
            <div
              v-for="(item, index) in group.options"
              :key="index"
              @click="independent.setActive(index, groupIndex, group.key, item)"
              class="select-item rounded-lg border border-gray-200 bg-white p-3 shadow-sm transition hover:shadow-md cursor-pointer"
            >
              <div class="flex flex-col gap-1.5 text-xs text-[#1e293b]">
                <!-- 顶部 标题 + 单选（小蓝圈） -->
                <div class="flex items-center font-medium text-sm">
                  <el-radio
                    :model-value="getSelectedConfIndex(group)"
                    :label="index"
                    size="small"
                    class="mr-2"
                    @update:model-value="(idx) => independent.setActive(idx, groupIndex, group.key, group.options[idx])"
                  >
                    <span>{{ item.name }}</span>
                  </el-radio>
                </div>
                <div class="grid grid-cols-4 gap-1.5">
                  <div class="col-span-1 text-[#64748b]">处理器：</div>
                  <div class="col-span-3">{{ item.specs.core }}</div>

                  <div class="col-span-1 text-[#64748b]">内存：</div>
                  <div class="col-span-3">{{ item.specs.memory }}</div>

                  <div class="col-span-1 text-[#64748b]">硬盘：</div>
                  <div class="col-span-3">{{ item.specs.disk }}</div>
                  <div class="col-span-1 text-[#64748b]">IP数量：</div>
                  <div class="col-span-3">{{ item.specs.cpu }}</div>

                  <div class="col-span-1 text-[#64748b]">价格预估：</div>
                  <div class="col-span-3">
                    <span class="font-semibold text-[#ef4444] text-sm">{{ item.specs?.monthlyPrice }}</span>
                    <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-xs text-[#94a3b8] ml-1 whitespace-nowrap inline-block">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
                    <span class="text-xs text-[#94a3b8] ml-0.5">/月</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="hidden md:block">
          <!-- 规格（表格 + Checkbox） -->
          <div
            class="select-options flex flex-col gap-4 mb-6"
            v-if="group.key === 'conf' && group.options.length !== 0"
          >
            <div class="w-full overflow-x-auto">
              <!-- 规格（表格 + Radio 风格，仅改结构与样式，不改动逻辑） -->
              <div class="hidden md:block">
                <div
                  class="select-options flex flex-col gap-4 mb-6"
                  v-if="group.key === 'conf' && group.options.length !== 0"
                >
                  <div class="w-full overflow-x-auto">
                    <el-card shadow="never" class="w-full">
                      <template #footer>
                        <div class="flex items-center gap-2 text-[13px]">
                          <span class="text-gray-500"> 当前已选择:</span>
                          <span class="text-primary-light">
                            {{
                              (() => {
                                const selected = group.options.find((item) => item.active);
                                return selected
                                  ? `${selected.name} ｜ 处理器: ${selected.specs?.core} ｜ 内存: ${selected.specs?.memory}`
                                  : '暂无选择';
                              })()
                            }}
                          </span>
                        </div>
                      </template>

                      <el-table
                        :data="group.options"
                        class="hidden md:block min-w-[720px]"
                        style="width: 100%"
                        max-height="300"
                        :row-class-name="({ row }) => (row.active ? 'isactive' : '')"
                      >
                        <!-- 规格名称（用 el-radio 呈现，事件仍调用 setActive，不引入任何新状态） -->
                        <el-table-column label="规格名称" min-width="220">
                          <template #default="{ row, $index }">
                            <el-radio
                              :model-value="!!row.active"
                              :label="true"
                              @change="() => independent.setActive($index, groupIndex, group.key, row)"
                            >
                              {{ row.name }}
                            </el-radio>
                          </template>
                        </el-table-column>

                        <!-- 处理器 -->
                        <el-table-column label="vCPU / 处理器" align="center" min-width="140">
                          <template #default="{ row }">
                            <span>{{ row.specs?.core }}</span>
                          </template>
                        </el-table-column>

                        <!-- 内存 -->
                        <el-table-column label="内存" align="center" min-width="120">
                          <template #default="{ row }">
                            <el-tag type="success" size="small">
                              {{ row.specs?.memory }}
                            </el-tag>
                          </template>
                        </el-table-column>

                        <!-- 硬盘 -->
                        <el-table-column label="硬盘" align="center" min-width="140">
                          <template #default="{ row }">
                            <span>{{ row.specs?.disk }}</span>
                          </template>
                        </el-table-column>

                        <!-- 赠送 IP 数量（保持 specs.cpu 不改） -->
                        <el-table-column label="IP数量" align="center" min-width="120">
                          <template #default="{ row }">
                            <span>{{ row.specs?.cpu }}</span>
                          </template>
                        </el-table-column>

                        <!-- 价格预估 -->
                        <el-table-column label="价格预估" align="center" min-width="140">
                          <template #default="{ row }">
                            <span class="font-semibold text-[#ef4444] text-base">{{ row.specs?.monthlyPrice }}</span>
                            <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-xs text-[#94a3b8] ml-1 whitespace-nowrap inline-block">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
                            <span class="text-xs text-[#94a3b8] ml-0.5">/月</span>
                          </template>
                        </el-table-column>
                      </el-table>
                    </el-card>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- 带宽：与云服务器一致，items-start + 标签 pt-0.5 -->
      <div
        class="select-options grid grid-cols-[80px_1fr] md:grid-cols-[100px_1fr] gap-x-4 gap-y-2 mb-6 items-start"
        v-else-if="group.key === 'bandwidth' && group.flag"
      >
        <div class="option-label text-sm text-[#64748b] shrink-0 pt-0.5">{{ group.label }}：</div>
        <div class="row-content min-w-0">
          <div class="slider-container flex items-center gap-4">
            <div class="flex flex-col gap-6 w-full">
              <el-slider
                v-model="group.bandwidth"
                :min="group.bandwidthMinSize"
                :max="group.bandwidthMaxSize"
                show-input
              />
              <p class="bg-[#f8fafc] text-[#1e293b] text-sm">
                最小可选择：
                <el-button type="primary" text size="small">{{ group.bandwidthMinSize }}Mbps</el-button>
                最大可选择
                <el-button type="primary" text size="small">{{ group.bandwidthMaxSize || 0 }}Mbps</el-button>
              </p>
            </div>
          </div>
        </div>
      </div>
      <!-- 独立IP：与云服务器一致，items-start + 标签 pt-0.5 -->
      <div
        class="select-options grid grid-cols-[80px_1fr] md:grid-cols-[100px_1fr] gap-x-4 gap-y-2 mb-6 items-start"
        v-else-if="group.key === 'ip' && group.flag"
      >
        <div class="option-label text-sm text-[#64748b] shrink-0 pt-0.5">{{ group.label }}：</div>
        <div class="row-content min-w-0">
          <div class="slider-container flex items-center gap-4">
            <div class="flex flex-col gap-6 w-full">
              <el-slider
                v-model="group.bandwidth"
                :min="group.bandwidthMinSize"
                :max="group.bandwidthMaxSize"
                show-input
              />
              <p class="bg-[#f8fafc] text-[#1e293b] text-sm">
                最小可选择：
                <el-button type="primary" text size="small">{{ group.bandwidthMinSize }}个</el-button>
                最大可选择
                <el-button type="primary" text size="small">{{ group.bandwidthMaxSize || 0 }}个</el-button>
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- 防御峰值：与云服务器一致，items-start + 标签 pt-0.5，赠送防御与上下对齐 -->
      <div v-else-if="group.key === 'defen' && group.options.length !== 0 && group.flag">
        <div class="select-options grid grid-cols-[80px_1fr] md:grid-cols-[100px_1fr] gap-x-4 gap-y-2 mb-6 items-start" v-if="group.options.length !== 0">
          <div class="option-label text-sm text-[#64748b] shrink-0 pt-0.5">{{ group.label }}：</div>
          <div class="row-content min-w-0 flex flex-col gap-4">
            <div class="option-items grid grid-cols-2 md:grid-cols-10 gap-3 w-full">
              <el-button
                v-for="(item, index) in group.options"
                :key="index"
                @click="independent.setActive(index, groupIndex, group.key, item)"
                :class="[
                  item.active ? 'isactive' : '',
                  'option-btn min-h-[39px] px-5 py-2 text-sm border border-[#e2e8f0]/80 bg-gradient-to-b from-white to-[#f8fafc] text-[#64748b] rounded-lg transition-all',
                  'hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#0066ff]/10',
                ]"
                :plain="true"
              >
                {{ item.name }}
              </el-button>
            </div>
            <p class="bg-[#f8fafc] text-[#1e293b] text-sm p-1">
              赠送防御：
              <el-button type="primary" text size="small">{{ group.defense }}G</el-button>
            </p>
          </div>
        </div>
      </div>

      <!-- 自动化 -->
      <div v-else-if="group.key === 'auto'">
        <div class="select-options flex flex-col md:flex-row gap-4" v-if="group.options.length !== 0">
          <div class="option-label min-w-[70px] text-sm text-[#64748b] pt-4">{{ group.label }}：</div>
          <div class="option-items grid grid-cols-2 md:!grid-cols-6 gap-3 w-full">
            <div
              v-for="(item, index) in group.options"
              :key="index"
              :class="[
                item.active ? 'isactive' : '',
                'select-item flex-1 p-4 rounded-lg border border-[#e2e8f0]/80 bg-gradient-to-br from-white to-[#f8fafc] shadow-sm cursor-pointer transition-all',
                'hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0066ff]/10',
              ]"
            >
              <div class="item-content flex items-center gap-3">
                <div class="item-main flex items-center gap-3 flex-1">
                  <div class="item-info flex flex-col gap-1">
                    <span class="item-name text-sm font-medium text-[#1e293b]">{{ item.name }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 其他 -->
      <div v-else>
        <div class="select-options flex flex-col md:flex-row gap-4" v-if="group.options.length !== 0">
          <div class="option-label min-w-[70px] text-sm text-[#64748b] pt-4">{{ group.label }}：</div>
          <div
            class="option-items grid grid-cols-2 md:grid-cols-8 gap-3 w-full"
            :class="group.key === 'auto' ? 'md:!grid-cols-6' : ''"
          >
            <div
              v-for="(item, index) in group.options"
              :key="index"
              @click="independent.setActive(index, groupIndex, group.key, item)"
              :class="[
                item.active ? 'isactive' : '',
                'select-item flex-1 p-4 rounded-lg border border-[#e2e8f0]/80 bg-gradient-to-br from-white to-[#f8fafc] shadow-sm cursor-pointer transition-all',
                'hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0066ff]/10',
              ]"
            >
              <div class="item-content flex items-center gap-3">
                <div class="item-main flex items-center gap-3 flex-1">
                  <div class="item-info w-full flex flex-col gap-1">
                    <span class="text-center item-name text-sm font-medium text-[#1e293b]">{{ item.name }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue';
import { independentStore } from '@/store/modules/independent/index';

const loading = ref(false); // 加载状态
const independent = independentStore();

// 机型规格手机端：当前选中的索引（与云服务器 el-radio 一致）
const getSelectedConfIndex = (group: { options: { active: boolean }[] }) =>
  group.options.findIndex((o) => o.active);

// 监听 selectGroups 的加载状态
watch(
  () => independent.selectGroups[0].options,
  (newVal) => {
    if (newVal && newVal.length > 0) {
      loading.value = false;
    }
  },
  { immediate: true }
);

// 初始化地域数据
const initData = async () => {
  loading.value = true;
  try {
    await independent.getRegion();
  } finally {
    // loading.value 会在 watch 中自动设置为 false
  }
};

initData();

// 当前选择的规格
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
@media screen and (max-width: 768px) {
  :deep(.el-input-number) {
    width: 100px !important;
  }
}
</style>
<style>
.el-slider__runway {
  min-height: 32px !important;
}
.el-slider__bar {
  min-height: 32px;
}
.el-slider__button {
  position: relative;
  height: 39px;
  border-radius: 3px;
  &::after {
    content: '|||';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    color: var(--el-color-primary);
  }
}
.el-slider__runway {
  background-color: transparent;
  border: 1px solid var(--el-border-color);
}
.el-slider__button-wrapper {
  width: max-content;
}
.el-slider__button-wrapper {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
}
.el-slider__stop {
  bottom: 0px;
}
.el-slider__marks-text {
  margin-top: 42px;
}

/* 手机端：仅在本区块内生效，隐藏滑块拖动条、只保留输入框并加大 */
@media screen and (max-width: 768px) {
  .region-select .el-slider__runway {
    display: none !important;
  }
  .region-select .el-slider__main {
    display: block !important;
    margin-left: 0 !important;
    padding-left: 0 !important;
  }
  .region-select .el-slider__input {
    display: block !important;
    margin-left: 0 !important;
    width: 100% !important;
    max-width: 100% !important;
  }
  .region-select .el-slider__input .el-input-number {
    width: 100% !important;
    min-width: 160px !important;
    max-width: 200px !important;
  }
}
</style>
