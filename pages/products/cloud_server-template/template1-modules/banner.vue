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
            <img
              :src="cloudServerIntro.features[0].icon"
              :alt="$t('cloudServerIntroFeature1Alt')"
              :aria-label="$t('cloudServerIntroFeature1Alt')"
              class="feature-mini-icon w-5 h-5 brightness-0 invert"
            />
            <span class="text-sm text-white/90">{{ $t('cloudServerIntroFeature1Text') }}</span>
          </div>
          <div
            class="hero-feature flex items-center gap-2 px-5 py-2.5 bg-white/10 rounded-xl backdrop-blur-md transition-all duration-300 hover:bg-white/15 hover:-translate-y-0.5"
          >
            <img
              :src="cloudServerIntro.features[1].icon"
              :alt="$t('cloudServerIntroFeature2Alt')"
              :aria-label="$t('cloudServerIntroFeature2Alt')"
              class="feature-mini-icon w-5 h-5 brightness-0 invert"
            />
            <span class="text-sm text-white/90">{{ $t('cloudServerIntroFeature2Text') }}</span>
          </div>
          <div
            class="hero-feature flex items-center gap-2 px-5 py-2.5 bg-white/10 rounded-xl backdrop-blur-md transition-all duration-300 hover:bg-white/15 hover:-translate-y-0.5"
          >
            <img
              :src="cloudServerIntro.features[2].icon"
              :alt="$t('cloudServerIntroFeature3Alt')"
              :aria-label="$t('cloudServerIntroFeature3Alt')"
              class="feature-mini-icon w-5 h-5 brightness-0 invert"
            />
            <span class="text-sm text-white/90">{{ $t('cloudServerIntroFeature3Text') }}</span>
          </div>
        </div>
        <div class="hero-buttons flex flex-col sm:flex-row gap-4">
          <button
            @click="myPush('/products/cloud-server-buy')"
            class="primary-button flex items-center justify-center gap-2 px-8 py-4 bg-white text-blue-800 font-semibold rounded-xl shadow-md hover:bg-gray-100 hover:shadow-lg transition-all duration-300"
          >
            {{ $t('cloudServerIntroPrimaryButton') }}
            <span class="button-icon text-lg transition-transform duration-300 group-hover:translate-x-1">→</span>
          </button>
          <button
            @click="myPush('/products/cloud-server-buy')"
            class="outline-button flex items-center justify-center gap-2 px-8 py-4 bg-transparent text-white border-2 border-white/50 rounded-xl hover:border-white hover:bg-white/10 transition-all duration-300"
          >
            {{ $t('cloudServerIntroOutlineButton') }}
            <span class="button-icon text-lg transition-transform duration-300 group-hover:translate-y-1">↓</span>
          </button>
        </div>
      </div>
      <div class="hero-right relative w-full max-w-md aspect-[4/3] mx-auto hidden md:block">
        <div class="server-illustration relative w-full max-w-xs h-80 mx-auto flex items-center justify-center">
          <div class="data-center absolute top-1/5 right-1/5">
            <img
              :src="cloudServerIntro.dataCenterIcon"
              :alt="$t('cloudServerIntroFeature1Alt')"
              :aria-label="$t('cloudServerIntroFeature1Alt')"
              class="data-center-icon w-1/4 max-w-24 brightness-0 invert animate-[float_6s_ease-in-out_infinite]"
            />
          </div>
          <div
            class="pulse-ring absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 border-2 border-blue-500/50 rounded-full animate-[pulse_2s_ease-out_infinite]"
          ></div>
          <div class="cloud-computing absolute bottom-1/5 left-1/5">
            <img
              :src="cloudServerIntro.cloudIcon"
              :alt="$t('cloudServerIntroFeature2Alt')"
              :aria-label="$t('cloudServerIntroFeature2Alt')"
              class="cloud-icon w-1/4 max-w-24 brightness-0 invert animate-[float_7s_ease-in-out_infinite_reverse]"
            />
          </div>
          <div
            class="data-flow absolute inset-0 bg-gradient-to-br from-transparent via-blue-500/30 to-transparent animate-[dataFlow_2s_linear_infinite]"
          ></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
const { router } = useLocaleRouter();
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
const { myPush } = useLocaleRouter();
</script>

<style lang="scss" scoped>
@media (max-width: 768px) {
  .hero-section {
    padding: 40px 0;
  }
}
</style>
