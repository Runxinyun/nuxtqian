<template>
  <div class="content-below bg-gray-50 px-4 md:px-16 py-8 md:py-12 flex flex-col gap-y-12">
    <!-- part1: 企业风四宫格，灰白+主色点缀 -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
      <div
        class="home-feature-card item group"
        v-for="item in part1Data"
        :key="item.icon"
      >
        <div class="home-feature-card__icon">
          <icon :name="item.icon" class="text-xl text-primary-600 transition-transform duration-300 group-hover:scale-110" />
        </div>
        <span class="text-[13px] md:text-[14px] font-medium text-gray-700 leading-snug">{{ $t(item.title) }}</span>
      </div>
    </div>
    <!-- part2: 云服务器介绍，白底灰边+主色强调 -->
    <div ref="box">
      <h2 class="section-title text-center text-[18px] md:text-xl font-semibold text-gray-800 flex flex-col gap-2">
        <span>
          <span class="text-primary-600">{{ useSysBaseConfig('RUNXIN_SYS_NAME') }}</span>
          {{ $t('part2_title') }}
        </span>
        <span class="text-[13px] font-normal text-gray-500">{{ $t('part2_subtitle') }}</span>
      </h2>

      <div v-if="homepageProductCards.length > 0" class="mt-6 md:mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        <div
          v-for="(card, index) in homepageProductCards"
          :key="index"
          class="part2-card premium-card premium-card--product text-left cursor-pointer animate-fade-in"
        >
          <div class="premium-card__line" aria-hidden="true"></div>
          <div class="mb-3 flex items-center gap-2">
            <h3 class="text-base md:text-lg font-semibold text-gray-900">{{ card.title }}</h3>
            <span
              v-if="card.recommend"
              class="inline-flex items-center rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-600 ring-1 ring-red-100"
            >
              热销推荐
            </span>
          </div>
          <p class="text-sm text-gray-600 leading-relaxed">{{ card.description }}</p>
        </div>
      </div>
    </div>

    <!-- part-domain: 域名注册 -->
    <div>
      <h2 class="section-title text-center text-[18px] md:text-xl font-semibold text-gray-800 flex flex-col gap-2">
        <span>品牌建设，<span class="text-primary-600">从注册域名开始</span></span>
        <span class="text-[13px] font-normal text-gray-500">超过 10,000,000 + 域名在此注册</span>
      </h2>

      <!-- 搜索框 -->
      <div class="mt-6 md:mt-8 flex justify-center">
        <div class="w-full max-w-2xl flex rounded-lg overflow-hidden border border-gray-300 shadow-sm focus-within:border-primary-500 focus-within:shadow-md transition-all">
          <input
            v-model="domainKeyword"
            type="text"
            placeholder="请输入您的域名"
            class="flex-1 px-4 py-3 text-sm text-gray-700 outline-none bg-white"
            @keyup.enter="searchDomain"
          />
          <button
            class="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium whitespace-nowrap transition-colors"
            @click="searchDomain"
          >
            查询域名
          </button>
        </div>
      </div>

      <!-- 推荐域名卡片 -->
      <div class="mt-6 md:mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div
          v-for="(item, index) in recommendDomains"
          :key="index"
          class="domain-card bg-white border border-gray-100 rounded-2xl p-5 flex flex-col items-center gap-3 transition-all duration-300 cursor-pointer"
        >
          <div class="text-2xl font-bold" :style="{ color: item.color }">
            <span class="text-gray-400 text-xl mr-0.5">.</span>{{ item.suffix }}
          </div>
          <p class="text-xs text-gray-500 text-center leading-relaxed">{{ item.desc }}</p>
          <div class="text-orange-500 font-bold text-base">
            ¥{{ item.price }}<span class="text-xs font-normal text-gray-400">/首年</span>
          </div>
          <button
            class="w-full py-1.5 bg-primary-600 hover:bg-primary-700 text-white text-sm rounded-lg transition-colors shadow-sm shadow-primary-500/20"
            @click="searchDomain"
          >
            立即注册
          </button>
        </div>
      </div>

      <!-- 查看更多 -->
      <div class="mt-4 text-center">
        <NuxtLink
          :to="localePath('/domain')"
          class="text-sm text-primary-600 hover:text-primary-800 hover:underline transition-colors"
        >
          查看更多域名后缀与价格 →
        </NuxtLink>
      </div>
    </div>

    <!-- part3: 云市场应用，统一主色与灰白 -->
    <div>
      <h2 class="section-title text-center text-[18px] md:text-xl font-semibold text-gray-800 flex flex-col gap-2">
        <span>
          <span class="text-primary-600">{{ $t('part3_title_highlight') }}</span>
          {{ $t('part3_title') }}
        </span>
        <span class="text-[13px] font-normal text-gray-500">{{ $t('part3_subtitle') }}</span>
      </h2>
      <div class="mt-6 md:mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        <div
          v-for="(item, index) in cloudMarketData"
          :key="index"
          class="part3-card premium-card cursor-pointer animate-fade-in"
        >
          <div class="premium-card__icon">
            <icon :name="item.icon" class="text-xl text-primary-600" />
          </div>
          <h3 class="text-base font-semibold text-gray-900 mb-2">{{ $t(item.title) }}</h3>
          <p class="text-sm text-gray-600 mb-4 flex flex-col gap-1 md:min-h-[100px]">
            <span
              v-for="(line, lineIndex) in item.description.split('\n')"
              :key="lineIndex"
              class="leading-relaxed"
            >
              {{ $t(line.trim()) || line.trim() }}
            </span>
          </p>
          <button
            class="bg-primary-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-primary-700 transition-all duration-200 shadow-sm shadow-primary-500/20 hover:shadow-md hover:shadow-primary-500/25"
          >
            {{ $t('online_consultation') }}
          </button>
        </div>
      </div>
    </div>

    <!-- part4: 解决方案 -->
    <div>
      <h2 class="section-title text-center text-[18px] md:text-xl font-semibold text-gray-800 flex flex-col gap-2">
        <span>{{ $t('part4_title') }}<span class="text-primary-600">{{ $t('part4_title_highlight') }}</span></span>
        <span class="text-[13px] font-normal text-gray-500">{{ $t('homePage.business_solutions') }}</span>
      </h2>
      <div class="mt-6 md:mt-8">
        <MySwiper class="!hidden md:!block" />

        <el-carousel class="!block md:!hidden part4-mobile" :interval="5000" height="380px" motion-blur>
          <el-carousel-item style="width: 100%" v-for="(item, index) in part4Data" :key="index">
            <div class="part4-mobile__slide">
              <img class="part4-mobile__img" :src="item.img" :alt="$t(item.t)" />
              <div class="part4-mobile__overlay">
                <h2 class="part4-mobile__title">{{ $t(item.t) }}</h2>
              </div>
              <p class="part4-mobile__desc">{{ $t(item.text) || item.text }}</p>
            </div>
          </el-carousel-item>
        </el-carousel>
      </div>
    </div>

    <!-- part5: 基础设施建设 - 认证/资质展示 -->
    <div class="part5-infra">
      <h2 class="section-title text-center text-[18px] md:text-xl font-semibold text-gray-800 flex flex-col gap-2">
        <span><span class="text-primary-600">{{ $t('part5_title_highlight') }}</span>{{ $t('part5_title') }}</span>
        <span class="text-[13px] font-normal text-gray-500">{{ $t('part5_subtitle') }}</span>
      </h2>
      <div class="infra-grid mt-6 md:mt-8">
        <div
          v-for="(item, index) in infraData"
          :key="index"
          class="infra-card flex items-center gap-4"
        >
          <div class="infra-card__accent" aria-hidden="true"></div>
          <div class="infra-card__icon">
            <icon :name="item.icon" class="text-lg text-primary-600" />
          </div>
          <h3 class="infra-card__title text-sm font-semibold text-gray-900 leading-snug m-0">{{ $t(item.title) }}</h3>
        </div>
      </div>
    </div>

    <!-- part6: 合作伙伴 Logo 墙 -->
    <div class="partner-ecosystem">
      <h2 class="section-title text-center text-[18px] md:text-xl font-semibold text-gray-800 flex flex-col gap-2">
        <span>优质的合作伙伴，<span class="text-primary-600">共建云计算生态</span></span>
        <span class="text-[13px] font-normal text-gray-500">以优质资源与服务协同赋能，助力更多企业高效上云</span>
      </h2>

      <div class="partner-marquee mt-6 md:mt-8" aria-label="合作伙伴 Logo 自动滚动展示">
        <div
          v-for="(row, index) in partnerLogoRows"
          :key="row.src"
          class="partner-marquee__row"
          :class="{ 'partner-marquee__row--reverse': index % 2 === 1 }"
          :style="{ '--duration': row.duration, '--row-width': row.width }"
        >
          <div class="partner-marquee__track">
            <img v-for="copy in 4" :key="copy" :src="row.src" :alt="row.alt" class="partner-marquee__img" loading="lazy" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue';
import MySwiper from '@/components/swiper.vue';
const { isMobile } = useDevice();
const localePath = useLocalePath();
const { myPush } = useLocaleRouter();

// ---- 域名注册 ----
const domainKeyword = ref('');
const recommendDomains = [
  { suffix: 'com', desc: 'com 优质域名，注册量全球当先！', price: '68.00', color: '#1a6fd4' },
  { suffix: 'cn', desc: 'cn 寓意中国，具有中国特色的域名！', price: '28.00', color: '#e53935' },
  { suffix: 'cc', desc: 'cc Commercial Company 的缩写', price: '30.00', color: '#1a6fd4' },
  { suffix: 'net', desc: 'net 广泛应用于互联网服务提供商', price: '68.00', color: '#1a6fd4' },
];
const searchDomain = () => {
  myPush(`/domain${domainKeyword.value ? '?keyword=' + domainKeyword.value : ''}`);
};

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

const partnerLogoRows = [
  { src: '/partners/partner-row-1.png', alt: '合作伙伴 Logo 第一行', duration: '34s', width: '960px' },
  { src: '/partners/partner-row-2.png', alt: '合作伙伴 Logo 第二行', duration: '38s', width: '960px' },
  { src: '/partners/partner-row-3.png', alt: '合作伙伴 Logo 第三行', duration: '42s', width: '960px' },
  { src: '/partners/partner-row-4.png', alt: '合作伙伴 Logo 第四行', duration: '36s', width: '860px' },
  { src: '/partners/partner-row-5.png', alt: '合作伙伴 Logo 第五行', duration: '40s', width: '960px' },
  { src: '/partners/partner-row-6.png', alt: '合作伙伴 Logo 第六行', duration: '44s', width: '960px' },
];

const getConfigText = (configKey: string, defaultValue: string) => {
  const configValue = useSysBaseConfig(configKey);
  if (configValue === undefined || configValue === null) return defaultValue;
  const value = String(configValue).trim();
  return value === '' ? defaultValue : value;
};

const isConfigEnabled = (configKey: string) => String(useSysBaseConfig(configKey) ?? '').trim() === '1';

// part2: 产品卡片由系统配置驱动（开关/名称/描述/推荐）
const homepageProductCards = computed(() => {
  const productConfigs = [
    {
      switchKey: 'CLOUD_SERVER_PRODUCT_SWITCH',
      nameKey: 'CLOUD_SERVER_PRODUCT_NAME',
      descKey: 'CLOUD_SERVER_PRODUCT_DESC',
      recommendKey: 'CLOUD_SERVER_PRODUCT_RECOMMEND',
      defaultName: '云服务器',
      defaultDesc: '高性能云服务器，稳定承载各类业务。',
    },
    {
      switchKey: 'INDEPENDENT_SERVER_PRODUCT_SWITCH',
      nameKey: 'INDEPENDENT_SERVER_PRODUCT_NAME',
      descKey: 'INDEPENDENT_SERVER_PRODUCT_DESC',
      recommendKey: 'INDEPENDENT_SERVER_PRODUCT_RECOMMEND',
      defaultName: '独立服务器',
      defaultDesc: '独享硬件资源，适配高性能及高并发场景。',
    },
    {
      switchKey: 'DOMAIN_PRODUCT_SWITCH',
      nameKey: 'DOMAIN_PRODUCT_NAME',
      descKey: 'DOMAIN_PRODUCT_DESC',
      recommendKey: 'DOMAIN_PRODUCT_RECOMMEND',
      defaultName: '域名',
      defaultDesc: '域名注册与管理服务，助力品牌建设与官网上线。',
    },
  ];

  return productConfigs
    .filter((item) => isConfigEnabled(item.switchKey))
    .map((item) => ({
      title: getConfigText(item.nameKey, item.defaultName),
      description: getConfigText(item.descKey, item.defaultDesc),
      recommend: isConfigEnabled(item.recommendKey),
    }));
});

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
// part4: 解决方案（图片已存至 public/solutions/，引用本地）
const part4Data = [
  { t: 'part4_item1_title', img: '/solutions/jinrong.jpg', text: 'part4_item1_text' },
  { t: 'part4_item2_title', img: '/solutions/ds.jpg', text: 'part4_item2_text' },
  { t: 'part4_item3_title', img: '/solutions/yd.jpg', text: 'part4_item3_text' },
  { t: 'part4_item4_title', img: '/solutions/game.jpg', text: 'part4_item4_text' },
  { t: 'part4_item5_title', img: '/solutions/web.jpg', text: 'part4_item5_text' },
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

/* 首页通用精致卡片 */
.home-feature-card,
.premium-card,
.domain-card,
.infra-card {
  position: relative;
  overflow: hidden;
  background: linear-gradient(180deg, #ffffff 0%, #fbfdff 100%);
  border: 1px solid rgba(226, 232, 240, 0.9);
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.04);
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    opacity: 0;
    background:
      radial-gradient(circle at 18% 10%, rgba(37, 99, 235, 0.12), transparent 34%),
      linear-gradient(135deg, rgba(37, 99, 235, 0.08), transparent 42%);
    transition: opacity 0.25s ease;
    pointer-events: none;
  }

  &:hover {
    transform: translateY(-4px);
    border-color: rgba(37, 99, 235, 0.24);
    box-shadow: 0 18px 45px rgba(15, 23, 42, 0.08), 0 8px 22px rgba(37, 99, 235, 0.08);

    &::before {
      opacity: 1;
    }
  }
}

.home-feature-card {
  min-height: 76px;
  padding: 1rem 1.125rem;
  border-radius: 16px;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
}

.home-feature-card__icon,
.premium-card__icon,
.infra-card__icon {
  position: relative;
  z-index: 1;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--el-color-primary);
  background: linear-gradient(135deg, rgba(37, 99, 235, 0.1), rgba(37, 99, 235, 0.04));
  border: 1px solid rgba(37, 99, 235, 0.1);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.85);
}

.home-feature-card__icon {
  width: 42px;
  height: 42px;
  border-radius: 14px;
}

.premium-card {
  min-height: 100%;
  padding: 1.35rem;
  border-radius: 18px;

  > * {
    position: relative;
    z-index: 1;
  }
}

.premium-card--product {
  min-height: 156px;
}

.premium-card__line {
  width: 36px;
  height: 3px;
  margin-bottom: 1rem;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--el-color-primary), rgba(37, 99, 235, 0.28));
}

.premium-card__icon {
  width: 44px;
  height: 44px;
  margin-bottom: 0.875rem;
  border-radius: 15px;
}

.domain-card {
  border-radius: 18px;
  box-shadow: 0 10px 26px rgba(15, 23, 42, 0.04);
}

/* part5 基础设施建设：认证卡片 */
.part5-infra {
  padding-bottom: 0.5rem;
}

.infra-grid {
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: 0.75rem;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
    gap: 1.25rem;
  }
}

.infra-card {
  min-height: 76px;
  padding: 1rem 1.25rem 1rem 1rem;
  border-radius: 16px;
}

.infra-card__accent {
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 4px;
  height: 52%;
  min-height: 20px;
  border-radius: 0 999px 999px 0;
  background: linear-gradient(180deg, var(--el-color-primary), rgba(37, 99, 235, 0.35));
}

.infra-card__icon {
  width: 40px;
  height: 40px;
  border-radius: 14px;
}

.infra-card__title {
  position: relative;
  z-index: 1;
  flex: 1;
  min-width: 0;
}

/* part6 合作伙伴 Logo 自动滚动 */
.partner-ecosystem {
  overflow: hidden;
  border-radius: 28px;
  padding: 2rem 0 2.25rem;
  background:
    radial-gradient(circle at 20% 10%, rgba(37, 99, 235, 0.08), transparent 28%),
    linear-gradient(180deg, rgba(255, 255, 255, 0.96), rgba(248, 250, 252, 0.96));
  border: 1px solid rgba(226, 232, 240, 0.85);
  box-shadow: 0 20px 50px rgba(15, 23, 42, 0.05);
}

.partner-marquee {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow: hidden;
  padding: 0.25rem 0;
  mask-image: linear-gradient(90deg, transparent 0, #000 12%, #000 88%, transparent 100%);
}

.partner-marquee__row {
  overflow: hidden;
}

.partner-marquee__track {
  display: flex;
  width: max-content;
  animation: partnerScroll var(--duration, 38s) linear infinite;
  will-change: transform;
}

.partner-marquee__row--reverse .partner-marquee__track {
  animation-name: partnerScrollReverse;
}

.partner-marquee:hover .partner-marquee__track {
  animation-play-state: paused;
}

.partner-marquee__img {
  display: block;
  width: var(--row-width);
  max-width: none;
  height: 54px;
  object-fit: contain;
  flex-shrink: 0;
  opacity: 0.92;
  filter: saturate(0.98);
}

@keyframes partnerScroll {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-25%);
  }
}

@keyframes partnerScrollReverse {
  from {
    transform: translateX(-25%);
  }
  to {
    transform: translateX(0);
  }
}

/* part4 移动端轮播 */
.part4-mobile__slide {
  position: relative;
  width: 100%;
  background: #f3f4f6;
}

.part4-mobile__img {
  width: 100%;
  height: 220px;
  object-fit: cover;
  display: block;
}

.part4-mobile__overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 12px 16px;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.7), transparent);
}

.part4-mobile__title {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
  color: #fff;
}

.part4-mobile__desc {
  margin: 0;
  padding: 12px 16px;
  width: 100%;
  font-size: 0.8125rem;
  line-height: 1.5;
  color: #374151;
  background: #f9fafb;
  box-sizing: border-box;
}

@media (max-width: 768px) {
  .partner-ecosystem {
    border-radius: 20px;
    padding: 1.5rem 0 1.75rem;
  }

  .partner-marquee {
    gap: 8px;
  }

  .partner-marquee__img {
    width: calc(var(--row-width) * 0.72);
    height: 42px;
  }
}
</style>
