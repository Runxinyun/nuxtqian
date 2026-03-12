<template>
  <section
    class="hero-section relative overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 md:py-20"
  >
    <div
      class="hero-bg absolute inset-0 bg-no-repeat bg-left-center bg-[70%] opacity-80"
      style="background-image: url('https://cache.yisu.com/www/images/cloud-server-banner.png')"
    >
      <div class="bg-overlay absolute inset-0 bg-gradient-to-r from-gray-900/80 via-gray-900/60 to-gray-900/80"></div>
    </div>
    <div
      class="hero-content relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-10 lg:gap-24"
    >
      <div class="hero-left flex-1 text-left md:text-left">
        <div class="hero-header mb-8">
          <div class="title-group mb-4">
            <span class="title-label inline-block text-sm font-medium uppercase tracking-wide text-white/70 mb-2">{{
              $t('cloudServerIntroTitleLabel')
            }}</span>
            <h1 class="hero-title text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white">
              {{ $t('cloudServerIntroTitle') }}
            </h1>
          </div>
          <div class="hero-tags flex gap-3 mt-5">
            <span
              class="hero-tag px-4 py-1.5 bg-white/10 rounded-full text-sm font-medium text-white/90 backdrop-blur-md"
              >{{ $t('cloudServerIntroTag1') }}</span
            >
            <span
              class="hero-tag px-4 py-1.5 bg-white/10 rounded-full text-sm font-medium text-white/90 backdrop-blur-md"
              >{{ $t('cloudServerIntroTag2') }}</span
            >
            <span
              class="hero-tag px-4 py-1.5 bg-white/10 rounded-full text-sm font-medium text-white/90 backdrop-blur-md"
              >{{ $t('cloudServerIntroTag3') }}</span
            >
          </div>
        </div>
        <p class="hero-desc text-base sm:text-lg leading-relaxed mb-8 text-white/90 max-w-xl">
          {{ $t('cloudServerIntroDescription') }}
        </p>
        <div class="hero-features flex flex-col md:flex-row gap-6 mb-10">
          <div
            class="hero-feature flex items-center gap-2 px-5 py-2.5 bg-white/10 rounded-xl backdrop-blur-md transition-all duration-300 hover:bg-white/15 hover:-translate-y-0.5"
          >
            <Icon name="mdi:clock-fast" />
            <!-- 分钟级交付 -->

            <span class="text-sm text-white/90">{{ $t('cloudServerIntroFeature1Text') }}</span>
          </div>
          <div
            class="hero-feature flex items-center gap-2 px-5 py-2.5 bg-white/10 rounded-xl backdrop-blur-md transition-all duration-300 hover:bg-white/15 hover:-translate-y-0.5"
          >
            <Icon name="mdi:shield-lock" />
            <!-- 多重安全防护 -->
            <span class="text-sm text-white/90">{{ $t('cloudServerIntroFeature2Text') }}</span>
          </div>
          <div
            class="hero-feature flex items-center gap-2 px-5 py-2.5 bg-white/10 rounded-xl backdrop-blur-md transition-all duration-300 hover:bg-white/15 hover:-translate-y-0.5"
          >
            <Icon name="mdi:headset" />
            <!-- 7×24小时服务 -->

            <span class="text-sm text-white/90">{{ $t('cloudServerIntroFeature3Text') }}</span>
          </div>
        </div>
        <div
          v-if="ecsSwitchOn || packageEcsSwitchOn"
          class="hero-buttons flex flex-col sm:flex-row gap-4"
        >
          <NuxtLink
            v-if="ecsSwitchOn"
            :to="localePath('/products/cloud-server-buy')"
            class="primary-button flex items-center justify-center px-8 py-4 bg-white text-blue-800 font-semibold rounded-xl shadow-md hover:bg-gray-100 hover:shadow-lg transition-all duration-300"
          >
            {{ $t('cloudServerBuyElastic') }}
          </NuxtLink>

          <NuxtLink
            v-if="packageEcsSwitchOn"
            :to="localePath('/products/cloud-server-buy-package')"
            class="primary-button flex items-center justify-center px-8 py-4 bg-white text-blue-800 font-semibold rounded-xl shadow-md hover:bg-gray-100 hover:shadow-lg transition-all duration-300"
          >
            {{ $t('cloudServerBuyPackage') }}
          </NuxtLink>
        </div>
      </div>
      <div class="hero-right relative w-full max-w-md aspect-[4/3] mx-auto hidden md:block">
        <div class="server-illustration relative w-full max-w-xs h-80 mx-auto flex items-center justify-center">
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue';

const localePath = useLocalePath();
// 系统配置：弹性云服务器 / 套餐云主机 按钮显隐，1 开启 0 关闭
const ecsSwitchOn = computed(() => String(useSysBaseConfig('ECS_SWITCH') ?? '1') === '1');
const packageEcsSwitchOn = computed(() => String(useSysBaseConfig('PACKAGE_ECS_SWITCH') ?? '1') === '1');
// 静态数据，图标等保持不变
const cloudServerIntro = ref({
  features: [
    { icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Cloudflare-Dark.svg' },
    { icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Firebase-Dark.svg' },
    { icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Azure-Dark.svg' },
  ],
  dataCenterIcon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Cloudflare-Dark.svg',
  cloudIcon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Azure-Dark.svg',
});
</script>

<style lang="scss" scoped>
@media (max-width: 768px) {
  .hero-section {
    padding: 40px 0;
  }
}
</style>
