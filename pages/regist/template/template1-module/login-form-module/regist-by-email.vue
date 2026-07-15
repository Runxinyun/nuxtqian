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
            <Icon name="mdi:account-outline" class="text-xl text-gray-500" />
          </template>
        </el-input>
      </el-form-item>
      <el-form-item prop="email" class="mb-5">
        <el-input
          v-model="formData.email"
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
            v-model="formData.code"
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
            <Icon name="mdi:lock-outline" class="text-xl text-gray-500" />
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
            <Icon name="mdi:lock-outline" class="text-xl text-gray-500" />
          </template>
        </el-input>
      </el-form-item>
      <el-form-item prop="agreement" class="agreement-item mb-5">
        <div class="agreement-row">
          <el-checkbox v-model="formData.agreement" class="agreement-checkbox">
            <span class="agreement-text">
              {{ $t('agreement_prefix') }}
              <NuxtLink
                :to="localePath('/about/agreement')"
                class="agreement-link"
                @click.stop
              >
                《{{ siteName }}{{ $t('agreement_suffix') }}》
              </NuxtLink>
            </span>
          </el-checkbox>
        </div>
      </el-form-item>
      <el-button
        :loading="formData.loading"
        :disabled="formData.loading"
        class="!login-btn !w-full !h-12 !bg-gradient-to-br !from-blue-600 !to-[#0052cc] !text-white !border-none !rounded-xl !text-base !font-semibold !transition-all !duration-300 !flex !items-center !justify-center !gap-2 hover:!from-blue-700 hover:!to-[#003d99] hover:!shadow-lg"
        @click="handleSubmit"
      >
        <span class="!btn-text">{{ $t('register_button') }}</span>
      </el-button>
    </el-form>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { useSendEmailCode } from '@/composables/useSendEmailCode';

const EMAIL_REG = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const { t } = useI18n();
const route = useRoute();
const localePath = useLocalePath();
const { getAgentCode, clearAgentCode } = useAgentCode();
const formRef = ref<any>(null);
const formData = ref({
  username: '',
  email: '',
  code: '',
  password: '',
  confirmPassword: '',
  agreement: false,
  validCodeReqNo: '',
  loading: false,
});

const { countdown, isSending, sendCode } = useSendEmailCode({ countdownTime: 60 });
const isValidEmail = computed(() => EMAIL_REG.test(formData.value.email));
const agentCode = computed(() => getAgentCode(route.query.agentCode));
const siteName = computed(() => useSysBaseConfig('RUNXIN_SYS_NAME') || '');

const formRules = {
  username: [
    { required: true, message: t('username_placeholder'), trigger: 'blur' },
    { min: 3, max: 20, message: t('username_length_validation'), trigger: 'blur' },
  ],
  email: [
    { required: true, message: t('email_placeholder'), trigger: 'blur' },
    { pattern: EMAIL_REG, message: t('email_format_validation'), trigger: 'blur' },
  ],
  code: [
    { required: true, message: t('email_code_placeholder'), trigger: 'blur' },
    { len: 6, message: t('code_length_validation'), trigger: 'blur' },
  ],
  password: [
    {
      required: true,
      pattern: /^(?=.*[a-z])(?=.*[A-Z]).{8,}$/,
      message: t('password_rule_message'),
      trigger: 'blur',
    },
  ],
  confirmPassword: [
    { required: true, message: t('confirm_password_placeholder'), trigger: 'blur' },
    {
      validator: (_rule: any, value: string, callback: any) => {
        if (value !== formData.value.password) callback(new Error(t('confirm_password_validation')));
        else callback();
      },
      trigger: 'blur',
    },
  ],
  agreement: [
    {
      validator: (_rule: any, value: boolean, callback: any) => {
        if (value) callback();
        else callback(new Error(t('agreement_required')));
      },
      trigger: 'change',
    },
  ],
};

const handleSendCode = async () => {
  const rs: any = await sendCode(
    formData.value.email,
    async () => {
      return new Promise((resolve) => {
        formRef.value?.validateField('email', (valid: boolean) => resolve(valid));
      });
    }
  );
  if (rs) formData.value.validCodeReqNo = rs.data;
};

const handleSubmit = () => {
  formRef.value?.validate(async (valid: boolean) => {
    if (!valid) {
      window.$message?.warning(t('form_validation_error'));
      return;
    }
    formData.value.loading = true;
    try {
      const wxUser = useState('wxUser');
      const body: any = {
        account: formData.value.username,
        email: formData.value.email,
        validCode: formData.value.code,
        validCodeReqNo: formData.value.validCodeReqNo,
        password: formData.value.password,
        passwordConfirm: formData.value.confirmPassword,
      };
      if (agentCode.value) body.agentCode = agentCode.value;
      if (wxUser?.value) body.authUser = wxUser.value;

      const { data: res } = await useApiFetch('/auth/c/registerByEmail', {
        method: 'POST',
        body,
      });
      if (res.code === 200) {
        clearAgentCode();
        window.$message?.success(t('register_success_then_login'));
        await navigateTo('/login');
      }
    } finally {
      formData.value.loading = false;
    }
  });
};
</script>

<style lang="scss" scoped>
:deep(.el-input) {
  .el-input__wrapper {
    @apply h-12 pl-10 border-2 border-gray-200 rounded-xl;
    transition: all 0.3s;
    &:hover { @apply border-gray-300; }
    &.is-focused { @apply border-blue-600 ring-2 ring-blue-100; }
  }
  .el-input__prefix { @apply absolute left-3 top-1/2 transform -translate-y-1/2; }
}
.code-wrapper { @apply w-full; .el-input { @apply mr-2; } }
:deep(.el-input__inner) { @apply mx-2; }

:deep(.agreement-item .el-form-item__content) {
  display: block;
  line-height: 1.5;
}

.agreement-row {
  width: 100%;
}

:deep(.agreement-checkbox) {
  width: 100%;
  height: auto;
  margin-right: 0;
}

:deep(.agreement-checkbox .el-checkbox__inner) {
  border-radius: 4px;
}

:deep(.agreement-checkbox .el-checkbox__label) {
  padding-left: 8px;
  white-space: normal;
  line-height: 20px;
}

.agreement-text {
  color: #6b7280;
  font-size: 14px;
  line-height: 20px;
}

.agreement-link {
  color: var(--el-color-primary);
  transition: color 0.2s ease;
}

.agreement-link:hover {
  color: var(--el-color-primary-dark-2);
  text-decoration: underline;
}
</style>
