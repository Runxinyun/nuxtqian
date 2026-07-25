<template>
  <div class="console-header">
    <NuxtLink :to="localePath('/')" class="logo-wrapper">
      <el-image
        class="logo-image"
        fit="cover"
        :src="siteLogo"
        alt="logo"
      >
        <template #error>
          <el-skeleton variant="image" class="flex w-[106px] h-[36px]" :rows="0" animated />
        </template>
      </el-image>
    </NuxtLink>

    <div class="header-right">
      <Icon
        @click="drawer = true"
        :name="drawer ? 'mdi:close' : 'material-symbols:lists-rounded'"
        class="mobile-menu-icon"
      />
      <!-- 右侧：官方首页、工单列表（仅桌面端）、语言、用户 -->
      <div class="console-nav-right">
        <span class="console-nav-pc-only">
          <!-- 返回首页 -->
          <NuxtLink :to="localePath('/')" class="console-nav-link">
            <Icon name="mdi:monitor" class="console-nav-link-icon" />
            {{ $t('home') }}
          </NuxtLink>
          <!-- 站内信（不跳转） -->
          <span class="console-nav-link">
            <el-badge :value="unreadCount || ''" :hidden="!unreadCount" class="console-nav-badge">
              <Icon name="mdi:bell-outline" class="console-nav-link-icon" />
            </el-badge>
            {{ $t('console_index.notification') }}
          </span>
          <!-- 费用 -->
          <NuxtLink :to="localePath('/console/money')" class="console-nav-link">
            <Icon name="mdi:credit-card-outline" class="console-nav-link-icon" />
            {{ $t('console_index.finance') }}
          </NuxtLink>
          <!-- 工单 -->
          <NuxtLink :to="localePath('/console/service')" class="console-nav-link">
            <Icon name="mdi:clipboard-text-outline" class="console-nav-link-icon" />
            {{ $t('console_index.ticketList') }}
          </NuxtLink>
        </span>
        <!-- 语言切换 -->
        <el-dropdown trigger="hover" class="console-nav-right-item" popper-class="lang-dropdown-popper">
          <span class="console-nav-link" :aria-label="$t('header.language')">
            <Icon name="mdi:translate" class="console-nav-link-icon" />
            {{ $t('header.language') }}
          </span>
          <template #dropdown>
            <el-dropdown-menu class="lang-dropdown-menu">
              <el-dropdown-item @click="switchLocale('zh')" class="lang-dropdown-item">简体中文</el-dropdown-item>
              <el-dropdown-item @click="switchLocale('zh-TW')" class="lang-dropdown-item">繁體中文</el-dropdown-item>
              <el-dropdown-item @click="switchLocale('en')" class="lang-dropdown-item">English</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>

        <!-- 个人中心：头像 + 账号 + 下拉，悬停展开 -->
        <el-dropdown trigger="hover" @command="handleUserCommand" class="console-nav-right-item" placement="bottom-end" popper-class="user-dropdown-popper">
          <div class="console-user-trigger">
            <el-avatar :size="28" class="console-user-trigger__avatar">
              <template #default>
                <span class="console-user-trigger__letter">{{ (home.userInfo?.account || 'U').slice(0, 1).toUpperCase() }}</span>
              </template>
            </el-avatar>
            <span class="console-user-trigger__account">{{ home.userInfo?.account || '' }}</span>
            <Icon name="mdi:chevron-down" class="console-user-trigger__chevron" />
          </div>
          <template #dropdown>
            <el-dropdown-menu class="user-dropdown-menu">
              <el-dropdown-item command="baseInfo" :class="{ 'is-active': isUserMenuActive('baseInfo') }">
                <span class="user-menu-item">
                  <Icon name="mdi:card-account-details-outline" class="user-menu-icon" />
                  <span>{{ $t('console_index.basicInfo') }}</span>
                </span>
              </el-dropdown-item>
              <el-dropdown-item command="safesetting" :class="{ 'is-active': isUserMenuActive('safesetting') }">
                <span class="user-menu-item">
                  <Icon name="mdi:lock-outline" class="user-menu-icon" />
                  <span>{{ $t('reset_password') }}</span>
                </span>
              </el-dropdown-item>
              <el-dropdown-item command="verified" :class="{ 'is-active': isUserMenuActive('verified') }">
                <span class="user-menu-item">
                  <Icon name="mdi:shield-check-outline" class="user-menu-icon" />
                  <span>{{ $t('console_index.realNameAuth') }}</span>
                </span>
              </el-dropdown-item>
              <el-dropdown-item divided command="logout" class="user-menu-logout">
                <span class="user-menu-item">
                  <Icon name="mdi:logout" class="user-menu-icon" />
                  <span>{{ $t('console_index.logout') }}</span>
                </span>
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>
  </div>
  <el-drawer style="width: 100%" direction="ltr" v-model="drawer" :show-close="false" title="">
    <template #header="{ close, titleId, titleClass }">
      <div class="drawer-header-inner flex items-center">
        <el-image
          class="w-[140px] h-[48px]"
          fit="contain"
          :src="siteLogo"
          alt="logo"
        >
          <template #error>
            <el-skeleton variant="image" class="flex w-[140px] h-[48px]" :rows="0" animated />
          </template>
        </el-image>
      </div>
    </template>
    <ConsoleNav />
  </el-drawer>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import ConsoleNav from '@/components/console-nav/index.vue';
import { loginStore } from '@/store/modules/login/index';
import { homeStore } from '@/store/modules/home';
const home = homeStore();
// 站内信未读数（可后续接入真实数据）
const unreadCount = computed(() => (home as any).unreadCount || 0);

const { myPush } = useLocaleRouter();
const localePath = useLocalePath();

const login = loginStore();
const drawer = ref(false);
const { locale, setLocale } = useI18n();
const route = useRoute();
const siteLogo = computed(() => useSysBaseConfig('RUNXIN_SYS_LOGO') || '');

// 处理语言切换
function switchLocale(newLocale: any) {
  setLocale(newLocale);
}

// 当前页面对应下拉项高亮（兼容带语言前缀的 path）
const isUserMenuActive = (command: string) => {
  const path = route.path;
  if (command === 'baseInfo') return path.includes('/console/baseInfo');
  if (command === 'safesetting') return path.includes('/console/safesetting');
  if (command === 'verified') return path.includes('/console/verified');
  return false;
};

// 处理个人中心命令：跳转或退出
const handleUserCommand = (command: string) => {
  if (command === 'logout') {
    login.logout();
    return;
  }
  if (command === 'baseInfo') {
    myPush('/console/baseInfo');
  } else if (command === 'safesetting') {
    myPush('/console/safesetting');
  } else if (command === 'verified') {
    myPush('/console/verified');
  }
};
// 监听路由变化，更新 activePath
watch(
  () => route.path,
  (newPath) => {
    drawer.value = false;
  }
);
</script>

<style lang="scss" scoped>
/* 主Header样式 */
.console-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 24px;
  background: #f7f8fa;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  border-bottom: 1px solid #e5e7eb;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
  
  &:hover {
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  }
  
  @media (max-width: 768px) {
    padding: 10px 12px;
  }
}

/* Logo区域：无背景，直接显示 LOGO */
.logo-wrapper {
  display: none;
  padding: 4px 0;
  background: transparent;
  border: none;
  transition: opacity 0.2s ease;
  
  @media (min-width: 768px) {
    display: block;
  }
  
  &:hover {
    opacity: 0.85;
  }
  
  .logo-image {
    width: 106px;
    height: 36px;
    cursor: pointer;
    display: block;
  }
}

/* 官方首页、工单列表：仅桌面端显示，手机端隐藏；与语言/用户保持统一间距 */
.console-nav-pc-only {
  display: none;
  align-items: center;
  gap: 4px;
  @media (min-width: 768px) {
    display: inline-flex;
  }
}

/* 右侧链接之间的分隔符 */
.console-nav-divider {
  color: #d1d5db;
  font-size: 12px;
  user-select: none;
}

/* 右侧区域 */
.header-right {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  
  @media (min-width: 768px) {
    justify-content: flex-end;
    width: auto;
  }
}

/* 移动端菜单图标 */
.mobile-menu-icon {
  display: block;
  font-size: 28px;
  color: #1f2937;
  cursor: pointer;
  transition: all 0.3s;
  
  &:hover {
    transform: scale(1.1);
    color: #3b82f6;
  }
  
  @media (min-width: 768px) {
    display: none;
  }
}

/* 右侧区域：与首页一致，文字链接 + 用户信息 */
.console-nav-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.console-nav-right-item {
  display: inline-flex;
  align-items: center;
}

/* 语言：文字链接 + 下划线 hover，与首页 nav-right-link 一致 */
.console-nav-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 13px;
  font-weight: 500;
  color: #000;
  cursor: pointer;
  padding: 5px 10px;
  border-radius: 6px;
  transition: background 0.2s, color 0.2s;
  white-space: nowrap;

  &:hover {
    background: rgba(0, 0, 0, 0.06);
    color: #1677ff;
  }
}

.console-nav-link-icon {
  font-size: 16px;
  flex-shrink: 0;
}

.console-nav-badge {
  display: inline-flex;
  align-items: center;
}

/* 用户触发区：头像 + 账号 + 下拉箭头，与首页 user-trigger 一致 */
.console-user-trigger {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 4px 4px 4px 0;
  cursor: pointer;
  border: none;
  outline: none;
  background: transparent;
  transition: color 0.2s;
}

.console-user-trigger:hover {
  color: #409eff;
}

.console-user-trigger__avatar {
  flex-shrink: 0;
  background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
  color: var(--el-color-primary);
}

.console-user-trigger__letter {
  font-size: 13px;
  font-weight: 600;
  color: var(--el-color-primary);
}

.console-user-trigger__account {
  font-size: 14px;
  font-weight: 400;
  color: #1f2937;
}

.console-user-trigger__chevron {
  width: 18px;
  height: 18px;
  color: #6b7280;
  transition: transform 0.2s, color 0.2s;
}

.console-user-trigger:hover .console-user-trigger__chevron {
  color: #409eff;
}
</style>

<style lang="scss">
.el-drawer.ltr {
  width: 72vw !important;
}

/* 抽屉头部：去掉左侧留白，避免手机端 LOGO 旁多出空白 */
.el-drawer__header {
  margin: 0 !important;
  padding: 12px 16px !important;
}

.el-drawer__header .drawer-header-inner {
  margin: 0;
  padding: 0;
  width: 100%;
}

.el-drawer__body {
  padding-left: 0 !important;
}

/* 美化下拉菜单 */
.el-dropdown-menu {
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  padding: 8px 0;
  min-width: 200px;
}

/* 控制台语言下拉（与首页一致） */
.lang-dropdown-menu {
  min-width: 120px !important;
}
.lang-dropdown-menu .lang-dropdown-item {
  font-size: 14px;
}

/* 个人中心下拉：白底、简洁四项 */
.user-dropdown-menu {
  padding: 6px 0 !important;
  min-width: 160px !important;
}

.user-dropdown-menu .el-dropdown-menu__item {
  padding: 10px 16px !important;
  font-size: 14px;
  line-height: 1.4;
}

.user-dropdown-menu .user-menu-item {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #606266;
}

.user-dropdown-menu .user-menu-icon {
  font-size: 18px;
  color: #909399;
  flex-shrink: 0;
}

.user-dropdown-menu .el-dropdown-menu__item.is-active .user-menu-item,
.user-dropdown-menu .el-dropdown-menu__item.is-active .user-menu-icon {
  color: #409eff;
}

.user-dropdown-menu .el-dropdown-menu__item:hover .user-menu-item,
.user-dropdown-menu .el-dropdown-menu__item:hover .user-menu-icon {
  color: #409eff;
}

.user-dropdown-menu .user-menu-logout:hover .user-menu-item,
.user-dropdown-menu .user-menu-logout:hover .user-menu-icon {
  color: #f56c6c;
}

/* 用户信息区域（保留兼容） */
.user-info {
  padding: 0 12px;
  cursor: default;
}

/* 禁用项的默认样式覆盖 */
:deep(.el-dropdown-menu__item.is-disabled) {
  color: #606266;
  opacity: 1;
}

.text-sm {
  font-size: 14px;
}
</style>
