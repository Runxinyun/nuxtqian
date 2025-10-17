<template>
  <div class="flex gap-x-8 h-[410px] p-6 bg-gradient-to-r from-blue-100 to-indigo-100">
    <!-- 左边对父菜单的介绍 -->
    <div
      class="left w-[300px] h-full bg-gradient-to-br from-blue-600/30 to-indigo-500/30 backdrop-blur-md shadow-xl rounded-lg p-6 flex flex-col justify-center items-start relative overflow-hidden transform transition-all duration-500 ease-in-out hover:scale-105 hover:shadow-2xl"
    >
      <div class="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 to-indigo-500 animate-pulse"></div>
      <h2
        class="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-500 text-transparent bg-clip-text mb-4 relative z-10 animate-fade-in-down"
      >
        {{ $t(data.name) }}
      </h2>
      <p class="text-gray-100 text-base relative z-10 animate-fade-in-up delay-200">
        {{ $t(data.description) || $t('default_parent_description') }}
      </p>
      <div class="mt-6 relative z-10 animate-fade-in-up delay-400">
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M20 70C20 70 30 80 40 80C50 80 60 70 60 70C60 70 70 60 70 50C70 40 60 30 60 30C60 30 50 20 40 20C30 20 20 30 20 30C20 30 10 40 10 50C10 60 20 70 20 70Z"
            fill="url(#cloudGradient)"
          />
          <path
            d="M40 60C40 60 45 65 50 65C55 65 60 60 60 60"
            stroke="url(#lineGradient)"
            stroke-width="2"
            stroke-linecap="round"
          />
          <defs>
            <linearGradient id="cloudGradient" x1="0" y1="0" x2="100" y2="100">
              <stop offset="0%" style="stop-color: #3b82f6; stop-opacity: 0.9" />
              <stop offset="100%" style="stop-color: #6366f1; stop-opacity: 0.9" />
            </linearGradient>
            <linearGradient id="lineGradient" x1="0" y1="0" x2="100" y2="100">
              <stop offset="0%" style="stop-color: #a5b4fc; stop-opacity: 1" />
              <stop offset="100%" style="stop-color: #818cf8; stop-opacity: 1" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>

    <!-- 右边对父菜单下的子菜单的渲染，卡片形式渲染 -->
    <div class="right flex-[5] overflow-y-auto grid grid-cols-2 gap-6 p-4">
      <div
        v-for="(child, index) in data.children"
        :key="index"
        class="card bg-white/80 backdrop-blur-sm border border-blue-200/50 shadow-md rounded-lg p-4 relative transform transition-all duration-500 ease-in-out hover:shadow-2xl hover:-translate-y-2 hover:bg-gradient-to-br from-blue-100/50 to-indigo-100/50 animate-slide-in-right cursor-pointer"
        :style="{ animationDelay: `${index * 150}ms` }"
      >
        <!-- 热销推荐标签 -->
        <div
          v-if="index === 0"
          class="absolute -top-3 left-4 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs px-2 py-1 rounded-full shadow-md z-10"
        >
          {{ $t('hot_recommendation') }}
        </div>
        <h3 class="text-lg font-semibold text-gray-800 mb-2">{{ $t(child.name) }}</h3>
        <p class="text-gray-600 text-sm mb-4">{{ $t(child.description) || $t('default_child_description') }}</p>
        <div class="flex flex-col sm:flex-row gap-2">
          <!-- <NuxtLink
            @click="myPush(child.path)"
            class="text-blue-600 font-semibold hover:text-indigo-600 transition-colors duration-300 text-sm"
          >
            {{ $t('product_details') }}
          </NuxtLink>
          <NuxtLink
            @click="myPush(child.path)"
            class="text-blue-600 font-semibold hover:text-indigo-600 transition-colors duration-300 text-sm"
          >
            {{ $t('help_docs') }}
          </NuxtLink> -->
          <NuxtLink
            @click="myPush(child.path)"
            class="bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-indigo-600 transition-colors duration-300 text-sm text-center"
          >
            <!-- {{ $t('console') }} -->
            立即购买
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
const { myPush } = useLocaleRouter();

const router = useRouter();
const route = useRoute();

const props = defineProps({
  data: {
    type: Object,
    default: {},
  },
});
</script>

<style lang="scss" scoped>
/* 自定义动画 keyframes */
@keyframes fade-in-down {
  0% {
    opacity: 0;
    transform: translateY(-20px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fade-in-up {
  0% {
    opacity: 0;
    transform: translateY(20px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slide-in-right {
  0% {
    opacity: 0;
    transform: translateX(50px);
  }
  100% {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Tailwind 动画类 */
.animate-fade-in-down {
  animation: fade-in-down 0.5s ease-in-out forwards;
}

.animate-fade-in-up {
  animation: fade-in-up 0.5s ease-in-out forwards;
}

.animate-slide-in-right {
  animation: slide-in-right 0.5s ease-in-out forwards;
}

/* 延迟类 */
.delay-200 {
  animation-delay: 200ms;
}

.delay-400 {
  animation-delay: 400ms;
}
</style>
