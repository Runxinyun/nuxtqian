<template>
  <!-- SEO: Hero Banner 语义化 -->
  <section aria-label="首页主横幅轮播">
    <el-carousel :interval="50000" indicator-position="" height="71vh" @change="onCarouselChange" style="width: 100%">
      <el-carousel-item v-for="(item, index) in imgs" :key="index">
        <div class="w-full h-full relative">
          <!-- SEO: alt + 首屏优先加载 -->
          <video
            v-if="isVideoMedia(item.img)"
            :src="item.img"
            class="w-full h-full object-cover"
            autoplay
            muted
            loop
            playsinline
            preload="metadata"
          />
          <img
            v-else
            :src="item.img"
            :alt="`${item.h1} - ${item.h2}`"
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
              {{ item.h1 }}
            </component>

            <!-- SEO: 主标题下的描述，首屏用 H2，其它用 P -->
            <component
              :is="index === 0 ? 'h2' : 'p'"
              class="text-sm xl:text-lg text-[#333] transition-all duration-500 delay-100"
            >
              {{ item.h2 }}
            </component>
            <NuxtLink
              v-if="item.buttonVisible && !isExternalLink(item.jumpLink)"
              :to="localePath(normalizeInternalLink(item.jumpLink))"
              class="banner-cta mt-2 xl:mt-3 min-w-[132px] xl:min-w-[152px] h-9 inline-flex items-center justify-center px-5 text-white text-[13px] font-medium"
            >
              {{ item.h3 }}
            </NuxtLink>
            <a
              v-else-if="item.buttonVisible && isExternalLink(item.jumpLink)"
              :href="item.jumpLink"
              target="_blank"
              rel="noopener noreferrer"
              class="banner-cta mt-2 xl:mt-3 min-w-[132px] xl:min-w-[152px] h-9 inline-flex items-center justify-center px-5 text-white text-[13px] font-medium"
            >
              {{ item.h3 }}
            </a>
          </div>
        </div>
      </el-carousel-item>
    </el-carousel>
  </section>
</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue';
const localePath = useLocalePath();
const homePageLoading = useState<boolean>('homePageLoading', () => true);

interface SlideItem {
  img: string;
  h1: string;
  h2: string;
  h3: string;
  jumpLink: string;
  buttonVisible: boolean;
}

const imgs = ref<SlideItem[]>([]);

const isExternalLink = (url: string) => /^https?:\/\//i.test(url || '');
const isVideoMedia = (url: string) => /\.(mp4)(?:$|[?#])/i.test(url || '');
const normalizeInternalLink = (url: string) => {
  if (!url) return '/products/cloud-server-buy';
  return url.startsWith('/') ? url : `/${url}`;
};

const fetchSlides = async () => {
  homePageLoading.value = true;
  try {
    const { data: res } = await useApiFetch('/tools/config/slideshow/list');
    const records = Array.isArray(res?.data) ? res.data : [];
    imgs.value = records
      .filter((item: any) => !!item?.image)
      .map((item: any) => ({
        img: String(item.image),
        h1: String(item.title || ''),
        h2: String(item.description || ''),
        h3: String(item.buttonName || '立即购买'),
        jumpLink: String(item.jumpLink || '/products/cloud-server-buy'),
        buttonVisible: String(item.buttonVisible ?? '1') === '1',
      }));
  } catch (_e) {
    imgs.value = [];
  } finally {
    homePageLoading.value = false;
  }
};

onMounted(fetchSlides);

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

.banner-cta {
  border-radius: 10px;
  background: #0b5cff;
  box-shadow: none;
  transition: background-color 0.2s ease;
}

.banner-cta:hover {
  background: #0048e5;
}
</style>
<style>
.el-carousel__container {
  width: 100vw !important;
}
</style>
