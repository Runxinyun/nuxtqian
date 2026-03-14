<template>
  <!-- SEO: Hero Banner 语义化 -->
  <section aria-label="首页主横幅轮播">
    <el-carousel :interval="50000" indicator-position="" height="71vh" @change="onCarouselChange" style="width: 100%">
      <el-carousel-item v-for="(item, index) in imgs" :key="index">
        <div class="w-full h-full relative">
          <!-- SEO: alt + 首屏优先加载 -->
          <img
            src="@/assets/img/bannerx.jpeg"
            :alt="`${$t(item.h1)} - ${$t(item.h2)}`"
            class="w-full h-full object-cover"
            decoding="async"
            :loading="index === 0 ? 'eager' : 'lazy'"
            :fetchpriority="index === 0 ? 'high' : 'auto'"
          />

          <!-- 文字 -->
          <div
            class="flex flex-col gap-y-3 xl:gap-y-5 absolute top-[58%] -translate-y-1/2
                   left-1/2 -translate-x-1/2 items-center text-center
                   xl:left-[10%] xl:translate-x-0 xl:items-start xl:text-left
                   min-w-[280px] max-w-[90vw] xl:max-w-[45%]"
          >
            <!-- SEO: 仅第 1 张轮播用 H1，其他用 H2（视觉不变） -->
            <component
              :is="index === 0 ? 'h1' : 'h2'"
              class="text-3xl xl:text-5xl font-normal leading-tight transition-all duration-500"
            >
              {{ $t(item.h1) }}
            </component>

            <!-- SEO: 主标题下的描述，首屏用 H2，其它用 P -->
            <component
              :is="index === 0 ? 'h2' : 'p'"
              class="text-sm xl:text-lg text-[#333] transition-all duration-500 delay-100"
            >
              {{ $t(item.h2) }}
            </component>
            <NuxtLink
              :to="localePath('/products/cloud-server-buy')"
              class="mt-1 xl:mt-2 min-w-[140px] xl:min-w-[180px] h-10 xl:h-11 transition-all duration-500 delay-100 inline-flex items-center justify-center px-6 bg-primary-500 hover:bg-primary-800 text-white rounded-xl text-sm xl:text-base"
            >
              {{ $t(item.h3) }}
            </NuxtLink>
          </div>
        </div>
      </el-carousel-item>
    </el-carousel>
  </section>
</template>

<script lang="ts" setup>
import { ref, computed, nextTick } from 'vue';
const { isMobile } = useDevice();
const localePath = useLocalePath();

// 动态计算轮播图数据，使用翻译键
const imgs = computed(() => {
  if (isMobile) {
    return [
      {
        img: 'https://www.shiwaiyun.net/upload/4e7a7a7e7803df9276ec9bc2135549601726825207.jpeg',
        h1: 'carousel_1_h1',
        h2: 'carousel_1_h2',
        h3: 'carousel_1_h3',
      },
      {
        img: 'https://www.shiwaiyun.net/upload/4e7a7a7e7803df9276ec9bc2135549601726825207.jpeg',
        h1: 'carousel_2_h1',
        h2: 'carousel_2_h2',
        h3: 'carousel_2_h3',
      },
      {
        img: 'https://www.shiwaiyun.net/upload/4e7a7a7e7803df9276ec9bc2135549601726825207.jpeg',
        h1: 'carousel_1_h1',
        h2: 'carousel_1_h2',
        h3: 'carousel_1_h3',
      },
    ];
  } else {
    return [
      {
        img: 'https://www.shiwaiyun.net/upload/a6acd57dda8ad2f395d5599f9fa3c18f1726824909.jpeg',
        h1: 'carousel_1_h1',
        h2: 'carousel_1_h2',
        h3: 'carousel_1_h3',
      },
      {
        img: 'https://www.shiwaiyun.net/upload/a6acd57dda8ad2f395d5599f9fa3c18f1726824909.jpeg',
        h1: 'carousel_2_h1',
        h2: 'carousel_2_h2',
        h3: 'carousel_2_h3',
      },
      {
        img: 'https://www.shiwaiyun.net/upload/a6acd57dda8ad2f395d5599f9fa3c18f1726824909.jpeg',
        h1: 'carousel_1_h1',
        h2: 'carousel_1_h2',
        h3: 'carousel_1_h3',
      },
    ];
  }
});

// 追踪当前轮播项索引
const activeIndex = ref(0);

// 监听轮播切换
const onCarouselChange = (index: number) => {
  activeIndex.value = index;
};
</script>

<style lang="scss" scoped>
:deep(.el-carousel__indicators--horizontal) {
  bottom: 60px;
}
:deep(.el-carousel__button) {
  width: 50px;
  height: 8px;
  border-radius: 10px;
}

@media screen and (max-width: 768px) {
  :deep(.el-carousel__indicators--horizontal) {
    bottom: 10px;
  }
  :deep(.el-carousel__button) {
    width: 50px;
    height: 6px;
    border-radius: 10px;
  }
}
:deep(.el-carousel__container) {
  width: 100% !important;
}
</style>
<style>
.el-carousel__container {
  width: 100vw !important;
}
</style>
