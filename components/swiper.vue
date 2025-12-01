<template>
  <!-- part4: 解决方案 -->
  <div class="relative bg-gray-100 overflow-hidden">
    <!-- 轮播图内容 -->
    <div class="relative mt-7 w-full">
      <!-- 图片和内容容器 -->
      <div class="relative h-[400px] md:h-[600px] perspective-1000 overflow-hidden rounded-lg">
        <!-- 背景图片 -->
        <transition name="carousel">
          <img
            :key="activeIndex"
            :src="part4Data[activeIndex].img"
            class="absolute inset-0 w-full h-full object-fill rounded-lg transition-all duration-1000 ease-in-out"
            :class="{ 'translate-x-0 rotate-0 scale-100 opacity-100': true }"
            :alt="$t(part4Data[activeIndex].t)"
          />
        </transition>

        <!-- 遮罩层 -->
        <div class="absolute inset-0 bg-black bg-opacity-40 rounded-lg z-10"></div>

        <!-- 固定内容 -->
        <div class="absolute inset-0 flex flex-col justify-between p-6 md:p-8 text-white z-20">
          <!-- 按钮组 -->
          <div class="flex flex-wrap justify-center gap-3 md:gap-4">
            <button
              v-for="(item, index) in part4Data"
              :key="index"
              @mouseenter="setActive(index)"
              class="relative px-4 py-2 text-white font-semibold text-xs md:text-sm rounded-lg bg-gradient-to-r transition-all duration-300"
              :class="{
                'from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-md hover:scale-105 hover:shadow-lg': true,
                'ring-2 ring-yellow-400 scale-105': activeIndex === index,
                'from-blue-500 to-indigo-500': activeIndex !== index,
              }"
            >
              <span class="relative z-10 flex items-center">
                <icon name="mdi:star-four-points" class="w-4 h-4 mr-1 md:mr-2 text-yellow-400" />
                {{ $t(item.t) }}
              </span>
              <div
                class="absolute inset-0 bg-gradient-to-br from-transparent to-blue-900 opacity-0 hover:opacity-50 transition-opacity duration-300 rounded-lg"
              ></div>
            </button>
          </div>

          <!-- 描述区域 -->
          <div class="flex flex-col items-center gap-4 md:gap-6">
            <!-- 标题 -->
            <div class="relative">
              <h2
                class="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent"
              >
                {{ $t(part4Data[activeIndex].t) }}
              </h2>
              <!-- 炫酷横线 -->
              <div
                class="h-1 w-32 md:w-48 mx-auto mt-2 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full"
              ></div>
            </div>

            <!-- 描述信息带图标 -->
            <div class="text-center text-sm md:text-base font-medium max-w-2xl">
              <p class="flex items-center justify-center gap-2">
                <icon name="mdi:cloud" class="w-5 h-5 text-blue-300" />
                {{ $t(part4Data[activeIndex].text) }}
              </p>
            </div>
          </div>

          <!-- 底部按钮 -->
          <div class="flex justify-center gap-3 md:gap-4">
            <button
              class="px-4 py-2 text-white font-semibold text-xs md:text-sm rounded-lg bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 shadow-md transform transition-all duration-300 hover:scale-105 hover:shadow-lg flex items-center"
            >
              <icon name="mdi:chat-outline" class="w-4 h-4 mr-1 md:mr-2 text-white" />
              {{ $t('homePage.online_consultation') }}
            </button>
            <button
              class="px-4 py-2 text-white font-semibold text-xs md:text-sm rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-md transform transition-all duration-300 hover:scale-105 hover:shadow-lg flex items-center"
            >
              <icon name="mdi:information-outline" class="w-4 h-4 mr-1 md:mr-2 text-white" />
              {{ $t(part4Data[activeIndex].t) }}{{ $t('homePage.details') }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

// 数据
const part4Data = [
  {
    t: 'part4_item1_title',
    img: 'https://www.shiwaiyun.net/web/shiwais1/assets/img/index/jinrong.jpg',
    text: 'part4_item1_text',
  },
  {
    t: 'part4_item2_title',
    img: 'https://www.shiwaiyun.net/web/shiwais1/assets/img/index/ds.jpg',
    text: 'part4_item2_text',
  },
  {
    t: 'part4_item3_title',
    img: 'https://tse3-mm.cn.bing.net/th/id/OIP-C.u61P7qFOxbHGt18Alpl7rwHaEP?w=288&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7',
    text: 'part4_item3_text',
  },
  {
    t: 'part4_item4_title',
    img: 'https://www.shiwaiyun.net/web/shiwais1/assets/img/index/game.jpg',
    text: 'part4_item4_text',
  },
  {
    t: 'part4_item5_title',
    img: 'https://www.shiwaiyun.net/web/shiwais1/assets/img/index/web.jpg',
    text: 'part4_item5_text',
  },
];

// 状态管理
const activeIndex = ref(0);

// 切换图片
const setActive = (index) => {
  activeIndex.value = index;
};
</script>

<style scoped>
/* 3D 透视 */
.perspective-1000 {
  perspective: 1000px;
}

/* 轮播过渡动画 */
.carousel-enter-active,
.carousel-leave-active {
  transition: all 1s ease-in-out;
}

.carousel-enter-from,
.carousel-leave-to {
  transform: translateX(100%) rotate(6deg) scale(0.9);
  opacity: 0;
}

.carousel-enter-to,
.carousel-leave-from {
  transform: translateX(0) rotate(0deg) scale(1);
  opacity: 1;
}
</style>
<style>
.carousel__container {
  width: 100% !important;
}
</style>
