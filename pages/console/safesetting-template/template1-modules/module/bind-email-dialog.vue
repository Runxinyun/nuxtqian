<template>
  <el-form
    ref="ruleFormRef"
    :model="ruleForm"
    :rules="rules"
    label-width="auto"
    :size="formSize"
    status-icon
    class="!min-w-[350px] p-4"
  >
    <el-form-item label="邮箱" prop="email">
      <el-input v-model="ruleForm.email" :placeholder="$t('email_placeholder')" class="w-full" maxlength="64" clearable />
    </el-form-item>
    <el-form-item label="验证码" prop="code">
      <div class="flex gap-2 w-full">
        <el-input
          v-model="ruleForm.code"
          :placeholder="$t('email_code_placeholder')"
          class="flex-1"
          maxlength="6"
          clearable
        />
        <el-button
          type="primary"
          :loading="isSending"
          :disabled="countdown > 0 || !isValidEmail || isSending"
          @click.stop.prevent="handleSendCode"
        >
          {{ countdown > 0 ? `${countdown}s` : $t('get_verification_code') }}
        </el-button>
      </div>
    </el-form-item>
  </el-form>
</template>

<script lang="ts" setup>
import { reactive, ref, computed, watch } from 'vue';
import type { ComponentSize, FormInstance, FormRules } from 'element-plus';
import { useSendBindEmailCode } from '@/composables/useSendBindEmailCode';
import { useI18n } from 'vue-i18n';

const EMAIL_REG = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const { t } = useI18n();

interface RuleForm {
  email: string;
  code: string;
  validCodeReqNo: string;
}

const props = defineProps<{ initialEmail?: string }>();

const formSize = ref<ComponentSize>('default');
const ruleFormRef = ref<FormInstance>();
const ruleForm = reactive<RuleForm>({
  email: '',
  code: '',
  validCodeReqNo: '',
});

watch(
  () => props.initialEmail,
  (v) => {
    // 无论是否有值，都更新表单字段，确保表单状态正确
    ruleForm.email = v || '';
  },
  { immediate: true }
);

const { countdown, isSending, sendCode } = useSendBindEmailCode({ countdownTime: 60 });
const isValidEmail = computed(() => EMAIL_REG.test(ruleForm.email));

const rules = reactive<FormRules<RuleForm>>({
  email: [
    { required: true, message: t('email_placeholder'), trigger: 'blur' },
    { pattern: EMAIL_REG, message: t('email_format_validation'), trigger: 'blur' },
  ],
  code: [
    { required: true, message: t('email_code_placeholder'), trigger: ['blur', 'change'] },
    { len: 6, message: t('code_length_validation'), trigger: ['blur', 'change'] },
  ],
});

const handleSendCode = async () => {
  console.log('handleSendCode 被调用', {
    email: ruleForm.email,
    isValidEmail: isValidEmail.value,
    isSending: isSending.value,
    countdown: countdown.value,
  });
  
  // 清除验证码字段的验证错误，因为此时还没有获取验证码
  ruleFormRef.value?.clearValidate('code');
  
  // 检查邮箱格式
  if (!isValidEmail.value) {
    window.$message?.error('请输入正确的邮箱地址');
    return;
  }
  
  try {
    const rs: any = await sendCode(ruleForm.email, async () => {
      return new Promise<boolean>((resolve) => {
        if (!ruleFormRef.value) {
          resolve(false);
          return;
        }
        ruleFormRef.value.validateField('email', (valid: boolean) => {
          resolve(!!valid);
        });
      });
    });
    console.log('sendCode 返回结果', rs);
    if (rs) {
      // 保存 validCodeReqNo，优先使用 rs.data（服务器返回的邮箱验证码请求号）
      ruleForm.validCodeReqNo = rs.data || rs.validCodeReqNo;
      console.log('validCodeReqNo 已保存', ruleForm.validCodeReqNo);
    } else {
      console.warn('sendCode 返回 false，可能配置错误或请求失败');
      // 不显示错误，因为 sendCode 内部已经处理了错误提示
    }
  } catch (error) {
    console.error('获取验证码异常', error);
    window.$message?.error('获取验证码失败，请重试');
  }
};

const resetForm = () => {
  ruleForm.email = props.initialEmail || '';
  ruleForm.code = '';
  ruleForm.validCodeReqNo = '';
  ruleFormRef.value?.resetFields();
};

defineExpose({ ruleFormRef, ruleForm, resetForm });
</script>
