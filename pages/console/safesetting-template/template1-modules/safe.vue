<template>
  <div class="min-h-screen bg-gray-50 p-3 md:p-6">
    <!-- 用户信息卡片 -->
    <div class="bg-white rounded-xl border border-gray-200 p-5 md:p-6 mb-4 shadow-sm">
      <div class="flex items-center gap-3 mb-4">
        <Icon name="mdi:account-circle" class="w-6 h-6 text-primary-500" />
        <h2 class="text-lg font-semibold text-gray-800">{{ $t('safe.user_info') }}</h2>
      </div>
      
      <div class="flex flex-col md:flex-row items-start gap-5">
        <!-- 头像 -->
        <div class="flex-shrink-0">
          <el-avatar :size="72" class="ring-4 ring-primary-50">
            {{ home.userInfo?.name }}
          </el-avatar>
        </div>
        
        <!-- 信息字段 -->
        <div class="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div class="space-y-1">
            <div class="flex items-center gap-2 text-xs text-gray-500">
              <Icon name="mdi:card-account-details" class="w-4 h-4" />
              <span>{{ $t('safe.member_id') }}</span>
            </div>
            <p class="text-sm font-semibold text-gray-800 font-mono">{{ home.userInfo?.id }}</p>
          </div>
          
          <div class="space-y-1">
            <div class="flex items-center gap-2 text-xs text-gray-500">
              <Icon name="mdi:calendar-clock" class="w-4 h-4" />
              <span>{{ $t('safe.last_login_time') }}</span>
            </div>
            <p class="text-sm font-medium text-gray-800">
              {{ useDateFormat(home.userInfo?.lastLoginTime, 'YYYY-MM-DD HH:mm:ss') }}
            </p>
          </div>
          
          <div class="space-y-1">
            <div class="flex items-center gap-2 text-xs text-gray-500">
              <Icon name="mdi:shield-check" class="w-4 h-4" />
              <span>{{ $t('safe.security_level_high') }}</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                <div class="h-full w-full bg-gradient-to-r from-green-500 to-green-600 rounded-full"></div>
              </div>
              <span class="text-xs font-medium text-green-600">高</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 安全设置模块 -->
    <div class="space-y-4">
      <!-- 基本设置 -->
      <div class="bg-white rounded-xl border border-gray-200 p-5 md:p-6 shadow-sm">
        <div class="flex items-center gap-3 mb-4">
          <Icon name="mdi:cog" class="w-6 h-6 text-primary-500" />
          <h3 class="text-lg font-semibold text-gray-800">{{ $t('safe.basic_settings') }}</h3>
        </div>
        
        <div class="space-y-3">
          <!-- 微信通知绑定 -->
          <div class="flex items-center justify-between p-4 rounded-lg bg-gray-50 border border-gray-100 hover:border-primary-200 transition-colors">
            <div class="flex items-center gap-3 flex-1 min-w-0">
              <div class="flex-shrink-0 w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center">
                <Icon name="simple-icons:wechat" class="w-5 h-5 text-green-500" />
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2 mb-0.5">
                  <p class="text-sm font-medium text-gray-800">{{ $t('safe.wechat_notification_binding') }}</p>
                  <span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-50 text-red-600 border border-red-200">
                    {{ $t('safe.not_bound_1') }}
                  </span>
                </div>
                <p class="text-xs text-gray-500 truncate">{{ $t('safe.wechat_binding_tip') }}</p>
              </div>
            </div>
            <el-button type="primary" size="small" class="!h-8 !px-4 !rounded-lg flex-shrink-0">
              {{ $t('safe.bind_now_1') }}
            </el-button>
          </div>

          <!-- 邮箱绑定 -->
          <div class="flex items-center justify-between p-4 rounded-lg bg-gray-50 border border-gray-100 hover:border-primary-200 transition-colors">
            <div class="flex items-center gap-3 flex-1 min-w-0">
              <div class="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                <Icon name="mdi:email" class="w-5 h-5 text-blue-500" />
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2 mb-0.5">
                  <p class="text-sm font-medium text-gray-800">{{ $t('safe.email_binding') }}</p>
                  <span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-50 text-red-600 border border-red-200">
                    {{ $t('safe.not_bound_2') }}
                  </span>
                </div>
                <p class="text-xs text-gray-500 truncate">{{ $t('safe.email_binding_tip') }}</p>
              </div>
            </div>
            <el-button type="primary" size="small" class="!h-8 !px-4 !rounded-lg flex-shrink-0">
              {{ $t('safe.bind_now_2') }}
            </el-button>
          </div>

          <!-- 安全锁 -->
          <div class="flex items-center justify-between p-4 rounded-lg bg-gray-50 border border-gray-100 hover:border-primary-200 transition-colors">
            <div class="flex items-center gap-3 flex-1 min-w-0">
              <div class="flex-shrink-0 w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center">
                <Icon name="mdi:lock" class="w-5 h-5 text-purple-500" />
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2 mb-0.5">
                  <p class="text-sm font-medium text-gray-800">{{ $t('safe.security_lock') }}</p>
                  <span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-50 text-green-600 border border-green-200">
                    {{ $t('safe.enabled') }}
                  </span>
                </div>
                <p class="text-xs text-gray-500 truncate">{{ $t('safe.security_lock_tip') }}</p>
              </div>
            </div>
            <el-button type="info" size="small" class="!h-8 !px-4 !rounded-lg flex-shrink-0">
              {{ $t('safe.disable') }}
            </el-button>
          </div>
        </div>
      </div>

      <!-- 登录方式 -->
      <div class="bg-white rounded-xl border border-gray-200 p-5 md:p-6 shadow-sm">
        <div class="flex items-center gap-3 mb-4">
          <Icon name="mdi:login" class="w-6 h-6 text-primary-500" />
          <h3 class="text-lg font-semibold text-gray-800">{{ $t('safe.login_methods') }}</h3>
        </div>
        
        <div class="space-y-3">
          <!-- 手机绑定 -->
          <div class="flex items-center justify-between p-4 rounded-lg bg-gray-50 border border-gray-100 hover:border-primary-200 transition-colors">
            <div class="flex items-center gap-3 flex-1 min-w-0">
              <div class="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                <Icon name="mdi:cellphone" class="w-5 h-5 text-blue-500" />
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium text-gray-800 mb-0.5">{{ $t('safe.phone_binding') }}</p>
                <p class="text-xs truncate" :class="home.userInfo?.phone ? 'text-green-600' : 'text-gray-500'">
                  {{ home.userInfo?.phone || $t('safe.phone_not_bound_tip') }}
                </p>
              </div>
            </div>
            <el-button type="primary" size="small" class="!h-8 !px-4 !rounded-lg flex-shrink-0">
              {{ home.userInfo?.phone ? $t('safe.modify_1') : $t('safe.bind_now_3') }}
            </el-button>
          </div>

          <!-- 登录密码 -->
          <div class="flex items-center justify-between p-4 rounded-lg bg-gray-50 border border-gray-100 hover:border-primary-200 transition-colors">
            <div class="flex items-center gap-3 flex-1 min-w-0">
              <div class="flex-shrink-0 w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center">
                <Icon name="mdi:key" class="w-5 h-5 text-purple-500" />
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium text-gray-800 mb-0.5">{{ $t('safe.login_password') }}</p>
                <p class="text-xs text-gray-500 truncate">{{ $t('safe.password_security_tip') }}</p>
              </div>
            </div>
            <el-button type="primary" size="small" @click="changePassword" class="!h-8 !px-4 !rounded-lg flex-shrink-0">
              {{ $t('safe.modify_2') }}
            </el-button>
          </div>

          <!-- 微信登录 -->
          <div class="flex items-center justify-between p-4 rounded-lg bg-gray-50 border border-gray-100 hover:border-primary-200 transition-colors">
            <div class="flex items-center gap-3 flex-1 min-w-0">
              <div class="flex-shrink-0 w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center">
                <Icon name="simple-icons:wechat" class="w-5 h-5 text-green-500" />
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium text-gray-800 mb-0.5">{{ $t('safe.wechat_login_binding') }}</p>
                <p class="text-xs text-gray-500 truncate">{{ $t('safe.wechat_login_tip') }}</p>
              </div>
            </div>
            <el-button type="primary" size="small" class="!h-8 !px-4 !rounded-lg flex-shrink-0">
              {{ $t('safe.bind_now_4') }}
            </el-button>
          </div>
        </div>
      </div>

      <!-- 实名认证 -->
      <div class="bg-white rounded-xl border border-gray-200 p-5 md:p-6 shadow-sm">
        <div class="flex items-center gap-3 mb-4">
          <Icon name="mdi:shield-account" class="w-6 h-6 text-primary-500" />
          <h3 class="text-lg font-semibold text-gray-800">{{ $t('safe.real_name_authentication') }}</h3>
        </div>
        
        <div class="space-y-3">
          <!-- 个人实名 -->
          <div class="flex items-center justify-between p-4 rounded-lg bg-gray-50 border border-gray-100 hover:border-primary-200 transition-colors">
            <div class="flex items-center gap-3 flex-1 min-w-0">
              <div class="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                <Icon name="mdi:account" class="w-5 h-5 text-blue-500" />
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium text-gray-800 mb-0.5">{{ $t('safe.personal_real_name') }}</p>
                <div class="flex items-center gap-2 text-xs">
                  <span class="text-gray-500">{{ $t('safe.real_name_status_1') }}:</span>
                  <span
                    class="inline-flex items-center px-2 py-0.5 rounded font-medium"
                    :class="
                      setting.isRealName === '1'
                        ? 'bg-green-50 text-green-600 border border-green-200'
                        : 'bg-red-50 text-red-600 border border-red-200'
                    "
                  >
                    {{
                      setting.isRealName === '0'
                        ? $t('safe.not_verified_1')
                        : setting.isRealName === '1'
                        ? $t('safe.verified_1')
                        : $t('safe.not_verified_2')
                    }}
                  </span>
                </div>
              </div>
            </div>
            <el-button type="primary" size="small" @click="myPush('/console/verified')" class="!h-8 !px-4 !rounded-lg flex-shrink-0">
              {{
                setting.isRealName === '0'
                  ? $t('safe.authenticate_now_1')
                  : setting.isRealName === '1'
                  ? $t('safe.view_1')
                  : $t('safe.authenticate_now_2')
              }}
            </el-button>
          </div>

          <!-- 企业实名 -->
          <div class="flex items-center justify-between p-4 rounded-lg bg-gray-50 border border-gray-100 hover:border-primary-200 transition-colors">
            <div class="flex items-center gap-3 flex-1 min-w-0">
              <div class="flex-shrink-0 w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center">
                <Icon name="mdi:office-building" class="w-5 h-5 text-purple-500" />
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium text-gray-800 mb-0.5">{{ $t('safe.enterprise_real_name') }}</p>
                <div class="flex items-center gap-2 text-xs">
                  <span class="text-gray-500">{{ $t('safe.real_name_status_2') }}:</span>
                  <span
                    class="inline-flex items-center px-2 py-0.5 rounded font-medium"
                    :class="
                      setting.isRealName === '2'
                        ? 'bg-green-50 text-green-600 border border-green-200'
                        : 'bg-red-50 text-red-600 border border-red-200'
                    "
                  >
                    {{
                      setting.isRealName === '0'
                        ? $t('safe.not_verified_3')
                        : setting.isRealName === '1'
                        ? $t('safe.not_verified_4')
                        : $t('safe.verified_2')
                    }}
                  </span>
                </div>
              </div>
            </div>
            <el-button type="primary" size="small" @click="myPush('/console/verified')" class="!h-8 !px-4 !rounded-lg flex-shrink-0">
              {{
                setting.isRealName === '0'
                  ? $t('safe.authenticate_now_3')
                  : setting.isRealName === '1'
                  ? $t('safe.authenticate_now_4')
                  : $t('safe.view_2')
              }}
            </el-button>
          </div>
        </div>
      </div>

      <!-- 服务注销 -->
      <div class="bg-white rounded-xl border border-red-200 p-5 md:p-6 shadow-sm">
        <div class="flex items-center gap-3 mb-4">
          <Icon name="mdi:alert-circle" class="w-6 h-6 text-red-500" />
          <h3 class="text-lg font-semibold text-gray-800">{{ $t('safe.service_cancellation') }}</h3>
        </div>
        
        <div class="flex items-center justify-between p-4 rounded-lg bg-red-50 border border-red-100">
          <div class="flex items-center gap-3 flex-1 min-w-0">
            <div class="flex-shrink-0 w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
              <Icon name="mdi:account-remove" class="w-5 h-5 text-red-600" />
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium text-gray-800 mb-0.5">{{ $t('safe.account_cancellation') }}</p>
              <p class="text-xs text-gray-600 truncate">{{ $t('safe.account_cancellation_tip') }}</p>
            </div>
          </div>
          <el-button type="danger" size="small" class="!h-8 !px-4 !rounded-lg flex-shrink-0">
            {{ $t('safe.cancel_now') }}
          </el-button>
        </div>
      </div>
    </div>
  </div>
</template>


<script setup lang="ts">
import { ref, h } from 'vue';
import MyMessageBox from './module/message-box.vue';
import { loginStore } from '@/store/modules/login/index';
import { safeSettingStore } from '@/store/modules/safesetting/safesetting';
import { homeStore } from '@/store/modules/home';

const { myPush } = useLocaleRouter();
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

<style scoped></style>
