<template>
  <div class="products-page bg-gray-50">
    <MyBanner />

    <!-- 特点优势 -->
    <section class="features-section relative py-16 md:py-20 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      <div
        class="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05)_0%,transparent_50%)] pointer-events-none"
      ></div>
      <div
        class="features-grid max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
      >
        <div
          v-for="(feature, index) in features"
          :key="index"
          class="feature-card flex items-center gap-5 p-6 bg-white/90 backdrop-blur-md border border-white/20 rounded-xl shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-blue-500/50"
        >
          <Icon
            :name="feature.icon"
            class="feature-icon w-20 h-20 text-blue-500 hover:text-blue-400 drop-shadow-lg transition-all duration-400 transform hover:scale-110 hover:-translate-y-1 hover:rotate-3"
          />
          <div class="feature-content">
            <h3 class="text-lg font-semibold text-gray-900">{{ $t(`dedicatedServerFeature${index + 1}Title`) }}</h3>
            <p class="text-sm text-gray-600 leading-relaxed">{{ $t(`dedicatedServerFeature${index + 1}Description`) }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 产品功能 -->
    <section class="functions-section py-20 bg-white">
      <h2 class="section-title text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
        {{ $t('cloudServerFunctionsTitle') }}
      </h2>
      <div class="functions-grid max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div
          v-for="(functionItem, index) in functions.items"
          :key="index"
          class="function-card bg-white border border-gray-200 rounded-xl p-6 transition-all duration-200 hover:shadow-md"
        >
          <div class="flex items-start gap-4">
            <div class="icon-wrapper flex-shrink-0 w-14 h-14 bg-primary-50 rounded-lg flex items-center justify-center">
              <Icon
                :name="functionItem.icon"
                class="function-icon w-8 h-8 text-primary-500"
              />
            </div>
            <div class="function-content flex-1">
              <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ $t(`dedicatedServerFunction${index + 1}Title`) }}</h3>
              <p class="text-sm text-gray-600 leading-relaxed">{{ $t(`dedicatedServerFunction${index + 1}Description`) }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 服务保障 -->
    <section class="service-section relative py-20 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      <div
        class="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05)_0%,transparent_50%)] pointer-events-none"
      ></div>
      <div
        class="service-grid max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
      >
        <div
          v-for="(service, index) in services"
          :key="index"
          class="service-item flex items-center gap-5 p-6 bg-white/90 backdrop-blur-md border border-white/20 rounded-xl shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-blue-500/50"
        >
          <Icon
            :name="service.icon"
            class="service-icon w-16 h-16 text-blue-500 hover:text-blue-400 drop-shadow-lg transition-all duration-400 transform hover:scale-110 hover:-translate-y-1 hover:rotate-3"
          />
          <div class="service-content">
            <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ $t(`cloudServerService${index + 1}Title`) }}</h3>
            <p class="text-sm text-gray-600 leading-relaxed">{{ $t(`cloudServerService${index + 1}Description`) }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import MyBanner from './banner.vue';

const { t } = useI18n();

const features = ref([
  { icon: 'carbon:container-software' }, // Docker
  { icon: 'carbon:data-base' }, // MySQL
  { icon: 'carbon:container-services' }, // Docker
  { icon: 'carbon:terminal' }, // Linux
]);

const functions = ref({
  items: [
    { icon: 'carbon:bare-metal-server' }, // 独享资源 - 物理服务器
    { icon: 'carbon:flash' }, // 高性能 - 极致性能
    { icon: 'carbon:security' }, // 数据隔离 - 安全隔离
    { icon: 'carbon:network-4' }, // 专线网络 - 独立带宽
    { icon: 'carbon:settings-adjust' }, // 自由配置 - 自定义配置
    { icon: 'carbon:catalog' }, // 托管服务 - 专业运维
  ],
});

const services = ref([
  { icon: 'carbon:checkmark' }, // 0元快速备案
  { icon: 'carbon:money' }, // 5天无理由退款
  { icon: 'carbon:time' }, // 7×24小时服务
  { icon: 'carbon:thumbs-up' }, // 100倍故障赔偿
]);
</script>

<style scoped>
/* 自定义动画 */
@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-20px);
  }
}

@keyframes pulse {
  0% {
    transform: translate(-50%, -50%) scale(1);
    opacity: 1;
  }
  100% {
    transform: translate(-50%, -50%) scale(2);
    opacity: 0;
  }
}

@keyframes dataFlow {
  0% {
    transform: translateX(-100%) rotate(45deg);
  }
  100% {
    transform: translateX(100%) rotate(45deg);
  }
}

/* 响应式调整 */
@media (max-width: 1200px) {
  .functions-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .service-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .functions-grid,
  .service-grid,
  .features-grid {
    grid-template-columns: 1fr;
  }

  .hero-content {
    flex-direction: column;
    text-align: center;
  }
  .hero-left {
    text-align: center;
  }
  .hero-title {
    font-size: 32px;
  }
  .hero-features {
    flex-direction: column;
    align-items: center;
  }
  .hero-feature {
    width: 100%;
    max-width: 300px;
  }
  .hero-buttons {
    justify-content: center;
  }
  .server-illustration {
    max-width: 250px;
    height: 250px;
  }
  .data-center {
    top: 10%;
    right: 10%;
  }
  .cloud-computing {
    bottom: 10%;
    left: 10%;
  }
}

@media (max-width: 480px) {
  .hero-title {
    font-size: 28px;
  }
  .hero-desc {
    font-size: 14px;
  }
  .server-illustration {
    max-width: 250px;
  }
  .primary-button,
  .outline-button {
    padding: 12px 24px;
    font-size: 14px;
  }
}

@media (min-width: 1440px) {
  .hero-content {
    max-width: 1400px;
    gap: 100px;
  }
  .server-illustration {
    max-width: 600px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .data-center-icon,
  .cloud-icon,
  .pulse-ring,
  .data-flow {
    animation: none;
  }
}
</style>
