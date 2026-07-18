<style scoped lang="css">
.login-page {
  background-color: #f5f8ff;
}

.login-page::before,
.login-page::after {
  content: '';
  position: absolute;
  pointer-events: none;
}

.login-page::before {
  inset: 0;
  background:
    linear-gradient(115deg, rgba(255, 255, 255, 0.9) 0%, rgba(239, 246, 255, 0.78) 48%, rgba(226, 238, 255, 0.72) 100%),
    radial-gradient(circle at 18% 30%, rgba(41, 129, 255, 0.16), transparent 34%),
    radial-gradient(circle at 78% 18%, rgba(125, 178, 255, 0.22), transparent 32%);
}

.login-page::after {
  left: 8%;
  right: 8%;
  bottom: 12%;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(41, 129, 255, 0.22), transparent);
}
</style>

<template>
  <Header />

  <div class="body pt-[60px] xl:pt-[67.8px] px-0">
    <div
      class="login-page flex-1 min-h-[calc(100vh-60px)] xl:min-h-[calc(100vh-67.8px)] pb-12 flex lg:items-center relative overflow-x-hidden pt-8 bg-cover bg-center bg-no-repeat"
      style="background-image: url('/login-bg/bg.png'); background-position: center 100%;"
    >
      <div class="relative z-10 flex w-full px-4 sm:px-6 md:px-10 xl:px-16 max-w-[100vw] overflow-x-hidden items-start lg:items-center">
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
