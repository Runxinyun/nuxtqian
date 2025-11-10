<template>
  <el-card shadow="never">
    <el-form ref="ruleFormRef" :model="form" :rules="rules" label-width="100px">
      <!-- 目标会员编号 -->
      <el-form-item label="会员编号" prop="memberId">
        <el-input v-model="form.memberId" placeholder="请输入目标会员编号" clearable />
      </el-form-item>

      <!-- 支付金额 -->
      <el-form-item label="支付金额" prop="amount">
        <el-input v-model="form.amount" placeholder="请输入支付金额" type="number" clearable />
      </el-form-item>
      <el-form-item label="密码" prop="pwd">
        <el-input type="password" show-password v-model="form.pwd" placeholder="请输入密码" clearable />
      </el-form-item>
    </el-form>
  </el-card>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue';
import type { FormInstance, FormRules } from 'element-plus';

// 表单数据
const form = reactive({
  memberId: '',
  amount: 0,
  pwd: '',
});

// 表单校验规则
const rules: any = {
  memberId: [{ required: true, message: '请输入会员编号', trigger: 'blur' }],
  pwd: [{ required: true, message: '请输入密码', trigger: 'blur' }],
  amount: [
    { required: true, message: '请输入支付金额', trigger: 'blur' },
    {
      validator: (rule: any, value: any, callback: any) => {
        if (value < 0) {
          callback(new Error('支付金额不能为负数'));
        } else {
          callback();
        }
      },
      trigger: 'blur',
    },
  ],
};

// 表单引用
const ruleFormRef = ref<FormInstance>();
// 暴露给父组件
defineExpose({
  ruleFormRef,
  form,
});
</script>

<style lang="scss" scoped>
.add-port-container {
  width: 400px;
}
</style>
