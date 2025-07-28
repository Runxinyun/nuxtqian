<template>
  <div class="dialog0" v-if="!isLastStep">
    <el-alert
      show-icon
      title="您所选的一台云服务器将执行重装系统操作，是否确定该操作？请在重装前确认数据已备份，释放后数据无法找回"
      type="warning"
      :closable="false"
    />
    <p>
      同Windows系统或同Linux系统，只格式化系统盘，数据盘不变； Windows系列和Linux系列互换，系统盘和数据盘将同时格式化。
    </p>
  </div>
  <div class="dialog1 flex-col" v-else>
    <el-alert
      show-icon
      title="操作系统将重装，请在重装前确认数据已备份，释放后数据无法找回！"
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
      <el-form-item label-position="left" label="IP地址"> {{ route.query.ip }}</el-form-item>
      <el-form-item label="远程操作系统" prop="optionObj">
        <div class="box1 flex">
          <el-select @change="changeH" v-model="ruleForm.optionObj.optionV1" placeholder="请选择选择系统">
            <el-option
              :label="item.label"
              v-for="(item, index) in ruleForm.optionObj.option1"
              :key="index"
              :value="item.value"
            />
          </el-select>
          <el-select v-model="ruleForm.optionObj.optionV2" placeholder="请选择选择系统版本">
            <el-option
              :label="item.label"
              v-for="(item, index) in ruleForm.optionObj.option2"
              :key="index"
              :value="item.value"
            />
          </el-select>
        </div>
      </el-form-item>
      <el-form-item label="重装后的系统密码" prop="inputValue">
        <div class="flex gap-x-4 w-full">
          <el-input v-model="ruleForm.inputValue" placeholder="请输入重装后的系统密码" type="password" show-password />
          <el-button @click="generatePwd" type="primary">
            <template #icon>
              <Icon name="mdi-key-plus" class="text-24px" />
            </template>
            生成随机密码
          </el-button>
        </div>
      </el-form-item>
    </el-form>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, reactive, ref, defineExpose } from 'vue';
const { generatePassword } = useGeneratePassword();
import { useRouter, useRoute } from 'vue-router';

const router = useRouter();
const route = useRoute();
import type { ComponentSize, FormInstance, FormRules } from 'element-plus';
// 是否是最后一步
const isLastStep = ref(false);
interface RuleForm {
  inputValue: string;
  optionObj: any;
}

const formSize = ref<ComponentSize>('default');
const ruleFormRef = ref<FormInstance>();
const ruleForm: any = reactive({
  inputValue: null,
  optionObj: {
    optionV1: null,
    optionV2: null,
    option1: [],
    option2: [],
  },
});
onMounted(async () => {
  // 初始化操作系统数据
  const { data: res } = await useApiFetch('/member/os/class/page', { params: { current: 1, size: 999999 } });
  if (res.code === 200) {
    ruleForm.optionObj.option1 = res.data.records.map((item: any) => {
      return {
        label: item.osClassName,
        value: item.id,
      };
    });
  }
});
// 根据所选择的操作系统查询对应下的操作系统版本
const changeH = async (value: any) => {
  ruleForm.optionObj.optionV2 = null;
  const { data: res } = await useApiFetch('/member/os/version/page', {
    params: { current: 1, size: 999999, osClassId: value, availableId: route.query.availableId },
  });

  if (res.code === 200) {
    console.log(res, '根据所选择的操作系统查询对应下的操作系统版本');
    ruleForm.optionObj.option2 = res.data.records.map((item: any) => {
      return {
        label: item.osName,
        value: item.id,
      };
    });
  }
  ruleForm.optionObj.optionV1;
};

const validator1 = (rule: any, value: any, callback: any) => {
  if (value) {
    // 更新长度校验为 12-30 位
    const lengthValid = value.length >= 8 && value.length <= 30;

    // 检查是否包含大小写字母和数字
    const hasLowercase = /[a-z]/.test(value);
    const hasUppercase = /[A-Z]/.test(value);
    const hasDigit = /\d/.test(value);

    // 校验规则：长度有效，包含大小写字母和数字
    const isValid = lengthValid && hasLowercase && hasUppercase && hasDigit;

    if (!isValid) {
      callback(new Error('密码必须为8-30位，且包含大小写字母和数字'));
    } else {
      callback();
    }
  } else {
    callback(new Error('请输入重装后的系统密码'));
  }
};
const validator2 = (rule: any, value: any, callback: any) => {
  console.log(value, 'valuevaluevaluevaluevalue');
  if (value.optionV1 === null) {
    callback(new Error('请选择操作系统'));
  } else if (value.optionV2 === null) {
    callback(new Error('请选择操作系统版本'));
  } else {
    callback();
  }
};

const rules = reactive<FormRules<RuleForm>>({
  inputValue: [
    {
      required: true,
      trigger: 'change',

      validator: validator1,
    },
  ],
  optionObj: {
    required: true,
    trigger: 'change',
    validator: validator2,
  },
});
const generatePwd = () => {
  ruleForm.inputValue = generatePassword() as any;
};
defineExpose({
  ruleFormRef,
  ruleForm,
  isLastStep,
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
