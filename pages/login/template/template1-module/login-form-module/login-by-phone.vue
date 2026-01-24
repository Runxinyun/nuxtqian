<template>
  <div class="login-form md:!min-h-[220.25px]" data-aos="fade-up">
    <el-form :model="phoneForm" ref="phoneFormRef" :rules="phoneRules">
      <div class="flex flex-col gap-2">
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
              <!-- <div class="btn-loading absolute inset-0 flex items-center justify-center" v-if="countdown > 0">
              <svg class="loading-circle w-5 h-5 animate-rotate" viewBox="0 0 50 50">
                <circle
                  cx="25"
                  cy="25"
                  r="20"
                  fill="none"
                  stroke="white"
                  stroke-width="5"
                  class="animate-dash"
                ></circle>
              </svg>
            </div> -->
            </button>
          </div>
        </el-form-item>

        <el-button
          :loading="phoneForm.loading"
          :disabled="phoneForm.loading"
          class="!login-btn !w-full !h-12 !bg-gradient-to-br !from-blue-600 !to-[#0052cc] !text-white !border-none !rounded-xl !text-base hover:!from-blue-700 hover:!to-[#003d99] hover:!shadow-lg !font-semibold !transition-all !duration-300 !flex !items-center !justify-center !gap-2"
          @click="handleLogin"
        >
          <span class="!btn-text">{{ $t('login') }}</span>
        </el-button>
      </div>
    </el-form>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { loginStore } from '@/store/modules/login/index';

const { t } = useI18n();
const login = loginStore();
const phoneFormRef = ref<any>(null);
const phoneForm = ref({
  phone: '',
  code: '',
  validCodeReqNo: '',
  loading: false,
});

const { countdown, isSending, sendCode } = useSendCode({ countdownTime: 60 });
const isValidPhone = computed(() => /^1[3-9]\d{9}$/.test(phoneForm.value.phone));

const phoneRules = {
  phone: [
    { required: true, message: t('placeholder_phone'), trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: t('phone_format_error'), trigger: 'blur' },
  ],
  code: [
    { required: true, message: t('placeholder_code'), trigger: 'blur' },
    { len: 6, message: t('code_length_error'), trigger: 'blur' },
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
    1
  );

  console.log(rs, '验证码发送结果');

  if (rs) {
    // ✅ 判断是否有 validCodeReqNo 并保存，否则回退使用 data 字段
    phoneForm.value.validCodeReqNo = rs.data;
  }
};

const handleLogin = () => {
  phoneFormRef.value?.validate(async (valid: boolean) => {
    if (valid) {
      phoneForm.value.loading = true;
      console.log('提交登录数据：', phoneForm.value);
      await login.handleLoginByPhone({
        phone: phoneForm.value.phone,
        validCode: phoneForm.value.code,
        validCodeReqNo: phoneForm.value.validCodeReqNo,
      });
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
