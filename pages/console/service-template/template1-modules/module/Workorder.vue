<template>
  <div class="workorder-panel">
    <div class="workorder-intro">
      <div class="workorder-intro__icon">
        <Icon name="mdi:clipboard-text-outline" />
      </div>
      <div>
        <h3>提交问题给技术支持</h3>
        <p>请尽量描述问题现象、影响范围和期望处理方式，便于我们更快定位。</p>
      </div>
    </div>

    <el-form :model="form" :rules="rules" ref="workorderForm" label-position="top" class="workorder-form">
      <!-- 咨询类型 -->
      <el-form-item label="咨询类型" prop="consultType" class="workorder-field">
        <el-select v-model="form.consultType" placeholder="请选择咨询类型" class="compact-field" :teleported="true">
          <el-option v-for="item in form.consultTypeOption" :key="item.id" :label="item.typeName" :value="item.id" />
        </el-select>
      </el-form-item>

      <!-- 产品选择 -->
      <!-- 产品选择 -->
      <el-form-item v-if="needSelectProduct" label="关联产品" prop="product" class="workorder-field">
        <div class="workorder-product-row">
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
      <el-form-item label="工单标题" prop="title" class="workorder-field">
        <el-input v-model="form.title" placeholder="请输入工单标题" clearable class="compact-field" />
      </el-form-item>

      <!-- 工单内容 -->
      <el-form-item label="工单内容" prop="content" class="workorder-field workorder-field--content">
        <el-input v-model="form.content" type="textarea" :rows="4" placeholder="请输入工单详细内容" resize="vertical" class="compact-textarea" />
      </el-form-item>

      <el-form-item label="问题图片" class="workorder-field">
        <div class="workorder-upload">
          <div v-if="form.images.length > 0" class="workorder-image-list">
            <div v-for="(img, index) in form.images" :key="img" class="workorder-image-item">
              <el-image :src="img" fit="cover" class="workorder-image" :preview-src-list="form.images" :initial-index="index" preview-teleported />
              <button type="button" class="workorder-image-remove" @click="removeImage(index)" aria-label="移除图片">
                <Icon name="mdi:close" />
              </button>
            </div>
          </div>

          <el-upload
            class="workorder-upload-button"
            action="#"
            :http-request="handleImageUpload"
            :show-file-list="false"
            :disabled="uploading || form.images.length >= MAX_IMAGE_COUNT"
            accept=".jpg,.jpeg,.png,.gif,.webp"
            multiple
          >
            <el-button :loading="uploading" :disabled="form.images.length >= MAX_IMAGE_COUNT">
              <Icon name="mdi:image-plus-outline" class="mr-1" />
              上传图片
            </el-button>
          </el-upload>
          <div class="workorder-upload-tip">支持 JPG、JPEG、PNG、GIF、WEBP，最多 {{ MAX_IMAGE_COUNT }} 张，单张不超过 {{ MAX_IMAGE_SIZE_MB }}MB</div>
        </div>
      </el-form-item>

      <!-- 提交按钮 -->
      <!-- <el-form-item>
        <div class="flex justify-end space-x-2">
          <el-button @click="resetForm">重置</el-button>
          <el-button type="primary" @click="submitForm" :loading="loading"> 提交工单 </el-button>
        </div>
      </el-form-item> -->
    </el-form>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, reactive, watch } from 'vue';
import type { UploadRequestOptions } from 'element-plus';

const MAX_IMAGE_COUNT = 6;
const MAX_IMAGE_SIZE_MB = 5;
const MAX_IMAGE_SIZE = MAX_IMAGE_SIZE_MB * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];

// 表单数据
const form: any = reactive({
  consultType: '',
  consultTypeOption: [],
  productCategory: '云服务器',
  product: '',
  title: '',
  content: '',
  products: [],
  images: [] as string[],
});
const uploadingCount = ref(0);
const uploading = computed(() => uploadingCount.value > 0);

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

const removeImage = (index: number) => {
  form.images.splice(index, 1);
};

const handleImageUpload = async (options: UploadRequestOptions) => {
  const file = options.file;
  if (form.images.length >= MAX_IMAGE_COUNT) {
    window.$message?.warning(`最多上传 ${MAX_IMAGE_COUNT} 张图片`);
    return;
  }
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    window.$message?.warning('仅支持 JPG、JPEG、PNG、GIF、WEBP 格式图片');
    return;
  }
  if (file.size > MAX_IMAGE_SIZE) {
    window.$message?.warning(`图片大小不能超过 ${MAX_IMAGE_SIZE_MB}MB`);
    return;
  }

  uploadingCount.value += 1;
  try {
    const formData = new FormData();
    formData.append('file', file);
    const { data: res } = await useApiFetch('/tools/file/uploadDynamicReturnUrl', {
      method: 'post',
      body: formData,
    });
    if (res?.code === 200 && res?.data) {
      if (form.images.length >= MAX_IMAGE_COUNT) {
        window.$message?.warning(`最多上传 ${MAX_IMAGE_COUNT} 张图片`);
        return;
      }
      form.images.push(String(res.data));
      window.$message?.success('图片上传成功');
      return;
    }
    window.$message?.error(res?.msg || '图片上传失败');
  } catch (_) {
    window.$message?.error('图片上传失败');
  } finally {
    uploadingCount.value = Math.max(0, uploadingCount.value - 1);
  }
};

const getSubmitContent = () => {
  const text = form.content.trim();
  const images = form.images.filter(Boolean);
  return [text, ...images].filter(Boolean).join('|||');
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
  getSubmitContent,
  isImageUploading: uploading,
});
</script>

<style lang="scss" scoped>
.workorder-panel {
  width: 520px;
  max-width: calc(100vw - 96px);
  padding: 4px 2px 0;
}

.workorder-intro {
  display: flex;
  gap: 12px;
  margin-bottom: 18px;
  padding: 14px;
  border: 1px solid #dbeafe;
  border-radius: 16px;
  background: linear-gradient(135deg, #eff6ff 0%, #f8fafc 100%);
}

.workorder-intro__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  flex: 0 0 38px;
  border-radius: 12px;
  background: #ffffff;
  color: #2563eb;
  font-size: 20px;
  box-shadow: 0 8px 18px rgba(37, 99, 235, 0.12);
}

.workorder-intro h3 {
  margin: 0;
  font-size: 14px;
  font-weight: 700;
  color: #0f172a;
}

.workorder-intro p {
  margin: 4px 0 0;
  font-size: 12px;
  line-height: 1.6;
  color: #64748b;
}

.workorder-form {
  width: 100%;
}

.workorder-form :deep(.el-form-item) {
  display: block;
  margin-bottom: 14px;
  padding: 14px;
  border: 1px solid #edf2f7;
  border-radius: 16px;
  background: #ffffff;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.workorder-form :deep(.el-form-item:hover),
.workorder-form :deep(.el-form-item.is-error),
.workorder-form :deep(.el-form-item:focus-within) {
  border-color: #bfdbfe;
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.05);
}

.workorder-form :deep(.el-form-item__label) {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  width: 100% !important;
  height: auto;
  min-height: 22px;
  margin: 0;
  padding: 0 0 8px !important;
  color: #1f2937;
  font-size: 13px;
  font-weight: 600;
  line-height: 22px;
  text-align: left;
}

.workorder-form :deep(.el-form-item__content) {
  display: block;
  width: 100% !important;
  line-height: normal;
}

.compact-field {
  width: 100%;
}

.workorder-product-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 12px;
  width: 100%;
}

:deep(.compact-field .el-input__wrapper) {
  min-height: 42px;
  padding: 0 12px;
  border-radius: 12px;
  background: #f8fafc;
  box-shadow: 0 0 0 1px #e2e8f0;
  transition: background-color 0.2s ease, box-shadow 0.2s ease;
}

:deep(.compact-field .el-input__wrapper:hover),
:deep(.compact-field .el-input__wrapper.is-focus) {
  background: #ffffff;
  box-shadow: 0 0 0 1px #60a5fa;
}

:deep(.compact-field .el-select__wrapper) {
  min-height: 42px;
  border-radius: 12px;
  background: #f8fafc;
  box-shadow: 0 0 0 1px #e2e8f0;
}

:deep(.compact-field .el-select__wrapper:hover),
:deep(.compact-field .el-select__wrapper.is-focused) {
  background: #ffffff;
  box-shadow: 0 0 0 1px #60a5fa;
}

:deep(.compact-textarea .el-textarea__inner) {
  min-height: 128px !important;
  padding: 12px;
  border-radius: 12px;
  background: #f8fafc;
  box-shadow: 0 0 0 1px #e2e8f0;
  line-height: 1.6;
  transition: background-color 0.2s ease, box-shadow 0.2s ease;
}

:deep(.compact-textarea .el-textarea__inner:hover),
:deep(.compact-textarea .el-textarea__inner:focus) {
  background: #ffffff;
  box-shadow: 0 0 0 1px #60a5fa;
}

.workorder-upload {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.workorder-image-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.workorder-image-item {
  position: relative;
  width: 76px;
  height: 76px;
  overflow: hidden;
  border: 1px solid #dbeafe;
  border-radius: 12px;
  background: #f8fafc;
}

.workorder-image {
  width: 100%;
  height: 100%;
  cursor: pointer;
}

.workorder-image-remove {
  position: absolute;
  top: 4px;
  right: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border: 0;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.68);
  color: #ffffff;
  cursor: pointer;
}

.workorder-upload-button {
  width: fit-content;
}

.workorder-upload-tip {
  font-size: 12px;
  color: #94a3b8;
}

.workorder-form :deep(.el-form-item__error) {
  position: static;
  padding-top: 8px;
}

@media (max-width: 640px) {
  .workorder-panel {
    max-width: calc(100vw - 48px);
  }

  .workorder-product-row {
    grid-template-columns: 1fr;
  }
}
</style>
