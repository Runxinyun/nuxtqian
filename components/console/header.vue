<template>
  <div class="console-header">
    <NuxtLink :to="localePath('/')" class="logo-wrapper">
      <el-image
        class="logo-image"
        fit="cover"
        :src="useSysBaseConfig('RUNXIN_SYS_LOGO')"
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
      <div class="action-buttons">
        <!-- 语言切换下拉框 -->
        <el-dropdown trigger="click">
          <span class="action-button">
            <Icon name="tabler:language" class="action-icon" />
          </span>
          <template #dropdown>
            <el-dropdown-menu class="language-menu">
              <el-dropdown-item @click="switchLocale('zh')" class="language-item">
                <div class="flex items-center gap-2">
                  <Icon name="twemoji:flag-china" class="text-lg" />
                  <span>中文</span>
                </div>
              </el-dropdown-item>
              <el-divider class="!my-2" />

              <el-dropdown-item @click="switchLocale('zh-TW')" class="language-item">
                <div class="flex items-center gap-2">
                  <Icon name="twemoji:flag-united-kingdom" class="text-lg" />
                  <span>繁體中文</span>
                </div>
              </el-dropdown-item>
              <el-divider class="!my-2" />

              <el-dropdown-item @click="switchLocale('en')" class="language-item">
                <div class="flex items-center gap-2">
                  <Icon name="twemoji:flag-taiwan" class="text-lg" />
                  <span>English</span>
                </div>
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>

        <!-- 个人中心下拉框 -->
        <el-dropdown trigger="click" @command="handleUserCommand">
          <span class="action-button">
            <Icon name="material-symbols:account-circle-full" class="action-icon" />
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <!-- 用户信息 -->
              <el-dropdown-item class="user-info cursor-default hover:!bg-transparent" aria-disabled="true">
                <div class="flex flex-col text-gray-800 py-2" @click.stop>
                  <div class="flex items-center gap-2">
                    <Icon name="mdi:account" class="text-lg text-blue-500" />
                    <span class="text-sm">{{ $t('console_index.username') }}: {{ home.userInfo?.account }}</span>
                  </div>

                  <el-divider class="!my-2" />
                  <div class="flex items-center gap-2 mt-1">
                    <Icon name="mdi:phone" class="text-lg text-green-500" />
                    <span class="text-sm">
                      {{ $t('console_index.phoneNumber') }}: {{ home.userInfo?.phone || $t('console_index.unbound') }}
                    </span>
                  </div>
                  <el-divider class="!my-2" />

                  <div class="flex items-center gap-2 mt-1">
                    <Icon
                      :name="home.userInfo?.realNameVerified === '1' ? 'mdi:check-circle' : 'mdi:alert-circle'"
                      :class="['text-lg', home.userInfo?.realNameVerified === '1' ? 'text-green-500' : 'text-red-500']"
                    />
                    <span class="text-sm">
                      {{ $t('console_index.realNameAuth') }}:
                      {{
                        home.userInfo?.realNameVerified === '1'
                          ? $t('console_index.realNamed')
                          : $t('console_index.unrealNamed')
                      }}
                    </span>
                  </div>
                </div>
              </el-dropdown-item>

              <!-- 分割线与退出登录 -->
              <el-dropdown-item divided @click="login.logout" class="logout-item">
                <div class="flex items-center gap-2 text-gray-700 hover:text-red-500">
                  <Icon name="mdi:logout" class="text-lg" />
                  <span>{{ $t('console_index.logout') }}</span>
                </div>
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>
  </div>
  <el-drawer style="width: 100%" direction="ltr" v-model="drawer" :show-close="false" title="I am the title">
    <template #header="{ close, titleId, titleClass }">
      <div class="flex items-center">
        <el-image
          class="w-[140px] h-[48px]"
          fit="contain"
          :src="useSysBaseConfig('RUNXIN_SYS_LOGO')"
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

const { myPush } = useLocaleRouter();
const localePath = useLocalePath();

const login = loginStore();
const drawer = ref(false);
const { locale, setLocale } = useI18n();
const route = useRoute();

// 处理语言切换
function switchLocale(newLocale: any) {
  setLocale(newLocale);
}

// 处理个人中心命令
const handleUserCommand = (command: string) => {
  if (command === 'logout') {
    console.log('退出登录');
    // 这里可以添加退出登录逻辑，例如清空 token 并跳转到登录页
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

/* Logo区域 */
.logo-wrapper {
  display: none;
  padding: 6px 12px;
  background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
  border-radius: 8px;
  border: 1px solid #bae6fd;
  transition: all 0.3s ease;
  
  @media (min-width: 768px) {
    display: block;
  }
  
  &:hover {
    transform: translateY(-1px);
    background: linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%);
    border-color: #7dd3fc;
    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.15);
  }
  
  .logo-image {
    width: 106px;
    height: 36px;
    cursor: pointer;
  }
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

/* 操作按钮组 */
.action-buttons {
  display: flex;
  align-items: center;
  gap: 8px;
}

/* 单个操作按钮 */
.action-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: #f3f4f6;
  border: 1px solid #e5e7eb;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: #e5e7eb;
    border-color: #d1d5db;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
  
  &:active {
    transform: translateY(0);
  }
  
  .action-icon {
    font-size: 22px;
    color: #4b5563;
    transition: color 0.3s;
  }
  
  &:hover .action-icon {
    color: #3b82f6;
  }
}
</style>

<style lang="scss">
.el-drawer.ltr {
  width: 72vw !important;
}

.el-drawer__header {
  margin-bottom: 0px !important;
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

/* 用户信息区域 */
.user-info {
  padding: 0 12px;
  cursor: default;
}

/* 禁用项的默认样式覆盖 */
:deep(.el-dropdown-menu__item.is-disabled) {
  color: #606266;
  opacity: 1;
}

/* 退出登录项的hover效果 */
.logout-item {
  padding: 8px 12px;
  transition: all 0.3s;
}

.logout-item:hover {
  background-color: #f5f5f5;
  color: #f5222d;
}

/* 图标和文字的对齐 */
.text-sm {
  font-size: 14px;
}
</style>
