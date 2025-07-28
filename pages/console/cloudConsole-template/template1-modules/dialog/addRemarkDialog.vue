<template>
  <div class="box2" style="width: 100%">
    <el-form style="width: 100% !important" ref="formRef" :model="model" :rules="rules" label-position="top">
      <el-form-item label="备注" prop="remark">
        <el-input style="width: 100%" v-model="model.remark" placeholder="请输入备注" />
      </el-form-item>
    </el-form>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, reactive, defineExpose } from 'vue';
import type { FormInstance, FormRules } from 'element-plus';

// 接收 props
const props = defineProps<{
  remark: string;
}>();

// 表单引用
const formRef = ref<FormInstance | null>(null);

// 表单模型
const model = reactive({
  remark: '',
});

// 校验规则
const rules: FormRules = {
  remark: [
    {
      required: true,
      message: '请输入备注',
      trigger: ['blur', 'change'],
    },
  ],
};

// 生命周期：初始化赋值
onMounted(() => {
  model.remark = props.remark;
});

// 暴露给父组件
defineExpose({
  model,
  formRef,
});
</script>

<style scoped>
:deep(.el-input__wrapper) {
  width: 100% !important;
}
:deep(.el-input__inner) {
  width: 250px !important;
}
</style>
