<template>
  <div class="bg-white py-8 relative">
    <!-- 背景光晕装饰 -->
    <div class="absolute inset-0 bg-gradient-to-br from-blue-100 to-purple-100 opacity-20 blur-3xl -z-10"></div>

    <!-- 实名认证卡片 -->
    <div
      class="rounded-lg bg-gray-50 border border-gray-200 p-6 md:p-8 transition-all duration-300 bg-gradient-to-r from-blue-50 to-purple-50 animate-fade-in relative overflow-hidden"
    >
      <!-- 卡片内微光 -->
      <div
        class="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-50 animate-shine"
      ></div>
      <el-alert
        :title="$t('auth.not_authenticated_notice')"
        type="warning"
        class="!my-6"
        :description="$t('auth.cybersecurity_law_notice')"
        show-icon
        :closable="false"
        v-if="setting.isRealName === '0'"
      />
      <!-- 认证状态 -->
      <div class="text-center mb-8">
        <h2
          class="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent flex items-center justify-center"
        >
          <icon
            :name="authStatus === 'none' ? 'mdi:alert-circle' : 'mdi:check-circle'"
            class="w-8 h-8 mr-2"
            :class="authStatus === 'none' ? 'text-red-500' : 'text-green-500'"
          />
          {{
            authStatus === 'none'
              ? $t('auth.authentication_pending')
              : authStatus === 'personal'
              ? $t('auth.personal_auth_success')
              : $t('auth.enterprise_auth_success')
          }}
        </h2>
        <div class="h-1 w-48 mx-auto mt-3 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full"></div>
      </div>

      <!-- 数据表格 -->
      <div v-if="authStatus === 'personal'">
        <table class="w-full border-collapse rounded-lg overflow-hidden bg-white shadow-sm">
          <thead>
            <tr class="bg-gradient-to-r from-blue-100 to-indigo-100">
              <th class="py-3 px-4 text-left text-sm font-semibold text-gray-800">{{ $t('auth.field_1') }}</th>
              <th class="py-3 px-4 text-left text-sm font-semibold text-gray-800">{{ $t('auth.content_1') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-gray-200 hover:bg-blue-50 transition-colors duration-200 animate-fade-in-row">
              <td class="py-3 px-4 text-sm text-gray-600 flex items-center">
                <icon name="mdi:card-account-details" class="w-5 h-5 mr-2 text-blue-500" />
                {{ $t('auth.member_id_1') }}
              </td>
              <td class="py-3 px-4 text-sm font-semibold text-gray-800">{{ home.userInfo?.id }}</td>
            </tr>
            <tr
              class="border-b border-gray-200 hover:bg-blue-50 transition-colors duration-200 animate-fade-in-row"
              style="animation-delay: 0.1s"
            >
              <td class="py-3 px-4 text-sm text-gray-600 flex items-center">
                <icon name="mdi:account" class="w-5 h-5 mr-2 text-purple-500" />
                {{ $t('auth.name') }}
              </td>
              <td class="py-3 px-4 text-sm font-semibold text-gray-800">{{ home.userInfo?.name }}</td>
            </tr>
            <tr
              class="hover:bg-blue-50 transition-colors duration-200 animate-fade-in-row"
              style="animation-delay: 0.2s"
            >
              <td class="py-3 px-4 text-sm text-gray-600 flex items-center">
                <icon name="mdi:check-circle" class="w-5 h-5 mr-2 text-green-500" />
                {{ $t('auth.auth_type_1') }}
              </td>
              <td class="py-3 px-4 text-sm font-semibold text-gray-800">个人认证</td>
            </tr>
          </tbody>
        </table>
        <div class="flex justify-center mt-6">
          <button
            @click="
              toC({
                name: $t('auth.enterprise_auth'),
              })
            "
            class="px-6 py-3 text-white font-semibold text-sm rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-md transform transition-all duration-300 hover:scale-105 hover:shadow-glow"
          >
            <icon name="mdi:office-building" class="w-5 h-5 mr-2" />
            {{ $t('auth.to_enterprise_auth') }}
          </button>
        </div>
      </div>

      <div v-else-if="authStatus === 'enterprise'">
        <table class="w-full border-collapse rounded-lg overflow-hidden bg-white shadow-sm">
          <thead>
            <tr class="bg-gradient-to-r from-blue-100 to-indigo-100">
              <th class="py-3 px-4 text-left text-sm font-semibold text-gray-800">{{ $t('auth.field_2') }}</th>
              <th class="py-3 px-4 text-left text-sm font-semibold text-gray-800">{{ $t('auth.content_2') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-gray-200 hover:bg-blue-50 transition-colors duration-200 animate-fade-in-row">
              <td class="py-3 px-4 text-sm text-gray-600 flex items-center">
                <icon name="mdi:card-account-details" class="w-5 h-5 mr-2 text-blue-500" />
                {{ $t('auth.member_id_2') }}
              </td>
              <td class="py-3 px-4 text-sm font-semibold text-gray-800">{{ home.userInfo?.id }}</td>
            </tr>
            <tr
              class="border-b border-gray-200 hover:bg-blue-50 transition-colors duration-200 animate-fade-in-row"
              style="animation-delay: 0.1s"
            >
              <td class="py-3 px-4 text-sm text-gray-600 flex items-center">
                <icon name="mdi:office-building" class="w-5 h-5 mr-2 text-purple-500" />
                {{ $t('auth.enterprise_name') }}
              </td>
              <td class="py-3 px-4 text-sm font-semibold text-gray-800">{{ home.userInfo?.name }}</td>
            </tr>
            <tr
              class="hover:bg-blue-50 transition-colors duration-200 animate-fade-in-row"
              style="animation-delay: 0.2s"
            >
              <td class="py-3 px-4 text-sm text-gray-600 flex items-center">
                <icon name="mdi:check-circle" class="w-5 h-5 mr-2 text-green-500" />
                {{ $t('auth.auth_type_2') }}
              </td>
              <td class="py-3 px-4 text-sm font-semibold text-gray-800">{{ $t('auth.enterprise_auth_alt') }}</td>
            </tr>
          </tbody>
        </table>
        <div class="flex justify-center mt-6">
          <button
            @click="
              toC({
                name: $t('auth.personal_auth'),
              })
            "
            class="px-6 py-3 text-white font-semibold text-sm rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 shadow-md transform transition-all duration-300 hover:scale-105 hover:shadow-glow"
          >
            <icon name="mdi:account" class="w-5 h-5 mr-2" />
            {{ $t('auth.to_personal_auth') }}
          </button>
        </div>
      </div>

      <div v-else class="mb-8 text-center">
        <p class="text-lg font-semibold text-gray-600 mb-4">{{ $t('auth.select_auth_type') }}</p>
        <div class="flex flex-col sm:flex-row justify-center gap-4">
          <button @click="toC(item)" v-for="(item, index) in authType" :key="index" :class="item.class">
            <icon :name="item.icon" class="w-5 h-5 mr-2" />
            {{ item.name }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import Personal from './personal.vue';
import Enterprise from './enterprise.vue';
import { homeStore } from '@/store/modules/home';
import { loginStore } from '@/store/modules/login/index';
import { safeSettingStore } from '@/store/modules/safesetting/safesetting';

const setting = safeSettingStore();
const { myPush } = useLocaleRouter();
const login = loginStore();
const home = homeStore();
login.getUserInfo();

// 模拟认证状态
// 可选值: 'none', 'personal', 'enterprise'

const authStatus = computed(() => {
  // 可选值: 'none', 'personal', 'enterprise'
  if (setting.isRealName === '0') {
    return 'none';
  } else {
    if (setting.isRealName === '1') {
      return 'personal';
    } else {
      return 'enterprise';
    }
  }
});
// 实名按钮
const authType = ref([
  {
    name: '个人实名认证',
    icon: 'mdi:account',
    class: `px-6 py-3 text-white font-semibold text-sm rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 shadow-md transform transition-all duration-300 hover:scale-105 hover:shadow-glow`,
  },
  {
    name: '企业实名认证',
    icon: 'mdi:office-building',
    class: `px-6 py-3 text-white font-semibold text-sm rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-md transform transition-all duration-300 hover:scale-105 hover:shadow-glow`,
  },
]);
const toC = (item: any) => {
  if (item.name === '个人实名认证') {
    myPush('/console/personal');
  } else {
    myPush('/console/enterprise');
  }
};
</script>

<style scoped>
/* 加载动画 */
.animate-fade-in {
  animation: fadeIn 0.5s ease-in;
}

.animate-fade-in-row {
  animation: fadeInRow 0.5s ease-in;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInRow {
  from {
    opacity: 0;
    transform: translateX(-10px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* 微光动画 */
.animate-shine {
  animation: shine 3s infinite linear;
}

@keyframes shine {
  0% {
    transform: translateX(-100%);
  }
  50% {
    transform: translateX(100%);
  }
  100% {
    transform: translateX(-100%);
  }
}

/* 按钮发光效果 */
.shadow-glow {
  box-shadow: 0 0 15px rgba(59, 130, 246, 0.5);
}

/* 响应式调整 */
@media (max-width: 640px) {
  .text-sm {
    font-size: 0.75rem;
  }
  .text-lg {
    font-size: 1rem;
  }
  .text-2xl {
    font-size: 1.25rem;
  }
  .text-3xl {
    font-size: 1.5rem;
  }
  .px-6 {
    padding-left: 1rem;
    padding-right: 1rem;
  }
  .py-3 {
    padding-top: 0.75rem;
    padding-bottom: 0.75rem;
  }
  .gap-4 {
    gap: 0.75rem;
  }
  .w-48 {
    width: 8rem;
  }
}
</style>
