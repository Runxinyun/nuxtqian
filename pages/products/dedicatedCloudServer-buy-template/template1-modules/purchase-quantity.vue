<template>
  <section class="purchase-quantity-section p-6 bg-white rounded-xl shadow-sm mt-6">
    <h3 class="text-lg font-bold text-[#1e293b] mb-5">购买量</h3>
    <div class="space-y-5">
      <!-- 购买时长：横向 pill 选项（图二样式） -->
      <div class="flex flex-col sm:flex-row sm:items-center gap-3">
        <span class="text-sm text-[#64748b] font-medium shrink-0">购买时长:</span>
        <div class="duration-pills flex flex-wrap gap-2">
          <button
            v-for="opt in durationOptions"
            :key="opt.value"
            type="button"
            :class="[
              independent.months === opt.value
                ? 'bg-[#0066ff] text-white border-[#0066ff] shadow shadow-[#0066ff]/20 hover:shadow-lg hover:-translate-y-0.5'
                : 'bg-white text-[#64748b] border-[#e2e8f0] hover:border-[#0066ff]/50',
              'relative px-4 py-2.5 rounded-lg border text-sm font-medium transition-all',
            ]"
            @click="independent.months = opt.value"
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
            v-model="independent.number"
            :min="1"
            :max="10"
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
import { computed } from 'vue';
import { independentStore } from '@/store/modules/independent/index';

const independent = independentStore();

// 购买时长选项：1-10 月 + 1年/2年/3年，与图二一致
const durationOptions = computed(() => {
  const months = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const years = [12, 24, 36];
  const values = [...months, ...years].sort((a, b) => a - b);
  return values.map((v) => ({
    value: v,
    label: v <= 10 ? `${v}月` : v === 12 ? '1年' : v === 24 ? '2年' : v === 36 ? '3年' : `${v}个月`,
  }));
});
</script>

<style scoped>
</style>
