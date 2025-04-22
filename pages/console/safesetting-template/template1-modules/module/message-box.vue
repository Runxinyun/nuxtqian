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
    <el-form-item label="旧密码" prop="oldPwd">
      <el-input show-password class="w-full" v-model="ruleForm.oldPwd" placeholder="请输入您的旧密码" />
    </el-form-item>
    <el-form-item label="新密码" prop="pwd">
      <el-input show-password class="w-full" v-model="ruleForm.pwd" placeholder="请输入您的新密码" />
    </el-form-item>
    <el-form-item label="确认密码" prop="okPwd">
      <el-input show-password class="w-full" v-model="ruleForm.okPwd" placeholder="请确认您的新密码" />
    </el-form-item>
  </el-form>
</template>

<script lang="ts" setup>
import { reactive, ref } from 'vue';
import type { ComponentSize, FormInstance, FormRules } from 'element-plus';

interface RuleForm {
  oldPwd: string;
  pwd: string;
  okPwd: string;
}

const formSize = ref<ComponentSize>('default');
const ruleFormRef = ref<FormInstance>();
const ruleForm = reactive<RuleForm>({
  oldPwd: '',
  pwd: '',
  okPwd: '',
});

// Validator for password complexity
const validatePasswordComplexity = (rule: any, value: any, callback: any) => {
  if (value === '') {
    callback(new Error('请输入密码'));
  } else if (value.length < 8) {
    callback(new Error('密码长度必须至少8位'));
  } else if (!/[A-Z]/.test(value)) {
    callback(new Error('密码必须包含大写字母'));
  } else if (!/[a-z]/.test(value)) {
    callback(new Error('密码必须包含小写字母'));
  } else {
    callback();
  }
};

// Validator for password confirmation
const validatePass = (rule: any, value: any, callback: any) => {
  if (value === '') {
    callback(new Error('请确认密码'));
  } else if (value !== ruleForm.pwd) {
    callback(new Error('两次密码输入的不一致，请检查!'));
  } else {
    callback();
  }
};

const rules = reactive<FormRules<RuleForm>>({
  oldPwd: [
    {
      required: true,
      message: '请输入密码',
      trigger: 'change',
    },
  ],
  pwd: [
    {
      required: true,
      validator: validatePasswordComplexity,
      trigger: 'change',
    },
  ],
  okPwd: [
    {
      required: true,
      validator: validatePass,
      trigger: 'change',
    },
  ],
});

defineExpose({ ruleFormRef, ruleForm });
</script>
