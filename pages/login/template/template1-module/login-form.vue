<template>
  <div
    class="login-container flex-[1] lg:flex-[0.6] flex justify-center animate-slideInRight"
    data-aos="slide-right"
    data-aos-duration="1000"
  >
    <div
      class="login-box relative w-full bg-gradient-to-br from-white to-gray-50 backdrop-blur-md rounded-3xl shadow-lg flex p-4 sm:p-6 overflow-visible"
      :class="wechatQrUrl ? 'max-w-md md:max-w-2xl flex-col md:flex-row' : 'max-w-md flex-col'"
    >
      <!-- 登录框左侧/下方：扫码关注（手机端在表单下方，桌面端在左侧） -->
      <div
        v-if="wechatQrUrl"
        class="wechat-qr-column flex flex-shrink-0 w-full md:w-56 flex-col items-center justify-center bg-white py-5 md:py-8 px-4 md:px-6 border-t md:border-t-0 md:border-r border-gray-100 order-2 md:order-1"
      >
        <div class="text-sm md:text-base font-medium text-gray-800 mb-2 md:mb-3">
          扫码关注
        </div>
        <img
          :src="wechatQrUrl"
          class="w-32 h-32 md:w-40 md:h-40 object-contain rounded-lg border border-gray-100 shrink-0"
          alt="扫码二维码"
        />
        <p class="text-xs text-gray-500 text-center mt-2 md:mt-3">
          扫码添加客服
        </p>
      </div>

      <!-- 登录框右侧/上方：表单区域（手机端在上方先看到登录，桌面端在右侧；手机端防压缩，桌面端填满不留白） -->
      <div
        class="login-form-column flex flex-col gap-1.5 p-4 sm:p-6 min-w-0 flex-shrink-0 md:flex-1 order-1 md:order-2"
        :class="{ 'pt-9': wechatThirdEnabled }"
      >
        <!-- 微信扫码开启时，右上角：文字固定小 + 仅二维码块大 -->
        <div
          v-if="wechatThirdEnabled"
          class="absolute top-0 right-0 flex items-center rounded-bl-lg overflow-hidden shadow-sm cursor-pointer hover:opacity-95 transition-opacity"
          @click="activeTab = 'wechat'"
        >
          <span class="bg-[#2981ff] text-white text-[11px] font-normal px-2.5 py-1.5 h-7 flex items-center shrink-0 box-border">
            {{ $t('tab_wechat_scan_login') }}
          </span>
          <span class="inline-flex items-center justify-center flex-shrink-0">
            <Icon name="mdi:qrcode" class="w-12 h-12 text-gray-700" />
          </span>
        </div>

        <div class="login-header text-left mb-4">
          <h1 class="brand-title text-xl font-bold text-gray-600">
            Hi,欢迎您回来!
          </h1>
        </div>

        <div class="login-content flex flex-col min-h-0">
          <!-- dn23 样式：仅账号、手机两个 tab，无图标，底部蓝色下划线 -->
          <div v-if="mainTabs.length > 0" class="login-tabs flex border-b border-gray-200 mb-6 overflow-x-auto shrink-0">
            <div
              v-for="tab in mainTabs"
              :key="tab.key"
              class="tab-item px-3 sm:px-5 pb-3 border-b-2 -mb-px cursor-pointer transition-colors text-xs sm:text-sm shrink-0"
              :class="activeTab === tab.key ? 'text-[#2981ff] border-[#2981ff] font-medium' : 'text-gray-600 border-transparent'"
              @click="activeTab = tab.key"
            >
              {{ getMainTabLabel(tab.key) }}
            </div>
          </div>

          <component :is="getTabComponent()" />
        </div>

        <div class="login-footer mt-3 text-center">
          <p class="text-sm text-gray-500">
            {{ $t('no_account') }}
            <span @click="myPush('/regist')" class="cursor-pointer register-link text-blue-600 hover:underline whitespace-nowrap">{{
              $t('register_now')
            }}</span>
          </p>
          <div v-if="agentLoginVisible" class="mt-3 flex justify-end">
            <a
              :href="agentLoginUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600 transition-colors hover:bg-blue-100 hover:text-blue-700"
            >
              代理商登录
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, watch } from 'vue';
import { useI18n } from 'vue-i18n';
const { t } = useI18n();
import LoginByPwd from './login-form-module/login-by-pwd.vue';
import LoginByPhone from './login-form-module/login-by-phone.vue';
import LoginByWx from './login-form-module/login-by-wx.vue';
const { myPush } = useLocaleRouter();
import account from '@/assets/svg/account-login.svg';
import code from '@/assets/svg/code-login.svg';
import wx from '@/assets/svg/wx-login.svg';

// 获取配置
const accountEmailLoginEnabled = computed(() => {
  const config = useSysBaseConfig('RUNXIN_SYS_ACCOUNT_EMAIL_LOGIN_ENABLE');
  // 支持字符串 '1' 和数字 1
  const enabled = config === '1' || config === 1 || String(config) === '1';
  console.log('账号邮箱登录配置:', { config, enabled });
  return enabled;
});

const phoneCodeLoginEnabled = computed(() => {
  const config = useSysBaseConfig('RUNXIN_SYS_PHONE_CODE_LOGIN_ENABLE');
  // 支持字符串 '1' 和数字 1
  const enabled = config === '1' || config === 1 || String(config) === '1';
  console.log('手机验证码登录配置:', { config, enabled });
  return enabled;
});

// 微信快捷登录开关：RUNXIN_WECHAT_THIRD_ENABLED，1 开启 0 关闭
const wechatThirdEnabled = computed(() => {
  const config = useSysBaseConfig('RUNXIN_WECHAT_THIRD_ENABLED');
  return config === '1' || config === 1 || String(config) === '1';
});

// 登录框左侧客服微信二维码（RUNXIN_WECHAT_QR_CODE_URL），有则显示左侧扫码栏
const wechatQrUrl = computed(() => useSysBaseConfig('RUNXIN_WECHAT_QR_CODE_URL'));

// 根据配置生成可用的标签页（含 wechat，用于 getTabComponent）
const availableTabs = computed(() => {
  const tabs = [];
  if (accountEmailLoginEnabled.value) tabs.push({ key: 'account', icon: account });
  if (phoneCodeLoginEnabled.value) tabs.push({ key: 'phone', icon: code });
  if (wechatThirdEnabled.value) tabs.push({ key: 'wechat', icon: wx });
  return tabs;
});

// 仅账号、手机两个主 tab（dn23 样式展示用，微信从右上角进入）
const mainTabs = computed(() => availableTabs.value.filter((tab) => tab.key !== 'wechat'));

// 设置默认激活的标签页
const activeTab = ref<string>('account');

// 监听可用标签页变化，自动切换到第一个可用标签
watch(availableTabs, (tabs) => {
  if (tabs.length > 0 && !tabs.find(tab => tab.key === activeTab.value)) {
    activeTab.value = tabs[0].key;
  }
}, { immediate: true });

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

const getTabLabel = (tab: any) => t(`tab_${tab}`);

// dn23 样式：账号密码登录 / 手机验证码登录
const getMainTabLabel = (key: string) => {
  return key === 'account' ? t('tab_account_password') : t('tab_phone_login');
};

const agentLoginUrl = computed(() => String(useSysBaseConfig('RUNXIN_SYS_AGENT_LOGIN_URL') || '').trim());
const agentLoginVisible = computed(() => {
  const enabled = String(useSysBaseConfig('RUNXIN_SYS_AGENT_LOGIN_ENABLE') || '').trim() === '1';
  return enabled && !!agentLoginUrl.value;
});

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
