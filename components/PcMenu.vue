<template>
  <div class="flex items-center w-full h-full gap-x-16">
    <!-- 左侧菜单 -->
    <div class="left flex-[5.4] relative">
      <ul class="grid grid-cols-6 gap-2">
        <li v-for="(item, index) in menuData" :key="index" class="menu-item relative group">
          <NuxtLink
            :to="localePath('/')"
            class="menu-link font-bold text-[16px] text-[#000] hover:text-blue-500"
            :aria-label="`${useSysBaseConfig('RUNXIN_SYS_NAME')}首页`"
          >
            {{ $t(item.name) }}
          </NuxtLink>

          <!-- 下拉盒子 -->
          <div
            v-if="item.children && item.children.length > 0"
            class="dropdown-box cursor-pointer fixed left-0 rounded-b-lg overflow-hidden z-50"
            :aria-labelledby="`submenu-${index}`"
          >
            <div class="dropdown-content p-4">
              <el-scrollbar height="410px" class="px-4 md:px-16">
                <component :is="getDom(item)" :data="item" />
              </el-scrollbar>
            </div>
          </div>
        </li>
      </ul>
    </div>

    <!-- 右侧按钮 -->
    <div class="right flex-[2] flex justify-end gap-x-6 items-center">
      <!-- 语言切换下拉菜单 -->
      <ClientOnly>
        <el-dropdown trigger="click" class="relative" aria-label="语言选择菜单">
          <!-- 增加 aria-label -->
          <span
            class="el-dropdown-link text-[16px] font-bold text-gray-800 cursor-pointer px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-all duration-300 flex items-center gap-1.5 shadow-sm"
          >
            <span class="text-nowrap"> {{ $t('header.language') }}</span>
            <Icon name="mdi:chevron-down" class="w-4 h-4 text-gray-600" />
          </span>
          <template #dropdown>
            <el-dropdown-menu class="mt-2 p-1 bg-white shadow-md rounded-lg border border-gray-100">
              <el-dropdown-item
                @click="switchLocale('zh')"
                class="text-sm text-gray-700 hover:bg-blue-50 px-4 py-2 rounded"
                :aria-label="'切换到简体中文'"
              >
                简体中文
              </el-dropdown-item>
              <el-dropdown-item
                @click="switchLocale('zh-TW')"
                class="text-sm text-gray-700 hover:bg-blue-50 px-4 py-2 rounded"
                :aria-label="'切换到繁體中文'"
              >
                繁體中文
              </el-dropdown-item>
              <el-dropdown-item
                @click="switchLocale('en')"
                class="text-sm text-gray-700 hover:bg-blue-50 px-4 py-2 rounded"
                :aria-label="'Switch to English'"
              >
                English
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </ClientOnly>

      <!-- 现有按钮 -->
      <ElButton
        v-if="token"
        @click="toConsole"
        link
        class="!text-[16px] font-bold !text-[#000] hover:!text-blue-500"
        aria-label="访问控制台"
      >
        {{ $t('console') }}
      </ElButton>

      <ClientOnly>
        <!-- 个人中心下拉菜单 -->
        <el-dropdown v-if="token" class="relative" trigger="click" aria-label="用户菜单">
          <!-- 增加 aria-label -->
          <!-- 触发器：头像和用户名 -->
          <div class="flex items-center gap-2 cursor-pointer p-2 hover:bg-gray-100 rounded">
            <el-avatar :size="36" src="https://api.dicebear.com/9.x/pixel-art/svg?seed=John" alt="用户头像" />
            <!-- 增加 alt 属性 -->
            <span class="text-sm font-medium text-gray-700">{{ userInfo?.account }}</span>
            <Icon name="mdi:chevron-down" class="text-gray-500" />
          </div>

          <!-- 下拉菜单 -->
          <template #dropdown>
            <el-dropdown-menu class="w-64 p-2 bg-white shadow-lg rounded-md">
              <!-- 用户信息 -->
              <el-dropdown-item class="flex items-center gap-2 p-2 hover:bg-gray-50" :aria-label="'用户信息'">
                <!-- 增加 aria-label -->
                <el-avatar :size="40" src="https://api.dicebear.com/9.x/pixel-art/svg?seed=John" alt="用户头像" />
                <!-- 增加 alt 属性 -->
                <div class="flex flex-col">
                  <span class="text-sm font-semibold text-gray-800">{{ userInfo?.name }}</span>
                  <span class="text-xs text-gray-500">电话号码：{{ userInfo?.phone || '未绑定' }}</span>
                </div>
              </el-dropdown-item>

              <!-- 分割线 -->
              <el-divider class="!my-3" />

              <!-- 账户信息 -->
              <el-dropdown-item class="flex items-center gap-2 p-2 hover:bg-gray-50">
                <Icon name="mdi:account" class="text-gray-600" />
                <span class="text-sm text-gray-700">
                  账户信息：{{ userInfo?.realNameVerified === '1' ? '已实名' : '未实名' }}
                </span>
              </el-dropdown-item>

              <!-- 退出登录 -->
              <el-dropdown-item
                class="flex items-center gap-2 p-2 hover:bg-gray-50"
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

      <!-- 登录按钮 -->
      <NuxtLink v-if="!token" :to="localePath('/login')" class="inline-block">
        <ElButton 
          class="!text-[15px] !px-5 !py-2 !h-[40px] !font-medium !bg-[#f8f9fa] hover:!bg-[#e9ecef] !text-[#495057] hover:!text-[#0158fd] !border !border-[#dee2e6] hover:!border-[#0158fd] !rounded-lg !transition-all !duration-200" 
          aria-label="登录"
        >
          {{ $t('login') }}
        </ElButton>
      </NuxtLink>

      <!-- 注册按钮 -->
      <NuxtLink v-if="!token" :to="localePath('/regist')" class="inline-block">
        <ElButton
          class="!text-[15px] !px-5 !py-2 !h-[40px] !font-medium !bg-[#0158fd] hover:!bg-[#0146d6] !text-white hover:!text-white !border !border-[#0158fd] hover:!border-[#0146d6] !rounded-lg !transition-all !duration-200"
          aria-label="注册"
        >
          {{ $t('register') }}
        </ElButton>
      </NuxtLink>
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

// 菜单链接样式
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
