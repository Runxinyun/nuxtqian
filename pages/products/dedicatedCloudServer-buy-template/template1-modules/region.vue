<template>
  <section class="region-select p-6 bg-white rounded-xl shadow-sm w-full">
    <h2 class="section-title text-2xl font-bold text-[#1e293b] mb-6 animate-fade-in-up">选择区域</h2>

    <!-- 统一渲染选择组 -->
    <div v-for="(group, groupIndex) in independent.selectGroups" :key="group.label" class="select-group mb-6">
      <!-- 规格 -->
      <div
        class="select-options flex flex-col md:flex-row gap-4 mb-6"
        v-if="group.key === 'conf' && group.options.length !== 0"
      >
        <div class="option-label min-w-[70px] text-sm text-[#64748b] pt-4">{{ group.label }}：</div>

        <div class="option-items grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          <div
            v-for="(item, index) in group.options"
            :key="index"
            @click="independent.setActive(index, groupIndex, group.key, item)"
            :class="[
              item.active ? 'isactive' : '',
              'select-item p-4 rounded-lg border border-[#e2e8f0]/80 bg-gradient-to-br from-white to-[#f8fafc] shadow-sm cursor-pointer transition-all',
              'hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0066ff]/10',
            ]"
          >
            <!-- 机型名称：name
处理器：cpuType
内存：internalStorage 单位G
硬盘：diskSize 单位G diskType * diskNumber
赠送IP数量：ipQuantity 单位个 -->
            <div class="flex flex-col gap-2 text-sm text-[#1e293b]">
              <div class="font-medium text-base">{{ item.name }}</div>
              <div class="grid grid-cols-4 gap-2">
                <div class="col-span-1 text-[#64748b]">处理器：</div>
                <div class="col-span-3">{{ item.specs.core }}</div>

                <div class="col-span-1 text-[#64748b]">内存：</div>
                <div class="col-span-3">{{ item.specs.memory }}</div>

                <div class="col-span-1 text-[#64748b]">硬盘：</div>
                <div class="col-span-3">{{ item.specs.disk }}</div>
                <div class="col-span-1 text-[#64748b]">赠送ip数量：</div>
                <div class="col-span-3">{{ item.specs.cpu }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- 带宽 -->
      <div class="select-options flex flex-col md:flex-row gap-4 mb-6" v-else-if="group.key === 'bandwidth'">
        <div class="option-label min-w-[70px] text-sm text-[#64748b] pt-4">{{ group.label }}：</div>

        <div class="option-items grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          <div class="row-content flex-1">
            <div class="slider-container flex items-center gap-4">
              <div class="flex flex-col gap-6 w-full">
                <el-slider
                  v-model="group.bandwidth"
                  :min="group.bandwidthMinSize"
                  :max="group.bandwidthMaxSize"
                  show-input
                />
                <p class="bg-[#f8fafc] text-[#1e293b] text-sm">
                  已选择：
                  <el-button type="primary" text size="small">{{ group.bandwidthMinSize }}Mbps</el-button>
                  最大可选择
                  <el-button type="primary" text size="small">{{ group.bandwidthMaxSize || 0 }}Mbps</el-button>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- 独立IP -->

      <div class="select-options flex flex-col md:flex-row gap-4 mb-6" v-else-if="group.key === 'ip'">
        <div class="option-label min-w-[70px] text-sm text-[#64748b] pt-4">{{ group.label }}：</div>

        <div class="option-items grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          <div class="row-content flex-1">
            <div class="slider-container flex items-center gap-4">
              <div class="flex flex-col gap-6 w-full">
                <el-slider
                  v-model="group.bandwidth"
                  :min="group.bandwidthMinSize"
                  :max="group.bandwidthMaxSize"
                  show-input
                />
                <p class="bg-[#f8fafc] text-[#1e293b] text-sm">
                  已选择：
                  <el-button type="primary" text size="small">{{ group.bandwidthMinSize }}个</el-button>
                  最大可选择
                  <el-button type="primary" text size="small">{{ group.bandwidthMaxSize || 0 }}个</el-button>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 其他 -->
      <div v-else>
        <div class="select-options flex flex-col md:flex-row gap-4" v-if="group.options.length !== 0">
          <div class="option-label min-w-[70px] text-sm text-[#64748b] pt-4">{{ group.label }}：</div>
          <div class="option-items grid grid-cols-2 md:grid-cols-6 gap-3 w-full">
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
                  <div class="item-info flex flex-col gap-1">
                    <span class="item-name text-sm font-medium text-[#1e293b]">{{ item.name }}</span>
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
import { ref } from 'vue';
import { independentStore } from '@/store/modules/independent/index';

const independent = independentStore();
// 初始化地域数据
independent.getRegion();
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
</style>
