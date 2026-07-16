<template>
  <Header />
  <div class="body pt-[60px] xl:pt-[67.8px]">
    <AppBanner title="contactx.contactUs" des="introx.companyValues" compact />

    <main class="contact-content mx-auto max-w-[1200px] px-4 py-8 md:px-8 md:py-14">
      <section class="contact-panel">
        <div class="panel-heading">
          <div>
            <span>CONTACT US</span>
            <h2>{{ $t('contactx.contactUs') }}</h2>
            <p>{{ $t('contactx.description') }}</p>
          </div>
          <span class="heading-decoration">
            <Icon name="mdi:message-text-fast-outline" />
          </span>
        </div>

        <div class="contact-grid">
          <article
            v-for="(item, index) in contactData"
            :key="item.title"
            class="contact-card"
            :class="{ 'address-card': index === contactData.length - 1 }"
          >
            <span class="contact-icon">
              <Icon :name="item.icon" />
            </span>
            <div class="min-w-0">
              <p class="contact-label">{{ item.title }}</p>
              <div v-if="item.values?.length" class="contact-values">
                <span v-for="value in item.values" :key="value">{{ value }}</span>
              </div>
              <p v-else class="contact-value">{{ item.text }}</p>
            </div>
            <span class="card-number">0{{ index + 1 }}</span>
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
const { t } = useI18n();

// 联系方式数据
const contactData = computed(() => {
  return [
    {
      title: t('contactx.hotline'),
      text: useSysBaseConfig('RUNXIN_SERVICE_HOTLINE').split(',')[0] || '暂无数据',
      icon: 'mdi:phone', // 电话图标
    },
    {
      title: t('contactx.onlineQQ'),
      text: '暂无数据',
      values: (useSysBaseConfig('RUNXIN_QQ_NUMBER') || '')
        .split(',')
        .map((value) => value.trim())
        .filter(Boolean),
      icon: 'mdi:chat', // 聊天图标
    },
    {
      title: t('contactx.email'),
      text: useSysBaseConfig('RUNXIN_EMAIL') || '暂无数据',
      icon: 'mdi:email', // 邮箱图标
    },
    {
      title: t('contactx.postalCode'),
      text: useSysBaseConfig('RUNXIN_ZIP_CODE') || '暂无数据',
      icon: 'mdi:map-marker', // 地图标记图标
    },
    {
      title: t('contactx.companyAddress'),
      text: useSysBaseConfig('RUNXIN_COMPANY_ADDRESS') || '暂无数据',
      icon: 'mdi:office-building', // 办公大楼图标
    },
  ];
});
</script>

<style lang="scss" scoped>
.contact-panel {
  overflow: hidden;
  border: 1px solid #dfe6ef;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 8px 24px rgb(15 23 42 / 5%);
}

.panel-heading {
  display: flex;
  min-height: 132px;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  border-bottom: 1px solid #edf1f6;
  padding: 28px 32px;
  background:
    linear-gradient(90deg, color-mix(in srgb, var(--el-color-primary) 5%, white), transparent 52%),
    #fff;
}

.panel-heading > div > span {
  color: var(--el-color-primary);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2px;
}

.panel-heading h2 {
  margin-top: 6px;
  color: #172033;
  font-size: 24px;
  font-weight: 650;
}

.panel-heading p {
  margin-top: 8px;
  color: #64748b;
  font-size: 14px;
}

.heading-decoration {
  display: flex;
  width: 72px;
  height: 72px;
  flex: none;
  align-items: center;
  justify-content: center;
  border: 1px solid color-mix(in srgb, var(--el-color-primary) 13%, white);
  border-radius: 10px;
  background: #fff;
  color: var(--el-color-primary);
  font-size: 34px;
  box-shadow: 0 8px 20px rgb(15 23 42 / 6%);
}

.contact-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
  padding: 26px;
}

.contact-card {
  position: relative;
  display: flex;
  min-height: 122px;
  align-items: center;
  gap: 15px;
  overflow: hidden;
  border: 1px solid #dfe6ef;
  border-radius: 8px;
  background: #fff;
  padding: 20px;
  transition:
    border-color 0.25s ease,
    box-shadow 0.25s ease;
}

.contact-card::before {
  position: absolute;
  top: 18px;
  bottom: 18px;
  left: 0;
  width: 3px;
  background: var(--el-color-primary);
  content: '';
  opacity: 0.75;
}

.contact-card:hover {
  border-color: color-mix(in srgb, var(--el-color-primary) 28%, #dfe6ef);
  box-shadow: 0 10px 24px rgb(15 23 42 / 7%);
}

.contact-icon {
  display: inline-flex;
  width: 48px;
  height: 48px;
  flex: none;
  align-items: center;
  justify-content: center;
  border: 1px solid color-mix(in srgb, var(--el-color-primary) 16%, #dfe6ef);
  border-radius: 8px;
  background: color-mix(in srgb, var(--el-color-primary) 5%, white);
  color: var(--el-color-primary);
  font-size: 24px;
}

.contact-label {
  color: #94a3b8;
  font-size: 12px;
}

.contact-value {
  margin-top: 6px;
  overflow-wrap: anywhere;
  color: #263247;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.6;
}

.contact-values {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 8px;
}

.contact-values span {
  border: 1px solid color-mix(in srgb, var(--el-color-primary) 15%, #e8edf5);
  border-radius: 7px;
  background: color-mix(in srgb, var(--el-color-primary) 6%, white);
  padding: 4px 9px;
  color: #334155;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.4;
}

.card-number {
  position: absolute;
  right: 12px;
  bottom: 8px;
  color: color-mix(in srgb, var(--el-color-primary) 7%, white);
  font-size: 28px;
  font-weight: 700;
}

.address-card {
  grid-column: 1 / -1;
}

@media (max-width: 1100px) {
  .contact-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .panel-heading {
    min-height: auto;
    padding: 24px 20px;
  }

  .panel-heading h2 {
    font-size: 21px;
  }

  .heading-decoration {
    width: 56px;
    height: 56px;
    border-radius: 17px;
    font-size: 27px;
  }

  .contact-grid {
    grid-template-columns: 1fr;
    padding: 16px;
  }

  .contact-card {
    min-height: 104px;
  }
}
</style>
