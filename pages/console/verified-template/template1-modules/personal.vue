<template>
  <div class="my-8 flex justify-center w-full">
    <el-form
      ref="ruleFormRef"
      :model="ruleForm"
      :rules="rules"
      label-width="auto"
      style="width: 80%"
      size="large"
      status-icon
    >
      <el-form-item label="认证方式" prop="value0">
        <el-select v-model="ruleForm.value0" placeholder="请选择认证方式">
          <el-option label="芝麻信用" value="ALIPAY" />
        </el-select>
      </el-form-item>
      <el-form-item label="真实姓名" prop="value1">
        <el-input v-model="ruleForm.value1" placeholder="请输入真实姓名" />
      </el-form-item>
      <el-form-item label="证件类型" prop="value2">
        <el-select v-model="ruleForm.value2" placeholder="请选择证件类型">
          <el-option label="居民身份证" value="IDENTITY_CARD" />
        </el-select>
      </el-form-item>
      <el-form-item label="证件号码" prop="value4">
        <el-input v-model="ruleForm.value4" placeholder="请输入证件号码" />
      </el-form-item>
      <el-form-item label="手机号码" prop="value3">
        <el-input v-model="ruleForm.value3" placeholder="请输入手机号码" />
      </el-form-item>

      <el-form-item label=" ">
        <el-button type="primary" @click="submitForm(ruleFormRef)"> 立即认证 </el-button>
        <el-button @click="resetForm(ruleFormRef)">重置输入</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive, h } from 'vue';
import type { ComponentSize, FormInstance, FormRules } from 'element-plus';
import { loginStore } from '@/store/modules/login/index';
import authDialog from './auth-dialog.vue';
import { useIntervalFn } from '@vueuse/core';

interface RuleForm {
  value0: any;
  value1: string;
  value2: any;
  value3: string;
  value4: string;
}
const login = loginStore();
const router = useRouter();

const ruleFormRef = ref<FormInstance>();
const ruleForm = reactive<RuleForm>({
  value0: null,
  value1: '',
  value2: null,
  value3: '',
  value4: '',
});

const rules = reactive<FormRules<RuleForm>>({
  value0: [
    {
      required: true,
      message: '请选择认证方式',
      trigger: 'change',
    },
  ],
  value1: [
    {
      required: true,
      message: '请输入真实姓名',
      trigger: 'blur',
    },
  ],
  value2: [
    {
      required: true,
      message: '请选择证件类型',
      trigger: 'change',
    },
  ],
  value3: [
    {
      required: true,
      message: '请输入您的手机号码',
      trigger: 'change',
    },
  ],
  value4: [
    {
      required: true,
      message: '请输入证件号码',
      trigger: 'blur',
    },
    {
      pattern: /(^\d{15}$)|(^\d{17}(\d|X)$)/,
      message: '请输入正确的身份证号码',
      trigger: 'blur',
    },
  ],
});

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate(async (valid, fields) => {
    if (valid) {
      console.log('submit!');
      const messageRef = ref();
      window.$messagebox({
        title: '提示!',
        message: h(authDialog, {
          ref: messageRef.value,
        }),
        showCancelButton: true,
        showConfirmButton: true,
        cancelButtonText: '取消',
        confirmButtonText: '确认',
        customClass: 'message-box-custom-class0',
        beforeClose: async (action, instance: any, done) => {
          if (action === 'confirm') {
            //  异步

            instance.confirmButtonLoading = true;
            instance.confirmButtonText = 'Loading...';
            // 新增认证
            const { data: res0 } = await useApiFetch('/real/personal/add', {
              method: 'post',
              body: {
                name: ruleForm.value1,
                authType: ruleForm.value0,
                certType: ruleForm.value2,
                certNumber: ruleForm.value4,
                ...(ruleForm.value3 ? { phoneNumber: ruleForm.value3 } : {}),
              },
            });
            instance.confirmButtonLoading = false;

            if (res0.code === 200) {
              let formData0 = new FormData();
              formData0.append('certifyId', res0.data);
              const { data: res1 } = await useApiFetch('/alipay/face-verification/certify', {
                method: 'post',
                body: formData0,
              });
              if (res1.code === 200) {
                console.log(instance, 'instance.message.component.exposed');
                instance.message.component.exposed.link.value = res1.data;
                // 去掉按钮
                instance.showCancelButton = false;
                instance.showConfirmButton = false;
                instance.title = '请先用您的支付宝，进行扫码验证';
                const { pause, resume, isActive } = useIntervalFn(async () => {
                  console.log(instance, 'res2CCCCCCCCCCCCCCCCCCCCC');
                  if (instance.action === 'cancel') {
                    pause();
                  } else {
                    const { data: res2 } = await useApiFetch('/alipay/face-verification/query', {
                      method: 'post',
                      params: {
                        certifyId: res0.data,
                      },
                      headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                      },
                    });
                    if (res2.code === 200) {
                      instance.message.component.exposed.isAuth.value = true;
                      pause();
                      window.$message.success('认证成功');
                      login.getUserInfo();

                      done();
                      router.back();
                    } else {
                      instance.message.component.exposed.isAuth.value = false;
                    }
                  }
                }, 1000);
              }
            } else {
              done();
            }
          } else {
            instance.message.component.exposed.link.value = '1';
            instance.message.component.exposed.isAuth.value = false;

            done();
          }
        },
      });
    } else {
      window.$message.error('填写不符合格式，请检查');
    }
  });
};

const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  formEl.resetFields();
};
</script>

<style lang="scss" scoped>
:deep(.el-input__inner) {
  font-family: 'han';
}
:deep(.el-form-item--large) {
  margin-bottom: 36px;
}
.index {
  .header {
    display: flex;
    align-items: center;
    gap: 20px;
    height: 76px;
    font-size: 22px;

    span {
      width: 25px;
      height: 25px;
    }
  }
  .mainBox {
    display: flex;
    flex-direction: column;
    gap: 30px 0;
    background-color: #fff;
    padding: 20px 20px 50px 20px;
    box-sizing: border-box;
    min-height: calc(100vh - 76px - 71px);
    padding: 40px 150px;
  }
}
</style>
