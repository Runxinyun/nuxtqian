<template>
  <Header />
  <div class="body pt-[60px] xl:pt-[67.8px]">
    <AppBanner
      :img="img"
      btnText="立即加入"
      title="邀好友上云，赢35%返现奖励"
      :des="`${useSysBaseConfig(
        'RUNXIN_SYS_NAME'
      )}个人用户可通过实名认证成为推广大使，在社交平台或个人站点发布专属推广链接获得关联客户，关联客户下单即可获得返现奖励。`"
    />
    <div class="px-4 md:px-16 py-12 mb-24">
      <!-- <CaptchaButton /> -->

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
