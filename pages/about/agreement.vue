<template>
  <Header />
  <div class="body pt-[60px] xl:pt-[67.8px]">
    <AppBanner :title="agreementTitle" des="introx.companyValues" compact />
    <div class="px-4 md:px-16 mb-24 mt-6 md:mt-16">
      <section class="rounded-2xl border border-[#e6ebf2] bg-white p-5 shadow-sm md:p-8">
        <h1 class="text-center text-2xl font-semibold text-[#111827] md:text-3xl">
          {{ agreementTitle }}
        </h1>
        <p class="mt-3 text-center text-sm text-[#64748b] md:text-base">
          修订时间：2026-05-15 15:00
        </p>
        <div class="mt-6 h-px w-full bg-[#edf2f7]" />
        <div class="agreement-content mt-6 text-sm leading-7 text-[#334155] md:text-base">
          {{ agreementContent }}
        </div>
      </section>
    </div>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import agreementRawText from '@/assets/docs/service-agreement.txt?raw';

const siteName = computed(() => useSysBaseConfig('RUNXIN_SYS_NAME') || '');
const companyName = computed(() => useSysBaseConfig('RUNXIN_COMPANY_NAME') || '');
const homeUrl = computed(() => useSysBaseConfig('RUNXIN_SYS_HOME_URL') || '');
const agreementTitle = computed(() => `${siteName.value}服务协议`);
const agreementContent = computed(() =>
  agreementRawText
    .replaceAll('${siteName.value}', siteName.value)
    .replaceAll('${RUNXIN_COMPANY_NAME}', companyName.value)
    .replaceAll('${RUNXIN_SYS_HOME_URL}', homeUrl.value)
);

useHead({
  title: `${siteName.value}-服务协议`,
  meta: [
    {
      name: 'description',
      content: `${siteName.value}服务协议说明，包括账户规则、服务使用规范、隐私保护、责任范围及争议处理等条款。`,
    },
    {
      name: 'keywords',
      content: `${siteName.value}服务协议, 服务条款, 用户协议, 隐私保护, 法律声明`,
    },
  ],
});
</script>

<style scoped>
.agreement-content {
  white-space: pre-wrap;
  word-break: break-word;
}
</style>
