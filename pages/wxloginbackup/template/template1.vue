<template>
  <Header />
  <div class="body pt-[60px] xl:pt-[67.8px]">
    <WxCallback />
    <!-- footer -->
    <Footer />
  </div>
</template>

<script lang="ts" setup>
import WxCallback from './template1-modules/wx-callback.vue';
import { loginStore } from '@/store/modules/login/index';
import { useI18n } from 'vue-i18n';
</script>

<style lang="scss" scoped></style>
