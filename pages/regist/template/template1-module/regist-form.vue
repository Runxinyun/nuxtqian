<template>
  <div
    class="login-container flex-[1] lg:flex-[0.6] flex items-center justify-center p-4 lg:p-10 animate-slideInRight"
    data-aos="slide-right"
    data-aos-duration="1000"
  >
    <div
      class="login-box w-full max-w-md bg-gradient-to-br from-white to-gray-50 backdrop-blur-md rounded-3xl p-6 sm:p-8 shadow-lg"
    >
      <div class="login-header text-center mb-8">
        <h1
          class="brand-title text-3xl sm:text-4xl font-bold mb-2 bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent"
        >
          {{ useSysBaseConfig('RUNXIN_SYS_NAME') }}
        </h1>
        <p class="subtitle text-base text-gray-500">{{ $t('register-to-start-your-cloud-service-journey') }}</p>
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
