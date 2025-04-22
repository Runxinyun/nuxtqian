<template>
  <div class="my-8 flex justify-center">
    <el-form
      style="width: 80%"
      ref="ruleFormRef"
      :model="ruleForm"
      :rules="rules"
      label-width="auto"
      size="large"
      status-icon
    >
      <el-form-item label="当前身份" prop="value00">
        <el-select v-model="ruleForm.value00" placeholder="请选择当前认证身份">
          <el-option label="当前身份是法人" value="法人" />
          <el-option label="当前身份是公司负责人" value="公司负责人" />
        </el-select>
      </el-form-item>
      <el-form-item label="认证方式" prop="value0">
        <el-select v-model="ruleForm.value0" placeholder="请选择认证方式">
          <el-option label="芝麻信用" value="ALIPAY" />
        </el-select>
      </el-form-item>
      <el-form-item label="企业名称" prop="value1">
        <el-input v-model="ruleForm.value1" placeholder="请输入企业名称" />
      </el-form-item>
      <el-form-item label="统一社会信用代码" prop="value2">
        <el-input v-model="ruleForm.value2" placeholder="请输入公司统一社会信用代码" />
      </el-form-item>
      <el-form-item label="法人姓名" v-if="ruleForm.value00 === '法人'" prop="value3">
        <el-input v-model="ruleForm.value3" placeholder="请输入法人姓名" />
      </el-form-item>
      <el-form-item label="法人证件号码" v-if="ruleForm.value00 === '法人'" prop="value4">
        <el-input v-model="ruleForm.value4" placeholder="请输入法人证件号码" />
      </el-form-item>
      <el-form-item label="公司负责人姓名" v-if="ruleForm.value00 === '公司负责人'" prop="value30">
        <el-input v-model="ruleForm.value30" placeholder="请输入公司负责人姓名" />
      </el-form-item>
      <el-form-item label="公司负责人证件号码" v-if="ruleForm.value00 === '公司负责人'" prop="value40">
        <el-input v-model="ruleForm.value40" placeholder="请输入公司负责人证件号码" />
      </el-form-item>

      <!-- prop="fileList0" -->
      <el-form-item label="营业执照" prop="fileList0">
        <el-upload v-model:file-list="ruleForm.fileList0" drag :multiple="false" :auto-upload="false">
          <el-icon class="el-icon--upload">
            <Icon name="mdi:cloud-upload" />
          </el-icon>
          <div class="el-upload__text">拖拽到这儿 或者 <em>点击上传</em></div>
          <template #tip>
            <div class="el-upload__tip">允许的后缀名: .jpg、.gif、.jpeg、.png</div>
          </template>
        </el-upload>
      </el-form-item>
      <!-- prop="fileList1" -->
      <el-form-item label="授权书" v-if="ruleForm.value00 === '公司负责人'" prop="fileList1">
        <el-upload v-model:file-list="ruleForm.fileList1" drag :multiple="false" :auto-upload="false">
          <el-icon class="el-icon--upload">
            <Icon name="mdi:cloud-upload" />
          </el-icon>
          <div class="el-upload__text">拖拽到这儿 或者 <em>点击上传</em></div>
          <template #tip>
            <div class="el-upload__tip">允许的后缀名: .jpg、.gif、.jpeg、.png</div>
            <el-link type="primary">下载授权书模板</el-link>
          </template>
        </el-upload>
      </el-form-item>

      <el-form-item>
        <el-button type="primary" @click="submitForm(ruleFormRef)"> 立即认证 </el-button>
        <el-button @click="resetForm(ruleFormRef)">重置输入</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive, h } from 'vue';
import type { ComponentSize, FormInstance, FormRules } from 'element-plus';
import authDialog from './auth-dialog.vue';
import { useIntervalFn } from '@vueuse/core';
import { loginStore } from '@/store/modules/login/index';

interface RuleForm {
  value00: any;
  value0: any;
  value1: string;
  value2: string;
  value3: string;
  value4: string;
  value30: string;
  value40: string;
  fileList0: any;
  fileList1: any;
}
const login = loginStore();
const router = useRouter();
const ruleFormRef = ref<FormInstance>();
const ruleForm = reactive<RuleForm>({
  value00: '公司负责人',
  value0: null,
  value1: '',
  value2: '',
  value3: '',
  value4: '',
  value30: '',
  value40: '',
  fileList0: [],
  fileList1: [],
});

const validateUpload0 = (rule: any, value: any, callback: any) => {
  if (value.length === 0) {
    return callback(new Error('请上传至少一个文件'));
  } else {
    console.log(6666666666, value);
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/jpg'];
    const allFilesValid = value.every((file: any) => allowedTypes.includes(file.raw.type));

    if (!allFilesValid) {
      return callback(new Error('只允许上传 .jpg、.gif、.jpeg、.png 格式的图片'));
    } else {
      callback();
    }
  }
};
const rules = reactive<FormRules<RuleForm>>({
  value00: [
    {
      required: true,
      message: '请选择当前认证身份',
      trigger: 'change',
    },
  ],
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
      message: '请输入企业名称',
      trigger: 'blur',
    },
  ],
  value2: [
    {
      required: true,
      message: '请输入公司统一社会信用代码',
      trigger: 'blur',
    },
  ],
  value3: [
    {
      required: true,
      message: '请输入法人姓名',
      trigger: 'blur',
    },
  ],
  value4: [
    {
      required: true,
      message: '请输入法人证件号码',
      trigger: 'blur',
    },
    {
      pattern: /(^\d{15}$)|(^\d{17}(\d|X)$)/,
      message: '请输入正确的身份证号码',
      trigger: 'blur',
    },
  ],
  value30: [
    {
      required: true,
      message: '请输入公司负责人姓名',
      trigger: 'blur',
    },
  ],
  value40: [
    {
      required: true,
      message: '请输入公司负责人证件号码',
      trigger: 'blur',
    },
    {
      pattern: /(^\d{15}$)|(^\d{17}(\d|X)$)/,
      message: '请输入正确的身份证号码',
      trigger: 'blur',
    },
  ],
  fileList0: [
    {
      required: true,
      trigger: 'change',
      validator: validateUpload0,
    },
  ],
  fileList1: [
    {
      required: true,
      trigger: 'change',
      validator: validateUpload0,
    },
  ],
});

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate(async (valid, fields) => {
    if (valid) {
      // console.log('submit!')

      // console.log(res0, res1, '//////////////////////////////////')

      window.$messagebox({
        title: '提示!',
        message: h(authDialog, {
          link: '1',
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

            if (ruleForm.value00 === '法人') {
              let formData0 = new FormData();
              formData0.append('file', ruleForm.fileList0[0].raw);

              const { data: res0 } = await useApiFetch('/member/tools/file/uploadDynamicReturnUrl', {
                method: 'post',
                body: formData0,
              });
              if (res0.code === 200) {
                // 法人
                const { data: addRes } = await useApiFetch('/member/real/company/add', {
                  method: 'post',
                  body: {
                    authType: ruleForm.value0,
                    companyName: ruleForm.value1,
                    businessLicenseNumber: ruleForm.value2,
                    legalRepresentative: ruleForm.value3,
                    legalRepresentativeNumber: ruleForm.value4,
                    businessLicenseImage: res0.data,
                  },
                });
                if (addRes.code === 200) {
                  let formData0 = new FormData();
                  formData0.append('certifyId', addRes.data);
                  const { data: startRes } = await useApiFetch('/alipay/face-verification/certify', {
                    method: 'post',
                    body: formData0,
                  });

                  if (startRes.code === 200) {
                    instance.message.component.exposed.link.value = startRes.data;
                    // 去掉按钮
                    instance.showCancelButton = false;
                    instance.showConfirmButton = false;
                    instance.title = '请先用您的支付宝，进行扫码验证';
                    const { pause, resume, isActive } = useIntervalFn(async () => {
                      if (instance.action === 'cancel') {
                        pause();
                      } else {
                        let formData0 = new FormData();
                        formData0.append('certifyId', addRes.data);
                        const { data: res2 } = await useApiFetch('/alipay/face-verification/query', {
                          method: 'post',
                          body: formData0,
                        });

                        console.log(res2, 'res2CCCCCCCCCCCCCCCCCCCCC');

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
                    }, 3000);
                  }
                } else {
                  done();
                }
              }
            } else {
              // 企业负责人
              let formData0 = new FormData();
              formData0.append('file', ruleForm.fileList0[0].raw);
              const { data: res0 } = await useApiFetch('/member/tools/file/uploadDynamicReturnUrl', {
                method: 'post',
                body: formData0,
              });

              let formData1 = new FormData();
              formData1.append('file', ruleForm.fileList1[0].raw);
              const { data: res1 } = await await useApiFetch('/member/tools/file/uploadDynamicReturnUrl', {
                method: 'post',
                body: formData1,
              });
              if (res0.code === 200 && res1.code === 200) {
                // 法人
                const { data: addRes } = await useApiFetch('/member/real/company/add', {
                  method: 'post',
                  body: {
                    authType: ruleForm.value0,
                    companyName: ruleForm.value1,
                    businessLicenseNumber: ruleForm.value2,
                    contactPerson: ruleForm.value30,
                    contactPersonNumber: ruleForm.value40,
                    businessLicenseImage: res0.data,
                    authorizationImage: res1.data,
                  },
                });

                if (addRes.code === 200) {
                  let formData0 = new FormData();
                  formData0.append('certifyId', addRes.data);
                  const { data: startRes } = await useApiFetch('/alipay/face-verification/certify', {
                    method: 'post',
                    body: formData0,
                  });

                  if (startRes.code === 200) {
                    instance.message.component.exposed.link.value = startRes.data;
                    // 去掉按钮
                    instance.showCancelButton = false;
                    instance.showConfirmButton = false;
                    instance.title = '请先用您的支付宝，进行扫码验证';
                    let formData0 = new FormData();
                    formData0.append('certifyId', addRes.data);
                    const { pause, resume, isActive } = useIntervalFn(async () => {
                      const { data: res2 } = await useApiFetch('/alipay/face-verification/query', {
                        method: 'post',
                        body: formData0,
                      });

                      console.log(res2, 'res2CCCCCCCCCCCCCCCCCCCCC');

                      if (res2.code === 200) {
                        instance.message.component.exposed.isAuth.value = true;
                        pause();
                        window.$message.success('认证成功');
                        login.getUserInfo();
                      } else {
                        instance.message.component.exposed.isAuth.value = false;
                      }
                    }, 2000);
                  }
                } else {
                  done();
                }
              }
            }

            instance.confirmButtonLoading = false;
            // done()
          } else {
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
    :deep(.el-upload) {
      width: 800px;
    }
  }
}
</style>
