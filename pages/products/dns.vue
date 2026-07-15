<template>
  <Header />
  <div class="dns-page body pt-[60px] xl:pt-[67.8px]">
    <section class="dns-hero">
      <div class="dns-hero__image" />
      <div class="dns-hero__overlay" />
      <div class="dns-hero__content">
        <div class="dns-hero__copy">
          <h1>{{ productName }}</h1>
          <p>{{ productDesc }}</p>
          <div class="dns-hero__tags">
            <span>秒级生效</span>
            <span>智能调度</span>
            <span>安全防护</span>
            <span>稳定解析</span>
          </div>
          <div class="dns-hero__actions">
            <NuxtLink :to="localePath('/products/dns-buy')" class="dns-btn dns-btn--primary">
              立即购买
            </NuxtLink>
            <NuxtLink :to="localePath('/services/support')" class="dns-btn dns-btn--ghost">
              咨询客服
            </NuxtLink>
          </div>
        </div>

      </div>
    </section>

    <section class="dns-section dns-section--light">
      <div class="dns-container">
        <div class="dns-section__header">
          <h2>让域名访问更快、更稳、更安全</h2>
          <p>面向网站、业务系统、API 服务和企业多地域部署场景，提供稳定可靠的 DNS 解析能力。</p>
        </div>

        <div class="dns-feature-grid">
          <article v-for="item in features" :key="item.title" class="dns-feature-card">
            <div class="dns-card-icon">
              <Icon :name="item.icon" />
            </div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
          </article>
        </div>
      </div>
    </section>

    <section id="dns-plans" class="dns-section">
      <div class="dns-container">
        <div class="dns-section__header">
          <h2>按业务阶段选择合适解析方案</h2>
          <p>套餐展示用于购买介绍，实际价格与可售规格以后端配置为准。</p>
        </div>

        <div class="dns-plan-grid">
          <article v-for="plan in plans" :key="plan.name" class="dns-plan-card" :class="{ 'is-hot': plan.hot }">
            <div v-if="plan.hot" class="dns-plan-badge">推荐</div>
            <h3>{{ plan.name }}</h3>
            <p>{{ plan.desc }}</p>
            <ul>
              <li v-for="item in plan.items" :key="item">
                <Icon name="mdi:check-circle" />
                <span>{{ item }}</span>
              </li>
            </ul>
            <NuxtLink :to="localePath('/products/dns-buy')" class="dns-plan-btn">立即购买</NuxtLink>
          </article>
        </div>
      </div>
    </section>

    <section class="dns-section dns-section--light">
      <div class="dns-container">
        <div class="dns-scenario">
          <div class="dns-scenario__copy">
            <h2>适合多种业务解析场景</h2>
            <p>
              从官网、应用服务到跨地域业务分发，云解析 DNS 帮助您降低访问故障风险，
              提升用户访问体验，并为后续安全策略和业务扩展打好基础。
            </p>
          </div>
          <div class="dns-scenario__grid">
            <div v-for="scene in scenarios" :key="scene.title" class="dns-scenario-card">
              <Icon :name="scene.icon" />
              <div>
                <h3>{{ scene.title }}</h3>
                <p>{{ scene.desc }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="dns-process" class="dns-section">
      <div class="dns-container">
        <div class="dns-section__header">
          <h2>购买与接入流程</h2>
          <p>开通后按引导添加域名、配置解析记录，即可完成业务接入。</p>
        </div>
        <div class="dns-process-grid">
          <div v-for="(step, index) in processSteps" :key="step.title" class="dns-process-card">
            <strong>{{ String(index + 1).padStart(2, '0') }}</strong>
            <h3>{{ step.title }}</h3>
            <p>{{ step.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="dns-cta">
      <div class="dns-container dns-cta__inner">
        <div>
          <h2>立即启用稳定智能的云解析 DNS</h2>
          <p>进入购买页选择套餐、域名配额和购买周期，系统将实时计算订单价格。</p>
        </div>
        <NuxtLink :to="localePath('/products/dns-buy')" class="dns-btn dns-btn--primary">立即购买</NuxtLink>
      </div>
    </section>

    <Footer />
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';

const localePath = useLocalePath();
const siteName = computed(() => useSysBaseConfig('RUNXIN_SYS_NAME') || '');
const productName = computed(() => useSysBaseConfig('DNS_PRODUCT_NAME') || '云解析DNS');
const productDesc = computed(
  () => useSysBaseConfig('DNS_PRODUCT_DESC') || '提供稳定智能的域名解析服务，支持快速生效、多线路调度、健康检测与安全防护。',
);

const features = [
  {
    icon: 'mdi:timer-sand-complete',
    title: '解析快速生效',
    desc: '支持常用记录类型快速配置，解析变更高效下发，缩短业务切换等待时间。',
  },
  {
    icon: 'mdi:routes',
    title: '智能线路调度',
    desc: '根据访问来源和业务策略进行线路分配，提升不同地域用户的访问体验。',
  },
  {
    icon: 'mdi:shield-check-outline',
    title: '稳定安全防护',
    desc: '降低解析异常、劫持和恶意请求风险，为核心业务入口提供可靠保护。',
  },
  {
    icon: 'mdi:chart-timeline-variant',
    title: '可视化管理',
    desc: '解析记录集中管理，便于团队快速维护域名、记录值、TTL 与业务变更。',
  },
];

const plans = [
  {
    name: '基础版',
    desc: '适合个人站点、展示型官网和轻量业务。',
    items: ['基础解析记录管理', '常用记录类型支持', '标准解析稳定性'],
  },
  {
    name: '标准版',
    desc: '适合企业官网、业务系统和多域名管理。',
    hot: true,
    items: ['智能线路解析', '更高解析稳定性', '业务迁移快速切换'],
  },
  {
    name: '企业版',
    desc: '适合核心业务、高并发入口和多地域架构。',
    items: ['高级安全防护', '专属技术支持', '复杂业务解析策略'],
  },
];

const scenarios = [
  {
    icon: 'mdi:web',
    title: '官网与品牌站',
    desc: '保障用户访问入口稳定，支持主站、移动站、活动页等多记录管理。',
  },
  {
    icon: 'mdi:api',
    title: 'API 与应用服务',
    desc: '用于接口域名、应用网关、负载均衡入口等业务解析场景。',
  },
  {
    icon: 'mdi:earth',
    title: '多地域业务',
    desc: '结合线路策略优化不同地区访问路径，让业务访问更顺畅。',
  },
  {
    icon: 'mdi:backup-restore',
    title: '容灾与迁移',
    desc: '业务迁移、故障切换时快速调整解析记录，降低停机影响。',
  },
];

const processSteps = [
  {
    title: '选择方案',
    desc: '根据域名数量、业务访问量和安全需求选择合适的解析方案。',
  },
  {
    title: '添加域名',
    desc: '开通后在控制台添加需要托管解析的域名，并完成基础配置。',
  },
  {
    title: '配置记录',
    desc: '按业务需要添加 A、CNAME、MX、TXT 等解析记录。',
  },
  {
    title: '接入生效',
    desc: '完成 DNS 服务器或解析记录调整后，等待解析生效并验证访问。',
  },
];

useHead({
  title: `${siteName.value ? `${siteName.value}-` : ''}${productName.value}`,
  meta: [
    {
      name: 'description',
      content: productDesc.value,
    },
    {
      name: 'keywords',
      content: `${productName.value},云解析DNS,DNS解析,域名解析,智能解析,DNS购买`,
    },
  ],
});
</script>

<style lang="scss" scoped>
.dns-page {
  background: #f8fafc;
  color: #111827;
}

.dns-container {
  width: min(1280px, calc(100% - 32px));
  margin: 0 auto;
}

.dns-hero {
  position: relative;
  overflow: hidden;
  min-height: 520px;
  background: #f8fafc;
}

.dns-hero__image {
  position: absolute;
  inset: 0;
  background-image: url('/products/cloud-hero-bg.jpg');
  background-repeat: no-repeat;
  background-position: right center;
  background-size: cover;
}

.dns-hero__overlay {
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

.dns-hero__content {
  position: relative;
  z-index: 1;
  min-height: 520px;
  max-width: 1280px;
  margin: 0 auto;
  padding: 64px 16px;
  display: flex;
  align-items: center;
}

.dns-eyebrow,
.dns-section__header span,
.dns-scenario__copy span,
.dns-cta span {
  display: inline-flex;
  color: var(--el-color-primary);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.dns-hero__copy h1 {
  margin-top: 12px;
  font-size: clamp(36px, 5vw, 58px);
  line-height: 1.15;
  font-weight: 700;
  color: #0f172a;
}

.dns-hero__copy p {
  margin-top: 20px;
  max-width: 560px;
  color: #475569;
  font-size: 15px;
  line-height: 1.9;
}

.dns-hero__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 24px;
}

.dns-hero__tags span {
  padding: 7px 13px;
  border: 1px solid rgba(59, 130, 246, 0.16);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.78);
  color: #334155;
  font-size: 13px;
}

.dns-hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 32px;
}

.dns-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 132px;
  height: 44px;
  padding: 0 22px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 700;
  transition: all 0.2s ease;
}

.dns-btn--primary {
  border: 0;
  background: var(--el-color-primary);
  color: #fff;
  box-shadow: 0 14px 26px rgba(37, 99, 235, 0.18);
}

.dns-btn--ghost {
  border: 1px solid #cbd5e1;
  background: rgba(255, 255, 255, 0.86);
  color: var(--el-color-primary);
}

.dns-btn:hover,
.dns-plan-btn:hover {
  transform: translateY(-1px);
}

.dns-section {
  padding: 76px 0;
  background: #fff;
}

.dns-section--light {
  background: #f8fafc;
}

.dns-section__header {
  max-width: 700px;
  margin: 0 auto 34px;
  text-align: center;
}

.dns-section__header h2,
.dns-scenario__copy h2,
.dns-cta h2 {
  margin-top: 10px;
  color: #0f172a;
  font-size: clamp(26px, 4vw, 36px);
  line-height: 1.25;
  font-weight: 800;
}

.dns-section__header p,
.dns-scenario__copy p,
.dns-cta p {
  margin-top: 12px;
  color: #64748b;
  font-size: 15px;
  line-height: 1.8;
}

.dns-feature-grid,
.dns-plan-grid,
.dns-process-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
}

.dns-feature-card,
.dns-plan-card,
.dns-process-card,
.dns-scenario-card {
  border: 1px solid #e5eaf2;
  border-radius: 18px;
  background: #fff;
  box-shadow: 0 12px 34px rgba(15, 23, 42, 0.04);
  transition: all 0.2s ease;
}

.dns-feature-card:hover,
.dns-plan-card:hover,
.dns-process-card:hover,
.dns-scenario-card:hover {
  border-color: rgba(37, 99, 235, 0.28);
  box-shadow: 0 18px 42px rgba(15, 23, 42, 0.08);
  transform: translateY(-2px);
}

.dns-feature-card {
  padding: 26px;
}

.dns-card-icon {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: #eff6ff;
  color: var(--el-color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 26px;
}

.dns-feature-card h3,
.dns-plan-card h3,
.dns-process-card h3,
.dns-scenario-card h3 {
  margin-top: 18px;
  color: #0f172a;
  font-size: 17px;
  font-weight: 800;
}

.dns-feature-card p,
.dns-plan-card p,
.dns-process-card p,
.dns-scenario-card p {
  margin-top: 10px;
  color: #64748b;
  font-size: 13px;
  line-height: 1.8;
}

.dns-plan-grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.dns-plan-card {
  position: relative;
  padding: 28px;
}

.dns-plan-card.is-hot {
  border-color: rgba(37, 99, 235, 0.42);
  background: linear-gradient(180deg, #f8fbff, #fff);
}

.dns-plan-badge {
  position: absolute;
  top: 18px;
  right: 18px;
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--el-color-primary);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
}

.dns-plan-card ul {
  margin-top: 20px;
  display: grid;
  gap: 12px;
}

.dns-plan-card li {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #475569;
  font-size: 14px;
}

.dns-plan-card li :deep(svg) {
  color: var(--el-color-primary);
}

.dns-plan-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 40px;
  margin-top: 24px;
  border: 1px solid rgba(37, 99, 235, 0.22);
  border-radius: 8px;
  background: #eff6ff;
  color: var(--el-color-primary);
  font-size: 14px;
  font-weight: 700;
  transition: all 0.2s ease;
}

.dns-scenario {
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: 42px;
  align-items: center;
}

.dns-scenario__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.dns-scenario-card {
  display: flex;
  gap: 14px;
  padding: 20px;
}

.dns-scenario-card > :deep(svg) {
  flex: 0 0 auto;
  width: 26px;
  height: 26px;
  color: var(--el-color-primary);
}

.dns-scenario-card h3 {
  margin-top: 0;
}

.dns-process-grid {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.dns-process-card {
  padding: 24px;
}

.dns-process-card strong {
  color: rgba(37, 99, 235, 0.18);
  font-size: 34px;
  font-weight: 900;
}

.dns-cta {
  padding: 56px 0 72px;
  background: #f8fafc;
}

.dns-cta__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  border-radius: 24px;
  padding: 34px;
  background:
    radial-gradient(circle at 88% 20%, rgba(59, 130, 246, 0.2), transparent 30%),
    linear-gradient(135deg, #ffffff, #eff6ff);
  border: 1px solid #e5eaf2;
}

@media (max-width: 1024px) {
  .dns-hero__content,
  .dns-scenario {
    grid-template-columns: 1fr;
  }

  .dns-feature-grid,
  .dns-process-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .dns-hero {
    min-height: auto;
  }

  .dns-hero__image {
    background-position: 68% center;
  }

  .dns-hero__overlay {
    background: linear-gradient(
      180deg,
      rgba(248, 250, 252, 0.96) 0%,
      rgba(248, 250, 252, 0.88) 42%,
      rgba(248, 250, 252, 0.6) 100%
    );
  }

  .dns-hero__content {
    min-height: auto;
    padding: 36px 16px 44px;
  }

  .dns-section {
    padding: 52px 0;
  }

  .dns-plan-grid,
  .dns-feature-grid,
  .dns-process-grid,
  .dns-scenario__grid {
    grid-template-columns: 1fr;
  }

  .dns-cta__inner {
    align-items: flex-start;
    flex-direction: column;
    padding: 26px;
  }

  .dns-btn {
    width: 100%;
  }
}
</style>
