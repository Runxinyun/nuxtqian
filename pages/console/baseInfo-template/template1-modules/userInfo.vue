<template>
  <div class="user-info-page py-4 md:py-5">
    <section class="info-panel notice-panel">
      <div class="section-heading">
        <div class="section-icon">
          <Icon name="mdi:information-outline" />
        </div>
        <div>
          <h2 class="section-title">{{ $t('userinfo.tip_message') }}</h2>
          <p class="section-desc">完善资料后，后续开票、产品申请和服务通知会更顺畅。</p>
        </div>
      </div>
      <div class="notice-content">
        {{ $t('userinfo.friendship_tip') }}
      </div>
    </section>

    <section class="info-panel">
      <div class="section-heading">
        <div>
          <h3 class="section-title">{{ $t('userinfo.basic_info') }}</h3>
          <p class="section-desc">以下信息用于识别当前账号主体及联系方式。</p>
        </div>
      </div>
      <div class="summary-grid">
        <div class="summary-item">
          <span class="summary-label">{{ $t('userinfo.member_id') }}</span>
          <span class="summary-value">{{ ruleForm.id || '暂无数据' }}</span>
        </div>
        <div class="summary-item">
          <span class="summary-label">{{ $t('userinfo.account_entity') }}</span>
          <div class="summary-value summary-value--stack">
            <span class="auth-tag" :class="ruleForm.isAuth === '已认证' ? 'auth-tag--success' : 'auth-tag--warn'">
              {{ ruleForm.isAuth || '未认证' }}
            </span>
            <span>{{ ruleForm.name || '暂无数据' }}</span>
          </div>
        </div>
        <div class="summary-item">
          <span class="summary-label">{{ $t('userinfo.contact_person') }}</span>
          <span class="summary-value">{{ ruleForm.phone || '暂无数据' }}</span>
        </div>
      </div>
    </section>

    <section class="info-panel">
      <div class="section-heading">
        <div>
          <h3 class="section-title">通信地址</h3>
          <p class="section-desc">请填写常用联系地址，方便业务联系及资料邮寄。</p>
        </div>
      </div>

      <el-form
        ref="ruleFormRef"
        :model="ruleForm"
        :rules="rules"
        label-position="top"
        class="userinfoform"
        :size="formSize"
        status-icon
      >
        <el-form-item :label="$t('userinfo.location')" prop="region">
          <div class="selectbox">
            <el-select
              v-model="ruleForm.optionv1"
              :placeholder="$t('userinfo.select_province')"
              filterable
              remote
              reserve-keyword
              remote-show-suffix
              :remote-method="remoteMethod"
              :loading="loading"
            >
              <el-option v-for="(item, index) in ruleForm.option1" :key="index" :label="item.label" :value="item.value" />
            </el-select>
            <el-select v-model="ruleForm.optionv2" :placeholder="$t('userinfo.select_city')">
              <el-option v-for="(item, index) in ruleForm.option2" :key="index" :label="item.label" :value="item.value" />
            </el-select>
            <el-select v-model="ruleForm.optionv3" :placeholder="$t('userinfo.select_county')">
              <el-option v-for="(item, index) in ruleForm.option3" :key="index" :label="item.label" :value="item.value" />
            </el-select>
          </div>
        </el-form-item>

        <div class="form-grid">
          <el-form-item :label="$t('userinfo.detailed_address')" prop="address" class="form-grid-span-2">
            <el-input v-model="ruleForm.address" :placeholder="$t('userinfo.enter_detailed_address')" />
          </el-form-item>
          <el-form-item :label="$t('userinfo.postal_code')" prop="code">
            <el-input v-model="ruleForm.code" :placeholder="$t('userinfo.enter_postal_code')" />
          </el-form-item>
          <el-form-item :label="$t('userinfo.fixed_telephone')" prop="phone">
            <el-input v-model="ruleForm.phone" :placeholder="$t('userinfo.enter_fixed_telephone')" />
          </el-form-item>
          <el-form-item :label="$t('userinfo.fax')" prop="fax">
            <el-input v-model="ruleForm.fax" :placeholder="$t('userinfo.enter_fax')" />
          </el-form-item>
        </div>

        <div class="form-actions">
          <el-button class="submitbtn" type="primary" @click="submitForm(ruleFormRef)">
            {{ $t('userinfo.save') }}
          </el-button>
        </div>
      </el-form>
    </section>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref, onMounted, watchEffect } from 'vue';
import type { ComponentSize, FormInstance, FormRules } from 'element-plus';
import { homeStore } from '@/store/modules/home';
const home = homeStore();

interface RuleForm {
  id: string;
  isAuth: string;
  name: string;
  address: string;
  code: string;
  phone: string;
  fax: string;
  optionv1: string | null;
  optionv2: string | null;
  optionv3: string | null;
  option1: {
    value: string | number | boolean;
    label: string;
  }[];
  option2: {
    value: string | number | boolean;
    label: string;
  }[];
  option3: {
    value: string | number | boolean;
    label: string;
  }[];
}

const formSize = ref<ComponentSize>('default');
const ruleFormRef = ref<FormInstance>();
const ruleForm: any = reactive<RuleForm>({
  id: '',
  isAuth: '',
  name: '暂无数据',
  address: '',
  code: '',
  phone: '暂无数据',
  fax: '',
  optionv1: null,
  optionv2: null,
  optionv3: null,

  option1: [],
  option2: [
    {
      value: 'option1',
      label: 'option1',
    },
    {
      value: 'option2',
      label: 'option2',
    },
  ],
  option3: [
    {
      value: 'option1',
      label: 'option1',
    },
    {
      value: 'option2',
      label: 'option2',
    },
  ],
});
watchEffect(() => {
  if (home.userInfo) {
    ruleForm.id = home.userInfo.id;

    ruleForm.isAuth = home.userInfo?.realNameVerified === '1' ? '已认证' : '未认证';

    ruleForm.name = home.userInfo.name;
    ruleForm.phone = home.userInfo.phone;
  }
});

const rules = reactive<FormRules<RuleForm>>({
  address: [{ required: true, message: '详细地址是必须的', trigger: 'blur' }],
  code: [{ required: true, message: '邮政编码是必须的', trigger: 'blur' }],
  phone: [{ required: true, message: '固定电话是必须的', trigger: 'blur' }],
  fax: [{ required: true, message: '传真是必须的', trigger: 'blur' }],
});
const loading = ref(false);

const list: any = ref([]);

const states = [
  'Alabama',
  'Alaska',
  'Arizona',
  'Arkansas',
  'California',
  'Colorado',
  'Connecticut',
  'Delaware',
  'Florida',
  'Georgia',
  'Hawaii',
  'Idaho',
  'Illinois',
  'Indiana',
  'Iowa',
  'Kansas',
  'Kentucky',
  'Louisiana',
  'Maine',
  'Maryland',
  'Massachusetts',
  'Michigan',
  'Minnesota',
  'Mississippi',
  'Missouri',
  'Montana',
  'Nebraska',
  'Nevada',
  'New Hampshire',
  'New Jersey',
  'New Mexico',
  'New York',
  'North Carolina',
  'North Dakota',
  'Ohio',
  'Oklahoma',
  'Oregon',
  'Pennsylvania',
  'Rhode Island',
  'South Carolina',
  'South Dakota',
  'Tennessee',
  'Texas',
  'Utah',
  'Vermont',
  'Virginia',
  'Washington',
  'West Virginia',
  'Wisconsin',
  'Wyoming',
];
onMounted(() => {
  list.value = states.map((item) => {
    return { value: `value:${item}`, label: `label:${item}` };
  });
});

const remoteMethod = (query: string) => {
  if (query) {
    loading.value = true;
    setTimeout(() => {
      loading.value = false;
      ruleForm.option1 = list.value.filter((item: any) => {
        return item.label.toLowerCase().includes(query.toLowerCase());
      });
    }, 200);
  } else {
    ruleForm.option1 = [
      {
        value: 'option1',
        label: 'option1',
      },
      {
        value: 'option2',
        label: 'option2',
      },
    ];
  }
};

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate((valid, fields) => {
    if (valid) {
      console.log('submit!');
    } else {
      console.log('error submit!', fields);
    }
  });
};
</script>

<style lang="scss" scoped>
.user-info-page {
  width: 100%;
  max-width: none;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.info-panel {
  border: 1px solid #e5e7eb;
  border-radius: 16px;
  background: #fff;
  padding: 20px;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.04);
}

.notice-panel {
  background: linear-gradient(135deg, #f8fbff 0%, #f7f4ff 100%);
}

.section-heading {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 18px;
}

.section-icon {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #e0edff;
  color: #2563eb;
  font-size: 20px;
  flex-shrink: 0;
}

.section-title {
  margin: 0;
  font-size: 18px;
  line-height: 1.3;
  font-weight: 700;
  color: #111827;
}

.section-desc {
  margin: 6px 0 0;
  font-size: 13px;
  color: #6b7280;
  line-height: 1.6;
}

.notice-content {
  font-size: 14px;
  line-height: 1.8;
  color: #4b5563;
  padding: 16px 18px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid rgba(191, 219, 254, 0.8);
}

.summary-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.summary-item {
  min-height: 92px;
  padding: 16px 18px;
  border-radius: 14px;
  border: 1px solid #eef2f7;
  background: #f8fafc;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.summary-label {
  font-size: 12px;
  color: #6b7280;
}

.summary-value {
  font-size: 15px;
  font-weight: 600;
  color: #111827;
  word-break: break-word;
}

.summary-value--stack {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.auth-tag {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 24px;
  padding: 0 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  border: 1px solid transparent;
}

.auth-tag--success {
  color: #15803d;
  background: #f0fdf4;
  border-color: #bbf7d0;
}

.auth-tag--warn {
  color: #b45309;
  background: #fffbeb;
  border-color: #fde68a;
}

:deep(.el-form-item) {
  margin-bottom: 18px;
}

:deep(.el-form-item__label) {
  padding-bottom: 8px;
  font-size: 13px;
  font-weight: 600;
  color: #374151;
  line-height: 1.4;
}

:deep(.el-select__wrapper),
:deep(.el-input__wrapper) {
  min-height: 42px;
  border-radius: 10px;
  box-shadow: 0 0 0 1px #e5e7eb inset;
}

:deep(.el-select__wrapper.is-focused),
:deep(.el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.12);
}

:deep(.el-input__inner) {
  font-family: 'han';
}

.userinfoform {
  width: 100%;
}

.selectbox {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 16px;
}

.form-grid-span-2 {
  grid-column: span 2;
}

.form-actions {
  display: flex;
  justify-content: flex-start;
  padding-top: 4px;
}

.submitbtn {
  min-width: 116px;
  min-height: 40px;
  border-radius: 10px;
}

@media (max-width: 900px) {
  .summary-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .info-panel {
    padding: 16px;
    border-radius: 14px;
  }

  .selectbox,
  .form-grid {
    grid-template-columns: 1fr;
  }

  .form-grid-span-2 {
    grid-column: span 1;
  }
}
</style>
