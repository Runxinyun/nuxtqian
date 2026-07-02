<style scoped lang="css">
/* login page layout */
</style>

<template>
  <Header />

  <div class="body pt-[60px] xl:pt-[67.8px] px-0">
    <div
      class="login-page flex-1 pb-12 flex relative overflow-x-hidden pt-8 bg-cover bg-center bg-no-repeat"
      style="background-image: url('/login-bg/bg.png'); background-position: center 100%;"
    >
      <div class="flex w-full px-4 sm:px-6 md:px-10 xl:px-16 max-w-[100vw] overflow-x-hidden items-start">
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
