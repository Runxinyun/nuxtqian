<!-- AddPort.vue -->
<template>
  <div>
    <el-form ref="formRef" :model="form" label-position="top">
      <!-- 服务名称 -->
      <el-form-item label="端口号名称" prop="serviceName">
        <el-input v-model="form.serviceName" placeholder="请输入端口号名称" clearable />
      </el-form-item>

      <el-form-item label="分配模式" prop="allocateMode">
        <el-select v-model="form.allocateMode" placeholder="请选择分配模式">
          <el-option label="不对等分配" value="unequal" />
          <el-option label="对等分配" value="equal" />
        </el-select>
      </el-form-item>

      <!-- 内网端口 -->
      <el-form-item v-if="form.allocateMode === 'unequal'" label="内网端口" prop="privatePort">
        <el-input v-model="form.privatePort" placeholder="请输入要映射的内网端口" type="number" />
      </el-form-item>
    </el-form>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue';
import { ElForm } from 'element-plus';

// 表单数据
const form = reactive({
  serviceName: '',
  allocateMode: 'unequal',
  privatePort: '',
});

// 表单引用
const formRef = ref<InstanceType<typeof ElForm>>();

// 暴露表单校验方法给父组件使用
defineExpose({
  formRef,
  form,
});
</script>
