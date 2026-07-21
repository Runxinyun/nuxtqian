<template>
  <div class="safe-page">
    <!-- 用户信息区：头像 + 会员ID / 注册日期 / 安全级别（与参考图一致） -->
    <div class="safe-user-bar">
      <el-avatar :size="56" class="safe-user-avatar">{{ home.userInfo?.name }}</el-avatar>
      <div class="safe-user-meta">
        <span class="safe-user-line">{{ $t('safe.member_id') }}: {{ home.userInfo?.id }}</span>
        <span class="safe-user-line">{{ $t('safe.reg_date') || '注册日期' }}: {{ registerDateText }}</span>
        <span class="safe-user-line">
          {{ $t('safe.security_level_short') || '安全级别' }}:
          <span class="safe-user-level-bar"><span class="safe-user-level-fill"></span></span>
          <span class="safe-user-level-text">高</span>
        </span>
      </div>
    </div>

    <!-- 基本设置：蓝色标题 + 虚线分隔 + 右侧蓝色链接 -->
    <section class="safe-section">
      <h3 class="safe-section-title">{{ $t('safe.basic_settings') }}</h3>
      <div class="safe-rows">
        <div class="safe-row">
          <Icon name="mdi:email-outline" class="safe-row-icon" />
          <div class="safe-row-content">
            <span class="safe-row-name">{{ $t('safe.email_binding') }}</span>
            <span class="safe-row-desc">{{ $t('safe.email_desc') || '您的邮箱' }}: {{ home.userInfo?.email || '—' }} {{ $t('safe.email_binding_tip') }}</span>
          </div>
          <template v-if="home.userInfo?.email">
            <span class="safe-row-link-disabled">联系客服修改</span>
          </template>
          <el-button v-else class="safe-row-link table-action-btn" @click="openBindEmailDialog">{{ $t('safe.bind_now_1') }}</el-button>
        </div>
        <div class="safe-row">
          <Icon name="mdi:shield-check" class="safe-row-icon" />
          <div class="safe-row-content">
            <span class="safe-row-name">
              通知开启状态
              <span class="safe-row-status" :class="{ 'safe-row-status--disabled': !isNotificationEnabled }">
                {{ notificationStatusText }}
              </span>
            </span>
            <span class="safe-row-desc">{{ $t('safe.remote_login_alert_tip') || '开启后检测到异地登录会给你发送邮件和短信提醒' }}</span>
          </div>
          <el-button class="safe-row-link table-action-btn" :loading="notificationSubmitting" @click="toggleNotification">
            {{ notificationSubmitting ? '处理中...' : notificationActionText }}
          </el-button>
        </div>
        <div v-if="isTelegramNotificationEnabled" class="safe-row">
          <Icon name="simple-icons:telegram" class="safe-row-icon" />
          <div class="safe-row-content">
            <span class="safe-row-name">Telegram通知绑定</span>
            <span class="safe-row-desc">{{ telegramBindingDesc }}</span>
          </div>
          <span v-if="isTelegramBound" class="safe-row-link-disabled">已绑定</span>
          <el-button v-else class="safe-row-link table-action-btn" :loading="telegramBindingLoading" @click="openTelegramBindDialog">
            {{ telegramBindingLoading ? '生成中...' : '立即绑定' }}
          </el-button>
        </div>
      </div>
    </section>

    <!-- 登录方式 -->
    <section class="safe-section">
      <h3 class="safe-section-title">{{ $t('safe.login_methods') }}</h3>
      <div class="safe-rows">
        <div class="safe-row">
          <Icon name="mdi:cellphone" class="safe-row-icon" />
          <div class="safe-row-content">
            <span class="safe-row-name">{{ $t('safe.phone_binding') }}</span>
            <span class="safe-row-desc">{{ $t('safe.phone_desc') || '您的手机' }}: {{ home.userInfo?.phone || $t('safe.phone_not_bound_tip') }}</span>
          </div>
          <template v-if="home.userInfo?.phone">
            <span class="safe-row-link-disabled">联系客服修改</span>
          </template>
          <el-button v-else class="safe-row-link table-action-btn" @click="openBindPhoneDialog">{{ $t('safe.bind_now_3') }}</el-button>
        </div>
        <div class="safe-row">
          <Icon name="mdi:lock-outline" class="safe-row-icon" />
          <div class="safe-row-content">
            <span class="safe-row-name">{{ $t('safe.login_password') }}</span>
            <span class="safe-row-desc">{{ $t('safe.password_security_tip') }}</span>
          </div>
          <el-button class="safe-row-link table-action-btn" @click="changePassword">{{ $t('safe.modify_password') || '修改密码' }}</el-button>
        </div>
        <div class="safe-row">
          <Icon name="simple-icons:wechat" class="safe-row-icon" />
          <div class="safe-row-content">
            <span class="safe-row-name">{{ $t('safe.wechat_login_binding') }}</span>
            <span class="safe-row-desc">{{ isWechatBound ? '当前账号已绑定微信登录' : $t('safe.wechat_login_tip') }}</span>
          </div>
          <span v-if="isWechatBound" class="safe-row-link-disabled">已绑定</span>
          <el-button v-else class="safe-row-link table-action-btn" @click="openWechatBindDialog">{{ $t('safe.bind_now_4') }}</el-button>
        </div>
      </div>
    </section>

    <!-- 实名认证 -->
    <section class="safe-section">
      <h3 class="safe-section-title">{{ $t('safe.real_name_authentication') }}</h3>
      <div class="safe-rows">
        <div class="safe-row">
          <Icon name="mdi:account-outline" class="safe-row-icon" />
          <div class="safe-row-content">
            <span class="safe-row-name">{{ $t('safe.personal_real_name') }}</span>
            <span class="safe-row-desc">{{ setting.isRealName === '1' ? $t('safe.verified_1') : ($t('safe.personal_not_verified') || '您尚未进行实名认证') }}</span>
          </div>
          <el-button class="safe-row-link table-action-btn" @click="myPush('/console/verified')">{{ setting.isRealName === '1' ? $t('safe.view_1') : ($t('safe.go_authenticate') || '前往认证') }}</el-button>
        </div>
        <div class="safe-row">
          <Icon name="mdi:office-building-outline" class="safe-row-icon" />
          <div class="safe-row-content">
            <span class="safe-row-name">{{ $t('safe.enterprise_real_name') }}</span>
            <span class="safe-row-desc">{{ setting.isRealName === '2' ? $t('safe.verified_2') : ($t('safe.enterprise_not_verified') || '您尚未进行企业实名认证') }}</span>
          </div>
          <el-button class="safe-row-link table-action-btn" @click="myPush('/console/verified')">{{ setting.isRealName === '2' ? $t('safe.view_2') : ($t('safe.go_authenticate') || '前往认证') }}</el-button>
        </div>
      </div>
    </section>

    <!-- 服务注销 -->
    <section class="safe-section">
      <h3 class="safe-section-title safe-section-title--danger">{{ $t('safe.service_cancellation') }}</h3>
      <div class="safe-rows">
        <div class="safe-row">
          <Icon name="mdi:account-remove-outline" class="safe-row-icon safe-row-icon--danger" />
          <div class="safe-row-content">
            <span class="safe-row-name">{{ $t('safe.account_cancellation') }}</span>
            <span class="safe-row-desc">{{ $t('safe.account_cancellation_tip') }}</span>
          </div>
          <el-button class="safe-row-link safe-row-link--danger table-action-btn">{{ $t('safe.cancel_now') }}</el-button>
        </div>
      </div>
    </section>

    <!-- 绑定邮箱弹窗 -->
    <el-dialog
      v-model="bindEmailVisible"
      :title="home.userInfo?.email ? '修改绑定邮箱' : '绑定邮箱'"
      width="420px"
      append-to-body
      destroy-on-close
    >
      <BindEmailDialog ref="bindEmailFormRef" :initial-email="home.userInfo?.email" />
      <template #footer>
        <el-button @click="bindEmailVisible = false">取消</el-button>
        <el-button type="primary" :loading="bindEmailSubmitting" @click="onBindEmailConfirm">确认</el-button>
      </template>
    </el-dialog>

    <!-- 绑定手机弹窗 -->
    <el-dialog
      v-model="bindPhoneVisible"
      :title="home.userInfo?.phone ? '修改绑定手机号' : '绑定手机号'"
      width="420px"
      append-to-body
      destroy-on-close
    >
      <BindPhoneDialog ref="bindPhoneFormRef" :initial-phone="home.userInfo?.phone" />
      <template #footer>
        <el-button @click="bindPhoneVisible = false">取消</el-button>
        <el-button type="primary" :loading="bindPhoneSubmitting" @click="onBindPhoneConfirm">确认</el-button>
      </template>
    </el-dialog>

    <el-dialog
      v-model="bindWechatVisible"
      title="绑定微信"
      width="360px"
      append-to-body
      destroy-on-close
      @close="handleWechatBindDialogClose"
    >
      <div class="wechat-bind-dialog">
        <p class="wechat-bind-dialog__desc">请使用微信扫码完成账号绑定</p>
        <LoginByWx />
      </div>
    </el-dialog>

    <el-dialog
      v-model="bindTelegramVisible"
      title="绑定Telegram通知"
      width="420px"
      append-to-body
      destroy-on-close
      @close="resetTelegramBindDialog"
    >
      <div class="telegram-bind-dialog">
        <template v-if="telegramBindUrl">
          <p class="telegram-bind-dialog__desc">请使用 Telegram 扫描二维码，或点击下方链接完成绑定。</p>
          <div class="telegram-bind-dialog__qrcode">
            <Vue3NextQrcode :text="telegramBindUrl" />
          </div>
          <div class="telegram-bind-dialog__actions">
            <el-button type="primary" @click="openTelegramBindUrl">打开链接</el-button>
            <el-button type="primary" plain @click="copyTelegramBindUrl">复制链接</el-button>
          </div>
          <p class="telegram-bind-dialog__tip">绑定完成后，关闭弹窗并刷新用户信息即可查看绑定状态。</p>
        </template>
        <el-empty v-else description="绑定链接生成失败，请稍后重试" />
      </div>
    </el-dialog>
  </div>
</template>


<script setup lang="ts">
import { computed, ref, h, nextTick } from 'vue';
import { Vue3NextQrcode } from 'vue3-next-qrcode';
import 'vue3-next-qrcode/es/style.css';
import MyMessageBox from './module/message-box.vue';
import BindEmailDialog from './module/bind-email-dialog.vue';
import BindPhoneDialog from './module/bind-phone-dialog.vue';
import LoginByWx from '@/pages/login/template/template1-module/login-form-module/login-by-wx.vue';
import { loginStore } from '@/store/modules/login/index';
import { safeSettingStore } from '@/store/modules/safesetting/safesetting';
import { homeStore } from '@/store/modules/home';

const WX_BIND_CONTEXT_KEY = 'wx_bind_context';

const { myPush } = useLocaleRouter();
const home = homeStore();
const login = loginStore();
const setting = safeSettingStore();

const bindEmailVisible = ref(false);
const bindPhoneVisible = ref(false);
const bindWechatVisible = ref(false);
const bindTelegramVisible = ref(false);
const bindEmailSubmitting = ref(false);
const bindPhoneSubmitting = ref(false);
const notificationSubmitting = ref(false);
const telegramBindingLoading = ref(false);
const telegramBindUrl = ref('');
const bindEmailFormRef = ref<InstanceType<typeof BindEmailDialog> | null>(null);
const bindPhoneFormRef = ref<InstanceType<typeof BindPhoneDialog> | null>(null);

const registerDateText = computed(() =>
  home.userInfo?.registerTime ? useDateFormat(home.userInfo.registerTime, 'YYYY-MM-DD HH:mm:ss').value : '—',
);

const isWechatBound = computed(() => {
  const value = home.userInfo?.bindWechat;
  return value === true || value === 1 || value === '1' || value === 'true';
});

const isNotificationEnabled = computed(() => Number(home.userInfo?.notificationEnabled) === 1);
const notificationStatusText = computed(() => (isNotificationEnabled.value ? '已开启' : '已关闭'));
const notificationActionText = computed(() => (isNotificationEnabled.value ? '关闭' : '开启'));
const isTelegramNotificationEnabled = computed(
  () => String(useSysBaseConfig('TELEGRAM_NOTIFICATION_ENABLE') ?? '').trim() === '1',
);
const isTelegramBound = computed(() => home.userInfo?.telegramBound === true || home.userInfo?.telegramBound === 'true');
const telegramBindingDesc = computed(() => {
  if (!isTelegramBound.value) return '绑定后可通过 Telegram 接收账号安全及服务通知';
  const username = home.userInfo?.telegramUsername ? `@${home.userInfo.telegramUsername}` : '';
  const userId = home.userInfo?.telegramUserId ? `ID: ${home.userInfo.telegramUserId}` : '';
  return ['已绑定Telegram', username || userId].filter(Boolean).join('，');
});

const toggleNotification = async () => {
  if (notificationSubmitting.value) return;

  const nextEnabled = isNotificationEnabled.value ? 0 : 1;
  notificationSubmitting.value = true;
  try {
    const { data: res } = await useApiFetch('/client/user/updateNotification', {
      method: 'post',
      params: {
        notificationEnabled: nextEnabled,
      },
    });

    if (res?.code === 200) {
      window.$message?.success(nextEnabled === 1 ? '通知已开启' : '通知已关闭');
      await home.getUserInfo();
    } else {
      window.$message?.error(res?.msg || '操作失败，请重试');
    }
  } catch (error) {
    window.$message?.error('操作失败，请重试');
  } finally {
    notificationSubmitting.value = false;
  }
};

const openBindEmailDialog = async () => {
  await home.getUserInfo();
  bindEmailVisible.value = true;
  nextTick(() => {
    bindEmailFormRef.value?.resetForm();
  });
};

const openBindPhoneDialog = async () => {
  await home.getUserInfo();
  bindPhoneVisible.value = true;
  nextTick(() => {
    bindPhoneFormRef.value?.resetForm();
  });
};

const openWechatBindDialog = () => {
  if (process.client) {
    sessionStorage.setItem(
      WX_BIND_CONTEXT_KEY,
      JSON.stringify({
        scene: 'account_security_bind',
        redirect: '/console/safesetting',
      }),
    );
  }
  bindWechatVisible.value = true;
};

const handleWechatBindDialogClose = () => {
  if (process.client) {
    sessionStorage.removeItem(WX_BIND_CONTEXT_KEY);
  }
};

const openTelegramBindDialog = async () => {
  if (telegramBindingLoading.value) return;
  telegramBindingLoading.value = true;
  telegramBindUrl.value = '';
  try {
    const { data: res } = await useApiFetch<{ code?: number; msg?: string; data?: { token?: string; bindUrl?: string } }>(
      '/auth/c/telegram/binding/currentMemberLink',
      {
        method: 'POST',
      },
    );

    if (res?.code === 200 && res.data?.bindUrl) {
      telegramBindUrl.value = res.data.bindUrl;
      bindTelegramVisible.value = true;
    } else {
      window.$message?.error(res?.msg || '生成Telegram绑定链接失败');
    }
  } catch (error) {
    window.$message?.error('生成Telegram绑定链接失败');
  } finally {
    telegramBindingLoading.value = false;
  }
};

const resetTelegramBindDialog = async () => {
  telegramBindUrl.value = '';
  await home.getUserInfo();
};

const openTelegramBindUrl = () => {
  if (!telegramBindUrl.value) return;
  window.open(telegramBindUrl.value, '_blank', 'noopener,noreferrer');
};

const copyTelegramBindUrl = async () => {
  if (!telegramBindUrl.value) return;
  try {
    await navigator.clipboard.writeText(telegramBindUrl.value);
    window.$message?.success('绑定链接已复制');
  } catch (error) {
    window.$message?.error('复制失败，请手动复制链接');
  }
};

const onBindEmailConfirm = async () => {
  const comp = bindEmailFormRef.value;
  if (!comp) return;

  const { email, code, validCodeReqNo } = comp.ruleForm;
  if (!validCodeReqNo) {
    window.$message?.error('请先获取验证码');
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || '')) {
    window.$message?.error('请输入正确的邮箱');
    return;
  }
  if (!code || String(code).length !== 6) {
    window.$message?.error('请输入6位验证码');
    return;
  }

  bindEmailSubmitting.value = true;
  try {
    const { data: res } = await useApiFetch('/auth/c/bindEmail', {
      method: 'post',
      body: { email, validCode: code, validCodeReqNo },
    });
    if (res?.code === 200) {
      window.$message?.success('操作成功');
      await home.getUserInfo();
      bindEmailVisible.value = false;
    } else {
      window.$message?.error(res?.msg || '绑定失败，请重试');
    }
  } catch (error) {
    window.$message?.error('绑定失败，请重试');
  } finally {
    bindEmailSubmitting.value = false;
  }
};

const onBindPhoneConfirm = async () => {
  const comp = bindPhoneFormRef.value;
  if (!comp) return;

  const { phone, code, validCodeReqNo } = comp.ruleForm;
  if (!validCodeReqNo) {
    window.$message?.error('请先获取验证码');
    return;
  }
  if (!/^1[3-9]\d{9}$/.test(phone || '')) {
    window.$message?.error('请输入正确的手机号');
    return;
  }
  if (!code || String(code).length !== 6) {
    window.$message?.error('请输入6位验证码');
    return;
  }

  bindPhoneSubmitting.value = true;
  try {
    const { data: res } = await useApiFetch('/auth/c/bindPhone', {
      method: 'post',
      body: { phone, validCode: code, validCodeReqNo },
    });
    if (res?.code === 200) {
      window.$message?.success('操作成功');
      await home.getUserInfo();
      bindPhoneVisible.value = false;
    } else {
      window.$message?.error(res?.msg || '绑定失败，请重试');
    }
  } catch (error) {
    window.$message?.error('绑定失败，请重试');
  } finally {
    bindPhoneSubmitting.value = false;
  }
};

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

<style lang="scss" scoped>
.safe-page {
  background: #fff;
  min-height: 100%;
}

/* 用户信息条：浅色底、头像+会员ID/注册日期/安全级别 */
.safe-user-bar {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 16px 24px;
  background: #f9fafb;
  border-bottom: 1px solid #eee;
}

.safe-user-avatar {
  flex-shrink: 0;
  background: #3b82f6;
  color: #fff;
}

.safe-user-meta {
  display: flex;
  flex-wrap: wrap;
  flex-direction: column;
  gap: 6px;
}

.safe-user-line {
  font-size: 13px;
  color: #374151;
}

.safe-user-level-bar {
  display: inline-block;
  width: 120px;
  height: 6px;
  margin: 0 8px;
  background: #e5e7eb;
  border-radius: 3px;
  overflow: hidden;
  vertical-align: middle;
}

.safe-user-level-fill {
  display: block;
  height: 100%;
  width: 100%;
  background: linear-gradient(to right, #10b981, #059669);
  border-radius: 3px;
}

.safe-user-level-text {
  font-size: 13px;
  font-weight: 600;
  color: #059669;
}

/* 区块：蓝色标题 + 虚线分隔行 */
.safe-section {
  border-bottom: 1px solid #f0f0f0;
}

.safe-section-title {
  margin: 0;
  padding: 12px 24px;
  font-size: 15px;
  font-weight: 600;
  color: #2563eb;
}

.safe-section-title--danger {
  color: #dc2626;
}

.safe-rows {
  padding: 0 24px;
}

.safe-row {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 14px 0;
  border-bottom: 1px dotted #e5e7eb;
  &:last-child {
    border-bottom: none;
  }
}

.safe-row-icon {
  width: 20px;
  height: 20px;
  margin-top: 2px;
  color: #3b82f6;
  flex-shrink: 0;
}

.safe-row-icon--danger {
  color: #dc2626;
}

.safe-row-content {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.safe-row-name {
  font-size: 14px;
  font-weight: 500;
  color: #1f2937;
}

.safe-row-desc {
  font-size: 12px;
  color: #6b7280;
  line-height: 1.4;
}

.safe-row-status {
  font-size: 12px;
  color: #059669;
  margin-left: 4px;
}

.safe-row-status--disabled {
  color: #9ca3af;
}

.safe-row-link {
  flex-shrink: 0;
  min-width: 86px;
  justify-content: center;
}

.safe-row-link--danger {
  color: #dc2626 !important;
}

.safe-row-link-disabled {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 86px;
  height: 30px;
  padding: 0 12px;
  border: 1px solid #ececec;
  border-radius: 6px;
  background: #f9f9f9;
  color: #9ca3af;
  font-size: 12px;
  font-weight: 500;
  cursor: default;
}

.wechat-bind-dialog {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.wechat-bind-dialog__desc {
  margin: 0 0 16px;
  font-size: 13px;
  color: #6b7280;
}

.telegram-bind-dialog {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.telegram-bind-dialog__desc,
.telegram-bind-dialog__tip {
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
  color: #6b7280;
  text-align: center;
}

.telegram-bind-dialog__qrcode {
  display: flex;
  align-items: center;
  justify-content: center;
}

.telegram-bind-dialog__qrcode :deep(.ray-qrcode) {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 180px;
  height: 180px;
}

.telegram-bind-dialog__qrcode :deep(.ray-qrcode img),
.telegram-bind-dialog__qrcode :deep(.ray-qrcode canvas) {
  display: block;
  margin: auto;
}

.telegram-bind-dialog__actions {
  display: flex;
  justify-content: center;
  gap: 12px;
  width: 100%;
}
</style>
