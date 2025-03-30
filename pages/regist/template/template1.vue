<template>
  <Header />

  <div class="body pt-[60px] xl:pt-[67.8px] px-4 md:px-16">
    <div class="login-page flex min-h-screen bg-gradient-to-br from-white to-gray-100 relative overflow-hidden">
      <div class="particles absolute inset-0 z-0" :style="{ '--particle-count': 60 }">
        <ClientOnly>
          <div
            v-for="i in 60"
            :key="i"
            class="particle w-3 h-3 bg-[radial-gradient(circle,rgba(59,130,246,0.4)_0%,rgba(59,130,246,0.1)_70%)] rounded-full absolute animate-float"
            :style="{
              left: `${Math.random() * 100}vw`,
              top: `${Math.random() * 100}vh`,
              animationDuration: `${Math.random() * 10 + 5}s`,
              animationDelay: `${Math.random() * 2}s`,
            }"
          ></div>
        </ClientOnly>
      </div>
      <!-- 左侧品牌区域 -->
      <LeftBrand />

      <!-- 注册容器 -->
      <RegistForm />
    </div>
  </div>

  <Footer />
</template>

<script setup>
import { ref, computed } from 'vue';
import LeftBrand from './template1-module/left-brand.vue';
import RegistForm from './template1-module/regist-form.vue';

useHead({
  title: `${useSysBaseConfig('RUNXIN_SYS_NAME')}-注册`,
  meta: [
    {
      name: 'description',
      content: useSysBaseConfig('RUNXIN_SYS_DEFAULT_DESCRRIPTION'),
    },
    {
      name: 'keywords',
      content: useSysBaseConfig('RUNXIN_SYS_KEYWORDS'),
    },
  ],
});
</script>

<style lang="css" scoped>
/* 漂浮动画 */
@keyframes float {
  0% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-50px); /* 向上漂浮的幅度，可以调整 */
  }
  100% {
    transform: translateY(0); /* 回到原位，形成循环 */
  }
}

.animate-float {
  animation-name: float;
  animation-timing-function: ease-in-out; /* 平滑的动画曲线 */
  animation-iteration-count: infinite; /* 无限循环 */
}
</style>
