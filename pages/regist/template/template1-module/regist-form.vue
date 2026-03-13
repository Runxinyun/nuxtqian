<template>
  <div
    class="login-container flex-[1] lg:flex-[0.6] flex items-center justify-center animate-slideInRight"
    data-aos="slide-right"
    data-aos-duration="1000"
  >
    <div
      class="login-box w-full max-w-md bg-gradient-to-br from-white to-gray-50 backdrop-blur-md rounded-3xl p-6 shadow-lg"
    >
      <div class="login-header text-center mb-8">
        <img
          v-if="useSysBaseConfig('RUNXIN_SYS_LOGO')"
          :src="useSysBaseConfig('RUNXIN_SYS_LOGO')"
          alt="logo"
          class="mx-auto"
          style="width:240px;height:80px;object-fit:contain;"
        />
        <h1 v-else class="brand-title text-3xl sm:text-4xl font-normal text-black">
          {{ useSysBaseConfig('RUNXIN_SYS_NAME') }}
        </h1>
      </div>

      <div class="login-content">
        <Regist />
      </div>

      <div class="login-footer mt-6 text-center">
        <p class="text-sm text-gray-500">
          {{ $t('already-have-an-account') }}，
          <a href="javascript:void(0)" @click="myPush('/login')" class="register-link text-blue-600 hover:underline"
            >{{ $t('go-to-login') }}!</a
          >
        </p>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
const { t } = useI18n();
import Regist from './login-form-module/regist-form.vue';
import { useRouter, useRoute } from 'vue-router';
const { myPush } = useLocaleRouter();

const router = useRouter();
const route = useRoute();
</script>

<style lang="scss" scoped>
@keyframes slideInRight {
  0% {
    transform: translateX(100%);
    opacity: 0;
  }
  100% {
    transform: translateX(0);
    opacity: 1;
  }
}
.animate-slideInRight {
  animation: slideInRight 1s ease-out forwards;
}

@keyframes rotate {
  100% {
    transform: rotate(360deg);
  }
}

@keyframes dash {
  0% {
    stroke-dasharray: 1, 150;
    stroke-dashoffset: 0;
  }
  50% {
    stroke-dasharray: 90, 150;
    stroke-dashoffset: -35;
  }
  100% {
    stroke-dasharray: 90, 150;
    stroke-dashoffset: -124;
  }
}
.animate-rotate {
  animation: rotate 2s linear infinite;
}

.animate-dash {
  animation: dash 1.5s ease-in-out infinite;
}
</style>
