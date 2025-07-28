<template>
  <Header />
  <div class="body pt-[60px] xl:pt-[67.8px]">
    <AppBanner
      :img="img"
      title="服务保障"
      :des="`${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}专业的服务工程师团队为您提供7x24h云端护航服务，若您在使用${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}时遇到问题，您可以通过技术工单、智能客服、自助文档、热线电话等渠道获得解决方案，轻松上云。`"
    />

    <div class="px-4 md:px-16 py-12 mb-24">
      <!-- <CaptchaButton /> -->

      <MyContent />
    </div>
  </div>
  <Footer />
</template>

<script lang="ts" setup>
import img from '@/assets/img/fuwu-background.jpg';
import MyContent from './template1-modules/MyContent.vue';
</script>

<style lang="scss" scoped></style>
