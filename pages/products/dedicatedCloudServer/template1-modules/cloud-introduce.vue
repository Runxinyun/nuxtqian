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
            <h3 class="text-lg font-semibold text-gray-900">{{ $t(`cloudServerFeature${index + 1}Title`) }}</h3>
            <p class="text-sm text-gray-600 leading-relaxed">{{ $t(`cloudServerFeature${index + 1}Description`) }}</p>
          </div>
        </div>
      </div>
    </section>
    <!-- 推荐套餐 -->
    <section class="plans-section relative py-20 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      <div
        class="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05)_0%,transparent_50%)] pointer-events-none"
      ></div>
      <h2 class="section-title text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
        {{ $t('cloudServerPlansTitle') }}
      </h2>
      <div
        class="plans-grid max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <div
          v-for="(plan, index) in plans.items"
          :key="index"
          class="plan-card flex flex-col bg-white/90 backdrop-blur-md border border-white/20 rounded-xl p-8 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          <div class="plan-content flex flex-col flex-1">
            <div class="plan-header text-center mb-6 pb-6 border-b border-gray-200">
              <h3 class="text-2xl font-semibold text-gray-900 mb-3 h-9 flex items-center justify-center">
                {{ $t(`cloudServerPlan${index + 1}Title`) }}
              </h3>
              <p class="text-sm text-gray-600 leading-relaxed min-h-11 flex items-center justify-center">
                {{ $t(`cloudServerPlan${index + 1}Description`) }}
              </p>
              <div class="plan-price mt-5 py-4 bg-blue-500/5 rounded-xl h-20 flex flex-col items-center justify-center">
                <span class="amount text-4xl font-bold text-blue-500">{{
                  $t(`cloudServerPlan${index + 1}Price`)
                }}</span>
                <span class="unit text-sm text-gray-600 ml-1">{{ $t(`cloudServerPlan${index + 1}Unit`) }}</span>
              </div>
            </div>
            <div class="plan-specs flex flex-col justify-between flex-1 pt-6">
              <div
                v-for="(spec, specIndex) in plan.specs"
                :key="specIndex"
                class="spec-item flex items-center gap-3 py-3 h-12"
              >
                <Icon
                  :name="spec.icon"
                  class="spec-icon w-9 h-9 text-blue-500 hover:text-blue-400 drop-shadow-md transition-transform duration-300 hover:scale-110 hover:rotate-2"
                />
                <span class="text-sm text-gray-700">{{
                  $t(`cloudServerPlan${index + 1}Spec${specIndex + 1}Text`)
                }}</span>
              </div>
            </div>
          </div>
          <button
            class="buy-button w-full h-12 mt-6 bg-blue-500 text-white font-semibold rounded-xl hover:bg-blue-600 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300"
          >
            {{ $t(`cloudServerPlan${index + 1}ButtonText`) }}
          </button>
        </div>
      </div>
    </section>

    <!-- 产品功能 -->
    <section class="functions-section relative py-20 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      <div
        class="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05)_0%,transparent_50%)] pointer-events-none"
      ></div>
      <h2 class="section-title text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
        {{ $t('cloudServerFunctionsTitle') }}
      </h2>
      <div
        class="functions-grid max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <div
          v-for="(functionItem, index) in functions.items"
          :key="index"
          class="function-card flex flex-col items-center text-center bg-white/90 backdrop-blur-md border border-white/20 rounded-xl p-8 shadow-lg transition-all duration-300 hover:-translate-y- Conversion hover:shadow-xl hover:border-blue-500/50"
        >
          <Icon
            :name="functionItem.icon"
            class="function-icon w-20 h-20 mb-6 text-blue-500 hover:text-blue-400 drop-shadow-lg transition-all duration-400 transform hover:scale-110 hover:-translate-y-1"
          />
          <div class="function-content">
            <h3 class="text-xl font-semibold text-gray-900 mb-4">{{ $t(`cloudServerFunction${index + 1}Title`) }}</h3>
            <p class="text-sm text-gray-600 leading-relaxed">{{ $t(`cloudServerFunction${index + 1}Description`) }}</p>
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

const plans = ref({
  items: [
    {
      specs: [
        { icon: 'carbon:kubernetes' }, // Kubernetes
        { icon: 'carbon:data-base-alt' }, // Redis
        { icon: 'carbon:network-3' }, // Nginx
      ],
    },
    {
      specs: [
        { icon: 'carbon:kubernetes' }, // Kubernetes
        { icon: 'carbon:data-base-alt' }, // Redis
        { icon: 'carbon:network-3' }, // Nginx
      ],
    },
    {
      specs: [
        { icon: 'carbon:kubernetes' }, // Kubernetes
        { icon: 'carbon:data-base-alt' }, // Redis
        { icon: 'carbon:network-3' }, // Nginx
      ],
    },
    {
      specs: [
        { icon: 'carbon:kubernetes' }, // Kubernetes
        { icon: 'carbon:data-base-alt' }, // Redis
        { icon: 'carbon:network-3' }, // Nginx
      ],
    },
  ],
});

const functions = ref({
  items: [
    { icon: 'mdi:database' }, // MongoDB
    { icon: 'carbon:cloud' }, // GCP
    { icon: 'carbon:cloud-service-management' }, // DigitalOcean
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
  .plans-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .functions-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .service-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .plans-grid,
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
