<template>
  <div
    class="!max-h-fit login-container flex-[1] lg:flex-[0.6] flex items-center justify-center animate-slideInRight"
    data-aos="slide-right"
    data-aos-duration="1000"
  >
    <div
      class="login-box w-full max-w-md bg-gradient-to-br from-white to-gray-50 backdrop-blur-md rounded-3xl p-6 shadow-lg"
    >
      <div class="login-header text-center mb-6">
        <img
          v-if="useSysBaseConfig('RUNXIN_SYS_LOGO')"
          :src="useSysBaseConfig('RUNXIN_SYS_LOGO')"
          alt="logo"
          class="mx-auto"
          style="width:240px;height:80px;object-fit:contain;"
        />
        <h1 v-else class="brand-title text-3xl font-normal text-black">
          {{ useSysBaseConfig('RUNXIN_SYS_NAME') }}
        </h1>
      </div>

      <!-- 与登录页一致的 tab 样式：底部蓝色下划线，无卡片 -->
      <div class="login-tabs flex border-b border-gray-200 mb-6">
        <div
          v-for="tab in tabs"
          :key="tab.key"
          class="tab-item px-5 pb-3 border-b-2 -mb-px cursor-pointer transition-colors text-sm"
          :class="activeTab === tab.key ? 'text-[#2981ff] border-[#2981ff] font-medium' : 'text-gray-600 border-transparent'"
          @click="activeTab = tab.key"
        >
          {{ tab.label }}
        </div>
      </div>

      <LoginByPhone v-if="activeTab === 'phone'" />
      <LoginByEmail v-else />

      <div class="login-footer mt-6 text-center">
        <p class="text-sm text-gray-500">
          {{ $t('no_account') }}
          <span @click="myPush('/regist')" class="register-link text-blue-600 hover:underline cursor-pointer">{{
            $t('register_now')
          }}</span>
        </p>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue';
import { useI18n } from 'vue-i18n';
import LoginByPhone from './login-form-module/login-by-phone.vue';
import LoginByEmail from './login-form-module/login-by-email.vue';

const { myPush } = useLocaleRouter();
const { t } = useI18n();
const activeTab = ref<'phone' | 'email'>('phone');

const tabs = computed(() => [
  { key: 'phone' as const, label: t('tab_forget_phone') },
  { key: 'email' as const, label: t('tab_forget_email') },
]);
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
.tab-item {
  outline: none;
}
</style>
