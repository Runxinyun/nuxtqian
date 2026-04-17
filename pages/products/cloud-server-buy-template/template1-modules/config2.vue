<template>
  <!-- <h1>{{ serverBuy.collectConfig }}</h1> -->
  <section
    class="config-select p-6 bg-white rounded-xl"
    v-loading="loading"
    element-loading-text="加载通用配置中..."
    element-loading-background="rgba(255, 255, 255, 0.9)"
  >
    <!-- 一级标题 -->
    <h2 class="section-title text-2xl font-bold text-[#1e293b] mb-6 animate-fade-in-up">通用配置</h2>

    <el-divider />
    <!-- 二级标题优化版 -->
    <h2
      class="section-title text-[17px] md:text-[17px] font-semibold text-gray-500 dark:text-gray-400 my-4 animate-fade-in-up"
    >
      存储配置
    </h2>

    <!-- 统一：标签左列固定宽，内容右列左对齐，手机和桌面一致 -->
    <div class="config-row grid grid-cols-[80px_1fr] md:grid-cols-[100px_1fr] gap-x-4 gap-y-2 mb-6 items-start">
      <div class="row-label text-sm text-[#1e293b] shrink-0 pt-0.5">存储模式</div>
      <div class="row-content min-w-0">
        <div class="io-option">
          <span class="io-text px-3 py-1.5 text-sm text-[#0066ff] bg-[#f0f7ff] rounded font-medium">本地存储</span>
        </div>
      </div>
    </div>

    <!-- 系统盘 -->
    <div class="config-row grid grid-cols-[80px_1fr] md:grid-cols-[100px_1fr] gap-x-4 gap-y-2 mb-6 items-start">
      <div class="row-label text-sm text-[#1e293b] shrink-0 pt-0.5">系统盘：</div>
      <div class="row-content min-w-0">
        <div class="slider-container flex items-center gap-4">
          <div class="flex flex-col gap-6 w-full slider-track-short">
            <el-slider
              v-model="serverBuy.collectConfig.systemDiskSize"
              :min="serverBuy.lineDetail?.systemDiskMinSize"
              :max="serverBuy.lineDetail?.systemDiskMaxSize"
              :step="serverBuy.lineDetail?.systemDiskStep"
              :marks="systemDiskMarks"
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
    <div class="config-row grid grid-cols-[80px_1fr] md:grid-cols-[100px_1fr] gap-x-4 gap-y-2 mb-6 items-start">
      <div class="row-label text-sm text-[#1e293b] shrink-0 pt-0.5">数据盘：</div>
      <div class="row-content min-w-0">
        <div class="slider-container flex items-center gap-4">
          <div class="flex flex-col gap-6 w-full slider-track-short">
            <el-slider
              v-model="serverBuy.collectConfig.dataDiskFreeSize"
              :min="serverBuy.lineDetail?.dataDiskMinSize"
              :max="serverBuy.lineDetail?.dataDiskMaxSize"
              :step="serverBuy.lineDetail?.dataDiskStep"
              :marks="dataDiskMarks"
              show-input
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
    <div class="config-row grid grid-cols-[80px_1fr] md:grid-cols-[100px_1fr] gap-x-4 gap-y-2 mb-6 items-start">
      <div class="row-label text-sm text-[#1e293b] shrink-0 pt-0.5">防御峰值：</div>
      <div class="row-content min-w-0 flex flex-col gap-3">
        <div class="option-grid w-full">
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
            ]"
            :plain="true"
            disabled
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
    <!-- 弹性IP数量 -->
    <div class="config-row grid grid-cols-[80px_1fr] md:grid-cols-[100px_1fr] gap-x-4 gap-y-2 mb-6 items-start">
      <div class="row-label text-sm text-[#1e293b] shrink-0 pt-0.5">弹性IP数量：</div>
      <div class="row-content min-w-0">
        <div class="slider-container flex items-center gap-4">
          <div class="flex flex-col gap-6 w-full slider-track-short">
            <el-slider
              v-model="serverBuy.collectConfig.ipNum"
              :min="serverBuy.lineDetail?.ipMinSize"
              :max="serverBuy.lineDetail?.ipMaxSize"
              :step="1"
              :marks="ipMarks"
              show-input
              :disabled="serverBuy.lineDetail ? false : true"
            />
            <p class="bg-[#f8fafc] text-[#1e293b] text-sm p-1">
              已选择：
              <el-button type="primary" text size="small">{{ serverBuy.collectConfig.ipNum }}个</el-button>
              最大可选择
              <el-button type="primary" text size="small">{{ serverBuy.lineDetail?.ipMaxSize || 0 }}个</el-button>
            </p>
          </div>
        </div>
      </div>
    </div>
    <!-- 公网带宽选择 -->
    <div class="config-row grid grid-cols-[80px_1fr] md:grid-cols-[100px_1fr] gap-x-4 gap-y-2 mb-6 items-start">
      <div class="row-label text-sm text-[#1e293b] shrink-0 pt-0.5">公网带宽：</div>
      <div class="row-content min-w-0">
        <div class="slider-container flex items-center gap-4">
          <div class="flex flex-col gap-6 w-full slider-track-short">
            <el-slider
              v-model="serverBuy.collectConfig.bandwidth"
              :min="serverBuy.lineDetail?.bandwidthMinSize"
              :max="serverBuy.lineDetail?.bandwidthMaxSize"
              :step="1"
              :marks="bandwidthMarks"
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
    <div class="config-row grid grid-cols-[80px_1fr] md:grid-cols-[100px_1fr] gap-x-4 gap-y-2 mb-6 items-start">
      <div class="row-label text-sm text-[#1e293b] shrink-0 pt-0.5">下行带宽</div>
      <div class="row-content min-w-0">
        <div class="io-option">
          <span class="io-text px-3 py-1.5 text-sm text-[#0066ff] bg-[#f0f7ff] rounded font-medium">
            {{ downlinkBandwidthText }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue';
import { serverBuyStore } from '@/store/modules/server-buy/index';
import type { TabsPaneContext } from 'element-plus';

const loading = ref(false); // 加载状态
const serverBuy = serverBuyStore();

const defensesInitialized = ref(false);

// 仅用于显示的刻度标识：按 max 的 25%、50%、75%、100% 计算（例如 max=100 时为 25,50,75,100）
function getSliderMarks(min: number, max: number, unit: string): Record<number, string> {
  const marks: Record<number, string> = {};
  const v1 = Math.max(min, Math.round(max * 0.25));
  const v2 = Math.max(min, Math.round(max * 0.5));
  const v3 = Math.max(min, Math.round(max * 0.75));
  [v1, v2, v3, max].forEach((v) => {
    if (!marks[v]) marks[v] = `${v}${unit}`;
  });
  return marks;
}
const systemDiskMarks = computed(() => {
  const d = serverBuy.lineDetail;
  if (!d || d.systemDiskMaxSize == null) return {};
  const min = Number(d.systemDiskMinSize) ?? 0;
  const max = Number(d.systemDiskMaxSize) ?? 100;
  return getSliderMarks(min, max, 'G');
});
const dataDiskMarks = computed(() => {
  const d = serverBuy.lineDetail;
  if (!d || d.dataDiskMaxSize == null) return {};
  const min = Number(d.dataDiskMinSize) ?? 0;
  const max = Number(d.dataDiskMaxSize) ?? 100;
  return getSliderMarks(min, max, 'G');
});
const bandwidthMarks = computed(() => {
  const d = serverBuy.lineDetail;
  if (!d || d.bandwidthMaxSize == null) return {};
  const min = Number(d.bandwidthMinSize) ?? 0;
  const max = Number(d.bandwidthMaxSize) ?? 100;
  return getSliderMarks(min, max, 'M');
});
const ipMarks = computed(() => {
  const d = serverBuy.lineDetail;
  if (!d || d.ipMaxSize == null) return {};
  const min = Number(d.ipMinSize) ?? 0;
  const max = Number(d.ipMaxSize) ?? 0;
  return getSliderMarks(min, max, '个');
});
const downlinkBandwidthText = computed(() => {
  const value = Number(serverBuy.lineDetail?.bandwidthInValue);
  if (!Number.isFinite(value)) return '--';
  return `${value}Mbps`;
});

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
.option-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.option-btn {
  min-width: 110px;
  flex: 0 0 auto;
}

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
  .option-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .option-btn {
    min-width: 0;
    width: 100%;
  }

  :deep(.el-input-number) {
    width: 100px !important;
  }
}
</style>
<style>
/* 滑动条轨道适中长度，减轻视觉疲劳 */
.config-select .slider-track-short {
  max-width: 720px;
}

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

/* 把手居中对齐刻度位置 */
.config-select .el-slider__button-wrapper {
  transform: translateY(-50%) translateX(-50%);
}

/* 刻度标识改为竖杠（不用圆点） */
.config-select .el-slider__stop,
.config-select .el-slider__marks-stop {
  width: 2px !important;
  height: 32px !important;
  min-height: 32px !important;
  border-radius: 0 !important;
  transform: translateX(-50%);
}

/* 刻度标记显示在拖动条轨道内：刻度容器铺满跑道宽，文字垂直居中且可见 */
.config-select .el-slider__runway {
  position: relative;
  overflow: visible;
}
.config-select .el-slider__marks {
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  width: 100% !important;
  height: 32px !important;
  margin-top: 0 !important;
  pointer-events: none;
  z-index: 0;
  overflow: visible;
}
.config-select .el-slider__marks-text {
  position: absolute !important;
  margin-top: 0 !important;
  top: 50% !important;
  transform: translate(-50%, -50%);
  font-size: 12px;
  color: #374151;
  white-space: nowrap;
  z-index: 0;
}
/* 第一个刻度左对齐，保证选中 25 时「25」刻度在滑块正上方可见 */
.config-select .el-slider__marks-text:first-child {
  transform: translate(0, -50%);
}
/* 最后一个刻度右对齐，避免文字超出拖动框 */
.config-select .el-slider__marks-text:last-child {
  transform: translate(-100%, -50%);
}

/* 手机版：仅在本区块内生效，隐藏滑块拖动条、只保留输入框并加大 */
@media screen and (max-width: 768px) {
  .config-select .slider-track-short {
    max-width: none;
  }
  .config-select .el-slider__runway {
    display: none !important;
  }
  .config-select .el-slider__marks {
    display: none !important;
  }
  .config-select .el-slider__main {
    display: block !important;
    margin-left: 0 !important;
    padding-left: 0 !important;
  }
  .config-select .el-slider__input {
    display: block !important;
    margin-left: 0 !important;
    width: 100% !important;
    max-width: 100% !important;
  }
  .config-select .el-slider__input .el-input-number {
    width: 100% !important;
    min-width: 160px !important;
    max-width: 200px !important;
  }
}
</style>
