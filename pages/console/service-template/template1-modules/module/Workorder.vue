<template>
  <el-card shadow="never">
    <el-form :model="form" :rules="rules" ref="workorderForm" label-position="top" class="workorder-form w-[500px]">
      <div>
        <!-- 咨询类型 -->
        <el-form-item label="咨询类型" prop="consultType">
          <el-select v-model="form.consultType" placeholder="请选择咨询类型" class="compact-field" :teleported="true">
            <el-option v-for="item in form.consultTypeOption" :key="item.id" :label="item.typeName" :value="item.id" />
          </el-select>
        </el-form-item>
      </div>

      <!-- 产品选择 -->
      <!-- 产品选择 -->
      <el-form-item v-if="needSelectProduct" label="产品选择" prop="product" class="flex flex-col">
        <div class="flex items-center gap-3 w-full">
          <el-select
            v-model="form.productCategory"
            placeholder="选择产品类别"
            class="compact-field"
            @change="handleCategoryChange"
            :teleported="true"
          >
            <el-option
              v-for="category in productCategories"
              :key="category.value"
              :label="category.label"
              :value="category.value"
            />
          </el-select>
          <el-select
            v-model="form.product"
            placeholder="选择具体产品"
            class="compact-field"
            :teleported="true"
          >
            <el-option v-for="item in form.products" :key="item.value" :label="item.label" :value="item.label" />
          </el-select>
        </div>
      </el-form-item>
      <!-- 工单标题 -->
      <el-form-item label="工单标题" prop="title">
        <el-input v-model="form.title" placeholder="请输入工单标题" clearable class="compact-field" />
      </el-form-item>

      <!-- 工单内容 -->
      <el-form-item label="工单内容" prop="content">
        <el-input v-model="form.content" type="textarea" :rows="4" placeholder="请输入工单详细内容" resize="vertical" class="compact-textarea" />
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
import { ref, computed, reactive, watch } from 'vue';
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

const isRelevance = computed(() => {
  if (form.consultTypeOption.length === 0) return false;

  const matchedItem = form.consultTypeOption.find((item: any) => item.id === form.consultType);

  // 如果找到匹配项，返回其 isRelevance，否则返回 false
  return matchedItem ? matchedItem.isRelevance : false;
});
const needSelectProduct = computed(() => Number(isRelevance.value) === 1);
const PRODUCT_CATEGORY = {
  CLOUD: '云服务器',
  INDEPENDENT: '独立服务器',
  DOMAIN: '域名产品',
} as const;

// 根据产品分类拉取对应产品列表
const getProductListByCategory = async (category: string) => {
  form.products = [];
  if (category === PRODUCT_CATEGORY.CLOUD) {
    const { data: res } = await useApiFetch('/cloud/server/page', {
      params: {
        current: 1,
        size: 99,
        businessStatus: 1,
      },
    });
    if (res.code == 200) {
      form.products = (res.data?.records || []).map((item: any) => ({
        label: item.publicIp || '暂无数据',
        value: item.id,
      }));
    }
    return;
  }

  if (category === PRODUCT_CATEGORY.INDEPENDENT) {
    const { data: res } = await useApiFetch('/independent/page', {
      params: {
        current: 1,
        size: 99,
        businessStatus: 1,
      },
    });
    if (res.code == 200) {
      form.products = (res.data?.records || []).map((item: any) => ({
        label: item.serverIp || '暂无数据',
        value: item.id,
      }));
    }
    return;
  }

  if (category === PRODUCT_CATEGORY.DOMAIN) {
    const { data: res } = await useApiFetch('/domain/page', {
      params: {
        current: 1,
        size: 99,
        status: 1,
      },
    });
    if (res.code == 200) {
      form.products = (res.data?.records || []).map((item: any) => ({
        label: item.domainName || '暂无数据',
        value: item.id,
      }));
    }
  }
};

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
  product: [
    {
      validator: (_rule: any, value: string, callback: any) => {
        if (!needSelectProduct.value) {
          callback();
          return;
        }
        if (!value) {
          callback(new Error('请选择具体产品'));
          return;
        }
        callback();
      },
      trigger: 'change',
    },
  ],
});

// 产品类别数据
const productCategories = ref([
  { label: PRODUCT_CATEGORY.CLOUD, value: PRODUCT_CATEGORY.CLOUD },
  { label: PRODUCT_CATEGORY.INDEPENDENT, value: PRODUCT_CATEGORY.INDEPENDENT },
  { label: PRODUCT_CATEGORY.DOMAIN, value: PRODUCT_CATEGORY.DOMAIN },
]);

// 产品类别变更处理
const handleCategoryChange = () => {
  form.product = ''; // 清空具体产品选择
  getProductListByCategory(form.productCategory);
};

watch(
  () => [form.consultType, form.consultTypeOption.length],
  () => {
    // 先选咨询类型；只有关联产品时才加载产品数据
    form.product = '';
    form.products = [];
    if (needSelectProduct.value) {
      getProductListByCategory(form.productCategory);
    }
  },
);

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

:deep(.compact-field .el-input__wrapper) {
  min-height: 36px;
  padding-top: 0;
  padding-bottom: 0;
}

:deep(.compact-textarea .el-textarea__inner) {
  padding: 8px 10px;
  line-height: 1.45;
}
</style>
