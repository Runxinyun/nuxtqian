<template>
  <Header />
  <div class="body pt-[60px] xl:pt-[67.8px]">
    <AppBanner :img="img" :title="$t('finance.solution')" :des="$t('finance.description')" />

    <div class="px-4 md:px-16 mb-24">
      <MyContainer />
    </div>
    <!-- footer -->
    <Footer />
  </div>
</template>

<script lang="ts" setup>
import MyContainer from './template1-modules/my-container.vue';
import img from '@/assets/img/financial_banner-3823ba25.jpg';
</script>

<style lang="scss" scoped></style>
