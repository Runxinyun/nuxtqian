<style scoped lang="css">
/* forget-login page layout */
</style>

<template>
  <Header />

  <div class="body pt-[60px] xl:pt-[67.8px] px-0">
    <div
      class="login-page flex pt-6 pb-12 !max-h-fit relative overflow-hidden bg-cover bg-center bg-no-repeat"
      style="background-image: url('/login-bg/bg.png'); background-position: center 100%;"
    >
      <div class="flex w-full px-4 md:px-10 xl:px-16">
        <!-- 左侧品牌区域 -->
        <LeftBrand />
        <!-- 登录容器 -->
        <LoginForm />
      </div>
    </div>
  </div>

  <Footer />
</template>

<script setup>
import LeftBrand from './template1-module/left-brand.vue';
import LoginForm from './template1-module/login-form.vue';
</script>
