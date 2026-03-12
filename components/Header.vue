<template>
  <div class="header h-[60px] xl:h-[67.8px] w-[100vw]">
    <div class="header-inner h-full flex items-center w-full max-w-[1280px] xl:max-w-[1400px] mx-auto px-4 md:px-6 xl:px-8">
      <!-- 左侧：Logo -->
      <NuxtLink
        :to="localePath('/')"
        class="header-brand flex items-center shrink-0 relative z-[9]"
        aria-label="返回首页"
      >
        <img
          class="header-brand__logo"
          :src="useSysBaseConfig('RUNXIN_SYS_LOGO') || '/logo.png'"
          :alt="`${useSysBaseConfig('RUNXIN_SYS_NAME')}LOGO`"
        />
      </NuxtLink>

      <!-- 移动端：汉堡按钮 -->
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
        <h3 class="text-gray-700 font-medium text-xl" aria-label="语言选择">语言选择</h3>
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
        <NuxtLink
          :to="localePath('/login')"
          v-if="!token"
          class="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium text-sm py-2 px-4 rounded shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200 flex items-center gap-2"
          aria-label="登录"
        >
          <button>
            <el-icon>
              <Icon name="mdi:login" />
            </el-icon>
            <span>{{ $t('login') }}</span>
          </button>
        </NuxtLink>

        <NuxtLink
          :to="localePath('/regist')"
          v-if="!token"
          class="bg-white hover:bg-gray-100 text-gray-700 font-medium text-sm py-2 px-4 rounded border border-gray-300 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200 flex items-center gap-2"
          aria-label="注册"
        >
          <button>
            <el-icon>
              <Icon name="mdi:account-plus" />
            </el-icon>
            <span>{{ $t('register') }}</span>
          </button>
        </NuxtLink>
        <button
          v-if="token"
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

      <!-- PC：导航 + 右侧操作（在最大宽度内，避免中间一大块留白） -->
      <div class="pc-menu flex-1 min-w-0 hidden xl:flex ml-4 xl:ml-6">
        <PcMenu />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useScroll } from '@/composables/common/useScroll';
import { useI18n } from 'vue-i18n';
import Sidebar from './Sidebar.vue';
import { loginStore } from '@/store/modules/login/index';

const token = useCookie('token');
const login = loginStore();
const { locale, setLocale } = useI18n();
const localePath = useLocalePath();
const switchLocalePath = useSwitchLocalePath();

// 语言数据
const languages = [
  { code: 'zh', name: '中文' },
  { code: 'zh-TW', name: '繁體中文' },
  { code: 'en', name: 'English' },
];

// 激活菜单状态
let active = ref(false);

// 修改切换函数
const switchLocale = async (newLocale: any) => {
  // 获取目标语言的路径（比如从 /news 切换到 en -> /en/news）
  const path = switchLocalePath(newLocale);
  // 执行跳转
  await navigateTo(path);
};

const logout = () => {
  login.logout();
};
</script>

<style lang="scss" scoped>
/* 毛玻璃效果：提高透出感，加强模糊，让下方轮播/背景更明显 */
.header {
  --header-height: 60px;
  position: fixed;
  top: 0;
  left: 0;
  background: rgba(255, 255, 255, 0.55);
  -webkit-backdrop-filter: blur(20px) saturate(1.2);
  backdrop-filter: blur(20px) saturate(1.2);
  z-index: 99;
}

/* Logo：用固定宽度控制大小，高度自适应 */
.header-brand__logo {
  width: 140px !important;
  height: auto !important;
  max-height: 52px !important;
  display: block;
  object-fit: contain;
  object-position: left center;
}

@media (min-width: 1280px) {
  .header-brand__logo {
    width: 160px !important;
    max-height: 58px !important;
  }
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
