<template>
  <div
    class="bg-gradient-to-r from-blue-500 to-blue-700 text-white py-3 md:py-3 px-3 md:px-6 fixed top-0 left-0 right-0 z-10 flex items-center justify-between shadow-md border-b border-blue-300/40 backdrop-blur-md hover:bg-gradient-to-r transition-all duration-500 ease-in-out"
  >
    <NuxtLink :to="localePath('/')">
      <el-image
        class="!hidden md:!block !w-[106px] !h-[36px] hover:cursor-pointer"
        fit="cover"
        :src="useSysBaseConfig('RUNXIN_SYS_LOGO')"
        alt="logo"
      >
        <template #error>
          <el-skeleton variant="image" class="flex w-[106px] h-[36px]" :rows="0" animated />
        </template>
      </el-image>
    </NuxtLink>

    <div class="flex items-center justify-between md:justify-end w-full">
      <Icon
        @click="drawer = true"
        :name="drawer ? 'mdi:close' : 'material-symbols:lists-rounded'"
        class="text-3xl block md:hidden"
      />
      <div class="flex items-center gap-4">
        <!-- 语言切换下拉框 -->
        <el-dropdown trigger="click">
          <span class="flex items-center cursor-pointer">
            <Icon name="tabler:language" class="text-2xl text-white hover:text-gray-200 transition-colors" />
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
          <span class="flex items-center cursor-pointer">
            <Icon name="material-symbols:account-circle-full" class="text-2xl text-white" />
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <!-- 用户信息 -->
              <el-dropdown-item class="user-info cursor-default hover:!bg-transparent" aria-disabled="true">
                <div class="flex flex-col text-gray-800 py-2" @click.stop>
                  <div class="flex items-center gap-2">
                    <Icon name="mdi:account" class="text-lg text-blue-500" />
                    <span class="text-sm">{{ $t('console_index.username') }}: {{ home.userInfo?.name }}</span>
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
        <img class="w-[120px] h-[24px] object-cover" alt="logo" :src="useSysBaseConfig('RUNXIN_SYS_LOGO')" />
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
  console.log('当前语言:', locale.value);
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

<style lang="scss">
.el-drawer.ltr {
  width: 72vw !important;
  // background: #171923 !important;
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
  color: #f5222d; /* 红色退出按钮 */
}

/* 图标和文字的对齐 */
.text-sm {
  font-size: 14px;
}
</style>
