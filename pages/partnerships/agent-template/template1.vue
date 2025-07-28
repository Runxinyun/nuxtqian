<template>
  <Header />
  <div class="body pt-[60px] xl:pt-[67.8px]">
    <AppBanner
      :img="img"
      btnText="立即合作"
      title="代理合作"
      :des="`成为${useSysBaseConfig('RUNXIN_SYS_NAME')}代理合作伙伴，享受${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}丰富的产品资源、专业的技术支撑、高效的售后服务，共同为广大客户提供云产品咨询、云方案定制、云运维等云业务服务。%到达率，快速发送短信验证码、服务通知、营销信息。`"
    />
    <div class="px-4 md:px-16 mb-24 py-12">
      <MyContent />
    </div>
  </div>
  <Footer />
</template>

<script lang="ts" setup>
import img from '@/assets/img/agent-banner.png';
import MyContent from './template1-modules/MyContent.vue';
</script>

<style lang="scss" scoped></style>
