<template>
  <div class="login-form" data-aos="fade-up">
    <el-form :model="phoneForm" ref="phoneFormRef" :rules="phoneRules">
      <el-form-item prop="phone" class="mb-5">
        <el-input
          v-model="phoneForm.phone"
          :placeholder="$t('placeholder_phone')"
          class="w-full"
          maxlength="11"
          clearable
        >
          <template #prefix>
            <Icon name="mdi:cellphone" class="text-xl text-gray-500" />
          </template>
        </el-input>
      </el-form-item>

      <el-form-item prop="code" class="mb-5">
        <div class="input-wrapper code-wrapper flex items-center">
          <el-input
            v-model="phoneForm.code"
            :placeholder="$t('placeholder_code')"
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
            :class="{ 'bg-gray-200 cursor-not-allowed': countdown > 0 || !isValidPhone || isSending }"
            :disabled="countdown > 0 || !isValidPhone || isSending"
            @click="handleSendCode"
          >
            <span class="btn-text relative z-10">{{ countdown > 0 ? `${countdown}s` : $t('get_code') }}</span>
          </button>
        </div>
      </el-form-item>
      <el-form-item prop="pwd" class="mb-5">
        <el-input
          v-model="phoneForm.pwd"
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
          v-model="phoneForm.okPwd"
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
        :loading="phoneForm.loading"
        :disabled="phoneForm.loading"
        class="!login-btn !w-full !h-12 !bg-gradient-to-br !from-blue-600 !to-[#0052cc] !text-white !border-none !rounded-xl !text-base hover:!from-blue-700 hover:!to-[#003d99] hover:!shadow-lg !font-semibold !transition-all !duration-300 !flex !items-center !justify-center !gap-2"
        @click="handleLogin"
      >
        <span class="!btn-text">{{ $t('reset_password') }}</span>
      </el-button>
    </el-form>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { loginStore } from '@/store/modules/login/index';
import { useRouter, useRoute } from 'vue-router';

const router = useRouter();
const route = useRoute();
const { t } = useI18n();
const login = loginStore();
const phoneFormRef = ref<any>(null);
const phoneForm = ref({
  phone: '',
  code: '',
  validCodeReqNo: '',
  loading: false,
  pwd: '',
  okPwd: '',
});

const { countdown, isSending, sendCode } = useSendCode({ countdownTime: 60 });
const isValidPhone = computed(() => /^1[3-9]\d{9}$/.test(phoneForm.value.phone));
const showPassword = ref(false);

const phoneRules = {
  phone: [
    { required: true, message: t('placeholder_phone'), trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: t('phone_format_error'), trigger: 'blur' },
  ],
  code: [
    { required: true, message: t('placeholder_code'), trigger: 'blur' },
    { len: 6, message: t('code_length_error'), trigger: 'blur' },
  ],
  pwd: [
    { required: true, message: t('placeholder_password'), trigger: 'blur' },
    {
      min: 8,
      message: t('password_length_error'),
      trigger: 'blur',
    },
    {
      pattern: /^(?=.*[a-z])(?=.*[A-Z]).+$/,
      message: t('password_format_error'),
      trigger: 'blur',
    },
  ],
  okPwd: [
    { required: true, message: t('password_not_match'), trigger: 'blur' },
    {
      validator: (rule: any, value: any, callback: any) => {
        if (value !== phoneForm.value.pwd) {
          callback(new Error(t('password_not_match')));
        } else {
          callback();
        }
      },
      trigger: 'blur',
    },
  ],
};

const handleSendCode = async () => {
  const rs: any = await sendCode(
    phoneForm.value.phone,
    async () => {
      return new Promise((resolve) => {
        phoneFormRef.value?.validateField('phone', (valid: boolean) => {
          resolve(valid);
        });
      });
    },
    2
  );
  if (rs) {
    phoneForm.value.validCodeReqNo = rs.data;
  }
};

const handleLogin = () => {
  phoneFormRef.value?.validate(async (valid: boolean) => {
    if (valid) {
      phoneForm.value.loading = true;
      console.log('提交登录数据：', phoneForm.value);
      // await login.handleLoginByPhone({
      //   phone: phoneForm.value.phone,
      //   validCode: phoneForm.value.code,
      //   validCodeReqNo: phoneForm.value.validCodeReqNo,
      // });
      const { encryptMessage } = useSM2Encrypt();

      const { data: res } = await useApiFetch('/auth/c/resetPassword', {
        method: 'POST',
        body: {
          phone: phoneForm.value.phone,
          validCode: phoneForm.value.code,
          validCodeReqNo: phoneForm.value.validCodeReqNo,
          newPassword: encryptMessage(phoneForm.value.pwd),
          passwordConfirm: encryptMessage(phoneForm.value.okPwd),
        },
      });

      console.log(res, '>>>>>>>>>>>');
      if (res.code === 200) {
        window.$message?.success(t('password_reset_success'));
        router.push({ path: 'login' });
      }
      phoneForm.value.loading = false;
    } else {
      window.$message?.warning(t('form_validation_failed'));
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
</style>
