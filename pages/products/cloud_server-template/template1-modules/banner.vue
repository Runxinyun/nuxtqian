<template>
  <section class="hero-section">
    <div class="hero-bg" />
    <div class="hero-overlay" />

    <div class="hero-content">
      <div class="hero-copy">
        <span class="title-label">{{ $t('cloudServerIntroTitleLabel') }}</span>
        <h1 class="hero-title">{{ $t('cloudServerIntroTitle') }}</h1>

        <div class="hero-tags">
          <span class="hero-tag">{{ $t('cloudServerIntroTag1') }}</span>
          <span class="hero-tag">{{ $t('cloudServerIntroTag2') }}</span>
          <span class="hero-tag">{{ $t('cloudServerIntroTag3') }}</span>
        </div>

        <p class="hero-desc">{{ $t('cloudServerIntroDescription') }}</p>

        <div class="hero-features">
          <div class="hero-feature">
            <Icon name="mdi:clock-fast" class="text-primary-500" />
            <span>{{ $t('cloudServerIntroFeature1Text') }}</span>
          </div>
          <div class="hero-feature">
            <Icon name="mdi:shield-check-outline" class="text-primary-500" />
            <span>{{ $t('cloudServerIntroFeature2Text') }}</span>
          </div>
          <div class="hero-feature">
            <Icon name="mdi:headset" class="text-primary-500" />
            <span>{{ $t('cloudServerIntroFeature3Text') }}</span>
          </div>
        </div>

        <div v-if="ecsSwitchOn || packageEcsSwitchOn" class="hero-buttons">
          <NuxtLink
            v-if="ecsSwitchOn"
            :to="localePath('/products/cloud-server-buy')"
            class="hero-btn hero-btn--primary"
          >
            {{ $t('cloudServerBuyElastic') }}
          </NuxtLink>

          <NuxtLink
            v-if="packageEcsSwitchOn"
            :to="localePath('/products/cloud-server-buy-package')"
            class="hero-btn hero-btn--secondary"
          >
            {{ $t('cloudServerBuyPackage') }}
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue';

const localePath = useLocalePath();
// 系统配置：弹性云服务器 / 套餐云主机 按钮显隐，1 开启 0 关闭
const ecsSwitchOn = computed(() => String(useSysBaseConfig('ECS_SWITCH') ?? '1') === '1');
const packageEcsSwitchOn = computed(() => String(useSysBaseConfig('PACKAGE_ECS_SWITCH') ?? '1') === '1');
// 静态数据，图标等保持不变
const cloudServerIntro = ref({
  features: [
    { icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Cloudflare-Dark.svg' },
    { icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Firebase-Dark.svg' },
    { icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Azure-Dark.svg' },
  ],
  dataCenterIcon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Cloudflare-Dark.svg',
  cloudIcon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Azure-Dark.svg',
});
</script>

<style lang="scss" scoped>
.hero-section {
  position: relative;
  overflow: hidden;
  min-height: 520px;
  background: #f8fafc;
}

.hero-bg {
  position: absolute;
  inset: 0;
  background-image: url('/products/cloud-hero-bg.jpg');
  background-repeat: no-repeat;
  background-position: right center;
  background-size: cover;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(248, 250, 252, 0.98) 0%,
    rgba(248, 250, 252, 0.94) 26%,
    rgba(248, 250, 252, 0.84) 46%,
    rgba(248, 250, 252, 0.38) 68%,
    rgba(248, 250, 252, 0.06) 100%
  );
}

.hero-content {
  position: relative;
  z-index: 1;
  max-width: 1280px;
  margin: 0 auto;
  min-height: 520px;
  padding: 64px 16px;
  display: flex;
  align-items: center;
}

.hero-copy {
  max-width: 560px;
}

.title-label {
  display: inline-flex;
  color: #6b7280;
  font-size: 13px;
  font-weight: 600;
}

.hero-title {
  margin-top: 10px;
  color: #111827;
  font-size: clamp(36px, 5vw, 58px);
  line-height: 1.15;
  font-weight: 700;
}

.hero-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 18px;
}

.hero-tag {
  display: inline-flex;
  align-items: center;
  padding: 6px 12px;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.82);
  border: 1px solid #e5e7eb;
  color: #4b5563;
  font-size: 12px;
}

.hero-desc {
  margin-top: 22px;
  color: #4b5563;
  font-size: 15px;
  line-height: 1.9;
}

.hero-features {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 24px;
}

.hero-feature {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 14px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.88);
  border: 1px solid #e5e7eb;
  color: #4b5563;
  font-size: 13px;
}

.hero-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 28px;
}

.hero-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 140px;
  height: 44px;
  padding: 0 22px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.2s ease;
}

.hero-btn--primary {
  background: var(--el-color-primary);
  color: #fff;
}

.hero-btn--secondary {
  background: #fff;
  border: 1px solid #cbd5e1;
  color: var(--el-color-primary);
}

.hero-btn:hover {
  transform: translateY(-1px);
}

@media (max-width: 768px) {
  .hero-section,
  .hero-content {
    min-height: auto;
  }

  .hero-bg {
    background-position: 68% center;
  }

  .hero-overlay {
    background: linear-gradient(
      180deg,
      rgba(248, 250, 252, 0.96) 0%,
      rgba(248, 250, 252, 0.88) 42%,
      rgba(248, 250, 252, 0.6) 100%
    );
  }

  .hero-content {
    padding: 36px 16px 44px;
  }

  .hero-buttons {
    width: 100%;
  }

  .hero-btn {
    flex: 1;
    min-width: 0;
  }
}
</style>
