<template>
  <section class="purchase-quantity-section p-6 bg-white rounded-xl shadow-sm" v-if="serverBuy.lineDetail">
    <h3 class="text-lg font-bold text-[#1e293b] mb-5">购买量</h3>
    <div class="space-y-5">
      <!-- 购买时长：网格均分，避免最后一行右侧大块空白 -->
      <div class="flex flex-col sm:flex-row sm:items-center gap-3">
        <span class="text-sm text-[#64748b] font-medium shrink-0">购买时长:</span>
        <div class="duration-pills gap-2 min-w-0 flex-1 w-full">
          <div
            v-for="opt in durationOptions"
            :key="opt.value"
            role="button"
            tabindex="0"
            @click="serverBuy.collectConfig.months = opt.value"
            @keydown.enter.space.prevent="serverBuy.collectConfig.months = opt.value"
            :class="[
              serverBuy.collectConfig.months === opt.value ? 'isactive' : '',
              'duration-btn px-4 py-2.5 rounded-lg border border-[#e2e8f0]/80 bg-gradient-to-br from-white to-[#f8fafc] shadow-sm cursor-pointer transition-all text-sm font-medium',
              'hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0066ff]/10',
            ]"
          >
            {{ opt.label }}
          </div>
        </div>
      </div>
      <!-- 购买数量：步进器（与分段按钮风格统一）+ 台 -->
      <div class="flex flex-col sm:flex-row sm:items-center gap-3">
        <span class="text-sm text-[#64748b] font-medium shrink-0">购买数量:</span>
        <div class="flex items-center gap-2">
          <el-input-number
            v-model="serverBuy.collectConfig.number"
            :min="1"
            :max="serverBuy.lineDetail?.maxOpenNum ?? 99"
            size="default"
            class="purchase-number-input segment-style-input"
          />
          <span class="text-sm text-[#64748b]">台</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { computed, watch } from 'vue';
import { serverBuyStore } from '@/store/modules/server-buy/index';

const serverBuy = serverBuyStore();

// 购买时长：仅使用线路接口返回的 purchaseDurations，不写死
const durationOptions = computed(() => {
  const values = serverBuy.lineDetail?.purchaseDurations ?? [];
  const sorted = [...values].filter((v) => v != null && v > 0).sort((a, b) => a - b);
  return sorted.map((v) => ({
    value: v,
    label: v <= 10 ? `${v}月` : v === 12 ? '1年' : v === 24 ? '2年' : v === 36 ? '3年' : `${v}个月`,
  }));
});

// 线路变化时：若当前选中的时长不在新线路的列表中，重置为接口返回的第一个时长，避免计价用错
watch(
  () => serverBuy.lineDetail?.purchaseDurations,
  (durations) => {
    const list = (durations ?? []).filter((v) => v != null && v > 0);
    if (list.length === 0) return;
    const current = serverBuy.collectConfig.months;
    if (current == null || !list.includes(current)) {
      serverBuy.collectConfig.months = list[0];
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
/* 桌面端：横向排列、自动换行 */
.duration-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  width: 100%;
}
@media (max-width: 768px) {
  .duration-pills {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(72px, 1fr));
  }
}

/* 购买数量：步进器与页面风格统一（浅灰边框、小圆角） */
:deep(.segment-style-input.el-input-number) {
  .el-input__wrapper {
    border-radius: 2px;
    border: 1px solid #e5e7eb;
    box-shadow: none;
    background: #fff;
    &:hover {
      border-color: #d1d5db;
    }
    &.is-focus {
      border-color: #0066ff;
      box-shadow: 0 0 0 1px #0066ff;
    }
  }
  .el-input-number__decrease,
  .el-input-number__increase {
    border: 1px solid #e5e7eb;
    background: #fff;
    color: #374151;
    border-radius: 2px;
    &:hover {
      border-color: #d1d5db;
      color: #111827;
    }
    &:not(.is-disabled):active {
      background: #f9fafb;
    }
  }
}
</style>
