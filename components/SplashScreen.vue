<template>
  <div
    class="fixed flex w-screen h-screen justify-center items-center flex-col z-[999999999] overflow-hidden bg-white dark:bg-slate-900"
  >
    <!-- 使用系统 LOGO 作为加载动画 -->
    <div v-if="logoUrl" class="logo-spinner">
      <img 
        :src="logoUrl" 
        alt="Loading" 
        class="w-24 h-24 object-contain"
        @error="handleImageError"
      />
    </div>
    <!-- 如果 LOGO 还没加载完成或加载失败，显示默认动画 -->
    <div
      v-else
      class="relative w-12 h-12 rotate-[165deg] before:content-[''] after:content-[''] before:absolute after:absolute before:top-2/4 after:top-2/4 before:left-2/4 after:left-2/4 before:block after:block before:w-[.5em] after:w-[.5em] before:h-[.5em] after:h-[.5em] before:rounded after:rounded before:-translate-x-1/2 after:-translate-x-1/2 before:-translate-y-2/4 after:-translate-y-2/4 before:animate-[loaderBefore_2s_infinite] after:animate-[loaderAfter_2s_infinite]"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';

// 图片加载失败标记
const imageError = ref(false);

// 安全地获取系统配置的 LOGO
const logoUrl = computed(() => {
  if (imageError.value) return null;
  try {
    const url = useSysBaseConfig('RUNXIN_SYS_LOGO');
    return url || null;
  } catch (error) {
    console.warn('获取 LOGO 配置失败:', error);
    return null;
  }
});

// 图片加载错误处理
const handleImageError = () => {
  imageError.value = true;
};
</script>

<style scoped>
/* LOGO 旋转动画 */
.logo-spinner {
  animation: logo-rotate 1.5s linear infinite;
}

@keyframes logo-rotate {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

/* 深色模式优化 */
.dark .logo-spinner img {
  filter: brightness(0.9);
}

/* 默认彩色动画（备用） */
@keyframes loaderBefore {
  0% {
    width: 0.5em;
    box-shadow: 1em -0.5em rgba(225, 20, 98, 0.75), -1em 0.5em rgba(111, 202, 220, 0.75);
  }
  35% {
    width: 2.5em;
    box-shadow: 0 -0.5em rgba(225, 20, 98, 0.75), 0 0.5em rgba(111, 202, 220, 0.75);
  }
  70% {
    width: 0.5em;
    box-shadow: -1em -0.5em rgba(225, 20, 98, 0.75), 1em 0.5em rgba(111, 202, 220, 0.75);
  }
  100% {
    box-shadow: 1em -0.5em rgba(225, 20, 98, 0.75), -1em 0.5em rgba(111, 202, 220, 0.75);
  }
}

@keyframes loaderAfter {
  0% {
    height: 0.5em;
    box-shadow: 0.5em 1em rgba(61, 184, 143, 0.75), -0.5em -1em rgba(233, 169, 32, 0.75);
  }
  35% {
    height: 2.5em;
    box-shadow: 0.5em 0 rgba(61, 184, 143, 0.75), -0.5em 0 rgba(233, 169, 32, 0.75);
  }
  70% {
    height: 0.5em;
    box-shadow: 0.5em -1em rgba(61, 184, 143, 0.75), -0.5em 1em rgba(233, 169, 32, 0.75);
  }
  100% {
    box-shadow: 0.5em 1em rgba(61, 184, 143, 0.75), -0.5em -1em rgba(233, 169, 32, 0.75);
  }
}
</style>
