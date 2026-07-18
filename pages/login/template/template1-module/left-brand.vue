<template>
  <div
    class="brand-section hidden lg:flex flex-[0.6] relative min-h-[420px] flex-col items-center justify-center px-6 xl:px-10"
    data-aos="fade"
    data-aos-duration="600"
  >
    <div class="brand-panel">
      <div class="relative z-10">
        <div class="brand-kicker">CLOUD SERVICE PLATFORM</div>
        <h2 class="brand-title">稳定可靠的云基础设施</h2>
        <p class="brand-desc">
          <span class="brand-name-shine">{{ useSysBaseConfig('RUNXIN_SYS_NAME') || '润信云' }}</span>
          聚合多元云计算产品与数字化基础设施能力，助力企业快速构建稳定、安全、弹性的业务平台。
        </p>
      </div>

      <div class="brand-visual">
        <div class="brand-visual__glow"></div>
        <img
          v-if="!imgError"
          src="/login-bg/left_login_2.png"
          alt=""
          class="brand-illustration"
          @error="imgError = true"
        />
        <div v-else class="brand-placeholder">
          <span>云服务平台</span>
        </div>
      </div>

      <div class="brand-features">
        <div class="feature-card">
          <Icon name="mdi:shield-check-outline" class="feature-icon" />
          <span>安全稳定</span>
        </div>
        <div class="feature-card">
          <Icon name="mdi:server-network" class="feature-icon" />
          <span>资源统一</span>
        </div>
        <div class="feature-card">
          <Icon name="mdi:headset" class="feature-icon" />
          <span>售后支持</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
// 左侧区域：展示系统名称；图片加载失败时显示占位
const imgError = ref(false);
</script>

<style lang="scss" scoped>
.brand-section {
  animation: fadeIn 0.6s ease-out forwards;
}

.brand-panel {
  position: relative;
  width: 100%;
  max-width: 520px;
  overflow: hidden;
  border: 1px solid rgba(191, 219, 254, 0.7);
  border-radius: 28px;
  padding: 34px;
  background:
    linear-gradient(145deg, rgba(255, 255, 255, 0.82), rgba(239, 246, 255, 0.56)),
    radial-gradient(circle at 82% 18%, rgba(41, 129, 255, 0.18), transparent 34%);
  box-shadow: 0 24px 60px rgba(37, 99, 235, 0.12);
  backdrop-filter: blur(14px);
}

.brand-panel::before {
  content: '';
  position: absolute;
  top: -80px;
  right: -70px;
  width: 220px;
  height: 220px;
  border-radius: 999px;
  background: rgba(41, 129, 255, 0.14);
}

.brand-kicker {
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 0 12px;
  border: 1px solid rgba(41, 129, 255, 0.22);
  border-radius: 999px;
  background: rgba(41, 129, 255, 0.08);
  color: #1d4ed8;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
}

.brand-title {
  margin-top: 18px;
  color: #0f172a;
  font-size: 32px;
  line-height: 1.25;
  font-weight: 700;
}

.brand-desc {
  margin-top: 12px;
  max-width: 430px;
  color: #64748b;
  font-size: 15px;
  line-height: 1.8;
}

.brand-name-shine {
  display: inline-block;
  margin-right: 4px;
  background: linear-gradient(90deg, #1d4ed8 0%, #38bdf8 34%, #2563eb 68%, #1d4ed8 100%);
  background-size: 220% auto;
  color: transparent;
  font-weight: 700;
  -webkit-background-clip: text;
  background-clip: text;
  animation: brandShine 2.8s linear infinite;
}

.brand-visual {
  position: relative;
  margin-top: 28px;
  min-height: 220px;
  overflow: hidden;
  border: 1px solid rgba(219, 234, 254, 0.86);
  border-radius: 24px;
  background:
    linear-gradient(rgba(59, 130, 246, 0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(59, 130, 246, 0.08) 1px, transparent 1px),
    linear-gradient(150deg, rgba(255, 255, 255, 0.92), rgba(226, 238, 255, 0.62));
  background-size: 28px 28px, 28px 28px, auto;
}

.brand-visual__glow {
  position: absolute;
  left: 50%;
  bottom: 18px;
  width: 260px;
  height: 90px;
  transform: translateX(-50%);
  border-radius: 999px;
  background: rgba(41, 129, 255, 0.16);
  filter: blur(26px);
}

.brand-illustration {
  position: relative;
  z-index: 1;
  display: block;
  width: min(76%, 330px);
  height: 220px;
  margin: 0 auto;
  object-fit: contain;
  object-position: center bottom;
}

.brand-placeholder {
  position: relative;
  z-index: 1;
  display: flex;
  height: 220px;
  align-items: center;
  justify-content: center;
  color: #94a3b8;
  font-size: 14px;
}

.brand-features {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-top: 16px;
}

.feature-card {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 44px;
  border: 1px solid rgba(219, 234, 254, 0.9);
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.72);
  color: #475569;
  font-size: 13px;
  font-weight: 500;
}

.feature-icon {
  width: 17px;
  height: 17px;
  color: #2981ff;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes brandShine {
  to {
    background-position: 220% center;
  }
}
</style>
