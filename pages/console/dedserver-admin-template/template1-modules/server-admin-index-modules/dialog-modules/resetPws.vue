<template>
  <div class="dialog0" v-if="!isLastStep0">
    <el-alert
      show-icon
      title="您所选的一台云服务器将执行重置密码操作，是否确定该操作？"
      type="warning"
      :closable="false"
    />
    <p class="leading-10">
      重设云服务器密码后不影响VNC连接密码,如需修改VNC密码,请单独修改;<br />
      请提前保存好云服务器的数据,重设密码将会导致云服务器自动重启,并生效。
    </p>
  </div>
  <div class="dialog1 flex-col" v-else>
    <el-alert
      show-icon
      title="重设密码后系统自行重启云服务器生效,请提前保存好相关信息!"
      type="warning"
      :closable="false"
    />
    <el-form
      ref="ruleFormRef"
      :model="ruleForm"
      :rules="rules"
      label-width="auto"
      class="demo-ruleForm"
      :size="formSize"
      label-position="top"
      status-icon
    >
      <el-form-item label="新登录密码" prop="inputValue0">
        <div class="flex flex-col gap-2 w-full">
          <div class="flex gap-x-6 w-full">
            <el-input v-model="ruleForm.inputValue0" placeholder="6位以上，须含大小写字母和数字" type="password" show-password />
            <el-button @click="generatePwd" type="primary">
              <template #icon>
                <Icon name="mdi-key-plus" class="text-24px" />
              </template>
              生成随机密码
            </el-button>
          </div>
          <small class="text-xs text-gray-500">至少6位；不能以 \ / 开头；仅限大小写字母、数字及 ~!@#$&*()_-+=|{}[];:&lt;&gt;?,.\/ ；须含小写、大写、数字</small>
        </div>
      </el-form-item>
      <el-form-item label="确认登录密码" prop="inputValue1">
        <el-input v-model="ruleForm.inputValue1" placeholder="请确认登录密码" type="password" show-password />
      </el-form-item>
    </el-form>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, reactive, ref,  computed, inject } from 'vue';
import type { ComponentSize, FormInstance, FormRules } from 'element-plus';
const { generatePassword } = useGeneratePassword();

// 是否是最后一步(重设密码)
let isLastStep0 = ref(false);
interface RuleForm {
  inputValue0: string;
  inputValue1: string;
}

const formSize = ref<ComponentSize>('default');
const ruleFormRef = ref(null);
const ruleForm = reactive({
  inputValue0: null,
  inputValue1: null,
});

// 系统密码规则：至少6位；不能以 \ / 开头；仅限大小写字母、数字及 ~!@#$&*()_-+=|{}[];:<>?,.\/ ；须含小写、大写、数字
const SYS_PWD_ALLOWED = /^[A-Za-z0-9~!@#$&*()_\-+=|{}[\];:<>?,./\\]+$/;
const validator1 = (rule: any, value: any, callback: any) => {
  if (!value) {
    callback(new Error('请输入新登录密码'));
    return;
  }
  if (value.length < 6) {
    callback(new Error('密码至少6位'));
    return;
  }
  if (/^[\\/]/.test(value)) {
    callback(new Error('密码不能以 \\ 或 / 开头'));
    return;
  }
  if (!SYS_PWD_ALLOWED.test(value)) {
    callback(new Error('仅允许大写、小写、数字及 ~!@#$&*()_-+=|{}[];:<>?,.\\/'));
    return;
  }
  if (!/[a-z]/.test(value) || !/[A-Z]/.test(value) || !/[0-9]/.test(value)) {
    callback(new Error('必须包含小写字母、大写字母和数字'));
    return;
  }
  callback();
};
const validator2 = (rule: any, value: any, callback: any) => {
  if (value) {
    // 校验规则：长度有效，包含大小写字母、数字、特殊符号
    if (value !== ruleForm.inputValue0) {
      callback(new Error('两次密码不一致,请检查'));
    } else {
      callback();
    }
  } else {
    callback(new Error('请确认登录密码'));
  }
};

const rules = reactive<FormRules<RuleForm>>({
  inputValue0: [
    {
      required: true,
      trigger: 'blur',

      validator: validator1,
    },
  ],
  inputValue1: [
    {
      required: true,
      trigger: 'change',

      validator: validator2,
    },
  ],
});
const generatePwd = () => {
  ruleForm.inputValue0 = generatePassword() as any;
  ruleForm.inputValue1 = ruleForm.inputValue0;
};

onMounted(() => {
  console.log(ruleFormRef.value);
});
defineExpose({
  ruleFormRef,
  ruleForm,
  isLastStep0,
});
</script>

<style lang="scss" scoped>
:deep(.el-form-item--label-top .el-form-item__label) {
  font-family: 'han';
}
:deep(.el-form-item--label-left .el-form-item__label) {
  font-family: 'han';
}
:deep(.el-input__inner) {
  font-family: 'han';
}
:deep(.el-select__placeholder) {
  font-family: 'han';
}
.dialog0 {
  padding: 10px 15px;
  p {
    margin: 20px 0px 10px 0;
    font-size: var(--font0);
    color: var(--text-color2);
  }
}
.dialog1 {
  width: auto !important;

  padding: 10px 15px;
  gap: 25px 0;
  .box1 {
    width: 100%;
    gap: 0 15px;
  }
}
:deep(.el-alert__title.with-description) {
  font-size: var(--font1);
}
</style>
