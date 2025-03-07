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
          class="brand-title text-3xl sm:text-4xl font-bold mt-4 mb-2 bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent"
        >
          {{ useSysBaseConfig('RUNXIN_SYS_NAME') }}
        </h1>
        <p class="subtitle text-base text-gray-500">{{ $t('login_subtitle') }}</p>
      </div>

      <div class="login-content">
        <div class="login-tabs flex justify-around mb-6">
          <div
            v-for="tab in ['account', 'phone', 'wechat']"
            :key="tab"
            class="tab-item relative flex flex-col items-center gap-2 p-3 cursor-pointer transition-all duration-300"
            :class="{ 'text-blue-600': activeTab === tab }"
            @click="activeTab = tab"
          >
            <i class="tab-icon text-2xl" :class="activeTab === tab ? 'opacity-100' : 'opacity-50'">{{
              getTabIcon(tab)
            }}</i>
            <span class="text-sm">{{ getTabLabel(tab) }}</span>
            <div
              class="tab-line absolute bottom-0 left-1/2 transform -translate-x-1/2 h-1 bg-blue-600 rounded-t"
              :class="activeTab === tab ? 'w-5' : 'w-0'"
            ></div>
          </div>
        </div>

        <!-- 账号密码登录 -->
        <div class="login-form" v-show="activeTab === 'account'" data-aos="fade-up">
          <div class="form-item mb-5">
            <div class="input-wrapper relative">
              <i class="input-icon absolute left-3 top-1/2 transform -translate-y-1/2 text-xl text-gray-500">👤</i>
              <input
                type="text"
                class="w-full h-12 pl-12 pr-4 border-2 border-gray-200 rounded-xl text-base focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all duration-300"
                :placeholder="$t('placeholder_username')"
                v-model="accountForm.username"
                @focus="handleFocus"
                @blur="handleBlur"
              />
            </div>
          </div>
          <div class="form-item mb-5">
            <div class="input-wrapper relative">
              <i class="input-icon absolute left-3 top-1/2 transform -translate-y-1/2 text-xl text-gray-500">🔒</i>
              <input
                :type="showPassword ? 'text' : 'password'"
                class="w-full h-12 pl-12 pr-12 border-2 border-gray-200 rounded-xl text-base focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all duration-300"
                :placeholder="$t('placeholder_password')"
                v-model="accountForm.password"
                @focus="handleFocus"
                @blur="handleBlur"
              />
              <i
                class="toggle-password absolute right-3 top-1/2 transform -translate-y-1/2 text-xl text-gray-500 cursor-pointer"
                @click="showPassword = !showPassword"
              >
                {{ showPassword ? '👁️' : '👁️‍🗨️' }}
              </i>
            </div>
          </div>
          <div class="form-options flex justify-between items-center mb-5">
            <label class="remember-me flex items-center gap-2 cursor-pointer">
              <input type="checkbox" v-model="rememberMe" class="h-4 w-4 text-blue-600 rounded" />
              <span class="checkbox-text text-sm text-gray-500">{{ $t('remember_me') }}</span>
            </label>
            <a href="#" class="forget-pwd text-sm text-blue-600 hover:underline">{{ $t('forget_password') }}</a>
          </div>
        </div>

        <!-- 手机验证码登录 -->
        <div class="login-form" v-show="activeTab === 'phone'" data-aos="fade-up">
          <div class="form-item mb-5">
            <div class="input-wrapper relative">
              <i class="input-icon absolute left-3 top-1/2 transform -translate-y-1/2 text-xl text-gray-500">📱</i>
              <input
                type="text"
                class="w-full h-12 pl-12 pr-4 border-2 border-gray-200 rounded-xl text-base focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all duration-300"
                :placeholder="$t('placeholder_phone')"
                v-model="phoneForm.phone"
                maxlength="11"
                @focus="handleFocus"
                @blur="handleBlur"
              />
            </div>
          </div>
          <div class="form-item mb-5">
            <div class="input-wrapper code-wrapper relative">
              <i class="input-icon absolute left-3 top-1/2 transform -translate-y-1/2 text-xl text-gray-500">🔑</i>
              <input
                type="text"
                class="w-full h-12 pl-12 pr-32 border-2 border-gray-200 rounded-xl text-base focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all duration-300"
                :placeholder="$t('placeholder_code')"
                v-model="phoneForm.code"
                maxlength="6"
                @focus="handleFocus"
                @blur="handleBlur"
              />
              <button
                class="verify-btn absolute right-2 top-1/2 transform -translate-y-1/2 h-9 px-4 bg-blue-600 text-white border-none rounded-lg transition-all duration-300 flex items-center"
                :class="{ 'bg-gray-200 cursor-not-allowed': countdown > 0 || !isValidPhone }"
                :disabled="countdown > 0 || !isValidPhone"
                @click="sendCode"
              >
                <span class="btn-text relative z-10">{{ countdown > 0 ? `${countdown}s` : $t('get_code') }}</span>
                <div class="btn-loading absolute inset-0 flex items-center justify-center" v-if="countdown > 0">
                  <svg class="loading-circle w-5 h-5 animate-rotate" viewBox="0 0 50 50">
                    <circle
                      cx="25"
                      cy="25"
                      r="20"
                      fill="none"
                      stroke="white"
                      stroke-width="5"
                      class="animate-dash"
                    ></circle>
                  </svg>
                </div>
              </button>
            </div>
          </div>
        </div>

        <!-- 微信扫码登录 -->
        <div class="login-form wechat-form" v-show="activeTab === 'wechat'" data-aos="fade-up">
          <div class="qr-wrapper relative">
            <img
              src="https://img.icons8.com/color/240/wechat--v1.png"
              alt="微信二维码"
              class="qr-code w-48 h-48 mx-auto"
            />
            <div class="qr-mask absolute inset-0 flex items-center justify-center bg-black/50" v-show="qrExpired">
              <div class="qr-expired text-center text-white">
                <p class="mb-4">{{ $t('qr_expired') }}</p>
                <button
                  class="refresh-btn flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300"
                  @click="refreshQR"
                >
                  <i class="refresh-icon text-lg">🔄</i>
                  <span>{{ $t('refresh') }}</span>
                </button>
              </div>
            </div>
            <div class="qr-loading absolute inset-0 flex items-center justify-center bg-black/30" v-if="isLoadingQR">
              <div
                class="loading-spinner w-10 h-10 border-4 border-t-transparent border-white rounded-full animate-spin"
              ></div>
            </div>
          </div>
          <p class="qr-tip text-center mt-4 text-gray-500">{{ $t('qr_tip') }}</p>
        </div>

        <button
          class="login-btn w-full h-12 bg-gradient-to-br from-blue-600 to-[#0052cc] text-white border-none rounded-xl text-base font-semibold transition-all duration-300 flex items-center justify-center gap-2"
          :class="{
            'bg-gray-200 cursor-not-allowed': !isFormValid,
            'hover:transform hover:-translate-y-1 hover:shadow-lg': isFormValid,
          }"
          :disabled="!isFormValid"
          v-show="activeTab !== 'wechat'"
          @click="handleLogin"
        >
          <span class="btn-text">{{ $t('login') }}</span>
          <div class="btn-arrow transition-transform duration-300 group-hover:transform group-hover:translate-x-1">
            →
          </div>
        </button>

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
              class="social-icon w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-xl cursor-pointer transition-all duration-300 hover:transform hover:-translate-y-1 hover:bg-gray-200"
              @mouseenter="handleIconHover"
              @mouseleave="handleIconLeave"
            >
              {{ icon }}
            </div>
          </div>
        </div>
      </div>

      <div class="login-footer mt-6 text-center">
        <p class="text-sm text-gray-500">
          {{ $t('no_account') }}
          <a href="#" class="register-link text-blue-600 hover:underline">{{ $t('register_now') }}</a>
        </p>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
const { t } = useI18n();

const showPassword = ref(false);
const rememberMe = ref(false);
const activeTab = ref('account');

const countdown = ref(0);
const qrExpired = ref(false);
const isLoadingQR = ref(false);
const accountForm = ref({
  username: '',
  password: '',
});

const phoneForm = ref({
  phone: '',
  code: '',
});

const socialIcons = ['🔑', '📱', '💻'];

const isValidPhone = computed(() => {
  return /^1[3-9]\d{9}$/.test(phoneForm.value.phone);
});

const isFormValid = computed(() => {
  if (activeTab.value === 'account') {
    return accountForm.value.username && accountForm.value.password;
  } else if (activeTab.value === 'phone') {
    return isValidPhone.value && phoneForm.value.code;
  }
  return false;
});

const getTabIcon = (tab: any) => {
  const icons: any = {
    account: '👤',
    phone: '📱',
    wechat: '💬',
  };
  return icons[tab] as any;
};

const getTabLabel = (tab: any) => {
  return t(`tab_${tab}`);
};

const handleFocus = (e: any) => {
  e.target.parentElement.classList.add('focused');
};

const handleBlur = (e: any) => {
  e.target.parentElement.classList.remove('focused');
};

const sendCode = () => {
  countdown.value = 60;
  const timer = setInterval(() => {
    countdown.value--;
    if (countdown.value <= 0) {
      clearInterval(timer);
    }
  }, 1000);
};

const refreshQR = () => {
  isLoadingQR.value = true;
  qrExpired.value = false;
  setTimeout(() => {
    isLoadingQR.value = false;
  }, 1000);
};

const handleLogin = () => {
  // 实现登录逻辑
};

const handleIconHover = (e: any) => {
  e.target.style.transform = 'translateY(-4px)';
};

const handleIconLeave = (e: any) => {
  e.target.style.transform = 'translateY(0)';
};

// 模拟二维码过期
setTimeout(() => {
  qrExpired.value = true;
}, 60000);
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
