<template>
  <div class="login-form" data-aos="fade-up">
    <el-form :model="formData" ref="formRef" :rules="formRules">
      <el-form-item prop="username" class="mb-5">
        <el-input
          v-model="formData.username"
          :placeholder="$t('username_placeholder')"
          class="w-full"
          maxlength="20"
          clearable
        >
          <template #prefix>
            <i class="text-xl text-gray-500">👤</i>
          </template>
        </el-input>
      </el-form-item>
      <el-form-item prop="phone" class="mb-5">
        <el-input
          v-model="formData.phone"
          :placeholder="$t('phone_placeholder')"
          class="w-full"
          maxlength="11"
          clearable
        >
          <template #prefix>
            <i class="text-xl text-gray-500">📞</i>
          </template>
        </el-input>
      </el-form-item>
      <el-form-item prop="code" class="mb-5">
        <div class="input-wrapper code-wrapper flex items-center">
          <el-input
            v-model="formData.code"
            :placeholder="$t('code_placeholder')"
            class="flex-1"
            maxlength="6"
            clearable
          >
            <template #prefix>
              <i class="text-xl text-gray-500">🔐</i>
            </template>
          </el-input>
          <button
            type="button"
            class="verify-btn h-12 px-4 bg-blue-600 text-white border-none rounded-xl transition-all duration-300 flex items-center ml-2"
            :class="{ 'bg-gray-200 cursor-not-allowed': countdown > 0 || !isValidPhone || isSending }"
            :disabled="countdown > 0 || !isValidPhone || isSending"
            @click="handleSendCode"
          >
            <span class="btn-text relative z-10">{{
              countdown > 0 ? `${countdown}s` : $t('get_verification_code')
            }}</span>
          </button>
        </div>
      </el-form-item>
      <el-form-item prop="password" class="mb-5">
        <el-input
          v-model="formData.password"
          :placeholder="$t('password_placeholder')"
          class="w-full"
          maxlength="20"
          show-password
          clearable
        >
          <template #prefix>
            <i class="text-xl text-gray-500">🔑</i>
          </template>
        </el-input>
      </el-form-item>
      <el-form-item prop="confirmPassword" class="mb-5">
        <el-input
          v-model="formData.confirmPassword"
          :placeholder="$t('confirm_password_placeholder')"
          class="w-full"
          maxlength="20"
          show-password
          clearable
        >
          <template #prefix>
            <i class="text-xl text-gray-500">🔑</i>
          </template>
        </el-input>
      </el-form-item>
      <el-button
        :loading="formData.loading"
        :disabled="formData.loading"
        class="!login-btn !w-full !h-12 !bg-gradient-to-br !from-blue-600 !to-[#0052cc] !text-white !border-none !rounded-xl !text-base !font-semibold !transition-all !duration-300 !flex !items-center !justify-center !gap-2 hover:!from-blue-700 hover:!to-[#003d99] hover:!shadow-lg"
        @click="handleLogin"
      >
        <span class="!btn-text">{{ $t('register_button') }}</span>
        <div class="!btn-arrow !transition-transform !duration-300 group-hover:!translate-x-1">→</div>
      </el-button>
    </el-form>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { loginStore } from '@/store/modules/login/index';

const { t } = useI18n();
const login = loginStore();
const formRef = ref<any>(null);
const formData = ref({
  username: '',
  phone: '',
  code: '',
  password: '',
  confirmPassword: '',
  validCodeReqNo: '',
  loading: false,
});

const { countdown, isSending, sendCode } = useSendCode({ countdownTime: 60 });
const isValidPhone = computed(() => /^1[3-9]\d{9}$/.test(formData.value.phone));

const formRules = {
  username: [
    { required: true, message: t('username_placeholder'), trigger: 'blur' },
    { min: 3, max: 20, message: t('username_length_validation'), trigger: 'blur' },
  ],
  phone: [
    { required: true, message: t('phone_placeholder'), trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: t('phone_format_validation'), trigger: 'blur' },
  ],
  code: [
    { required: true, message: t('code_placeholder'), trigger: 'blur' },
    { len: 6, message: t('code_length_validation'), trigger: 'blur' },
  ],
  password: [
    { required: true, message: t('password_placeholder'), trigger: 'blur' },
    { min: 6, max: 20, message: t('password_length_validation'), trigger: 'blur' },
    {
      pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{6,20}$/,
      message: t('password_format_validation'),
      trigger: 'blur',
    },
  ],
  confirmPassword: [
    { required: true, message: t('confirm_password_placeholder'), trigger: 'blur' },
    {
      validator: (rule: any, value: string, callback: any) => {
        if (value !== formData.value.password) {
          callback(new Error(t('confirm_password_validation')));
        } else {
          callback();
        }
      },
      trigger: 'blur',
    },
  ],
};

const handleSendCode = async () => {
  const rs = await sendCode(formData.value.phone, async () => {
    return new Promise((resolve) => {
      formRef.value?.validateField('phone', (valid: boolean) => {
        resolve(valid);
      });
    });
  });
  if (rs) {
    formData.value.validCodeReqNo = rs.data;
  }
};

const handleLogin = () => {
  formRef.value?.validate(async (valid: boolean) => {
    if (valid) {
      formData.value.loading = true;
      console.log('提交登录数据：', formData.value);
      const { data: res } = await useApiFetch('/member/auth/c/register', {
        method: 'POST',
        body: {
          account: formData.value.username,
          phone: formData.value.phone,
          validCode: formData.value.code,
          validCodeReqNo: formData.value.validCodeReqNo,
          password: formData.value.password,
          passwordConfirm: formData.value.confirmPassword,
          ...(login.wxUser ? { authUser: login.wxUser } : {}),
        },
      });
      if (res.code === 200) {
        console.log(res, '注册成功，请登录！');
        window.$message?.success('注册成功，请登录！');
        navigateTo('/login');
      }
      formData.value.loading = false;
    } else {
      window.$message?.warning(t('form_validation_error'));
    }
  });
};
</script>

<style lang="scss" scoped>
:deep(.el-input) {
  .el-input__wrapper {
    @apply h-12 pl-10 border-2 border-gray-200 rounded-xl;
    transition: all 0.3s;

    &:hover {
      @apply border-gray-300;
    }

    &.is-focused {
      @apply border-blue-600 ring-2 ring-blue-100;
    }
  }

  .el-input__prefix {
    @apply absolute left-3 top-1/2 transform -translate-y-1/2;
  }
}

.code-wrapper {
  @apply w-full;

  .el-input {
    @apply mr-2;
  }
}

.animate-rotate {
  animation: rotate 1s linear infinite;
}

.animate-dash {
  stroke-dasharray: 150;
  animation: dash 1.5s ease-in-out infinite;
}

@keyframes rotate {
  100% {
    transform: rotate(360deg);
  }
}

@keyframes dash {
  0% {
    stroke-dashoffset: 150;
  }
  50% {
    stroke-dashoffset: 75;
  }
  100% {
    stroke-dashoffset: 150;
  }
}
:deep(.el-input__inner) {
  @apply mx-2;
}
</style>
