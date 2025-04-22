<template>
  <div
    class="!max-h-fit brand-section hidden lg:flex flex-[0.6] relative overflow-hidden pt-10 animate-slideInLeft"
    data-aos="slide-left"
    data-aos-duration="1000"
  >
    <div
      class="brand-bg-pattern absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(59,130,246,0.1)_0%,transparent_50%)] opacity-50 animate-patternFloat"
    ></div>
    <div class="brand-content relative z-10 max-w-[500px] mx-auto text-gray-800">
      <div class="brand-logo text-center mb-8">
        <div class="logo-container relative inline-block">
          <div
            class="logo-glow absolute inset-[-15px] bg-[radial-gradient(circle,rgba(59,130,246,0.2)_0%,transparent_70%)] animate-glowPulse"
          ></div>
        </div>

        <h1
          class="brand-title text-3xl sm:text-4xl font-bold my-2 bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent"
        >
          {{ $t('brand_subtitle') }}
        </h1>
      </div>

      <div class="brand-features mb-8">
        <div
          class="feature-item flex items-start mb-4 p-4 bg-gray-100 rounded-xl shadow-md transition-all duration-300 hover:bg-blue-50 hover:shadow-lg"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <div class="feature-icon relative w-10 h-10 mr-4 flex items-center justify-center bg-blue-100 rounded-lg">
            <i class="icon text-xl z-10">⚡</i>
            <div
              class="icon-glow absolute inset-0 bg-[radial-gradient(circle,rgba(59,130,246,0.3)_0%,transparent_70%)] animate-iconGlow"
            ></div>
          </div>
          <div class="feature-text">
            <h3 class="text-base sm:text-lg font-semibold mb-1 text-gray-900">
              {{ $t('feature_high_performance_title') }}
            </h3>
            <p class="text-sm opacity-80 leading-relaxed text-gray-600">
              {{ $t('feature_high_performance_desc') }}
            </p>
          </div>
        </div>
        <div
          class="feature-item flex items-start mb-4 p-4 bg-gray-100 rounded-xl shadow-md transition-all duration-300 hover:bg-blue-50 hover:shadow-lg"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <div class="feature-icon relative w-10 h-10 mr-4 flex items-center justify-center bg-green-100 rounded-lg">
            <i class="icon text-xl z-10">🛡️</i>
            <div
              class="icon-glow absolute inset-0 bg-[radial-gradient(circle,rgba(34,197,94,0.3)_0%,transparent_70%)] animate-iconGlow"
            ></div>
          </div>
          <div class="feature-text">
            <h3 class="text-base sm:text-lg font-semibold mb-1 text-gray-900">
              {{ $t('feature_security_title') }}
            </h3>
            <p class="text-sm opacity-80 leading-relaxed text-gray-600">{{ $t('feature_security_desc') }}</p>
          </div>
        </div>
        <div
          class="feature-item flex items-start mb-4 p-4 bg-gray-100 rounded-xl shadow-md transition-all duration-300 hover:bg-blue-50 hover:shadow-lg"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <div class="feature-icon relative w-10 h-10 mr-4 flex items-center justify-center bg-yellow-100 rounded-lg">
            <i class="icon text-xl z-10">🔄</i>
            <div
              class="icon-glow absolute inset-0 bg-[radial-gradient(circle,rgba(234,179,8,0.3)_0%,transparent_70%)] animate-iconGlow"
            ></div>
          </div>
          <div class="feature-text">
            <h3 class="text-base sm:text-lg font-semibold mb-1 text-gray-900">
              {{ $t('feature_scalability_title') }}
            </h3>
            <p class="text-sm opacity-80 leading-relaxed text-gray-600">{{ $t('feature_scalability_desc') }}</p>
          </div>
        </div>
      </div>

      <div class="brand-stats grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-4">
        <div class="stat-item text-center p-4 bg-gray-200 rounded-xl shadow-md" data-aos="zoom-in" data-aos-delay="400">
          <div class="stat-value text-2xl sm:text-3xl font-bold mb-1 flex items-center justify-center text-gray-900">
            99.99<span class="percent text-lg sm:text-xl ml-1 text-blue-600">%</span>
          </div>
          <div class="stat-label text-sm opacity-80 mb-2 text-gray-700">{{ $t('stat_availability') }}</div>
          <div class="stat-bar h-1 bg-gray-300 rounded-full overflow-hidden">
            <div
              class="stat-progress h-full bg-blue-600 rounded-full transition-all duration-1000"
              style="width: 99.99%"
            ></div>
          </div>
        </div>
        <div class="stat-item text-center p-4 bg-gray-200 rounded-xl shadow-md" data-aos="zoom-in" data-aos-delay="500">
          <div class="stat-value text-2xl sm:text-3xl font-bold mb-1 flex items-center justify-center text-gray-900">
            1000<span class="plus text-lg sm:text-xl ml-1 text-green-600">+</span>
          </div>
          <div class="stat-label text-sm opacity-80 mb-2 text-gray-700">{{ $t('stat_users') }}</div>
          <div class="stat-bar h-1 bg-gray-300 rounded-full overflow-hidden">
            <div
              class="stat-progress h-full bg-green-600 rounded-full transition-all duration-1000"
              style="width: 85%"
            ></div>
          </div>
        </div>
        <div class="stat-item text-center p-4 bg-gray-200 rounded-xl shadow-md" data-aos="zoom-in" data-aos-delay="600">
          <div class="stat-value text-2xl sm:text-3xl font-bold mb-1 text-gray-900">24/7</div>
          <div class="stat-label text-sm opacity-80 mb-2 text-gray-700">{{ $t('stat_support') }}</div>
          <div class="stat-bar h-1 bg-gray-300 rounded-full overflow-hidden">
            <div
              class="stat-progress h-full bg-yellow-600 rounded-full transition-all duration-1000"
              style="width: 100%"
            ></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
</script>

<style lang="scss" scoped>
/* 动画 */
@keyframes glowPulse {
  0%,
  100% {
    transform: scale(1);
    opacity: 0.5;
  }
  50% {
    transform: scale(1.1);
    opacity: 0.8;
  }
}

@keyframes iconGlow {
  0%,
  100% {
    transform: scale(1);
    opacity: 0.3;
  }
  50% {
    transform: scale(1.2);
    opacity: 0.6;
  }
}

@keyframes patternFloat {
  0% {
    transform: translateY(0);
  }
  100% {
    transform: translateY(-50%);
  }
}
@keyframes slideInLeft {
  0% {
    transform: translateX(-100%);
    opacity: 0;
  }
  100% {
    transform: translateX(0);
    opacity: 1;
  }
}
.animate-slideInLeft {
  animation: slideInLeft 1.2s ease-out forwards;
}
.animate-glowPulse {
  animation: glowPulse 2s ease-in-out infinite;
}

.animate-iconGlow {
  animation: iconGlow 2s ease-in-out infinite;
}

.animate-patternFloat {
  animation: patternFloat 20s linear infinite;
}
</style>
