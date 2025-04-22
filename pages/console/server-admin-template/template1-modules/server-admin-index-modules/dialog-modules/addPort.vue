<!-- AddPort.vue -->
<template>
  <el-card shadow="never">
    <el-form ref="formRef" :model="form" label-width="100px">
      <!-- 服务名称 -->
      <el-form-item label="端口号名称" prop="serviceName">
        <el-input v-model="form.serviceName" placeholder="请输入端口号名称" clearable />
      </el-form-item>

      <!-- 内网端口 -->
      <el-form-item label="内网端口" prop="privatePort">
        <el-input style="width: 100%" v-model="form.privatePort" placeholder="请输入要映射的内网端口" type="number" />
      </el-form-item>
    </el-form>
  </el-card>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue';
import { ElForm } from 'element-plus';

// 表单数据
const form = reactive({
  serviceName: '',
  privatePort: 0,
});

// 表单引用
const formRef = ref<InstanceType<typeof ElForm>>();

// 暴露表单校验方法给父组件使用
defineExpose({
  formRef,
  form,
});
</script>

<style lang="scss" scoped>
.add-port-container {
  width: 400px;
}
</style>
