<template>
  <div class="min-h-screen bg-white py-5">
    <!-- 用户信息卡片 -->
    <div
      class="rounded-lg bg-gray-50 border border-gray-200 p-6 md:p-8 transition-all duration-300 bg-gradient-to-r from-blue-50 to-purple-50"
    >
      <h2 class="text-xl md:text-2xl font-bold text-gray-800 flex items-center">{{ $t('safe.user_info') }}</h2>
      <el-divider />
      <div class="flex flex-col md:flex-row items-center md:items-start gap-6">
        <!-- 头像 -->

        <el-avatar :alt="$t('safe.user_avatar')" :size="80">
          {{ home.userInfo?.name }}
        </el-avatar>
        <!-- 信息字段 -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
          <div>
            <p class="text-sm text-gray-600 flex items-center">
              <icon name="mdi:card-account-details" class="w-5 h-5 mr-2 text-blue-500" />
              {{ $t('safe.member_id') }}
            </p>
            <p class="text-lg font-semibold text-gray-800">{{ home.userInfo?.id }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600 flex items-center">
              <icon name="mdi:calendar" class="w-5 h-5 mr-2 text-blue-500" />
              {{ $t('safe.last_login_time') }}
            </p>
            <p class="text-lg font-semibold text-gray-800">
              {{ useDateFormat(home.userInfo?.lastLoginTime, 'YYYY-MM-DD HH:mm:ss') }}
            </p>
          </div>
          <div>
            <p class="text-sm text-gray-600 flex items-center">
              <icon name="mdi:shield-check" class="w-5 h-5 mr-2 text-blue-500" />
              {{ $t('safe.security_level_high') }}
            </p>
            <div class="mt-1 w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                class="h-full w-full bg-gradient-to-r from-green-500 to-green-600 rounded-full shadow-sm transform transition-all duration-300 hover:scale-105"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 安全设置模块 -->
    <div class="mt-8 space-y-6">
      <!-- 基本设置 -->
      <div class="rounded-lg bg-gray-50 border border-gray-200 p-6 transition-all duration-300">
        <h3 class="text-lg md:text-xl font-bold text-gray-800 flex items-center">{{ $t('safe.basic_settings') }}</h3>
        <el-divider />
        <div class="space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div class="flex items-start gap-3">
              <icon name="simple-icons:wechat" class="w-6 h-6 text-green-500" />
              <div>
                <p class="text-sm font-semibold text-gray-800">
                  {{ $t('safe.wechat_notification_binding') }}
                  <span class="text-red-500">{{ $t('safe.not_bound_1') }}</span>
                </p>
                <p class="text-xs text-gray-600">{{ $t('safe.wechat_binding_tip') }}</p>
              </div>
            </div>
            <button
              class="px-4 py-2 text-white text-sm rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 transform transition-all duration-300 hover:scale-105"
            >
              {{ $t('safe.bind_now_1') }}
            </button>
          </div>
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div class="flex items-start gap-3">
              <icon name="mdi:email" class="w-6 h-6 text-blue-500" />
              <div>
                <p class="text-sm font-semibold text-gray-800">
                  {{ $t('safe.email_binding') }}
                  <span class="text-red-500">{{ $t('safe.not_bound_2') }}</span>
                </p>
                <p class="text-xs text-gray-600">{{ $t('safe.email_binding_tip') }}</p>
              </div>
            </div>
            <button
              class="px-4 py-2 text-white text-sm rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 transform transition-all duration-300 hover:scale-105"
            >
              {{ $t('safe.bind_now_2') }}
            </button>
          </div>
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div class="flex items-start gap-3">
              <icon name="mdi:lock" class="w-6 h-6 text-purple-500" />
              <div>
                <p class="text-sm font-semibold text-gray-800">
                  {{ $t('safe.security_lock') }}
                  <span class="text-green-500">{{ $t('safe.enabled') }}</span>
                </p>
                <p class="text-xs text-gray-600">{{ $t('safe.security_lock_tip') }}</p>
              </div>
            </div>
            <button
              class="px-4 py-2 text-white text-sm rounded-lg bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 transform transition-all duration-300 hover:scale-105"
            >
              {{ $t('safe.disable') }}
            </button>
          </div>
        </div>
      </div>

      <!-- 登录方式 -->
      <div class="rounded-lg bg-gray-50 border border-gray-200 p-6 transition-all duration-300 hover:">
        <h3 class="text-lg md:text-xl font-bold text-gray-800 flex items-center">{{ $t('safe.login_methods') }}</h3>
        <el-divider />
        <div class="space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div class="flex items-start gap-3">
              <icon name="mdi:cellphone" class="w-6 h-6 text-blue-500" />
              <div>
                <p class="text-sm font-semibold text-gray-800">{{ $t('safe.phone_binding') }}</p>
                <p class="text-xs" :class="home.userInfo?.phone ? 'text-green-500' : 'text-red-500'">
                  {{ home.userInfo?.phone ? $t('safe.phone_bound') : $t('safe.phone_not_bound_tip') }}
                </p>
              </div>
            </div>
            <button
              class="px-4 py-2 text-white text-sm rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 transform transition-all duration-300 hover:scale-105"
            >
              {{ home.userInfo?.phone ? $t('safe.modify_1') : $t('safe.bind_now_3') }}
            </button>
          </div>
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div class="flex items-start gap-3">
              <icon name="mdi:key" class="w-6 h-6 text-purple-500" />
              <div>
                <p class="text-sm font-semibold text-gray-800">{{ $t('safe.login_password') }}</p>
                <p class="text-xs text-gray-600">
                  {{ $t('safe.password_security_tip') }}
                </p>
              </div>
            </div>
            <button
              @click="changePassword"
              class="px-4 py-2 text-white text-sm rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 transform transition-all duration-300 hover:scale-105"
            >
              {{ $t('safe.modify_2') }}
            </button>
          </div>
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div class="flex items-start gap-3">
              <icon name="simple-icons:wechat" class="w-6 h-6 text-green-500" />
              <div>
                <p class="text-sm font-semibold text-gray-800">{{ $t('safe.wechat_login_binding') }}</p>
                <p class="text-xs text-gray-600">{{ $t('safe.wechat_login_tip') }}</p>
              </div>
            </div>
            <button
              class="px-4 py-2 text-white text-sm rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 transform transition-all duration-300 hover:scale-105"
            >
              {{ $t('safe.bind_now_4') }}
            </button>
          </div>
        </div>
      </div>

      <!-- 实名认证 -->
      <div class="rounded-lg bg-gray-50 border border-gray-200 p-6 transition-all duration-300 hover:">
        <h3 class="text-lg md:text-xl font-bold text-gray-800 flex items-center">
          {{ $t('safe.real_name_authentication') }}
        </h3>
        <el-divider />
        <div class="space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div class="flex items-start gap-3">
              <icon name="mdi:account" class="w-6 h-6 text-blue-500" />
              <div>
                <p class="text-sm font-semibold text-gray-800">{{ $t('safe.personal_real_name') }}</p>
                <p class="text-xs text-gray-600">
                  {{ $t('safe.real_name_status_1') }}：

                  <span
                    :class="
                      setting.isRealName === '0'
                        ? 'text-red-500'
                        : setting.isRealName === '1'
                        ? `text-green-500`
                        : `text-red-500`
                    "
                  >
                    {{
                      setting.isRealName === '0'
                        ? $t('safe.not_verified_1')
                        : setting.isRealName === '1'
                        ? `${$t('safe.verified_1')}`
                        : `${$t('safe.not_verified_2')}`
                    }}</span
                  >
                </p>
              </div>
            </div>
            <div>
              <button
                class="px-4 py-2 text-white text-sm rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 transform transition-all duration-300 hover:scale-105"
              >
                {{
                  setting.isRealName === '0'
                    ? $t('safe.authenticate_now_1')
                    : setting.isRealName === '1'
                    ? `${$t('safe.view_1')}`
                    : `${$t('safe.authenticate_now_2')}`
                }}
              </button>
            </div>
          </div>
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div class="flex items-start gap-3">
              <icon name="mdi:office-building" class="w-6 h-6 text-purple-500" />
              <div>
                <p class="text-sm font-semibold text-gray-800">{{ $t('safe.enterprise_real_name') }}</p>
                <p class="text-xs text-gray-600">
                  {{ $t('safe.real_name_status_2') }}：
                  <span
                    :class="
                      setting.isRealName === '0'
                        ? 'text-red-500'
                        : setting.isRealName === '1'
                        ? `text-red-500`
                        : `text-green-500`
                    "
                  >
                    {{
                      setting.isRealName === '0'
                        ? $t('safe.not_verified_3')
                        : setting.isRealName === '1'
                        ? `${$t('safe.not_verified_4')}`
                        : `${$t('safe.verified_2')}`
                    }}</span
                  >
                </p>
              </div>
            </div>
            <button
              class="px-4 py-2 text-white text-sm rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 transform transition-all duration-300 hover:scale-105"
            >
              {{
                setting.isRealName === '0'
                  ? $t('safe.authenticate_now_3')
                  : setting.isRealName === '1'
                  ? `${$t('safe.authenticate_now_4')}`
                  : `${$t('safe.view_2')}`
              }}
            </button>
          </div>
        </div>
      </div>

      <!-- 服务注销 -->
      <div class="rounded-lg bg-gray-50 border border-gray-200 p-6 transition-all duration-300 hover:">
        <h3 class="text-lg md:text-xl font-bold text-gray-800 flex items-center">
          {{ $t('safe.service_cancellation') }}
        </h3>
        <el-divider />
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="flex items-start gap-3">
            <icon name="mdi:account-remove" class="w-6 h-6 text-red-500" />
            <div>
              <p class="text-sm font-semibold text-gray-800">{{ $t('safe.account_cancellation') }}</p>
              <p class="text-xs text-gray-600">{{ $t('safe.account_cancellation_tip') }}</p>
            </div>
          </div>
          <button
            class="px-4 py-2 text-white text-sm rounded-lg bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 transform transition-all duration-300 hover:scale-105"
          >
            {{ $t('safe.cancel_now') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { color } from 'echarts';
import { ref, h } from 'vue';
import MyMessageBox from './module/message-box.vue';
import { loginStore } from '@/store/modules/login/index';
import { safeSettingStore } from '@/store/modules/safesetting/safesetting';
import { homeStore } from '@/store/modules/home';

const home = homeStore();
const login = loginStore();
const setting = safeSettingStore();

// 修改登录密码
const changePassword = () => {
  window.$messagebox({
    title: '修改登录密码',
    message: h(MyMessageBox),
    cancelButtonText: '取消',
    confirmButtonText: '确认修改',

    beforeClose: async (action, instance: any, done) => {
      if (action === 'confirm') {
        const rs = await new Promise((resolve) => {
          instance.message.component.exposed.ruleFormRef.value.validate((valid: any, fields: any) => {
            if (valid) {
              return resolve(true);
            } else {
              window.$message?.error('请检查表单是否填写正确');
              return resolve(false);
            }
          });
        });

        if (rs) {
          instance.confirmButtonLoading = true;
          instance.confirmButtonText = 'Loading...';
          const { encryptMessage } = useSM2Encrypt();

          const { data: res } = await useApiFetch('/auth/c/updatePassword', {
            method: 'post',
            body: {
              oldPassword: encryptMessage(instance.message.component.exposed.ruleForm.oldPwd),
              newPassword: encryptMessage(instance.message.component.exposed.ruleForm.pwd),
              passwordConfirm: encryptMessage(instance.message.component.exposed.ruleForm.okPwd),
            },
          });
          if (res.code === 200) {
            window.$message.success('密码修改成功,请重新登录');
            login.logout();
            done();
          }
          instance.confirmButtonLoading = false;
          instance.confirmButtonText = '确定';
        }
      } else {
        done();
      }
    },
  });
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
  .px-4 {
    padding-left: 0.75rem;
    padding-right: 0.75rem;
  }
  .py-2 {
    padding-top: 0.5rem;
    padding-bottom: 0.5rem;
  }
  .gap-4 {
    gap: 0.75rem;
  }
}
</style>
