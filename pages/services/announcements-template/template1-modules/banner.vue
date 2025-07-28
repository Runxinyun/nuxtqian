<template>
  <section
    class="hero-section flex flex-col justify-center items-center min-h-[380px] md:min-h-[550px] relative overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 md:py-20"
  >
    <div
      class="hero-bg absolute inset-0 bg-no-repeat bg-left-center bg-[70%] opacity-80"
      style="background-image: url('https://cache.yisu.com/www/images/cloud-server-banner.png')"
    >
      <div class="bg-overlay absolute inset-0 bg-gradient-to-r from-gray-900/80 via-gray-900/60 to-gray-900/80"></div>
    </div>
    <div
      class="hero-content relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-10 lg:gap-24 !w-full text-left"
    >
      <div class="hero-left flex-1 text-left md:text-left">
        <div class="hero-header mb-8">
          <div class="title-group mb-4">
            <h1 class="hero-title text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white">
              {{ $t('console_index.newsNotices') }}
            </h1>
          </div>
        </div>
        <p class="hero-desc text-base sm:text-lg leading-relaxed mb-8 text-white/90 max-w-xl">
          我们将实时发布{{
            useSysBaseConfig('RUNXIN_SYS_NAME')
          }}服务动态与最新资讯，助力您更好地了解和使用{{
            useSysBaseConfig('RUNXIN_SYS_NAME')
          }}产品与服务。
        </p>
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
