<template>
  <div class="c">
    <el-form
      ref="ruleFormRef"
      :model="ruleForm"
      :rules="rules"
      label-width="auto"
      class="demo-ruleForm"
      :size="formSize"
      status-icon
      label-position="top"
      style="width: 100%"
    >
      <el-form-item label="规则方向" prop="v0">
        <el-select v-model="ruleForm.v0" placeholder="请选择规则方向">
          <el-option :label="item.label" :value="item.value" v-for="(item, index) in ruleForm.v1Options" :key="index" />
        </el-select>
      </el-form-item>
      <el-form-item label="授权策略" prop="v1">
        <el-select v-model="ruleForm.v1" placeholder="请选择授权策略">
          <el-option :label="item.label" :value="item.value" v-for="(item, index) in ruleForm.v2Options" :key="index" />
        </el-select>
      </el-form-item>
      <el-form-item label="协议类型" prop="v2">
        <el-select v-model="ruleForm.v2" placeholder="请选择协议类型">
          <el-option :label="item.label" :value="item.value" v-for="(item, index) in ruleForm.v3Options" :key="index" />
        </el-select>
      </el-form-item>

      <el-form-item label="端口" prop="v3">
        <el-input-number v-model="ruleForm.v3" :min="0" :max="65535" placeholder="请输入端口" />
      </el-form-item>
      <el-form-item label="IP" prop="v4">
        <el-input v-model="ruleForm.v4" placeholder="请输入IP地址">
          <template #append>
            <el-button native-type="button" @click="handleUnlimitedIp">不限制</el-button>
          </template>
        </el-input>
      </el-form-item>
    </el-form>
  </div>
</template>

<script lang="ts" setup>
import { nextTick, reactive, ref } from 'vue';
import type { ComponentSize, FormInstance } from 'element-plus';

const props = defineProps<{
  initialData?: {
    v0?: string | number | null;
    v1?: string | number | null;
    v2?: string | number | null;
    v3?: string | number | null;
    v4?: string | null;
  };
}>();

const formSize = ref<ComponentSize>('default');
const ruleFormRef = ref<FormInstance>();
const ruleForm: any = reactive({
  v0: props.initialData?.v0 ?? null,
  v1: props.initialData?.v1 ?? null,
  v2: props.initialData?.v2 ?? null,
  v3: props.initialData?.v3 != null ? Number(props.initialData.v3) : null,
  v4: props.initialData?.v4 ?? '',
  v1Options: [
    {
      label: '出',
      value: '出',
    },
    {
      label: '入',
      value: '入',
    },
  ],
  v2Options: [
    {
      label: '允许',
      value: '允许',
    },
    {
      label: '拒绝',
      value: '拒绝',
    },
  ],
  v3Options: [
    {
      label: '全部协议',
      value: '全部协议',
    },
    {
      label: 'TCP',
      value: 'TCP',
    },
    {
      label: 'UDP',
      value: 'UDP',
    },
    {
      label: 'ICMP',
      value: 'ICMP',
    },
  ],
});

const rules = reactive({
  v0: [{ required: true, message: '请选择规则方向', trigger: 'change' }],
  v1: [{ required: true, message: '请选择授权策略', trigger: 'change' }],
  v2: [{ required: true, message: '请选择协议类型', trigger: 'change' }],
  v3: [{ required: true, message: '请输入端口', trigger: 'blur' }],
  v4: [{ required: true, message: '请输入IP', trigger: 'blur' }],
});

const handleUnlimitedIp = () => {
  ruleForm.v4 = '0.0.0.0/0';
  nextTick(() => {
    ruleFormRef.value?.validateField('v4');
  });
};

defineExpose({
  ruleFormRef,
  ruleForm,
});
</script>

<style lang="scss" scoped>
.c {
  width: 600px;
  padding: 10px 15px;
  :deep(.el-input-number) {
    width: 60%;
  }
  :deep(.el-select) {
    width: 90%;
  }
  :deep(.el-input) {
    width: 90%;
  }
}
</style>
