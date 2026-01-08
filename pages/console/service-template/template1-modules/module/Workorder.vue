<template>
  <el-card shadow="never">
    <el-form :model="form" :rules="rules" ref="workorderForm" label-position="top" class="workorder-form w-[500px]">
      <div class="grid grid-cols-2 gap-4">
        <!-- 咨询类型 -->
        <el-form-item label="咨询类型" prop="consultType">
          <el-select v-model="form.consultType" placeholder="请选择咨询类型" class="w-full">
            <el-option v-for="item in form.consultTypeOption" :key="item.id" :label="item.typeName" :value="item.id" />
          </el-select>
        </el-form-item>
      </div>

      <!-- 产品选择 -->
      <!-- 产品选择 -->
      <el-form-item v-if="isRelevance !== 0" label="产品选择" prop="product" class="flex flex-col">
        <div class="flex space-x-10 w-full">
          <el-select
            v-model="form.productCategory"
            placeholder="选择产品类别"
            class="flex-1"
            @change="handleCategoryChange"
            style="width: 50%"
          >
            <el-option
              v-for="category in productCategories"
              :key="category.value"
              :label="category.label"
              :value="category.value"
            />
          </el-select>
          <el-select v-model="form.product" placeholder="选择具体产品" class="flex-1" style="width: 50%">
            <el-option v-for="item in form.products" :key="item.value" :label="item.label" :value="item.label" />
          </el-select>
        </div>
      </el-form-item>
      <!-- 工单标题 -->
      <el-form-item label="工单标题" prop="title">
        <el-input v-model="form.title" placeholder="请输入工单标题" clearable />
      </el-form-item>

      <!-- 工单内容 -->
      <el-form-item label="工单内容" prop="content">
        <el-input v-model="form.content" type="textarea" :rows="4" placeholder="请输入工单详细内容" resize="vertical" />
      </el-form-item>

      <!-- 提交按钮 -->
      <!-- <el-form-item>
        <div class="flex justify-end space-x-2">
          <el-button @click="resetForm">重置</el-button>
          <el-button type="primary" @click="submitForm" :loading="loading"> 提交工单 </el-button>
        </div>
      </el-form-item> -->
    </el-form>
  </el-card>
</template>

<script lang="ts" setup>
import { ref, computed, watch, reactive } from 'vue';
// 表单数据
const form: any = reactive({
  consultType: '',
  consultTypeOption: [],
  productCategory: '云服务器',
  product: '',
  title: '',
  content: '',
  products: [],
});

// 是否关联产品
// 是否关联产品
const isRelevance = computed(() => {
  if (form.consultTypeOption.length === 0) return false;

  const matchedItem = form.consultTypeOption.find((item: any) => item.id === form.consultType);

  // 如果找到匹配项，返回其 isRelevance，否则返回 false
  return matchedItem ? matchedItem.isRelevance : false;
});
// 获取云服务器
const getServerListH = async () => {
  const { data: res } = await useApiFetch('/cloud/server/page', {
    params: {
      current: 1,
      size: 99,
      businessStatus: '1',
    },
  });
  if (res.code == 200) {
    console.log(res, 'KKKKKK');
    form.products = res.data.records.map((item: any) => ({ label: item.publicIp || '暂无数据', value: item.id }));
    console.log(form.products, ' form.products form.products');
  }
};
getServerListH();

// 初始化咨询类型
const getWorkorderTypeH = async () => {
  const { data: res } = await useApiFetch('/workorder/type/list');
  if (res.code == 200) {
    console.log(res, 'NNNNNN');
    form.consultTypeOption = res.data;
  }
};
getWorkorderTypeH();

// 表单引用
const workorderForm = ref();

// 表单验证规则
const rules = ref({
  consultType: [{ required: true, message: '请选择咨询类型', trigger: 'change' }],
  product: [{ required: true, message: '请选择具体产品', trigger: 'change' }],
});

// 产品类别数据
const productCategories = ref([{ label: '云服务器', value: '云服务器' }]);

// 产品类别变更处理
const handleCategoryChange = () => {
  form.product = ''; // 清空具体产品选择
};

defineExpose({
  workorderForm,
  form,
});
</script>

<style lang="scss" scoped>
:deep(.el-form-item__content) {
  width: 100% !important;
}
:deep(.el-form-item__label) {
  width: 100% !important;
}
.workorder-card {
  @apply bg-white rounded-lg shadow-md p-6 max-w-2xl mx-auto;
}

.header {
  @apply flex items-center text-lg font-semibold text-gray-800 mb-6;
}

.content {
  @apply mt-4;
}

.workorder-form {
  @apply space-y-4;
}

:deep(.el-form-item__label) {
  @apply text-gray-700 font-medium;
}

:deep(.el-input__wrapper) {
  @apply rounded-md;
}

:deep(.el-select) {
  @apply w-full;
}

:deep(.el-textarea__inner) {
  @apply rounded-md;
}
</style>
