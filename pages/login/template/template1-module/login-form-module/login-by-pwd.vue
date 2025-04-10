<template>
  <div class="login-form "
    data-aos="fade-up">
    <el-form :model="accountForm"
      ref="loginFormRef"
      :rules="rules">
      <el-form-item prop="username"
        class="mb-5">
        <el-input v-model="accountForm.username"
          :placeholder="$t('placeholder_username')"
          class="w-full"
          clearable>
          <template #prefix>
            <i class="text-xl text-gray-500">👤</i>
          </template>
        </el-input>
      </el-form-item>

      <el-form-item prop="password"
        class="mb-5">
        <el-input v-model="accountForm.password"
          :type="showPassword ? 'text' : 'password'"
          :placeholder="$t('placeholder_password')"
          class="w-full"
          clearable>
          <template #prefix>
            <i class="text-xl text-gray-500">🔒</i>
          </template>
          <template #suffix>
            <i class="text-xl text-gray-500 cursor-pointer"
              @click="showPassword = !showPassword">
              {{ showPassword ? '👁️' : '👁️‍🗨️' }}
            </i>
          </template>
        </el-input>
      </el-form-item>

      <div class="form-options flex justify-between items-center mb-5">
        <el-checkbox v-model="rememberMe"
          class="remember-me">
          <span class="text-sm text-gray-500">{{ $t('remember_me') }}</span>
        </el-checkbox>
        <a @click.prevent="myPush('/forget-login')"
          class="forget-pwd text-sm text-blue-600 hover:underline cursor-pointer">
          {{ $t('forget_password') }}
        </a>
      </div>

      <el-button
        class="!login-btn !w-full !h-12 !bg-gradient-to-br !from-blue-600 !to-[#0052cc] !text-white !border-none !rounded-xl hover:!from-blue-700 hover:!to-[#003d99] hover:!shadow-lg !text-base !font-semibold !transition-all !duration-300 !flex !items-center !justify-center !gap-2"
        @click="handleLogin">
        <span class="!btn-text">{{ $t('login') }}</span>
        <div class="!btn-arrow !transition-transform !duration-300 !group-hover:transform !group-hover:translate-x-1">
          →
        </div>
      </el-button>
    </el-form>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue';
import { useI18n } from 'vue-i18n';
const { t } = useI18n();
import { loginStore } from '@/store/modules/login/index';
const login = loginStore();
const router = useRouter();
const { myPush } = useLocaleRouter();

login.getPhoneCode();
// 表单引用
const loginFormRef: any = ref();

// 表单数据
const accountForm = ref({
  username: '',
  password: '',
});

const rememberMe = ref(false);
const showPassword = ref(false);

// 表单验证规则
// 表单验证规则
const rules = {
  username: [{ required: true, message: t('placeholder_username'), trigger: 'blur' }],
  password: [
    {
      required: true,
      pattern: /^(?=.*[a-z])(?=.*[A-Z]).{8,}$/,
      message: t('password_rule_message'),
      trigger: 'blur',
    },
  ],
};

const handleLogin = () => {
  loginFormRef.value?.validate((valid: any) => {
    if (valid) {
      // 实现登录逻辑
      console.log('登录表单验证通过');
      login.handleLogin({
        account: accountForm.value.username,
        password: accountForm.value.password,
      });
    }
  });
};
</script>

<style lang="scss" scoped>
// Element Plus 组件的自定义样式
:deep(.el-input) {
  .el-input__wrapper {
    @apply h-12 pl-10 pr-4 border-2 border-gray-200 rounded-xl;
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

  .el-input__suffix {
    @apply absolute right-3 top-1/2 transform -translate-y-1/2;
  }
}

:deep(.el-checkbox) {
  .el-checkbox__input {
    .el-checkbox__inner {
      @apply h-4 w-4 rounded;
    }
  }
}
</style>
