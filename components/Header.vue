<template>
  <div class="h-[60px] xl:h-[67.8px] flex items-center header w-[100vw] px-4 md:px-16">
    <a href="/" class="w-[126px] h-[46.8px] flex items-center relative z-[9]">
      <img class="w-full h-full object-cover" :src="useSysBaseConfig('RUNXIN_SYS_LOGO')" alt="" />
    </a>
    <!-- 按钮 -->
    <div class="user flex-1 block xl:hidden">
      <div class="flex items-center justify-end w-full h-full">
        <label class="hamburger">
          <input type="checkbox" v-model="active" />
          <svg viewBox="0 0 32 32">
            <path
              class="line line-top-bottom"
              d="M27 10 13 10C10.8 10 9 8.2 9 6 9 3.5 10.8 2 13 2 15.2 2 17 3.8 17 6L17 26C17 28.2 18.8 30 21 30 23.2 30 25 28.2 25 26 25 23.8 23.2 22 21 22L7 22"
            ></path>
            <path class="line" d="M7 16 27 16"></path>
          </svg>
        </label>
      </div>
    </div>
    <!-- drawer -->
    <div class="drawer !bg-white" :class="active ? 'isactive' : ''">
      <Sidebar />
      <!-- 切换语言 -->
      <ElDivider />
      <!-- 语言切换静态结构 -->
      <div class="language-switcher p-4 flex flex-col items-center gap-3">
        <h3 class="text-gray-700 font-medium text-sm">选择语言</h3>
        <div class="flex justify-center gap-2">
          <ElButton
            :class="[
              'w-24',
              locale === 'zh' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700',
              'hover:bg-blue-600 hover:text-white transition-all duration-200',
            ]"
            @click="switchLocale('zh')"
          >
            中文
          </ElButton>
          <ElButton
            :class="[
              'w-24',
              locale === 'zh-TW' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700',
              'hover:bg-blue-600 hover:text-white transition-all duration-200',
            ]"
            @click="switchLocale('zh-TW')"
          >
            繁體中文
          </ElButton>
          <ElButton
            :class="[
              'w-24',
              locale === 'en' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700',
              'hover:bg-blue-600 hover:text-white transition-all duration-200',
            ]"
            @click="switchLocale('en')"
          >
            English
          </ElButton>
        </div>
      </div>
      <!-- 登录和注册按钮 -->
      <div class="login-register-buttons p-4 flex justify-center gap-3">
        <button
          @click="myPush('/login')"
          v-if="useCookie('token').value === ''"
          class="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium text-sm py-2 px-4 rounded shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200 flex items-center gap-2"
        >
          <el-icon>
            <ClientOnly>
              <Icon name="mdi:login" />
            </ClientOnly>
          </el-icon>
          <span>{{ $t('login') }}</span>
        </button>
        <button
          @click="myPush('/regist')"
          v-if="useCookie('token').value === ''"
          class="bg-white hover:bg-gray-100 text-gray-700 font-medium text-sm py-2 px-4 rounded border border-gray-300 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200 flex items-center gap-2"
        >
          <el-icon>
            <ClientOnly>
              <Icon name="mdi:account-plus" />
            </ClientOnly>
          </el-icon>
          <span>{{ $t('register') }}</span>
        </button>

        <button
          v-if="useCookie('token').value !== ''"
          @click="logout"
          class="bg-white hover:bg-red-50 text-red-600 font-semibold text-sm py-2.5 px-5 rounded-lg border border-red-200 shadow-sm hover:shadow-md hover:scale-105 transform transition-all duration-300 flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-red-300 focus:ring-opacity-50"
        >
          <el-icon class="text-red-500">
            <ClientOnly>
              <Icon name="mdi:logout" size="18" />
            </ClientOnly>
          </el-icon>
          <span>{{ $t('logout') }}</span>
        </button>
      </div>
    </div>

    <!-- pc下的菜单 -->
    <div class="pc-menu flex-1 hidden xl:block ml-16">
      <PcMenu />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useScroll } from '@/composables/common/useScroll';
import { useI18n } from 'vue-i18n';
import Sidebar from './Sidebar.vue';
import { loginStore } from '@/store/modules/login/index';
import { useRouter, useRoute } from 'vue-router';
const { myPush } = useLocaleRouter();

const router = useRouter();
const route = useRoute();

const { scrollLock, scrollUnlock } = useScroll();
let active = ref(false);
const { locale, setLocale } = useI18n();
const login = loginStore();

function switchLocale(newLocale: any) {
  setLocale(newLocale);
  console.log('当前语言:', locale.value);
}

// 退出登录
const logout = () => {
  active.value = false;
  login.logout();
};
onMounted(() => {
  // 防止页面滚动
  scrollUnlock();
});

watch(
  () => active.value,
  (val) => {
    if (active.value) {
      scrollLock();
    } else {
      scrollUnlock();
    }
  }
);
</script>

<style lang="scss" scoped>
.header {
  --header-height: 60px;
  position: fixed;
  top: 0;
  left: 0;
  backdrop-filter: blur(3px);
  z-index: 99;
}
.isactive {
  height: calc(100vh - var(--header-height)) !important;
  transition: height 0.4s;
  overflow-y: auto !important;
}
.drawer {
  position: fixed;
  top: var(--header-height);
  left: 0;
  width: 100vw;
  height: 0;
  background: var(--bgc1);
  overflow: hidden;
  p {
    width: 100%;
  }
}
.user {
  /* From Uiverse.io by JulanDeAlb */
  .hamburger {
    cursor: pointer;
  }

  .hamburger input {
    display: none;
  }

  .hamburger svg {
    height: 3em;
    transition: transform 600ms cubic-bezier(0.4, 0, 0.2, 1);
  }

  .line {
    fill: none;
    stroke: rgba(0, 0, 0, 0.7);
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-width: 3;
    transition: stroke-dasharray 600ms cubic-bezier(0.4, 0, 0.2, 1),
      stroke-dashoffset 600ms cubic-bezier(0.4, 0, 0.2, 1);
  }

  .line-top-bottom {
    stroke-dasharray: 12 63;
  }

  .hamburger input:checked + svg {
    transform: rotate(-45deg);
  }

  .hamburger input:checked + svg .line-top-bottom {
    stroke-dasharray: 20 300;
    stroke-dashoffset: -32.42;
  }
}

@media (min-width: 1280px) {
  .header {
    --header-height: 67.8px;
  }
}
</style>
