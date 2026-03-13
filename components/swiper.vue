<template>
  <!-- part4: 行业解决方案（本地图片 public/solutions/，企业风样式） -->
  <div class="part4-swiper relative overflow-hidden">
    <div class="relative w-full">
      <div class="part4-swiper__box relative h-[380px] md:h-[480px] overflow-hidden rounded-lg">
        <transition name="carousel">
          <img
            :key="activeIndex"
            :src="part4Data[activeIndex].img"
            class="absolute inset-0 w-full h-full object-cover rounded-lg transition-all duration-700 ease-out"
            :alt="$t(part4Data[activeIndex].t)"
          />
        </transition>

        <div class="part4-swiper__mask absolute inset-0 rounded-lg z-10" aria-hidden="true"></div>

        <div class="part4-swiper__content absolute inset-0 flex flex-col justify-between p-5 md:p-8 text-white z-20">
          <!-- Tab 切换 -->
          <div class="flex flex-wrap justify-center gap-2 md:gap-3">
            <button
              v-for="(item, index) in part4Data"
              :key="index"
              type="button"
              @mouseenter="setActive(index)"
              class="part4-tab"
              :class="{ 'part4-tab--active': activeIndex === index }"
            >
              {{ $t(item.t) }}
            </button>
          </div>

          <!-- 标题与描述 -->
          <div class="flex flex-col items-center gap-3 md:gap-4 text-center">
            <h2 class="part4-swiper__title">
              {{ $t(part4Data[activeIndex].t) }}
            </h2>
            <div class="part4-swiper__line" aria-hidden="true"></div>
            <p class="part4-swiper__desc">
              {{ $t(part4Data[activeIndex].text) }}
            </p>
          </div>

          <!-- 底部操作 -->
          <div class="flex justify-center gap-3 md:gap-4 flex-wrap">
            <button type="button" class="part4-btn part4-btn--primary">
              <icon name="mdi:chat-outline" class="w-4 h-4 mr-1.5 flex-shrink-0" />
              {{ $t('homePage.online_consultation') }}
            </button>
            <button type="button" class="part4-btn part4-btn--outline">
              <icon name="mdi:information-outline" class="w-4 h-4 mr-1.5 flex-shrink-0" />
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

// 本地图片（存于 public/solutions/）
const part4Data = [
  { t: 'part4_item1_title', img: '/solutions/jinrong.jpg', text: 'part4_item1_text' },
  { t: 'part4_item2_title', img: '/solutions/ds.jpg', text: 'part4_item2_text' },
  { t: 'part4_item3_title', img: '/solutions/yd.jpg', text: 'part4_item3_text' },
  { t: 'part4_item4_title', img: '/solutions/game.jpg', text: 'part4_item4_text' },
  { t: 'part4_item5_title', img: '/solutions/web.jpg', text: 'part4_item5_text' },
];

// 状态管理
const activeIndex = ref(0);

// 切换图片
const setActive = (index) => {
  activeIndex.value = index;
};
</script>

<style scoped>
.part4-swiper__box {
  background: #1f2937;
}

.part4-swiper__mask {
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.15), rgba(0, 0, 0, 0.55));
}

.part4-swiper__title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 600;
  color: #fff;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
}

.part4-swiper__line {
  width: 2.5rem;
  height: 3px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 2px;
}

.part4-swiper__desc {
  margin: 0;
  max-width: 36rem;
  font-size: 0.875rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.92);
}

/* Tab：灰底 / 选中主色，无黄框 */
.part4-tab {
  padding: 0.5rem 1rem;
  font-size: 0.8125rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.9);
  background: rgba(255, 255, 255, 0.18);
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 6px;
  transition: background 0.2s, border-color 0.2s;
}

.part4-tab:hover {
  background: rgba(255, 255, 255, 0.25);
  border-color: rgba(255, 255, 255, 0.35);
}

.part4-tab--active {
  color: #fff;
  background: var(--el-color-primary, #409eff);
  border-color: var(--el-color-primary, #409eff);
}

/* 底部按钮：主色实心 + 白边描边 */
.part4-btn {
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 1rem;
  font-size: 0.8125rem;
  font-weight: 500;
  border-radius: 6px;
  transition: opacity 0.2s, filter 0.2s;
}

.part4-btn:hover {
  opacity: 0.95;
  filter: brightness(1.05);
}

.part4-btn--primary {
  color: #fff;
  background: var(--el-color-primary, #409eff);
  border: 1px solid transparent;
}

.part4-btn--outline {
  color: #fff;
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.8);
}

.part4-btn--outline:hover {
  background: rgba(255, 255, 255, 0.12);
}

/* 轮播过渡 */
.carousel-enter-active,
.carousel-leave-active {
  transition: opacity 0.7s ease-out;
}

.carousel-enter-from,
.carousel-leave-to {
  opacity: 0;
}

.carousel-enter-to,
.carousel-leave-from {
  opacity: 1;
}
</style>
<style>
.carousel__container {
  width: 100% !important;
}
</style>
