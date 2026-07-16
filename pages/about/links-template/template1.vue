<template>
  <Header />

  <div class="body pt-[60px] xl:pt-[67.8px]">
    <AppBanner title="friendLinks.title" des="introx.companyValues" compact />

    <main class="links-content mx-auto max-w-[1200px] space-y-6 px-4 py-8 md:px-8 md:py-14">
      <section class="intro-card">
        <span class="intro-icon"><Icon name="mdi:link-variant" /></span>
        <div>
          <span>LINK PARTNERS</span>
          <h2>{{ $t('friendLinks.title') }}</h2>
          <p>{{ $t('friendLinks.requirements', { sysName: siteName }) }}</p>
        </div>
      </section>

      <section class="step-card">
        <div class="step-heading">
          <span>01</span>
          <div>
            <h3>{{ $t('friendLinks.step1', { sysName: siteName }) }}</h3>
            <p>{{ $t('friendLinks.requirements', { sysName: siteName }) }}</p>
          </div>
        </div>

        <div class="link-examples">
          <article class="example-card">
            <div class="example-heading">
              <span class="example-icon"><Icon name="mdi:code-tags" /></span>
              <div>
                <h4>{{ $t('friendLinks.textLinkCode') }}</h4>
                <div class="inline-preview">
                  <span>{{ $t('friendLinks.previewText') }}</span>
                  <el-link
                    type="primary"
                    :underline="false"
                    target="_blank"
                    :href="homeUrl"
                  >
                    {{ siteName }}
                  </el-link>
                </div>
              </div>
            </div>
            <pre class="code-preview">{{ code }}</pre>
            <div class="example-footer">
              <el-button :type="copied ? 'success' : 'primary'" @click="copy()">
                <Icon :name="copied ? 'mdi:check-circle' : 'mdi:content-copy'" />
                {{ copied ? $t('friendLinks.copySuccess') : $t('friendLinks.copyCode') }}
              </el-button>
            </div>
          </article>

          <article class="example-card">
            <div class="example-heading">
              <span class="example-icon"><Icon name="mdi:image-outline" /></span>
              <div>
                <h4>{{ $t('friendLinks.logoLinkCode') }}</h4>
                <div class="inline-preview">
                  <span>{{ $t('friendLinks.previewLogo') }}</span>
                  <div class="logo-preview">
                    <el-image fit="contain" :src="useSysBaseConfig('RUNXIN_SYS_LOGO')" alt="logo">
                      <template #error>
                        <el-skeleton variant="image" class="h-10 w-28" :rows="0" animated />
                      </template>
                    </el-image>
                  </div>
                </div>
              </div>
            </div>
            <pre class="code-preview">{{ logo }}</pre>
            <div class="example-footer">
              <el-button :type="copied2 ? 'success' : 'primary'" @click="copy2()">
                <Icon :name="copied2 ? 'mdi:check-circle' : 'mdi:content-copy'" />
                {{ copied2 ? $t('friendLinks.copySuccess') : $t('friendLinks.copyCode') }}
              </el-button>
            </div>
          </article>
        </div>
      </section>

      <div class="grid gap-6 md:grid-cols-2">
        <section class="step-card compact-step">
          <div class="step-heading">
            <span>02</span>
            <div>
              <h3>{{ $t('friendLinks.step2') }}</h3>
              <p>
                {{ $t('friendLinks.sendEmail') }}
                <strong>{{ useSysBaseConfig('RUNXIN_EMAIL') }}</strong>
              </p>
            </div>
          </div>
        </section>

        <section class="step-card compact-step">
          <div class="step-heading">
            <span>03</span>
            <div>
              <h3>{{ siteName }}{{ $t('friendLinks.reviewReply') }}</h3>
              <p>{{ $t('friendLinks.reviewNotice') }}</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  </div>
  <!-- footer -->
  <Footer />
</template>

<style lang="scss" scoped>
.links-content {
  color: #334155;
}

.intro-card,
.step-card {
  position: relative;
  overflow: hidden;
  border: 1px solid #dfe6ef;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 8px 24px rgb(15 23 42 / 4%);
}

.intro-card::before,
.step-card::before {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--el-color-primary), rgb(226 232 240 / 0%));
  content: '';
}

.intro-card {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 28px 30px;
  background:
    linear-gradient(90deg, color-mix(in srgb, var(--el-color-primary) 5%, white), transparent 58%),
    #fff;
}

.intro-icon {
  display: inline-flex;
  width: 54px;
  height: 54px;
  flex: none;
  align-items: center;
  justify-content: center;
  border: 1px solid color-mix(in srgb, var(--el-color-primary) 16%, #dfe6ef);
  border-radius: 8px;
  background: color-mix(in srgb, var(--el-color-primary) 5%, white);
  color: var(--el-color-primary);
  font-size: 28px;
}

.intro-card > div > span {
  color: var(--el-color-primary);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.8px;
}

.intro-card h2 {
  margin-top: 4px;
  color: #172033;
  font-size: 21px;
  font-weight: 650;
}

.intro-card p,
.step-heading p {
  margin-top: 6px;
  color: #64748b;
  font-size: 13px;
  line-height: 1.75;
}

.step-card {
  padding: 26px;
}

.step-heading {
  display: flex;
  align-items: flex-start;
  gap: 15px;
}

.step-heading > span {
  display: inline-flex;
  width: 42px;
  height: 42px;
  flex: none;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background: var(--el-color-primary);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  box-shadow: 0 8px 18px color-mix(in srgb, var(--el-color-primary) 22%, transparent);
}

.step-heading h3 {
  color: #172033;
  font-size: 17px;
  font-weight: 650;
}

.step-heading strong {
  color: var(--el-color-primary);
  font-weight: 650;
}

.link-examples {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
  margin-top: 24px;
}

.example-card {
  min-width: 0;
  border: 1px solid #dfe6ef;
  border-radius: 8px;
  background: #fff;
  padding: 20px;
  box-shadow: 0 1px 2px rgb(15 23 42 / 3%);
}

.example-heading {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.example-icon {
  display: inline-flex;
  width: 40px;
  height: 40px;
  flex: none;
  align-items: center;
  justify-content: center;
  border: 1px solid color-mix(in srgb, var(--el-color-primary) 16%, #dfe6ef);
  border-radius: 8px;
  background: color-mix(in srgb, var(--el-color-primary) 5%, white);
  color: var(--el-color-primary);
  font-size: 21px;
}

.example-heading h4 {
  color: #263247;
  font-size: 14px;
  font-weight: 650;
}

.example-heading p {
  margin-top: 3px;
  color: #94a3b8;
  font-size: 11px;
}

.inline-preview {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-top: 6px;
}

.inline-preview > span {
  color: #94a3b8;
  font-size: 11px;
}

.code-preview {
  width: 100%;
  height: 88px;
  overflow: auto;
  border: 1px solid #e5eaf2;
  border-radius: 6px;
  background: #f8fafc;
  padding: 14px 16px;
  color: #334155;
  font-family: Consolas, Monaco, 'Courier New', monospace;
  font-size: 12px;
  line-height: 1.65;
  white-space: pre;
  word-break: normal;
}

.example-footer {
  display: flex;
  min-height: 48px;
  align-items: center;
  justify-content: flex-start;
  gap: 16px;
  margin-top: 14px;
}

.logo-preview {
  display: flex;
  width: 120px;
  min-width: 120px;
  height: 40px;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border: 1px solid #e8edf5;
  border-radius: 6px;
  background: #fff;
  padding: 6px 10px;
}

.logo-preview :deep(.el-image) {
  max-width: 108px;
  height: 32px;
}

.compact-step {
  min-height: 126px;
}

@media (max-width: 768px) {
  .intro-card,
  .step-card {
    padding: 20px 16px;
  }

  .link-examples {
    grid-template-columns: 1fr;
  }

  .example-footer {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>

<script lang="ts" setup>
import { computed, watch } from 'vue';
import { useClipboard } from '@vueuse/core';

// 系统配置：网站名称（用于文字链接预览、复制代码等，不写死）
const siteName = computed(() => useSysBaseConfig('RUNXIN_SYS_NAME') || '');
const homeUrl = computed(() => useSysBaseConfig('RUNXIN_SYS_HOME_URL') || '');

const code = computed(() => {
  return `<a target="_blank" href="${homeUrl.value}">${siteName.value}</a>`;
});
const logo = computed(() => {
  return `<a target="_blank" href="${homeUrl.value}"><img src="${useSysBaseConfig('RUNXIN_SYS_LOGO')}" alt=""></a>`;
});
const source = computed(() => {
  return `<a target="_blank" href="${homeUrl.value}">${siteName.value}</a>`;
});
const source2 = computed(() => {
  return `<a target="_blank" href="${homeUrl.value}"><img src="${useSysBaseConfig('RUNXIN_SYS_LOGO')}" alt=""></a>`;
});
const { copy, copied, isSupported } = useClipboard({ source });
const {
  copy: copy2,
  copied: copied2,
  isSupported: isSupported2,
} = useClipboard({ source: source2 });

watch(
  () => copied.value,
  () => {
    if (isSupported.value) {
      if (copied.value) {
        window.$message?.success('复制成功');
      }
    } else {
      window.$message?.warning('对不起,您当前设备不支持复制');
    }
  }
);
watch(
  () => copied2.value,
  () => {
    if (isSupported2.value) {
      if (copied2.value) {
        window.$message?.success('复制成功');
      }
    } else {
      window.$message?.warning('对不起,您当前设备不支持复制');
    }
  }
);
</script>
