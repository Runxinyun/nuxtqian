<template>
  <div class="login-form" data-aos="fade-up">
    <el-form :model="emailForm" ref="emailFormRef" :rules="emailRules">
      <el-form-item prop="email" class="mb-5">
        <el-input
          v-model="emailForm.email"
          :placeholder="$t('email_placeholder')"
          class="w-full"
          maxlength="64"
          clearable
        >
          <template #prefix>
            <Icon name="mdi:email-outline" class="text-xl text-gray-500" />
          </template>
        </el-input>
      </el-form-item>

      <el-form-item prop="code" class="mb-5">
        <div class="input-wrapper code-wrapper flex items-center">
          <el-input
            v-model="emailForm.code"
            :placeholder="$t('email_code_placeholder')"
            class="flex-1"
            maxlength="6"
            clearable
          >
            <template #prefix>
              <Icon name="mdi:key-variant" class="text-xl text-gray-500" />
            </template>
          </el-input>
          <button
            type="button"
            class="verify-btn h-12 px-4 bg-blue-600 text-white border-none rounded-xl transition-all duration-300 flex items-center ml-2"
            :class="{ 'bg-gray-200 cursor-not-allowed': countdown > 0 || !isValidEmail || isSending }"
            :disabled="countdown > 0 || !isValidEmail || isSending"
            @click="handleSendCode"
          >
            <span class="btn-text relative z-10">{{ countdown > 0 ? `${countdown}s` : $t('get_code') }}</span>
          </button>
        </div>
      </el-form-item>
      <el-form-item prop="pwd" class="mb-5">
        <el-input
          v-model="emailForm.pwd"
          :type="showPassword ? 'text' : 'password'"
          :placeholder="$t('placeholder_password')"
          class="w-full"
          clearable
        >
          <template #prefix>
            <Icon name="mdi:lock-outline" class="text-xl text-gray-500" />
          </template>
          <template #suffix>
            <Icon 
              :name="showPassword ? 'mdi:eye-outline' : 'mdi:eye-off-outline'" 
              class="text-xl text-gray-500 cursor-pointer" 
              @click="showPassword = !showPassword"
            />
          </template>
        </el-input>
      </el-form-item>
      <el-form-item prop="okPwd" class="mb-5">
        <el-input
          v-model="emailForm.okPwd"
          :type="showPassword ? 'text' : 'password'"
          :placeholder="t('confirm_password')"
          class="w-full"
          clearable
        >
          <template #prefix>
            <Icon name="mdi:lock-outline" class="text-xl text-gray-500" />
          </template>
          <template #suffix>
            <Icon 
              :name="showPassword ? 'mdi:eye-outline' : 'mdi:eye-off-outline'" 
              class="text-xl text-gray-500 cursor-pointer" 
              @click="showPassword = !showPassword"
            />
          </template>
        </el-input>
      </el-form-item>

      <el-button
        :loading="emailForm.loading"
        :disabled="emailForm.loading"
        class="!login-btn !w-full !h-12 !bg-gradient-to-br !from-blue-600 !to-[#0052cc] !text-white !border-none !rounded-xl !text-base hover:!from-blue-700 hover:!to-[#003d99] hover:!shadow-lg !font-semibold !transition-all !duration-300 !flex !items-center !justify-center !gap-2"
        @click="handleSubmit"
      >
        <span class="!btn-text">{{ $t('reset_password') }}</span>
      </el-button>
    </el-form>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';
import { useSendEmailResetCode } from '@/composables/useSendEmailResetCode';

const EMAIL_REG = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const router = useRouter();
const { t } = useI18n();
const emailFormRef = ref<any>(null);
const emailForm = ref({
  email: '',
  code: '',
  validCodeReqNo: '',
  loading: false,
  pwd: '',
  okPwd: '',
});

const { countdown, isSending, sendCode } = useSendEmailResetCode({ countdownTime: 60 });
const isValidEmail = computed(() => EMAIL_REG.test(emailForm.value.email));
const showPassword = ref(false);

const emailRules = {
  email: [
    { required: true, message: t('email_placeholder'), trigger: 'blur' },
    { pattern: EMAIL_REG, message: t('email_format_validation'), trigger: 'blur' },
  ],
  code: [
    { required: true, message: t('email_code_placeholder'), trigger: 'blur' },
    { len: 6, message: t('code_length_error'), trigger: 'blur' },
  ],
  pwd: [
    { required: true, message: t('placeholder_password'), trigger: 'blur' },
    { min: 8, message: t('password_length_error'), trigger: 'blur' },
    { pattern: /^(?=.*[a-z])(?=.*[A-Z]).+$/, message: t('password_format_error'), trigger: 'blur' },
  ],
  okPwd: [
    { required: true, message: t('password_not_match'), trigger: 'blur' },
    {
      validator: (_rule: any, value: string, callback: any) => {
        if (value !== emailForm.value.pwd) callback(new Error(t('password_not_match')));
        else callback();
      },
      trigger: 'blur',
    },
  ],
};

const handleSendCode = async () => {
  const rs: any = await sendCode(
    emailForm.value.email,
    async () => {
      return new Promise((resolve) => {
        emailFormRef.value?.validateField('email', (valid: boolean) => resolve(valid));
      });
    }
  );
  if (rs) emailForm.value.validCodeReqNo = rs.data;
};

const handleSubmit = () => {
  emailFormRef.value?.validate(async (valid: boolean) => {
    if (!valid) {
      window.$message?.warning(t('form_validation_failed'));
      return;
    }
    emailForm.value.loading = true;
    try {
      const { encryptMessage } = useSM2Encrypt();
      const { data: res } = await useApiFetch('/auth/c/resetPasswordByEmail', {
        method: 'POST',
        body: {
          email: emailForm.value.email,
          validCode: emailForm.value.code,
          validCodeReqNo: emailForm.value.validCodeReqNo,
          device: 'web',
          newPassword: encryptMessage(emailForm.value.pwd),
          passwordConfirm: encryptMessage(emailForm.value.okPwd),
        },
      });
      if (res.code === 200) {
        window.$message?.success(t('password_reset_success'));
        router.push({ path: '/login' });
      }
    } finally {
      emailForm.value.loading = false;
    }
  });
};
</script>

<style lang="scss" scoped>
:deep(.el-input) {
  .el-input__wrapper {
    @apply h-12 pl-10 pr-4 border-2 border-gray-200 rounded-xl;
    transition: all 0.3s;
    &:hover { @apply border-gray-300; }
    &.is-focused { @apply border-blue-600 ring-2 ring-blue-100; }
  }
  .el-input__prefix { @apply absolute left-3 top-1/2 transform -translate-y-1/2; }
  .el-input__suffix { @apply absolute right-3 top-1/2 transform -translate-y-1/2; }
}
.code-wrapper { @apply w-full; .el-input { @apply mr-2; } }
</style>
