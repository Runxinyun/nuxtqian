<template>
  <Header />
  <div class="body pt-[60px] xl:pt-[67.8px]">
    <AppBanner title="aboutx.companyProfile" des="introx.companyValues" compact />

    <main class="about-content mx-auto max-w-[1200px] space-y-6 px-4 py-8 md:px-8 md:py-14">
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

        <div v-if="certificateImages.length > 0" class="certificate-section">
          <div class="certificate-heading">
            <h3>资质证件</h3>
            <p>点击证件图片可查看大图</p>
          </div>
          <div class="certificate-grid">
            <article
              v-for="(certificate, index) in certificateImages"
              :key="certificate.key"
              class="certificate-card"
            >
              <div class="certificate-card__title">
                <Icon :name="certificate.icon" />
                <span>{{ certificate.title }}</span>
              </div>
              <el-image
                class="certificate-card__image"
                :src="certificate.src"
                :alt="certificate.title"
                fit="contain"
                :preview-src-list="certificatePreviewList"
                :initial-index="index"
                preview-teleported
              >
                <template #error>
                  <div class="certificate-card__placeholder">
                    <Icon name="mdi:image-broken-variant" />
                    <span>证件图片加载失败</span>
                  </div>
                </template>
              </el-image>
            </article>
          </div>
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

const certificateImages = computed(() =>
  [
    {
      key: 'telecom',
      title: '电信增值业务证件',
      icon: 'mdi:certificate-outline',
      src: String(useSysBaseConfig('RUNXIN_SYS_TELECOM_VALUE_ADDED_BUSINESS_CERTIFICATE') || '').trim(),
    },
    {
      key: 'business-license',
      title: '公司营业执照证件',
      icon: 'mdi:file-certificate-outline',
      src: String(useSysBaseConfig('RUNXIN_SYS_COMPANY_BUSINESS_LICENSE_CERTIFICATE') || '').trim(),
    },
  ].filter((item) => item.src)
);

const certificatePreviewList = computed(() => certificateImages.value.map((item) => item.src));
</script>

<style lang="scss" scoped>
.about-content {
  color: #334155;
}

.content-card {
  position: relative;
  overflow: hidden;
  border: 1px solid #dfe6ef;
  border-radius: 8px;
  background: #fff;
  padding: 26px 28px;
  box-shadow: 0 8px 24px rgb(15 23 42 / 4%);
  transition:
    border-color 0.25s ease,
    box-shadow 0.25s ease;
}

.content-card::before {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--el-color-primary), rgb(226 232 240 / 0%));
  content: '';
}

.content-card:hover {
  border-color: color-mix(in srgb, var(--el-color-primary) 26%, #dfe6ef);
  box-shadow: 0 12px 30px rgb(15 23 42 / 6%);
}

.profile-card {
  background:
    linear-gradient(135deg, rgb(248 250 252 / 70%), transparent 42%),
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
  border: 1px solid color-mix(in srgb, var(--el-color-primary) 18%, #dfe6ef);
  border-radius: 8px;
  background: color-mix(in srgb, var(--el-color-primary) 6%, white);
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
  border: 1px solid #edf1f6;
  padding: 14px 16px;
  border-radius: 6px;
  background: #fbfcfe;
}

.certificate-section {
  margin-top: 24px;
  padding-top: 22px;
  border-top: 1px solid #edf1f6;
}

.certificate-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 14px;
}

.certificate-heading h3 {
  margin: 0;
  color: #172033;
  font-size: 16px;
  font-weight: 650;
}

.certificate-heading p {
  margin: 0;
  color: #94a3b8;
  font-size: 12px;
}

.certificate-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.certificate-card {
  overflow: hidden;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  background: transparent;
}

.certificate-card__title {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 11px 14px;
  border-bottom: 1px solid #eef2f7;
  background: transparent;
  color: #334155;
  font-size: 13px;
  font-weight: 600;
}

.certificate-card__title svg {
  color: var(--el-color-primary);
  font-size: 18px;
}

.certificate-card__image {
  display: flex;
  width: 100%;
  height: 176px;
  align-items: center;
  justify-content: center;
  padding: 10px 14px 16px;
  background: transparent;
  cursor: zoom-in;
}

.certificate-card__image :deep(.el-image__inner) {
  max-width: 100%;
  max-height: 150px;
  object-fit: contain;
}

.certificate-card__placeholder {
  display: flex;
  height: 100%;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: #94a3b8;
  font-size: 13px;
}

.certificate-card__placeholder svg {
  font-size: 28px;
}

.privacy-intro {
  margin-bottom: 22px;
  padding: 14px 16px;
  border-left: 3px solid var(--el-color-primary);
  border-radius: 0 6px 6px 0;
  background: #fbfcfe;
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
  border-radius: 8px;
  background: #fff;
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

  .certificate-heading {
    align-items: flex-start;
    flex-direction: column;
    gap: 4px;
  }

  .certificate-grid {
    grid-template-columns: 1fr;
  }

  .certificate-card__image {
    height: 160px;
  }

  .privacy-grid {
    grid-template-columns: 1fr;
  }
}
</style>
