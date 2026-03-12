<template>
  <div class="flex items-center w-full h-full">
    <!-- 导航紧挨 Logo 左侧排列，消除 Logo 与导航间的大块留白 -->
    <nav class="nav-left flex items-center relative shrink-0">
      <ul class="flex flex-wrap items-center gap-x-5 xl:gap-x-6">
        <li v-for="(item, index) in menuData" :key="index" class="menu-item relative group">
          <NuxtLink
            :to="localePath(item.path || '/')"
            class="menu-link text-[15px] xl:text-[16px] text-[#000] hover:text-blue-500 font-bold"
            :aria-label="`${useSysBaseConfig('RUNXIN_SYS_NAME')} - ${$t(item.name)}`"
          >
            {{ $t(item.name) }}
          </NuxtLink>

          <!-- 下拉盒子 -->
          <div
            v-if="item.children && item.children.length > 0"
            class="dropdown-box cursor-pointer fixed left-0 rounded-b-lg overflow-hidden z-50"
            :aria-labelledby="`submenu-${index}`"
          >
            <div class="dropdown-content">
              <el-scrollbar height="410px">
                <component :is="getDom(item)" :data="item" />
              </el-scrollbar>
            </div>
          </div>
        </li>
      </ul>
    </nav>

    <!-- 弹性占位：把右侧操作区顶到头部最右，避免「免费注册」右侧大块留白 -->
    <div class="flex-1 min-w-0" aria-hidden="true" />

    <div class="nav-right ml-auto shrink-0 flex items-center gap-x-6 xl:gap-x-8">
      <!-- 控制台（放在右侧） -->
      <NuxtLink :to="localePath('/console')" class="nav-right-link" aria-label="控制台">
        {{ $t('console') }}
      </NuxtLink>

      <!-- 语言切换 -->
      <ClientOnly>
        <el-dropdown trigger="hover" class="relative nav-right-item" aria-label="语言选择菜单">
          <span
            class="nav-right-link cursor-pointer"
            :aria-label="`${$t('header.language')}`"
          >
            {{ $t('header.language') }}
          </span>
          <template #dropdown>
            <el-dropdown-menu class="mt-2 p-1.5 bg-white shadow-lg rounded-lg border border-gray-100 min-w-[120px]">
              <el-dropdown-item
                @click="switchLocale('zh')"
                class="text-sm text-gray-700 hover:!bg-[#eff6ff] hover:!text-[#0158fd] px-3 py-2.5 rounded-md"
                :aria-label="'切换到简体中文'"
              >
                简体中文
              </el-dropdown-item>
              <el-dropdown-item
                @click="switchLocale('zh-TW')"
                class="text-sm text-gray-700 hover:!bg-[#eff6ff] hover:!text-[#0158fd] px-3 py-2.5 rounded-md"
                :aria-label="'切换到繁體中文'"
              >
                繁體中文
              </el-dropdown-item>
              <el-dropdown-item
                @click="switchLocale('en')"
                class="text-sm text-gray-700 hover:!bg-[#eff6ff] hover:!text-[#0158fd] px-3 py-2.5 rounded-md"
                :aria-label="'Switch to English'"
              >
                English
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </ClientOnly>

      <!-- 已登录：用户菜单 -->
      <ClientOnly>
        <el-dropdown v-if="token" class="relative nav-right-item" trigger="click" aria-label="用户菜单">
          <div class="nav-right-link cursor-pointer inline-flex items-center gap-2 py-1">
            <el-avatar :size="28" src="https://api.dicebear.com/9.x/pixel-art/svg?seed=John" alt="用户头像" class="!flex-shrink-0" />
            <span class="text-[15px] font-bold text-[#000]">{{ userInfo?.account }}</span>
            <Icon name="mdi:chevron-down" class="w-4 h-4 text-[#000]" />
          </div>
          <template #dropdown>
            <el-dropdown-menu class="w-64 p-2 bg-white shadow-lg rounded-lg border border-gray-100">
              <el-dropdown-item class="flex items-center gap-2 p-2.5 hover:!bg-gray-50 rounded-md" :aria-label="'用户信息'">
                <el-avatar :size="40" src="https://api.dicebear.com/9.x/pixel-art/svg?seed=John" alt="用户头像" />
                <div class="flex flex-col">
                  <span class="text-sm font-semibold text-gray-800">{{ userInfo?.name }}</span>
                  <span class="text-xs text-gray-500">电话号码：{{ userInfo?.phone || '未绑定' }}</span>
                </div>
              </el-dropdown-item>
              <el-divider class="!my-3" />
              <el-dropdown-item class="flex items-center gap-2 p-2.5 hover:!bg-gray-50 rounded-md">
                <Icon name="mdi:account" class="text-gray-600" />
                <span class="text-sm text-gray-700">
                  账户信息：{{ userInfo?.realNameVerified === '1' ? '已实名' : '未实名' }}
                </span>
              </el-dropdown-item>
              <el-dropdown-item
                class="flex items-center gap-2 p-2.5 hover:!bg-red-50 rounded-md"
                @click="login.logout"
                aria-label="退出登录"
              >
                <Icon name="mdi:logout" class="text-red-500" />
                <span class="text-sm text-red-500">{{ $t('logout') }}</span>
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </ClientOnly>

      <!-- 未登录：登录（文字链接）、免费注册（主按钮+图标，参考图布局） -->
      <template v-if="!token">
        <NuxtLink :to="localePath('/login')" class="nav-right-link" aria-label="登录">
          {{ $t('login') }}
        </NuxtLink>
        <NuxtLink
          :to="localePath('/regist')"
          class="nav-right-register inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0158fd] hover:bg-[#0146d6] text-white text-[15px] font-bold transition-colors"
          aria-label="注册"
        >
          <Icon name="mdi:gift-outline" class="w-5 h-5 shrink-0" />
          <span>{{ $t('register') }}</span>
        </NuxtLink>
      </template>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { menuData } from '@/constant/header';
import Products from './PcMenuModule/products.vue';
import Solutions from './PcMenuModule/solutions.vue';
import Services from './PcMenuModule/services.vue';
import Partnerships from './PcMenuModule/partnerships.vue';
import About from './PcMenuModule/about.vue';
import { useRouter, useRoute } from 'vue-router';
import { loginStore } from '@/store/modules/login/index';

const login = loginStore();
const localePath = useLocalePath();
const { myPush } = useLocaleRouter();
const userInfo: any = useState('userInfo'); // 直接获取 Ref
const token = useCookie('token');

const route = useRoute();
const { setLocale, locale } = useI18n();
const switchLocalePath = useSwitchLocalePath(); // 【新增】获取切换语言路径的方法
const router = useRouter();

// 修改后的切换函数
const switchLocale = async (newLocale: any) => {
  // 1. 获取目标语言对应的路径
  // 例如：当前在 /about，切换到 en，会得到 /en/about
  const path = switchLocalePath(newLocale);

  // 2. 强制跳转（这会自动处理 URL 变化、Cookie 设置和 setLocale）
  await navigateTo(path);
};

const toConsole = () => {
  if (!token.value) {
    window.$message?.warning('请先登录');
    myPush('/login');
  } else {
    myPush('/console');
  }
};
// 根据当前菜单名获取子菜单的组件
const getDom = (item: any) => {
  if (item.name === 'products') {
    return h(Products);
  } else if (item.name === 'solutions') {
    return h(Solutions);
  } else if (item.name === 'services') {
    return h(Services);
  } else if (item.name === 'partnerships') {
    return h(Partnerships);
  } else if (item.name === 'about') {
    return h(About);
  }
};
</script>

<style lang="scss" scoped>
// 菜单项样式
.menu-item {
  position: relative;
  padding: 8px 0;
}

// 菜单链接样式（左侧导航）
.menu-link {
  position: relative;
  display: inline-block;
  transition: color 0.3s ease;

  &::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 0;
    width: 100%;
    height: 2px;
    background-color: #409eff;
    transform: scaleX(0);
    transform-origin: bottom left;
    transition: transform 0.3s ease;
  }

  &:hover::after {
    transform: scaleX(1);
  }
}

// 右侧：语言/登录/注册 — 与左侧导航统一为文字链接风格
.nav-right-link {
  font-size: 16px;
  font-weight: bold;
  color: #000;
  text-decoration: none;
  position: relative;
  transition: color 0.2s ease;

  &::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 0;
    width: 100%;
    height: 2px;
    background-color: #409eff;
    transform: scaleX(0);
    transform-origin: bottom left;
    transition: transform 0.2s ease;
  }

  &:hover {
    color: #409eff;
  }
  &:hover::after {
    transform: scaleX(1);
  }

  // 注册作为主操作：蓝色文字，hover 时下划线
  &--primary {
    color: #0158fd;
    &:hover {
      color: #0146d6;
    }
    &::after {
      background-color: #0158fd;
    }
  }
}

// 下拉盒子样式
.dropdown-box {
  width: 100vw; // 宽度占满视口
  top: calc(100% + 4px); // 在一级菜单下方留 4px 间隙
  transform: scaleY(0); // 默认缩放到 0（隐藏）
  opacity: 0; // 默认透明
  transform-origin: top; // 从顶部开始缩放
  transition: transform 0.5s ease-in-out, opacity 0.3s ease-in-out; // 添加过渡效果
}

// 鼠标悬停时显示下拉盒子
.group:hover .dropdown-box {
  transform: scaleY(1); // 缩放到原始大小
  opacity: 1; // 完全显示
}
</style>
