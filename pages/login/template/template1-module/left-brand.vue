<template>
  <div
    class="brand-section hidden lg:flex flex-[0.6] relative overflow-hidden min-h-[420px] flex-col items-center justify-start pt-10 pb-12 px-6"
    data-aos="fade"
    data-aos-duration="600"
  >
    <!-- 文案在上，与插画分离不重叠 -->
    <div class="brand-content flex flex-col items-center w-full max-w-[420px] shrink-0 mb-6">
      <h1
        class="brand-title text-4xl xl:text-5xl font-normal text-black text-center mb-2"
      >
        {{ useSysBaseConfig('RUNXIN_SYS_NAME') }}
      </h1>
      <p class="text-sm text-gray-500 text-center">
        {{ $t('brand_hero_desc') }}
      </p>
    </div>
    <!-- 插画在下，独立一块；图片缺失时显示占位 -->
    <div class="w-full flex-1 min-h-[200px] flex items-end justify-center bg-gray-100/50 rounded-lg overflow-hidden">
      <img
        v-if="!imgError"
        src="/login-bg/left_login_2.png"
        alt=""
        class="w-full max-w-[320px] object-contain object-bottom h-[200px] xl:h-[240px]"
        @error="imgError = true"
      />
      <div
        v-else
        class="w-full max-w-[280px] h-[200px] xl:h-[240px] flex items-center justify-center text-gray-400 text-sm"
      >
        <!-- 图片缺失时占位：将 left_login_2.png 放入 public/login-bg/ 即可恢复 -->
        <span class="opacity-50">插图区域</span>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
// 左侧区域：展示系统名称；图片加载失败时显示占位
const imgError = ref(false);
</script>

<style lang="scss" scoped>
.brand-section {
  animation: fadeIn 0.6s ease-out forwards;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
</style>
