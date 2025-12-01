<template>
  <div class="h-[60px] xl:h-[67.8px] flex items-center header w-[100vw] px-4 md:px-16">
    <!-- Logo -->
    <NuxtLink to="/" class="w-[126px] h-[46.8px] flex items-center relative z-[9]" aria-label="返回首页">
      <img class="w-full h-full object-cover" :src="useSysBaseConfig('RUNXIN_SYS_LOGO')" alt="系统 Logo" />
    </NuxtLink>

    <!-- 按钮部分 -->
    <div class="user flex-1 block xl:hidden">
      <div class="flex items-center justify-end w-full h-full">
        <label class="hamburger" aria-label="菜单开关">
          <input type="checkbox" v-model="active" aria-label="切换菜单" />
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path
              class="line line-top-bottom"
              d="M27 10 13 10C10.8 10 9 8.2 9 6 9 3.5 10.8 2 13 2 15.2 2 17 3.8 17 6L17 26C17 28.2 18.8 30 21 30 23.2 30 25 28.2 25 26 25 23.8 23.2 22 21 22L7 22"
            ></path>
            <path class="line" d="M7 16 27 16"></path>
          </svg>
        </label>
      </div>
    </div>

    <!-- Drawer -->
    <div class="drawer !bg-white" :class="active ? 'isactive' : ''">
      <Sidebar />

      <!-- 语言切换 -->
      <ElDivider />
      <div class="language-switcher p-4 flex flex-col items-center gap-3">
        <h3 class="text-gray-700 font-medium text-sm" aria-label="语言选择">{{ $t('selectLanguage') }}</h3>
        <div class="flex justify-center gap-2">
          <ElButton
            v-for="(lang, index) in languages"
            :key="index"
            :class="[
              'w-24',
              locale === lang.code ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700',
              'hover:bg-blue-600 hover:text-white transition-all duration-200',
            ]"
            @click="switchLocale(lang.code)"
            :aria-label="`切换到 ${lang.name}`"
          >
            {{ lang.name }}
          </ElButton>
        </div>
      </div>

      <!-- 登录、注册和退出按钮 -->
      <div class="login-register-buttons p-4 flex justify-center gap-3">
        <button
          v-if="useCookie('token').value === ''"
          @click="myPush('/login')"
          class="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium text-sm py-2 px-4 rounded shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200 flex items-center gap-2"
          aria-label="登录"
        >
          <el-icon>
            <Icon name="mdi:login" />
          </el-icon>
          <span>{{ $t('login') }}</span>
        </button>
        <button
          v-if="useCookie('token').value === ''"
          @click="myPush('/regist')"
          class="bg-white hover:bg-gray-100 text-gray-700 font-medium text-sm py-2 px-4 rounded border border-gray-300 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200 flex items-center gap-2"
          aria-label="注册"
        >
          <el-icon>
            <Icon name="mdi:account-plus" />
          </el-icon>
          <span>{{ $t('register') }}</span>
        </button>

        <button
          v-if="useCookie('token').value !== ''"
          @click="logout"
          class="bg-white hover:bg-red-50 text-red-600 font-semibold text-sm py-2.5 px-5 rounded-lg border border-red-200 shadow-sm hover:shadow-md hover:scale-105 transform transition-all duration-300 flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-red-300 focus:ring-opacity-50"
          aria-label="退出登录"
        >
          <el-icon class="text-red-500">
            <Icon name="mdi:logout" size="18" />
          </el-icon>
          <span>{{ $t('logout') }}</span>
        </button>
      </div>
    </div>

    <!-- PC 下的菜单 -->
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
import { menuData } from '@/constant/header';

const login = loginStore();
const { myPush } = useLocaleRouter();
const userInfo: any = computed(() => useState('userInfo').value);
const router = useRouter();
const route = useRoute();
const { locale, setLocale } = useI18n();

// 语言数据
const languages = [
  { code: 'zh', name: '中文' },
  { code: 'zh-TW', name: '繁體中文' },
  { code: 'en', name: 'English' },
];

// 激活菜单状态
let active = ref(false);

function switchLocale(newLocale: any) {
  setLocale(newLocale);
  console.log('当前语言:', locale.value);
}

const logout = () => {
  login.logout();
};

// 触发菜单跳转
const toConsole = () => {
  if (useCookie('token').value === '') {
    window.$message?.warning('请先登录');
    myPush('/login');
  } else {
    myPush('/console');
  }
};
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
