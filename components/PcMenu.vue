<template>
  <div class="flex items-center w-full h-full">
    <!-- 导航紧挨 Logo 左侧排列，消除 Logo 与导航间的大块留白 -->
    <nav class="nav-left flex items-center relative shrink-0">
      <ul class="flex flex-wrap items-center gap-x-1.5 xl:gap-x-2">
        <li v-for="(item, index) in menuData" :key="index" class="menu-item relative group">
          <!-- 有子菜单：不跳转，仅展开下拉 -->
          <span
            v-if="item.children && item.children.length > 0"
            class="menu-link text-[13px] xl:text-[14px] text-slate-700 hover:text-blue-600 cursor-pointer"
            :class="{ 'is-active': isMenuActive(item) }"
            :aria-label="`${useSysBaseConfig('RUNXIN_SYS_NAME')} - ${$t(item.name)}`"
          >
            {{ $t(item.name) }}
          </span>
          <!-- 无子菜单：可点击跳转 -->
          <NuxtLink
            v-else
            :to="localePath(item.path || '/')"
            class="menu-link text-[13px] xl:text-[14px] text-slate-700 hover:text-blue-600"
            :class="{ 'is-active': isMenuActive(item) }"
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

    <div class="nav-right ml-auto shrink-0 flex items-center gap-x-3 xl:gap-x-4">
      <!-- 控制台（放在右侧） -->
      <NuxtLink :to="localePath('/console')" class="nav-right-link" aria-label="控制台">
        {{ $t('console') }}
      </NuxtLink>

      <!-- 语言切换（企业风，与全局一致） -->
      <ClientOnly>
        <el-dropdown trigger="hover" class="relative nav-right-item" popper-class="lang-dropdown-popper" aria-label="语言选择菜单">
          <span
            class="nav-right-link cursor-pointer flex items-center gap-1"
            :aria-label="`${$t('header.language')}`"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10"/>
              <line x1="2" y1="12" x2="22" y2="12"/>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
            </svg>
            {{ $t('header.language') }}
          </span>
          <template #dropdown>
            <el-dropdown-menu class="lang-dropdown-menu">
              <el-dropdown-item
                @click="switchLocale('zh')"
                class="lang-dropdown-item"
                :aria-label="'切换到简体中文'"
              >
                简体中文
              </el-dropdown-item>
              <el-dropdown-item
                @click="switchLocale('zh-TW')"
                class="lang-dropdown-item"
                :aria-label="'切换到繁體中文'"
              >
                繁體中文
              </el-dropdown-item>
              <el-dropdown-item
                @click="switchLocale('en')"
                class="lang-dropdown-item"
                :aria-label="'Switch to English'"
              >
                English
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </ClientOnly>

      <!-- 已登录：用户菜单（企业风，与全局样式统一） -->
      <ClientOnly>
        <el-dropdown v-if="token" class="relative nav-right-item" trigger="hover" placement="bottom-end" popper-class="user-menu-popper" aria-label="用户菜单">
          <div class="user-trigger cursor-pointer inline-flex items-center gap-2.5 py-1 pr-1 pl-0.5 transition-colors">
            <el-avatar :size="28" class="!flex-shrink-0 user-trigger__avatar">
              <template #default>
                <span class="text-sm font-semibold text-primary-600">{{ (userInfo?.account || 'U').slice(0, 1).toUpperCase() }}</span>
              </template>
            </el-avatar>
            <span class="text-[13px] font-normal text-gray-800">{{ userInfo?.account }}</span>
            <Icon name="mdi:chevron-down" class="w-4 h-4 text-gray-500 transition-transform" />
          </div>
          <template #dropdown>
            <div class="user-dropdown">
              <!-- 账户余额 -->
              <div class="user-dropdown__balance">
                <div class="user-dropdown__balance-label">{{ $t('console_index.accountBalance') }}</div>
                <div class="user-dropdown__balance-value">{{ balanceText }}<span v-if="currencyUnit" class="user-dropdown__balance-unit">{{ currencyUnit }}</span></div>
                <NuxtLink :to="localePath('/console/payment')" class="user-dropdown__balance-btn">
                  {{ $t('livePay.recharge_now') }}
                </NuxtLink>
              </div>
              <div class="user-dropdown__divider" />
              <!-- 导航链接 -->
              <nav class="user-dropdown__nav">
                <NuxtLink :to="localePath('/console')" class="user-dropdown__nav-item">
                  <span>{{ $t('console_index.accountCenter') }}</span>
                  <span v-if="userInfo?.realNameVerified !== '1'" class="user-dropdown__tag user-dropdown__tag--warn">
                    {{ $t('console_index.unrealNamed') }}
                  </span>
                </NuxtLink>
                <NuxtLink :to="localePath('/console/money')" class="user-dropdown__nav-item">
                  {{ $t('console_index.transactionDetails') }}
                </NuxtLink>
                <NuxtLink :to="localePath('/console/order')" class="user-dropdown__nav-item">
                  {{ $t('console_index.orderManagement') }}
                </NuxtLink>
                <button type="button" class="user-dropdown__nav-item user-dropdown__nav-item--logout" @click="login.logout" aria-label="退出登录">
                  {{ $t('logout') }}
                </button>
              </nav>
            </div>
          </template>
        </el-dropdown>
      </ClientOnly>

      <!-- 未登录：登录（文字链接）、免费注册（蓝底白字圆角+阴影按钮） -->
      <template v-if="!token">
        <NuxtLink :to="localePath('/login')" class="nav-right-link" aria-label="登录">
          {{ $t('login') }}
        </NuxtLink>
        <NuxtLink
          :to="localePath('/regist')"
          class="nav-right-register"
          aria-label="注册"
        >
          {{ $t('register') }}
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

// 从 /member/balance/detail 接口拉取的余额（与控制台、充值页一致）
const balanceFromApi = ref<number | string | null>(null);

async function fetchBalance() {
  if (!token.value) return;
  try {
    const { data: res } = await useApiFetch('/balance/detail');
    if (res?.code === 200 && res?.data != null) {
      const b = res.data.balance;
      balanceFromApi.value = b != null && b !== '' ? Number(b) : null;
    }
  } catch (_) {
    balanceFromApi.value = null;
  }
}

onMounted(() => {
  fetchBalance();
});

// 账户余额展示：优先用接口 /member/balance/detail 的 balance，否则 userInfo.balance，再否则 0.00
const balanceText = computed(() => {
  if (balanceFromApi.value != null) return Number(balanceFromApi.value).toFixed(2);
  const b = userInfo?.value?.balance ?? userInfo?.balance;
  if (b != null && b !== '') return Number(b).toFixed(2);
  return '0.00';
});

// 金额单位（与收支明细、订单列表一致，从配置键获取）
const currencyUnit = computed(() => useSysBaseConfig('PAYMENT_AMOUNT_UNIT') || '');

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

const normalizePath = (path?: string) => {
  if (!path) return '/';
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return normalized.replace(/\/+$/, '') || '/';
};

const stripLocalePrefix = (path: string) => {
  const normalized = normalizePath(path);
  const localeCodes = ['zh', 'zh-TW', 'en'];
  const matchedLocale = localeCodes.find((code) => normalized === `/${code}` || normalized.startsWith(`/${code}/`));
  return matchedLocale ? normalizePath(normalized.replace(`/${matchedLocale}`, '') || '/') : normalized;
};

const isPathActive = (targetPath?: string) => {
  const target = stripLocalePrefix(normalizePath(targetPath));
  const current = stripLocalePrefix(route.path);
  if (target === '/') return current === '/';
  return current === target || current.startsWith(`${target}/`);
};

const isMenuActive = (item: any) => {
  if (isPathActive(item?.path)) return true;
  return Array.isArray(item?.children) && item.children.some((child: any) => isPathActive(child?.path));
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
  display: inline-flex;
  align-items: center;
  height: 36px;
  padding: 0 13px;
  border-radius: 999px;
  transition: color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;

  &::after {
    content: '';
    position: absolute;
    bottom: 4px;
    left: 50%;
    width: 16px;
    height: 2px;
    border-radius: 999px;
    background-color: #2563eb;
    transform: translateX(-50%) scaleX(0);
    transform-origin: center;
    transition: transform 0.2s ease;
  }

  &:hover,
  &.router-link-active,
  &.is-active {
    color: #2563eb;
    background: rgba(37, 99, 235, 0.08);
    box-shadow: inset 0 0 0 1px rgba(37, 99, 235, 0.08);
  }

  &:hover::after {
    transform: translateX(-50%) scaleX(1);
  }

  &.router-link-active::after,
  &.is-active::after {
    transform: translateX(-50%) scaleX(1);
  }
}

// 右侧：语言/登录/注册 — 与左侧导航统一为文字链接风格
.nav-right-link {
  font-size: 13px;
  font-weight: 500;
  color: #334155;
  text-decoration: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  height: 34px;
  padding: 0 10px;
  border-radius: 999px;
  transition: color 0.2s ease, background-color 0.2s ease;

  &::after {
    display: none;
  }

  &:hover,
  &.router-link-active,
  &.is-active {
    color: #2563eb;
    background: rgba(37, 99, 235, 0.08);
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

/* 免费注册：蓝底白字、圆角、阴影按钮（参考图） */
.nav-right-register {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 96px;
  height: 38px;
  padding: 0 18px;
  font-size: 14px;
  font-weight: 700;
  color: #fff;
  background: linear-gradient(135deg, #2563eb 0%, #0b5cff 55%, #0284c7 100%);
  border: none;
  border-radius: 999px;
  text-decoration: none;
  box-shadow: 0 10px 22px rgba(37, 99, 235, 0.24);
  transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
}

.nav-right-register:hover {
  filter: brightness(1.04);
  transform: translateY(-1px);
  box-shadow: 0 12px 26px rgba(37, 99, 235, 0.32);
  color: #fff;
}

// 下拉盒子样式
.dropdown-box {
  width: 100vw; // 宽度占满视口
  top: 60px; // 对应 header 高度
  transform: scaleY(0); // 默认缩放到 0（隐藏）
  opacity: 0; // 默认透明
  transform-origin: top; // 从顶部开始缩放
  transition: transform 0.5s ease-in-out, opacity 0.3s ease-in-out; // 添加过渡效果
}

@media (min-width: 1280px) {
  .dropdown-box {
    top: 67.8px;
  }
}

// 鼠标悬停时显示下拉盒子
.group:hover .dropdown-box {
  transform: scaleY(1); // 缩放到原始大小
  opacity: 1; // 完全显示
}

/* 已登录：触发区（无边框、无背景、无阴影，与导航一致） */
.user-trigger {
  border: none !important;
  outline: none;
  box-shadow: none !important;
  background: transparent !important;
}

.user-trigger:hover {
  background: transparent !important;
}

.user-trigger__avatar {
  background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
  color: var(--el-color-primary);
}

/* 已登录：下拉面板（企业风：无硬边框，轻阴影） */
.user-dropdown {
  min-width: 220px;
  padding: 0;
  background: #fff;
  border-radius: 6px;
  border: none;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06), 0 0 1px rgba(0, 0, 0, 0.04);
  overflow: hidden;
}

.user-dropdown__balance {
  padding: 10px 12px;
  text-align: center;
}

.user-dropdown__balance-label {
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 2px;
}

.user-dropdown__balance-value {
  font-size: 16px;
  font-weight: 600;
  color: #111827;
  margin-bottom: 8px;
}

.user-dropdown__balance-unit {
  margin-left: 4px;
  font-size: 12px;
  font-weight: 400;
  color: #6b7280;
}

.user-dropdown__balance-btn {
  display: block;
  width: 100%;
  padding: 6px 12px;
  font-size: 13px;
  font-weight: 500;
  color: #fff;
  background: var(--el-color-primary, #409eff);
  border: none;
  border-radius: 6px;
  text-align: center;
  text-decoration: none;
  transition: opacity 0.2s, filter 0.2s;
}

.user-dropdown__balance-btn:hover {
  opacity: 0.95;
  filter: brightness(1.05);
  color: #fff;
}

.user-dropdown__divider {
  height: 1px;
  background: #f1f5f9;
  margin: 0;
}

.user-dropdown__nav {
  display: flex;
  flex-direction: column;
  padding: 4px 0;
}

.user-dropdown__nav-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 8px 12px;
  font-size: 13px;
  font-weight: 500;
  color: #111827;
  background: transparent;
  border: none;
  width: 100%;
  text-align: left;
  text-decoration: none;
  cursor: pointer;
  transition: background 0.2s;
  box-sizing: border-box;
}

.user-dropdown__nav-item:hover {
  background: #f3f4f6;
}

.user-dropdown__nav-item--logout {
  color: #dc2626;
}

.user-dropdown__nav-item--logout:hover {
  background: #fef2f2;
}

.user-dropdown__tag {
  flex-shrink: 0;
  padding: 1px 6px;
  font-size: 11px;
  font-weight: 500;
  border-radius: 999px;
  white-space: nowrap;
}

.user-dropdown__tag--warn {
  color: #fff;
  background: #f97316;
}
</style>

<style lang="scss">
/* 去掉 el-dropdown 触发元素的默认 outline/border */
.nav-right-item.el-dropdown {
  outline: none !important;
  border: none !important;
  box-shadow: none !important;

  &:focus,
  &:focus-visible {
    outline: none !important;
    border: none !important;
    box-shadow: none !important;
  }

  .el-tooltip__trigger:focus-visible {
    outline: none !important;
  }
}

/* 语言下拉：企业风，无硬边框、轻阴影，与用户下拉一致（非 scoped，popper 在 body） */
.lang-dropdown-popper {
  .lang-dropdown-menu.el-dropdown-menu {
    min-width: 112px;
    padding: 4px 0;
    margin-top: 4px;
    border: none;
    border-radius: 6px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06), 0 0 1px rgba(0, 0, 0, 0.04);
    background: #fff;
  }

  .lang-dropdown-menu .el-dropdown-menu__item.lang-dropdown-item {
    font-size: 13px;
    color: #374151;
    padding: 8px 12px;
    border-radius: 4px;
    transition: background 0.15s, color 0.15s;
  }

  .lang-dropdown-menu .el-dropdown-menu__item.lang-dropdown-item:hover {
    background: #f3f4f6;
    color: var(--el-color-primary, #409eff);
  }
}
</style>
