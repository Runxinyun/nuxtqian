<template>
  <section
    class="hero-section relative overflow-hidden text-black"
    :class="props.compact ? 'is-compact' : 'py-16 md:py-20'"
  >
    <div
      v-if="!props.compact"
      class="hero-bg absolute inset-0 bg-no-repeat bg-left-center w-full"
      :style="{ backgroundImage: `url('${props.img}')` }"
    >
      <div class="bg-overlay absolute inset-0"></div>
    </div>
    <div
      class="hero-content relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-10 lg:gap-24"
    >
      <div class="hero-left flex-1 text-left md:text-left">
        <div class="hero-header mb-8">
          <div class="title-group mb-4">
            <h1 class="hero-title text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              {{ $t(title) }}
            </h1>
          </div>
        </div>
        <p class="text-base sm:text-lg leading-relaxed mb-8 max-w-xl">
          {{ $t(des) }}
        </p>
        <p v-if="props.btnText">
          <button
            class="primary-button flex items-center justify-center gap-2 px-8 py-4 text-blue-800 font-semibold rounded-xl shadow-md hover:bg-gray-100 hover:shadow-lg transition-all duration-300"
          >
            {{ $t(props.btnText) }}
            <span class="button-icon text-lg transition-transform duration-300 group-hover:translate-x-1">→</span>
          </button>
        </p>
      </div>
      <div
        v-if="!props.compact"
        class="hero-right relative w-full max-w-md aspect-[4/3] mx-auto hidden md:block"
      >
        <div class="server-illustration relative w-full max-w-xs h-80 mx-auto flex items-center justify-center">
          <div class="data-center absolute top-1/5 right-1/5">
            <img
              :src="cloudServerIntro.dataCenterIcon"
              :alt="$t('cloudServerIntroFeature1Alt')"
              :aria-label="$t('cloudServerIntroFeature1Alt')"
              class="data-center-icon w-1/4 max-w-24 brightness-0 invert animate-[float_6s_ease-in-out_infinite]"
            />
          </div>
          <div
            class="pulse-ring absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 border-2 border-blue-500/50 rounded-full animate-[pulse_2s_ease-out_infinite]"
          ></div>
          <div class="cloud-computing absolute bottom-1/5 left-1/5">
            <img
              :src="cloudServerIntro.cloudIcon"
              :alt="$t('cloudServerIntroFeature2Alt')"
              :aria-label="$t('cloudServerIntroFeature2Alt')"
              class="cloud-icon w-1/4 max-w-24 brightness-0 invert animate-[float_7s_ease-in-out_infinite_reverse]"
            />
          </div>
          <div
            class="data-flow absolute inset-0 bg-gradient-to-br from-transparent via-blue-500/30 to-transparent animate-[dataFlow_2s_linear_infinite]"
          ></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import defaultBanner from '@/assets/img/cloud-server-banner.png';
import img from '@/assets/svg/001.svg';
const { router } = useLocaleRouter();
const props: any = defineProps({
  title: {
    type: String,
    default: '',
  },
  des: {
    type: String,
    default: '',
  },
  img: {
    type: String,
    default: defaultBanner,
  },
  btnText: {
    type: String,
    default: '',
  },
  compact: {
    type: Boolean,
    default: false,
  },
});

// 静态数据，图标等保持不变
const cloudServerIntro = ref({
  dataCenterIcon: img,
  cloudIcon: img,
});
</script>

<style lang="scss" scoped>
.hero-bg {
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.hero-section.is-compact {
  padding: 30px 0;
  border-bottom: 1px solid color-mix(in srgb, var(--el-color-primary) 12%, white);
  background:
    radial-gradient(circle at 82% 18%, color-mix(in srgb, var(--el-color-primary) 13%, transparent) 0, transparent 24%),
    radial-gradient(circle at 92% 90%, color-mix(in srgb, var(--el-color-primary) 8%, transparent) 0, transparent 22%),
    linear-gradient(120deg, #fbfdff 0%, #f3f7ff 58%, #eef4ff 100%);
}

.hero-section.is-compact::before {
  position: absolute;
  inset: 0 0 0 52%;
  background-image:
    linear-gradient(color-mix(in srgb, var(--el-color-primary) 8%, transparent) 1px, transparent 1px),
    linear-gradient(90deg, color-mix(in srgb, var(--el-color-primary) 8%, transparent) 1px, transparent 1px);
  background-size: 30px 30px;
  content: '';
  mask-image: linear-gradient(90deg, transparent, #000 40%, transparent);
  pointer-events: none;
}

.hero-section.is-compact::after {
  position: absolute;
  top: 50%;
  right: 11%;
  width: 96px;
  height: 96px;
  border: 1px solid color-mix(in srgb, var(--el-color-primary) 22%, transparent);
  border-radius: 28px;
  content: '';
  transform: translateY(-50%) rotate(45deg);
  box-shadow:
    28px -28px 0 -1px color-mix(in srgb, var(--el-color-primary) 6%, transparent),
    -28px 28px 0 -1px color-mix(in srgb, var(--el-color-primary) 5%, transparent);
  pointer-events: none;
}

.hero-section.is-compact .hero-left {
  position: relative;
  padding-left: 22px;
}

.hero-section.is-compact .hero-content {
  max-width: none;
  padding-right: 4rem;
  padding-left: 4rem;
}

.hero-section.is-compact .hero-left::before {
  position: absolute;
  top: 2px;
  bottom: 2px;
  left: 0;
  width: 4px;
  border-radius: 999px;
  background: var(--el-color-primary);
  content: '';
}

.hero-section.is-compact .hero-header {
  margin-bottom: 10px;
}

.hero-section.is-compact .title-group {
  margin-bottom: 0;
}

.hero-section.is-compact .hero-title {
  font-size: 36px;
  line-height: 1.2;
}

.hero-section.is-compact .hero-left > p {
  margin-bottom: 0;
  font-size: 14px;
}

@media (max-width: 768px) {
  .hero-section {
    padding: 24px 0 22px;
  }

  .hero-section.is-compact {
    padding: 30px 0 28px;
  }

  .hero-section.is-compact::before {
    left: 35%;
  }

  .hero-section.is-compact::after {
    right: -28px;
    width: 72px;
    height: 72px;
    opacity: 0.65;
  }

  .hero-section.is-compact .hero-content {
    padding-right: 1rem;
    padding-left: 1rem;
  }

  .hero-section.is-compact .hero-title {
    font-size: 24px;
  }

  .hero-content {
    gap: 16px;
  }

  .hero-header {
    margin-bottom: 12px;
  }

  .title-group {
    margin-bottom: 8px;
  }

  .hero-title {
    font-size: 24px;
    line-height: 1.25;
  }

  .hero-left > p {
    margin-bottom: 16px;
    font-size: 13px;
    line-height: 1.6;
  }

  .primary-button {
    padding: 10px 22px;
    border-radius: 8px;
    font-size: 13px;
  }

  .hero-bg {
    background-size: cover;
    background-position: center;
  }
}
</style>
