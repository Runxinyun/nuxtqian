<template>
  <Header />
  <div class="body pt-[60px] xl:pt-[67.8px]">
    <AppBanner title="aboutx.companyProfile" des="introx.companyValues" compact />

    <main class="about-content mx-auto max-w-[1600px] space-y-6 px-4 py-8 md:px-8 md:py-14">
      <section class="content-card profile-card">
        <div class="section-heading">
          <span class="heading-icon">
            <Icon name="mdi:office-building-outline" />
          </span>
          <div>
            <h2>{{ $t('aboutx.companyProfile') }}</h2>
            <p>{{ siteName }}</p>
          </div>
        </div>
        <div class="prose-content grid gap-5 md:grid-cols-2">
          <p class="md:col-span-2">
            {{ $t('aboutx.companyDescription1', { sysName: siteName, companyName }) }}
          </p>
          <p>
            {{ $t('aboutx.companyDescription2', { companyName }) }}
            {{ $t('aboutx.companyDescription3', { companyName }) }}
          </p>
          <p>
            {{ $t('aboutx.companyDescription4', { companyName }) }}
            {{ $t('aboutx.companyDescription5', { companyName }) }}
          </p>
        </div>
      </section>

      <div class="grid items-start gap-6 lg:grid-cols-2">
        <section class="content-card">
          <div class="section-heading">
            <span class="heading-icon"><Icon name="mdi:scale-balance" /></span>
            <div>
              <h2>{{ $t('aboutx.legalStatement') }}</h2>
              <p>{{ homeUrl }}</p>
            </div>
          </div>
          <div class="prose-content space-y-3">
            <p>{{ $t('aboutx.legalNotice1', { sysName: siteName, homeUrl }) }}</p>
            <p>
              {{ $t('aboutx.legalNotice2', { homeUrl }) }}
              {{ $t('aboutx.legalNotice3', { homeUrl, companyName, sysName: siteName }) }}
            </p>
            <p>
              {{ $t('aboutx.legalNotice4', { homeUrl }) }}
              {{ $t('aboutx.legalNotice5', { sysName: siteName }) }}
              {{ $t('aboutx.legalNotice6', { sysName: siteName }) }}
              {{ $t('aboutx.legalNotice7', { sysName: siteName }) }}
            </p>
          </div>
        </section>

        <section class="content-card">
          <div class="section-heading">
            <span class="heading-icon"><Icon name="mdi:shield-key-outline" /></span>
            <div>
              <h2>{{ $t('aboutx.intellectualProperty') }}</h2>
              <p>{{ siteName }}</p>
            </div>
          </div>
          <div class="prose-content space-y-3">
            <p>{{ $t('aboutx.ipNotice1', { sysName: siteName, homeUrl }) }}</p>
            <p>{{ $t('aboutx.ipNotice2', { homeUrl }) }}</p>
            <p>
              {{ $t('aboutx.ipNotice3', { sysName: siteName }) }}
              {{ $t('aboutx.ipNotice4', { sysName: siteName }) }}
              {{ $t('aboutx.ipNotice5', { sysName: siteName }) }}
            </p>
          </div>
        </section>
      </div>

      <section class="content-card">
        <div class="section-heading">
          <span class="heading-icon"><Icon name="mdi:lock-outline" /></span>
          <div>
            <h2>{{ $t('aboutx.privacyPolicy') }}</h2>
            <p>{{ $t('aboutx.privacyPolicyTitle', { sysName: siteName }) }}</p>
          </div>
        </div>
        <p class="privacy-intro">
          {{ $t('aboutx.privacyPolicyIntro', { sysName: siteName, homeUrl }) }}
        </p>

        <div class="privacy-grid">
          <article class="privacy-item">
            <span>01</span>
            <h3>{{ $t('aboutx.scope') }}</h3>
            <p>{{ $t('aboutx.scope1', { sysName: siteName }) }}</p>
            <p>{{ $t('aboutx.scope2', { homeUrl }) }}</p>
            <p>{{ $t('aboutx.scope3', { sysName: siteName }) }}</p>
            <p>{{ $t('aboutx.scopeExclusions') }}</p>
          </article>
          <article class="privacy-item">
            <span>02</span>
            <h3>{{ $t('aboutx.useOfInformation') }}</h3>
            <p>{{ $t('aboutx.use1', { sysName: siteName }) }}</p>
            <p>{{ $t('aboutx.use2', { homeUrl, sysName: siteName }) }}</p>
            <p>{{ $t('aboutx.use3', { sysName: siteName }) }}</p>
          </article>
          <article class="privacy-item">
            <span>03</span>
            <h3>{{ $t('aboutx.disclosureOfInformation') }}</h3>
            <p>{{ $t('aboutx.disclosure') }}</p>
          </article>
          <article class="privacy-item">
            <span>04</span>
            <h3>{{ $t('aboutx.storageAndTransfer') }}</h3>
            <p>{{ $t('aboutx.storage', { sysName: siteName }) }}</p>
          </article>
          <article class="privacy-item">
            <span>05</span>
            <h3>{{ $t('aboutx.cookieUsage') }}</h3>
            <p>{{ $t('aboutx.cookie1', { sysName: siteName, homeUrl }) }}</p>
            <p>{{ $t('aboutx.cookie2', { homeUrl }) }}</p>
            <p>{{ $t('aboutx.cookie3', { sysName: siteName }) }}</p>
          </article>
          <article class="privacy-item">
            <span>06</span>
            <h3>{{ $t('aboutx.informationSecurity') }}</h3>
            <p>{{ $t('aboutx.security1', { sysName: siteName }) }}</p>
            <p>{{ $t('aboutx.security2', { homeUrl, sysName: siteName }) }}</p>
          </article>
          <article class="privacy-item">
            <span>07</span>
            <h3>{{ $t('aboutx.minorNotice') }}</h3>
            <p>{{ $t('aboutx.minor', { homeUrl, sysName: siteName }) }}</p>
          </article>
        </div>
      </section>
    </main>

    <!-- footer -->
    <Footer />
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';

const siteName = computed(() => useSysBaseConfig('RUNXIN_SYS_NAME') || '');
const companyName = computed(() => useSysBaseConfig('RUNXIN_COMPANY_NAME') || '暂无数据');
const homeUrl = computed(() =>
  (useSysBaseConfig('RUNXIN_SYS_HOME_URL') || '').replace(/^https?:\/\//, '')
);
</script>

<style lang="scss" scoped>
.about-content {
  color: #334155;
}

.content-card {
  border: 1px solid #e8edf5;
  border-radius: 16px;
  background: #fff;
  padding: 28px;
  box-shadow: 0 8px 30px rgb(15 23 42 / 4%);
  transition:
    border-color 0.25s ease,
    box-shadow 0.25s ease,
    transform 0.25s ease;
}

.content-card:hover {
  border-color: color-mix(in srgb, var(--el-color-primary) 22%, #e8edf5);
  box-shadow: 0 14px 38px rgb(15 23 42 / 7%);
  transform: translateY(-2px);
}

.profile-card {
  background:
    radial-gradient(circle at 95% 0, color-mix(in srgb, var(--el-color-primary) 8%, transparent), transparent 30%),
    #fff;
}

.section-heading {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 1px solid #edf1f6;
}

.heading-icon {
  display: inline-flex;
  width: 44px;
  height: 44px;
  flex: none;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  background: color-mix(in srgb, var(--el-color-primary) 10%, white);
  color: var(--el-color-primary);
  font-size: 23px;
}

.section-heading h2 {
  color: #172033;
  font-size: 19px;
  font-weight: 650;
  line-height: 1.35;
}

.section-heading p {
  margin-top: 4px;
  color: #94a3b8;
  font-size: 12px;
}

.prose-content,
.privacy-intro {
  color: #64748b;
  font-size: 14px;
  line-height: 1.95;
}

.prose-content p {
  padding: 14px 16px;
  border-radius: 10px;
  background: #f8fafc;
}

.privacy-intro {
  margin-bottom: 22px;
  padding: 14px 16px;
  border-left: 3px solid var(--el-color-primary);
  border-radius: 0 8px 8px 0;
  background: color-mix(in srgb, var(--el-color-primary) 4%, white);
}

.privacy-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.privacy-item {
  position: relative;
  min-height: 150px;
  overflow: hidden;
  border: 1px solid #edf1f6;
  border-radius: 12px;
  background: #fbfcfe;
  padding: 18px;
}

.privacy-item > span {
  position: absolute;
  top: 10px;
  right: 14px;
  color: color-mix(in srgb, var(--el-color-primary) 12%, white);
  font-size: 34px;
  font-weight: 700;
  line-height: 1;
}

.privacy-item h3 {
  position: relative;
  margin-bottom: 12px;
  padding-right: 38px;
  color: var(--el-color-primary);
  font-size: 14px;
  font-weight: 650;
}

.privacy-item p {
  position: relative;
  margin-top: 5px;
  color: #64748b;
  font-size: 12px;
  line-height: 1.75;
}

@media (max-width: 1024px) {
  .privacy-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .content-card {
    padding: 20px 16px;
  }

  .privacy-grid {
    grid-template-columns: 1fr;
  }
}
</style>
