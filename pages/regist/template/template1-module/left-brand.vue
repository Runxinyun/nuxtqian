<template>
  <div
    class="brand-sectionhidden hidden md:block lg:flex flex-[0.6] relative overflow-hidden animate-slideInLeft"
    data-aos="slide-left"
    data-aos-duration="1000"
  >
    <div class="brand-content relative z-10 max-w-[500px] mx-auto text-gray-800 flex flex-col">
      <!-- 标题
    <div class="brand-logo text-center mb-6">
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
      </div> -->

      <!-- 特性列表：数据驱动 -->
      <div class="brand-features mb-6">
        <div
          v-for="item in featureList"
          :key="item.titleKey"
          class="feature-item flex items-start mb-4 p-4 bg-gray-100 rounded-xl shadow-md transition-all duration-300 hover:bg-blue-50 hover:shadow-lg"
          data-aos="fade-up"
          :data-aos-delay="item.delay"
        >
          <div
            class="feature-icon relative w-10 h-10 mr-4 flex items-center justify-center rounded-lg"
            :class="item.iconBgClass"
          >
            <i class="icon text-xl z-10">{{ item.icon }}</i>
            <div class="icon-glow absolute inset-0 animate-iconGlow" :class="item.glowBgClass"></div>
          </div>
          <div class="feature-text">
            <h3 class="text-base sm:text-lg font-semibold mb-1 text-gray-900">
              {{ $t(item.titleKey) }}
            </h3>
            <p class="text-sm opacity-80 leading-relaxed text-gray-600">
              {{ $t(item.descKey) }}
            </p>
          </div>
        </div>
      </div>

      <!-- 统计数据：数据驱动 -->
      <div class="brand-stats grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-4">
        <div
          v-for="stat in statList"
          :key="stat.labelKey"
          class="stat-item text-center p-4 bg-gray-200 rounded-xl shadow-md"
          data-aos="zoom-in"
          :data-aos-delay="stat.delay"
        >
          <div class="stat-value text-2xl sm:text-3xl font-bold mb-1 flex items-center justify-center text-gray-900">
            <span>{{ stat.value }}</span>
            <span v-if="stat.suffix" class="text-lg sm:text-xl ml-1" :class="stat.suffixClass">
              {{ stat.suffix }}
            </span>
          </div>

          <div class="stat-label text-sm opacity-80 mb-2 text-gray-700">
            {{ $t(stat.labelKey) }}
          </div>

          <div class="stat-bar h-1 bg-gray-300 rounded-full overflow-hidden">
            <div
              class="stat-progress h-full rounded-full transition-all duration-1000"
              :class="stat.barColorClass"
              :style="{ width: stat.progressWidth }"
            ></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
interface FeatureItem {
  icon: string;
  iconBgClass: string;
  glowBgClass: string;
  titleKey: string;
  descKey: string;
  delay: number;
}

interface StatItem {
  value: string;
  suffix?: string;
  suffixClass?: string;
  labelKey: string;
  progressWidth: string;
  barColorClass: string;
  delay: number;
}

// 特性数据
const featureList: FeatureItem[] = [
  {
    icon: '⚡',
    iconBgClass: 'bg-blue-100',
    glowBgClass: 'bg-[radial-gradient(circle,rgba(59,130,246,0.3)_0%,transparent_70%)]',
    titleKey: 'feature_high_performance_title',
    descKey: 'feature_high_performance_desc',
    delay: 100,
  },
  {
    icon: '🛡️',
    iconBgClass: 'bg-green-100',
    glowBgClass: 'bg-[radial-gradient(circle,rgba(34,197,94,0.3)_0%,transparent_70%)]',
    titleKey: 'feature_security_title',
    descKey: 'feature_security_desc',
    delay: 200,
  },
  {
    icon: '🔄',
    iconBgClass: 'bg-yellow-100',
    glowBgClass: 'bg-[radial-gradient(circle,rgba(234,179,8,0.3)_0%,transparent_70%)]',
    titleKey: 'feature_scalability_title',
    descKey: 'feature_scalability_desc',
    delay: 300,
  },
  {
    icon: '🌐', // 更新图标
    iconBgClass: 'bg-purple-100', // 更新背景色
    glowBgClass: 'bg-[radial-gradient(circle,rgba(129,140,248,0.3)_0%,transparent_70%)]', // 更新渐变背景
    titleKey: '全球覆盖',
    descKey: '提供全球范围内的高效资源分配和支持。',
    delay: 400,
  },
];

// 统计数据
const statList: StatItem[] = [
  {
    value: '99.99',
    suffix: '%',
    suffixClass: 'text-blue-600',
    labelKey: 'stat_availability',
    progressWidth: '99.99%',
    barColorClass: 'bg-blue-600',
    delay: 400,
  },
  {
    value: '1000',
    suffix: '+',
    suffixClass: 'text-green-600',
    labelKey: 'stat_users',
    progressWidth: '85%',
    barColorClass: 'bg-green-600',
    delay: 500,
  },
  {
    value: '24/7',
    labelKey: 'stat_support',
    progressWidth: '100%',
    barColorClass: 'bg-yellow-600',
    delay: 600,
  },
];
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
