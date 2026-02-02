<template>
  <section class="purchase-quantity-section p-6 bg-white rounded-xl shadow-sm mt-6" v-if="serverBuy.lineDetail">
    <h3 class="text-lg font-bold text-[#1e293b] mb-5">购买量</h3>
    <div class="space-y-5">
      <!-- 购买时长：横向 pill 选项（与独立服务器一致） -->
      <div class="flex flex-col sm:flex-row sm:items-center gap-3">
        <span class="text-sm text-[#64748b] font-medium shrink-0">购买时长:</span>
        <div class="duration-pills flex flex-wrap gap-2">
          <button
            v-for="opt in durationOptions"
            :key="opt.value"
            type="button"
            :class="[
              serverBuy.collectConfig.months === opt.value
                ? 'bg-[#0066ff] text-white border-[#0066ff] shadow shadow-[#0066ff]/20 hover:shadow-lg hover:-translate-y-0.5'
                : 'bg-white text-[#64748b] border-[#e2e8f0] hover:border-[#0066ff]/50',
              'relative px-4 py-2.5 rounded-lg border text-sm font-medium transition-all',
            ]"
            @click="serverBuy.collectConfig.months = opt.value"
          >
            {{ opt.label }}
          </button>
        </div>
      </div>
      <!-- 购买数量：步进器 + 台 -->
      <div class="flex flex-col sm:flex-row sm:items-center gap-3">
        <span class="text-sm text-[#64748b] font-medium shrink-0">购买数量:</span>
        <div class="flex items-center gap-2">
          <el-input-number
            v-model="serverBuy.collectConfig.number"
            :min="1"
            :max="serverBuy.lineDetail?.maxOpenNum ?? 99"
            size="default"
            class="purchase-number-input"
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

<style scoped>
</style>
