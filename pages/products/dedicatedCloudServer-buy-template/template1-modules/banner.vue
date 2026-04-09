<template>
  <section class="hero-section bg-[#f5f7fa] border-b border-gray-200 py-8 md:py-12">
    <div class="mx-auto max-w-[1644px] px-4 sm:px-6">
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <!-- 左侧：标题和描述 -->
        <div class="flex-1 xl:max-w-[1300px]">
          <h1 class="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            {{ $t('dedicatedCloudServer') }}
          </h1>
          <p class="text-sm md:text-base text-gray-600">
            独享整台物理服务器资源，无虚拟化损耗，性能强劲稳定。提供企业级硬件配置和网络带宽，支持灵活扩展，适合数据库、大数据分析、高性能计算等核心业务场景。专业运维团队7×24小时保障，让您的业务稳定运行。
          </p>
        </div>

        <!-- 右侧：下单步骤引导 -->
        <div class="flex items-center gap-3 md:gap-4">
          <div class="flex items-center gap-2">
            <div class="flex items-center justify-center w-8 h-8 bg-blue-50 rounded-full">
              <Icon name="mdi:server-network" class="w-4 h-4 text-blue-600" />
            </div>
            <span class="text-sm text-gray-700">选择配置</span>
          </div>
          <Icon name="mdi:arrow-right" class="w-4 h-4 text-gray-400 hidden md:block" />
          <div class="flex items-center gap-2">
            <div class="flex items-center justify-center w-8 h-8 bg-blue-50 rounded-full">
              <Icon name="mdi:calculator" class="w-4 h-4 text-blue-600" />
            </div>
            <span class="text-sm text-gray-700">确认价格</span>
          </div>
          <Icon name="mdi:arrow-right" class="w-4 h-4 text-gray-400 hidden md:block" />
          <div class="flex items-center gap-2">
            <div class="flex items-center justify-center w-8 h-8 bg-blue-50 rounded-full">
              <Icon name="mdi:cart" class="w-4 h-4 text-blue-600" />
            </div>
            <span class="text-sm text-gray-700">立即购买</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
</script>

<style lang="scss" scoped>
@media (max-width: 768px) {
  .hero-section {
    padding: 24px 0;
  }
}
</style>
