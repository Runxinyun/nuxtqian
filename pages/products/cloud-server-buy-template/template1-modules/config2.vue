<template>
  <!-- <h1>{{ serverBuy.collectConfig }}</h1> -->
  <el-skeleton
    :rows="5"
    class="p-6 bg-white rounded-xl shadow-sm min-h-[300px] mb-6 w-full"
    loading
    v-if="isPending"
    animated
  />
  <section v-else class="config-select p-6 bg-white rounded-xl">
    <!-- 一级标题 -->
    <h2 class="section-title text-2xl font-bold text-[#1e293b] mb-6 animate-fade-in-up">通用配置</h2>

    <el-divider />
    <!-- 二级标题优化版 -->
    <h2
      class="section-title text-[17px] md:text-[17px] font-semibold text-gray-500 dark:text-gray-400 my-4 animate-fade-in-up"
    >
      存储配置
    </h2>

    <!-- I/O优化选项 -->
    <div class="config-row flex mb-6 items-center">
      <div class="row-label w-[80px] md:w-[100px] text-sm text-[#1e293b]">存储模式</div>
      <div class="row-content flex-1">
        <div class="io-option">
          <span class="io-text px-3 py-1.5 text-sm text-[#0066ff] bg-[#f0f7ff] rounded font-medium">本地存储</span>
        </div>
      </div>
    </div>

    <!--系统盘 -->
    <div class="config-row flex mb-6 items-center flex-wrap gap-y-4">
      <div class="row-label w-[80px] md:w-[100px] text-sm text-[#1e293b]">系统盘：</div>
      <div class="row-content flex-1">
        <div class="slider-container flex items-center gap-4">
          <div class="flex flex-col gap-6 w-full">
            <el-slider
              v-model="serverBuy.collectConfig.systemDiskSize"
              :min="serverBuy.lineDetail?.systemDiskMinSize"
              :max="serverBuy.lineDetail?.systemDiskMaxSize"
              :step="serverBuy.lineDetail?.systemDiskStep"
              show-input
              :disabled="serverBuy.lineDetail ? false : true"
            />
            <p class="bg-[#f8fafc] text-[#1e293b] text-sm p-1">
              已选择：
              <el-button type="primary" text size="small">{{ serverBuy.collectConfig.systemDiskSize }}G</el-button>
              最大可选择
              <el-button type="primary" text size="small"
                >{{ serverBuy.lineDetail?.systemDiskMaxSize || 0 }}G</el-button
              >
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- 数据盘选择 -->
    <div class="config-row flex mb-6 items-center flex-wrap gap-y-4">
      <div class="row-label w-[80px] md:w-[100px] text-sm text-[#1e293b]">数据盘：</div>
      <div class="row-content flex-1">
        <div class="slider-container flex items-center gap-4">
          <div class="flex flex-col gap-6 w-full">
            <el-slider
              v-model="serverBuy.collectConfig.dataDiskFreeSize"
              :min="serverBuy.lineDetail?.dataDiskMinSize"
              :max="serverBuy.lineDetail?.dataDiskMaxSize"
              show-input
              :step="serverBuy.lineDetail?.dataDiskStep"
              :disabled="serverBuy.lineDetail ? false : true"
            />
            <p class="bg-[#f8fafc] text-[#1e293b] text-sm p-1">
              已选择：
              <el-button type="primary" text size="small">{{ serverBuy.collectConfig.dataDiskFreeSize }}G</el-button>
              最大可选择
              <el-button type="primary" text size="small">{{ serverBuy.lineDetail?.dataDiskMaxSize || 0 }}G</el-button>
            </p>
          </div>
        </div>
      </div>
    </div>

    <el-divider />

    <h2
      class="section-title text-[17px] md:text-[17px] font-semibold text-gray-500 dark:text-gray-400 my-4 animate-fade-in-up"
    >
      网络与安全
    </h2>
    <!-- 防御峰值选择 -->
    <div class="config-row flex mb-6 items-center">
      <div class="row-label w-[80px] md:w-[100px] text-sm text-[#1e293b]">防御峰值：</div>
      <div class="row-content flex-1 flex flex-col gap-3">
        <div class="grid grid-cols-2 md:grid-cols-10 gap-3 w-full">
          <el-button
            v-if="serverBuy.lineDetail"
            v-for="(defense, index) in serverBuy.defenses"
            :key="index"
            @click="setActive(index)"
            :class="[
              defense.active ? 'isactive' : '',
              'option-btn min-h-[39px] px-5 py-2 text-sm border border-[#e2e8f0]/80 bg-gradient-to-b from-white to-[#f8fafc] text-[#64748b] rounded-lg transition-all',
              'hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#0066ff]/10',
            ]"
            :plain="true"
          >
            {{ defense.name }}
          </el-button>
          <el-button
            v-else
            :class="[
              'option-btn min-h-[39px] px-5 py-2 text-sm border border-[#e2e8f0]/80 bg-gradient-to-b from-white to-[#f8fafc] text-[#64748b] rounded-lg transition-all',
              'hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#0066ff]/10',
            ]"
            :plain="true"
          >
            暂无数据
          </el-button>
        </div>
        <p class="bg-[#f8fafc] text-[#1e293b] text-sm p-1">
          赠送防御：
          <el-button type="primary" text size="small">{{ serverBuy.lineDetail?.defenseFreeSize }}G</el-button>
        </p>
      </div>
    </div>
    <!-- 带宽选择 -->
    <div class="config-row flex mb-6 items-center flex-wrap gap-y-4">
      <div class="row-label w-[80px] md:w-[100px] text-sm text-[#1e293b]">公网带宽：</div>
      <div class="row-content flex-1">
        <div class="slider-container flex items-center gap-4">
          <div class="flex flex-col gap-6 w-full">
            <el-slider
              v-model="serverBuy.collectConfig.bandwidth"
              :min="serverBuy.lineDetail?.bandwidthMinSize"
              :max="serverBuy.lineDetail?.bandwidthMaxSize"
              show-input
              :disabled="serverBuy.lineDetail ? false : true"
            />
            <p class="bg-[#f8fafc] text-[#1e293b] text-sm p-1">
              已选择：
              <el-button type="primary" text size="small">{{ serverBuy.collectConfig.bandwidth }}Mbps</el-button>
              最大可选择
              <el-button type="primary" text size="small"
                >{{ serverBuy.lineDetail?.bandwidthMaxSize || 0 }}Mbps</el-button
              >
            </p>
          </div>
        </div>
      </div>
    </div>
    <!-- 下行带宽 -->

    <div class="config-row flex mb-6 items-center">
      <div class="row-label w-[80px] md:w-[100px] text-sm text-[#1e293b]">下行带宽</div>
      <div class="row-content flex-1">
        <div class="io-option">
          <span class="io-text px-3 py-1.5 text-sm text-[#0066ff] bg-[#f0f7ff] rounded font-medium">上下对等</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { serverBuyStore } from '@/store/modules/server-buy/index';
import { useTimeoutFn } from '@vueuse/core';
import type { TabsPaneContext } from 'element-plus';

const { isPending, start, stop } = useTimeoutFn(() => {
  /* ... */
}, 1000);
const serverBuy = serverBuyStore();

const defensesInitialized = ref(false);

// 设置选中
const setActive = async (selectedIndex: number) => {
  // 选择防御
  serverBuy.defenses.forEach((item: any, index: any) => {
    item.active = index === selectedIndex;
    if (item.active) {
      serverBuy.collectConfig.defense = item.v;
    }
  });
};
watch(
  () => serverBuy.lineDetail?.defenseSize,
  (val) => {
    if (val) {
      console.log(val, 'UUUUUUUUUUUUUUUUUUUUUU');
      serverBuy.defenses = val.split(',').map((item: any, index: number) => ({
        name: item + 'G',
        active: Number(item) === serverBuy.lineDetail?.defenseFreeSize ? true : false,
        v: Number(item),
      }));

      defensesInitialized.value = true;
    }
    serverBuy.collectConfig.systemDiskSize = serverBuy.lineDetail?.systemDiskMinSize || 0;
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

:deep(.el-input__wrapper) {
  border-radius: 0;
}
:deep(.el-input-number__decrease, .el-input-number__increase, ) {
  background-color: #f0f7ff !important;
  border-radius: 0 !important;
}
:deep(.el-input-number__increase) {
  background-color: #f0f7ff !important;
  border-radius: 0 !important;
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
</style>
