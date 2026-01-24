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
    <el-form-item label="手机号" prop="phone">
      <el-input v-model="ruleForm.phone" :placeholder="$t('phone_placeholder')" class="w-full" maxlength="11" clearable />
    </el-form-item>
    <el-form-item label="验证码" prop="code">
      <div class="flex gap-2 w-full">
        <el-input
          v-model="ruleForm.code"
          :placeholder="$t('code_placeholder')"
          class="flex-1"
          maxlength="6"
          clearable
        />
        <el-button
          type="primary"
          :loading="isSending"
          :disabled="countdown > 0 || !isValidPhone || isSending"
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
import { useSendBindPhoneCode } from '@/composables/useSendBindPhoneCode';
import { useI18n } from 'vue-i18n';

const PHONE_REG = /^1[3-9]\d{9}$/;
const { t } = useI18n();

interface RuleForm {
  phone: string;
  code: string;
  validCodeReqNo: string;
}

const props = defineProps<{ initialPhone?: string }>();

const formSize = ref<ComponentSize>('default');
const ruleFormRef = ref<FormInstance>();
const ruleForm = reactive<RuleForm>({
  phone: '',
  code: '',
  validCodeReqNo: '',
});

watch(
  () => props.initialPhone,
  (v) => {
    // 无论是否有值，都更新表单字段，确保表单状态正确
    ruleForm.phone = v || '';
  },
  { immediate: true }
);

const { countdown, isSending, sendCode } = useSendBindPhoneCode({ countdownTime: 60 });
const isValidPhone = computed(() => PHONE_REG.test(ruleForm.phone));

const rules = reactive<FormRules<RuleForm>>({
  phone: [
    { required: true, message: t('phone_placeholder'), trigger: 'blur' },
    { pattern: PHONE_REG, message: t('phone_format_validation'), trigger: 'blur' },
  ],
  code: [
    { required: true, message: t('code_placeholder'), trigger: ['blur', 'change'] },
    { len: 6, message: t('code_length_validation'), trigger: ['blur', 'change'] },
  ],
});

const handleSendCode = async () => {
  console.log('handleSendCode 被调用', {
    phone: ruleForm.phone,
    isValidPhone: isValidPhone.value,
    isSending: isSending.value,
    countdown: countdown.value,
  });
  
  // 清除验证码字段的验证错误，因为此时还没有获取验证码
  ruleFormRef.value?.clearValidate('code');
  
  // 检查手机号格式
  if (!isValidPhone.value) {
    window.$message?.error('请输入正确的手机号');
    return;
  }
  
  try {
    const rs: any = await sendCode(ruleForm.phone, async () => {
      return new Promise<boolean>((resolve) => {
        ruleFormRef.value?.validateField('phone', (valid: boolean) => resolve(!!valid));
      });
    });
    console.log('sendCode 返回结果', rs);
    if (rs) {
      // 保存 validCodeReqNo，优先使用 rs.data（服务器返回的手机验证码请求号）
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
  ruleForm.phone = props.initialPhone || '';
  ruleForm.code = '';
  ruleForm.validCodeReqNo = '';
  ruleFormRef.value?.resetFields();
};

defineExpose({ ruleFormRef, ruleForm, resetForm });
</script>
