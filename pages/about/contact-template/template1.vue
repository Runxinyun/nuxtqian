<template>
  <Header />
  <div class="body pt-[60px] xl:pt-[67.8px]">
    <AppBanner title="contactx.contactUs" des="introx.companyValues" />

    <div
      class="px-10 md:px-52 mb-24 pt-6 md:pt-24 gap-24 grid grid-cols-1 md:grid-cols-2 xll:grid-cols-3 hover:cursor-pointer"
    >
      <div class="flex items-center gap-4 group" v-for="(item, index) in contactData" :key="index">
        <span
          class="group-hover:border-blue-500 border-[1px] border-solid border-[#d9d6d5] rounded-full flex items-center justify-center w-[70px] h-[70px] transition-all duration-300 ease-in-out"
        >
          <Icon
            class="group-hover:text-blue-500 text-5xl text-[#879099] transition-all duration-300 ease-in-out"
            :name="item.icon"
          />
        </span>
        <span class="font-bold whitespace-nowrap group-hover:text-blue-500 duration-300 ease-in-out">
          {{ item.title }}</span
        >
        <span class="group-hover:text-blue-500 duration-300 ease-in-out"> {{ item.text }} </span>
      </div>
    </div>

    <!-- footer -->
    <Footer />
  </div>
</template>

<style lang="scss" scoped></style>

<script lang="ts" setup>
import { ref } from 'vue';
const { t } = useI18n();
useHead({
  title: `${useSysBaseConfig('RUNXIN_SYS_NAME')}-联系我们`,
  meta: [
    {
      name: 'description',
      content: useSysBaseConfig('RUNXIN_SYS_DEFAULT_DESCRRIPTION'),
    },
    {
      name: 'keywords',
      content: useSysBaseConfig('RUNXIN_SYS_KEYWORDS'),
    },
  ],
});

// 联系方式数据
const contactData = computed(() => {
  return [
    {
      title: `${t('contactx.hotline')}：`,
      text: useSysBaseConfig('RUNXIN_SERVICE_HOTLINE').split(',')[0] || '暂无数据',
      icon: 'mdi:phone', // 电话图标
    },
    {
      title: `${t('contactx.onlineQQ')}：`,
      text: useSysBaseConfig('RUNXIN_QQ_NUMBER') || '暂无数据',
      icon: 'mdi:chat', // 聊天图标
    },
    {
      title: `${t('contactx.email')}：`,
      text: useSysBaseConfig('RUNXIN_EMAIL') || '暂无数据',
      icon: 'mdi:email', // 邮箱图标
    },
    {
      title: `${t('contactx.postalCode')}：`,
      text: useSysBaseConfig('RUNXIN_ZIP_CODE') || '暂无数据',
      icon: 'mdi:map-marker', // 地图标记图标
    },
    {
      title: `${t('contactx.companyAddress')}：`,
      text: useSysBaseConfig('RUNXIN_COMPANY_ADDRESS') || '暂无数据',
      icon: 'mdi:office-building', // 办公大楼图标
    },
  ];
});
</script>

<style lang="scss" scoped></style>
