<template>
  <div class="bg-gray-50 py-8">
    <!-- 实名认证卡片 -->
    <div
      class="rounded-xl bg-white border border-gray-200 p-6 md:p-8 shadow-sm"
    >
      <el-alert
        :title="$t('auth.not_authenticated_notice')"
        type="warning"
        class="!my-6 !border !border-orange-200 !bg-orange-50"
        :description="$t('auth.cybersecurity_law_notice')"
        show-icon
        :closable="false"
        v-if="setting.isRealName === '0'"
      />
      <!-- 认证状态 -->
      <div class="text-center mb-8">
        <h2
          class="text-2xl md:text-3xl font-semibold text-gray-800 flex items-center justify-center"
        >
          <icon
            :name="authStatus === 'none' ? 'mdi:alert-circle' : 'mdi:check-circle'"
            class="w-8 h-8 mr-2"
            :class="authStatus === 'none' ? 'text-orange-500' : 'text-green-500'"
          />
          {{
            authStatus === 'none'
              ? $t('auth.authentication_pending')
              : authStatus === 'personal'
              ? $t('auth.personal_auth_success')
              : $t('auth.enterprise_auth_success')
          }}
        </h2>
        <div class="h-0.5 w-48 mx-auto mt-4 bg-gray-200 rounded-full"></div>
      </div>

      <!-- 数据表格 -->
      <div v-if="authStatus === 'personal'">
        <table class="w-full border-collapse rounded-lg overflow-hidden bg-white border border-gray-200">
          <thead>
            <tr class="bg-gray-50">
              <th class="py-3 px-4 text-left text-sm font-semibold text-gray-800 border-b border-gray-200">{{ $t('auth.field_1') }}</th>
              <th class="py-3 px-4 text-left text-sm font-semibold text-gray-800 border-b border-gray-200">{{ $t('auth.content_1') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-gray-100 hover:bg-gray-50 transition-colors">
              <td class="py-3 px-4 text-sm text-gray-600 flex items-center">
                <icon name="mdi:card-account-details" class="w-5 h-5 mr-2 text-primary-500" />
                {{ $t('auth.member_id_1') }}
              </td>
              <td class="py-3 px-4 text-sm font-medium text-gray-800">{{ home.userInfo?.id }}</td>
            </tr>
            <tr class="border-b border-gray-100 hover:bg-gray-50 transition-colors">
              <td class="py-3 px-4 text-sm text-gray-600 flex items-center">
                <icon name="mdi:account" class="w-5 h-5 mr-2 text-primary-500" />
                {{ $t('auth.name') }}
              </td>
              <td class="py-3 px-4 text-sm font-medium text-gray-800">{{ home.userInfo?.name }}</td>
            </tr>
            <tr class="hover:bg-gray-50 transition-colors">
              <td class="py-3 px-4 text-sm text-gray-600 flex items-center">
                <icon name="mdi:check-circle" class="w-5 h-5 mr-2 text-green-500" />
                {{ $t('auth.auth_type_1') }}
              </td>
              <td class="py-3 px-4 text-sm font-medium text-gray-800">个人认证</td>
            </tr>
          </tbody>
        </table>
        <div class="flex justify-center mt-6">
          <el-button
            type="primary"
            @click="
              toC({
                name: $t('auth.enterprise_auth'),
              })
            "
            class="!px-6 !h-10 !text-sm !font-bold !rounded-lg shadow-lg shadow-primary-500/20 hover:!translate-y-[-1px] transition-transform"
          >
            <icon name="mdi:office-building" class="w-5 h-5 mr-2" />
            {{ $t('auth.to_enterprise_auth') }}
          </el-button>
        </div>
      </div>

      <div v-else-if="authStatus === 'enterprise'">
        <table class="w-full border-collapse rounded-lg overflow-hidden bg-white border border-gray-200">
          <thead>
            <tr class="bg-gray-50">
              <th class="py-3 px-4 text-left text-sm font-semibold text-gray-800 border-b border-gray-200">{{ $t('auth.field_2') }}</th>
              <th class="py-3 px-4 text-left text-sm font-semibold text-gray-800 border-b border-gray-200">{{ $t('auth.content_2') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-gray-100 hover:bg-gray-50 transition-colors">
              <td class="py-3 px-4 text-sm text-gray-600 flex items-center">
                <icon name="mdi:card-account-details" class="w-5 h-5 mr-2 text-primary-500" />
                {{ $t('auth.member_id_2') }}
              </td>
              <td class="py-3 px-4 text-sm font-medium text-gray-800">{{ home.userInfo?.id }}</td>
            </tr>
            <tr class="border-b border-gray-100 hover:bg-gray-50 transition-colors">
              <td class="py-3 px-4 text-sm text-gray-600 flex items-center">
                <icon name="mdi:office-building" class="w-5 h-5 mr-2 text-primary-500" />
                {{ $t('auth.enterprise_name') }}
              </td>
              <td class="py-3 px-4 text-sm font-medium text-gray-800">{{ home.userInfo?.name }}</td>
            </tr>
            <tr class="hover:bg-gray-50 transition-colors">
              <td class="py-3 px-4 text-sm text-gray-600 flex items-center">
                <icon name="mdi:check-circle" class="w-5 h-5 mr-2 text-green-500" />
                {{ $t('auth.auth_type_2') }}
              </td>
              <td class="py-3 px-4 text-sm font-medium text-gray-800">{{ $t('auth.enterprise_auth_alt') }}</td>
            </tr>
          </tbody>
        </table>
        <div class="flex justify-center mt-6">
          <el-button
            type="primary"
            @click="
              toC({
                name: $t('auth.personal_auth'),
              })
            "
            class="!px-6 !h-10 !text-sm !font-bold !rounded-lg shadow-lg shadow-primary-500/20 hover:!translate-y-[-1px] transition-transform"
          >
            <icon name="mdi:account" class="w-5 h-5 mr-2" />
            {{ $t('auth.to_personal_auth') }}
          </el-button>
        </div>
      </div>

      <div v-else class="mb-8 text-center">
        <p class="text-lg font-semibold text-gray-700 mb-6">{{ $t('auth.select_auth_type') }}</p>
        <div class="flex flex-col sm:flex-row justify-center gap-4">
          <el-button
            type="primary"
            @click="toC(item)"
            v-for="(item, index) in authType"
            :key="index"
            class="!px-8 !h-12 !text-base !font-bold !rounded-lg shadow-lg shadow-primary-500/20 hover:!translate-y-[-1px] transition-transform"
          >
            <icon :name="item.icon" class="w-5 h-5 mr-2" />
            {{ item.name }}
          </el-button>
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
  },
  {
    name: '企业实名认证',
    icon: 'mdi:office-building',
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
}
</style>
