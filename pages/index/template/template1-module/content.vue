<template>
  <div class="bg-gray-100 px-4 md:px-16 py-6 flex flex-col gap-y-8">
    <!-- part1 -->

    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div
        class="item bg-white p-2 md:p-4 rounded-lg flex items-center gap-2 hover:bg-gray-200 hover:scale-105 hover:shadow-md transition duration-300 cursor-pointer"
        v-for="item in part1Data"
        :key="item.icon"
      >
        <icon :name="item.icon" class="text-5xl text-blue-500 hover:text-blue-600 transition-colors" />
        <span class="text-[14px] md:text-[16px] text-gray-800">{{ $t(item.title) }}</span>
      </div>
    </div>
    <!-- part2: 云服务器介绍 -->
    <div ref="box">
      <h1 class="text-center text-[20px] md:text-2xl font-bold text-gray-800 flex flex-col gap-3">
        <div>
          <span class="text-blue-600">{{ useSysBaseConfig('RUNXIN_SYS_NAME') }}</span>
          {{ $t('part2_title') }}
        </div>
        <span class="text-[14px]">{{ $t('part2_subtitle') }}</span>
      </h1>

      <!-- 云服务器卡片介绍 -->
      <div class="mt-7 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          v-for="(card, index) in serverCardsData"
          :key="index"
          class="bg-gradient-to-br p-6 rounded-lg border shadow-xl text-white animate-fade-in relative overflow-hidden hover:scale-105 hover:shadow-2xl transition duration-300 cursor-pointer"
          :class="[
            { 'from-blue-500 to-indigo-600 border-blue-300 ring-2 ring-blue-400/50 hover:ring-blue-300': index === 0 },
            {
              'from-purple-500 to-indigo-600 border-purple-300 ring-2 ring-purple-400/50 hover:ring-purple-300':
                index === 1,
            },
            { 'from-teal-500 to-cyan-600 border-teal-300 ring-2 ring-teal-400/50 hover:ring-teal-300': index === 2 },
          ]"
        >
          <!-- 点状装饰 -->
          <icon
            name="mdi:circle"
            class="absolute top-2 left-2 text-opacity-75"
            :class="[
              { 'text-blue-300': index === 0 },
              { 'text-purple-300': index === 1 },
              { 'text-teal-300': index === 2 },
            ]"
          />
          <h3 class="text-xl font-semibold mb-2 relative z-10">{{ $t(card.title) }}</h3>
          <div class="space-y-2">
            <p
              v-for="(desc, descIndex) in card.descriptions"
              :key="descIndex"
              class="text-sm mb-1 flex items-center gap-2"
            >
              <span
                class="w-2 h-2 rounded-full"
                :class="[
                  { 'bg-blue-200': index === 0 },
                  { 'bg-purple-200': index === 1 },
                  { 'bg-teal-200': index === 2 },
                ]"
              ></span>
              {{ $t(desc) }}
            </p>
            <p class="text-xs font-medium flex items-center gap-2 hover:text-opacity-80 transition">
              <span
                class="w-2 h-2 rounded-full"
                :class="[
                  { 'bg-blue-100': index === 0 },
                  { 'bg-purple-100': index === 1 },
                  { 'bg-teal-100': index === 2 },
                ]"
              ></span>
              {{ $t('highlight') }}: {{ $t(card.highlight) }}
            </p>
          </div>
          <div
            class="absolute -bottom-2 -right-2 w-20 h-20 bg-opacity-20 rounded-full blur-xl animate-pulse-slow"
            :class="[{ 'bg-blue-400': index === 0 }, { 'bg-purple-400': index === 1 }, { 'bg-teal-400': index === 2 }]"
          ></div>
        </div>
      </div>
    </div>

    <!-- part3: 云市场应用 -->
    <div class="bg-gray-100 px-4 md:px-16 py-6">
      <h1 class="text-center text-[20px] md:text-2xl font-bold text-gray-800 flex flex-col gap-3">
        <div>
          <span class="text-blue-600">{{ $t('part3_title_highlight') }}</span>
          {{ $t('part3_title') }}
        </div>
        <span class="text-[14px]">{{ $t('part3_subtitle') }}</span>
      </h1>
      <div class="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="(item, index) in cloudMarketData"
          :key="index"
          class="bg-white p-6 rounded-lg border shadow-md text-gray-800 animate-fade-in relative overflow-hidden hover:scale-105 hover:shadow-xl transition duration-300 cursor-pointer ring-2 ring-gray-200 hover:ring-gray-300"
        >
          <!-- 图标 -->
          <icon
            :name="item.icon"
            class="text-4xl"
            :class="[
              { 'text-blue-500': index % 3 === 0 },
              { 'text-purple-500': index % 3 === 1 },
              { 'text-teal-500': index % 3 === 2 },
            ]"
          />
          <!-- 标题 -->
          <h3 class="text-lg text-blue-500 font-semibold mb-2">{{ $t(item.title) }}</h3>
          <!-- 介绍 -->
          <p class="text-sm mb-4 flex flex-col gap-1 md:min-h-[120px]">
            <span
              v-for="(line, lineIndex) in item.description.split('\n')"
              :key="lineIndex"
              class="flex items-center gap-2"
            >
              <span
                class="w-2 h-2 rounded-full"
                :class="[
                  { 'bg-blue-200': index % 3 === 0 },
                  { 'bg-purple-200': index % 3 === 1 },
                  { 'bg-teal-200': index % 3 === 2 },
                ]"
              ></span>
              {{ $t(line.trim()) || line.trim() }}
            </span>
          </p>
          <!-- 按钮 -->
          <button
            class="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-2 rounded-lg hover:scale-105 transition duration-300"
          >
            {{ $t('online_consultation') }}
          </button>
          <!-- 动态装饰 -->
          <div
            class="absolute -bottom-2 -right-2 w-16 h-16 bg-gray-100/50 rounded-full blur-md animate-pulse-slow"
          ></div>
        </div>
      </div>
    </div>

    <!-- part4: 解决方案 -->
    <div class="bg-gray-100 px-4 md:px-16 py-6">
      <h1 class="text-center text-[20px] md:text-2xl font-bold text-gray-800 flex flex-col gap-3">
        <div>
          {{ $t('part4_title') }}<span class="text-blue-600">{{ $t('part4_title_highlight') }}</span>
        </div>
        <span class="text-[14px]">{{ $t('homePage.business_solutions') }}</span>
      </h1>
      <div class="mt-7">
        <MySwiper class="!hidden md:!block" />

        <el-carousel class="!block md:!hidden" :interval="5000" height="380px" motion-blur>
          <el-carousel-item style="width: 100vw" v-for="(item, index) in part4Data" :key="index">
            <div class="flex flex-col items-center justify-center gap-4 relative z-[999]">
              <h1 class="absolute top-[110px] md:top-[280px] left-[20px] z-[99] text-white font-bold text-[17px]">
                {{ $t(item.t) }}
              </h1>
              <img class="!w-[100vw] relative z-[-1]" :src="item.img" />
              <p class="!text-left w-[100vw] relative z[999] bg-gray-100 leading-8 tracking-wide !text-wrap">
                {{ $t(item.text) || item.text }}
              </p>
            </div>
          </el-carousel-item>
        </el-carousel>
      </div>
    </div>

    <!-- part5: 基础设施建设 -->
    <div class="bg-gray-100 px-4 md:px-16 py-6">
      <h1 class="text-center text-[20px] md:text-2xl font-bold text-gray-800 flex flex-col gap-3">
        <div>
          <span class="text-blue-600">{{ $t('part5_title_highlight') }}</span
          >{{ $t('part5_title') }}
        </div>
        <span class="text-[14px]">{{ $t('part5_subtitle') }}</span>
      </h1>
      <div class="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="(item, index) in infraData"
          :key="index"
          class="bg-white p-6 rounded-lg border shadow-md text-gray-800 animate-fade-in relative overflow-hidden hover:scale-105 hover:shadow-xl transition duration-500 cursor-pointer ring-2 ring-gray-300 hover:ring-gray-400"
        >
          <!-- 图标 -->
          <icon
            :name="item.icon"
            class="text-4xl mb-2"
            :class="[
              { 'text-gray-500': index % 3 === 0 },
              { 'text-gray-600': index % 3 === 1 },
              { 'text-gray-700': index % 3 === 2 },
            ]"
          />
          <!-- 标题 -->
          <h3 class="text-lg font-semibold mb-2">{{ $t(item.title) }}</h3>
          <!-- 动态装饰 -->
          <div class="absolute -bottom-2 -right-2 w-12 h-12 bg-gray-200/30 rounded-full blur-sm"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue';
import MySwiper from '@/components/swiper.vue';
const { isMobile } = useDevice();

// import { gsap } from 'gsap';

// const box = ref<HTMLDivElement>(null);

// onMounted(() => {
//   // 基础动画
//   gsap.to(box.value, {
//     x: 200, // X轴移动
//     rotation: 360, // 旋转角度
//     duration: 1.5, // 持续时间
//     ease: 'power2.out', // 缓动函数
//   });
// });

// part1
const part1Data = [
  {
    icon: 'mdi:tag-heart', // 甄选优品，云上特惠
    title: 'part1_item1_title',
  },
  {
    icon: 'mdi:gift', // 注册尊享好礼
    title: 'part1_item2_title',
  },
  {
    icon: 'mdi:percent', // 2024年开年巨惠
    title: 'part1_item3_title',
  },
  {
    icon: 'mdi:headset', // 专业在线客服
    title: 'part1_item4_title',
  },
];

// part2:服务器卡片数据
const serverCardsData = [
  {
    title: 'part2_card1_title',
    descriptions: ['part2_card1_desc1', 'part2_card1_desc2', 'part2_card1_desc3'],
    highlight: 'part2_card1_highlight',
  },
  {
    title: 'part2_card2_title',
    descriptions: ['part2_card2_desc1', 'part2_card2_desc2', 'part2_card2_desc3'],
    highlight: 'part2_card2_highlight',
  },
  {
    title: 'part2_card3_title',
    descriptions: ['part2_card3_desc1', 'part2_card3_desc2', 'part2_card3_desc3'],
    highlight: 'part2_card3_highlight',
  },
];

// part3:云市场应用数据
const cloudMarketData = [
  {
    icon: 'mdi:trademark', // 商标注册
    title: 'part3_item1_title',
    description: 'part3_item1_desc1\npart3_item1_desc2',
  },
  {
    icon: 'mdi:server', // 服务器运维
    title: 'part3_item2_title',
    description: 'part3_item2_desc1\npart3_item2_desc2',
  },
  {
    icon: 'mdi:database', // 数据处理
    title: 'part3_item3_title',
    description: 'part3_item3_desc1',
  },
  {
    icon: 'mdi:web', // 企业官网搭建
    title: 'part3_item4_title',
    description: 'part3_item4_desc1\npart3_item4_desc2\npart3_item4_desc3',
  },
  {
    icon: 'mdi:certificate', // 企业资质办理
    title: 'part3_item5_title',
    description: 'part3_item5_desc1\npart3_item5_desc2',
  },
  {
    icon: 'mdi:phone', // 400电话办理
    title: 'part3_item6_title',
    description: 'part3_item6_desc1\npart3_item6_desc2',
  },
];
// part4: 解决方案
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
// part5:基础设施建设数据
const infraData = [
  {
    icon: 'mdi:shield-check', // ISO 27001信息安全管理体系认证
    title: 'part5_item1_title',
  },
  {
    icon: 'mdi:certificate', // 可信云服务认证
    title: 'part5_item2_title',
  },
  {
    icon: 'mdi:lock', // 网络安全等级保护
    title: 'part5_item3_title',
  },
  {
    icon: 'mdi:star', // CSA STAR认证
    title: 'part5_item4_title',
  },
  {
    icon: 'mdi:file-document', // SOC 2 Type II Report
    title: 'part5_item5_title',
  },
  {
    icon: 'mdi:credit-card', // PCIDSS
    title: 'part5_item6_title',
  },
];
</script>

<style lang="scss" scoped>
/* 淡入动画 */
.animate-fade-in {
  animation: fadeIn 1s ease-in-out;
}

/* 微抖动动画（较慢版本） */
.animate-pulse-slow {
  animation: pulse 3s infinite;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse {
  0% {
    transform: scale(1);
  }

  50% {
    transform: scale(1.05);
  }

  100% {
    transform: scale(1);
  }
}
</style>
