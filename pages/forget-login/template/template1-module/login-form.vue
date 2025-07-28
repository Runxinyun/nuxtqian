<template>
  <div
    class="!max-h-fit login-container flex-[1] lg:flex-[0.6] flex items-center justify-center p-4 lg:p-10 animate-slideInRight"
    data-aos="slide-right"
    data-aos-duration="1000"
  >
    <div
      class="login-box w-full max-w-md bg-gradient-to-br from-white to-gray-50 backdrop-blur-md rounded-3xl p-6 sm:p-8 shadow-lg"
    >
      <div class="login-header text-center mb-8">
        <h1
          class="brand-title text-3xl sm:text-4xl font-bold my-2 bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent"
        >
          {{ useSysBaseConfig('RUNXIN_SYS_NAME') }}
        </h1>
        <p class="subtitle text-base text-gray-500">{{ t('reset_password_by_phone') }}</p>
      </div>

      <div class="login-content">
        <LoginByPhone />

        <div class="other-login mt-6 text-center">
          <div class="divider relative my-5">
            <span class="bg-white px-4 text-sm text-gray-500">{{ $t('other_login') }}</span>
            <div class="absolute top-1/2 left-0 w-[calc(50%-70px)] h-px bg-gray-200"></div>
            <div class="absolute top-1/2 right-0 w-[calc(50%-70px)] h-px bg-gray-200"></div>
          </div>
          <div class="social-login flex justify-center gap-6 mt-5">
            <div
              v-for="(icon, index) in socialIcons"
              :key="index"
              @click="changeTab(index)"
              class="social-icon w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-xl cursor-pointer transition-all duration-300 transform hover:-translate-y-1 hover:bg-gray-200"
            >
              {{ icon }}
            </div>
          </div>
        </div>
      </div>

      <div class="login-footer mt-6 text-center">
        <p class="text-sm text-gray-500">
          {{ $t('no_account') }}
          <span @click="myPush('/regist')" class="register-link text-blue-600 hover:underline">{{
            $t('register_now')
          }}</span>
        </p>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
const { t } = useI18n();
import LoginByPhone from './login-form-module/login-by-phone.vue';
const { myPush } = useLocaleRouter();

const activeTab = ref('account');

const changeTab = (index: number) => {
  activeTab.value = ['account', 'phone', 'wechat'][index];
};

const socialIcons = ['🔑', '📱', '💻'];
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
:deep(.el-input__inner) {
  @apply mx-2;
}
</style>
