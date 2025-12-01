<template>
  <div
    class="login-container flex-[1] lg:flex-[0.6] flex justify-center animate-slideInRight"
    data-aos="slide-right"
    data-aos-duration="1000"
  >
    <div
      class="login-box w-full !max-h-fit max-w-md bg-gradient-to-br from-white to-gray-50 backdrop-blur-md rounded-3xl p-6 shadow-lg flex flex-col gap-1.5"
    >
      <div class="login-header text-center mb-2">
        <h1
          class="brand-title text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent"
        >
          {{ useSysBaseConfig('RUNXIN_SYS_NAME') }}
        </h1>
      </div>

      <div class="login-content">
        <div class="login-tabs flex justify-around mb-6">
          <div
            v-for="tab in [
              { key: 'account', icon: account },
              { key: 'phone', icon: code },
              { key: 'wechat', icon: wx },
            ]"
            :key="tab.key"
            class="tab-item relative flex flex-col items-center gap-1.5 p-3 cursor-pointer transition-all duration-300"
            :class="{ 'text-blue-600': activeTab === tab.key }"
            @click="activeTab = tab.key"
          >
            <img class="w-7" :src="tab.icon" alt="" />

            <span class="text-xs md:text-sm">{{ getTabLabel(tab.key) }}</span>
            <div
              class="tab-line absolute bottom-0 left-1/2 transform -translate-x-1/2 h-1 bg-blue-600 rounded-lg"
              :class="activeTab === tab.key ? 'w-5' : 'w-0'"
            ></div>
          </div>
        </div>

        <component :is="getTabComponent()" />
      </div>

      <div class="login-footer mt-3 text-center">
        <p class="text-sm text-gray-500">
          {{ $t('no_account') }}
          <span @click="myPush('/regist')" class="cursor-pointer register-link text-blue-600 hover:underline">{{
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
import LoginByPwd from './login-form-module/login-by-pwd.vue';
import LoginByPhone from './login-form-module/login-by-phone.vue';
import LoginByWx from './login-form-module/login-by-wx.vue';
const { myPush } = useLocaleRouter();
const activeTab = ref('account');
import account from '@/assets/svg/account-login.svg';
import code from '@/assets/svg/code-login.svg';
import wx from '@/assets/svg/wx-login.svg';

// 根据tab返回组件
const getTabComponent = () => {
  if (activeTab.value === 'account') {
    return LoginByPwd;
  } else if (activeTab.value === 'phone') {
    return LoginByPhone;
  } else if (activeTab.value === 'wechat') {
    return LoginByWx;
  }
};

const getTabLabel = (tab: any) => {
  return t(`tab_${tab}`);
};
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
