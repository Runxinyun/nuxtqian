<template>
  <div class="py-5">
    <!-- 友情提示 -->
    <div
      class="rounded-lg bg-gray-50 border border-gray-200 p-6 md:p-8 transition-all duration-300 bg-gradient-to-r from-blue-50 to-purple-50"
    >
      <h2 class="text-xl md:text-2xl font-bold text-gray-800 flex items-center">{{ $t('userinfo.tip_message') }}</h2>
      <el-divider />
      <div class="flex flex-col md:flex-row items-center md:items-start gap-6">
        {{ $t('userinfo.friendship_tip') }}
      </div>
    </div>
    <el-divider />

    <el-form
      ref="ruleFormRef"
      style="max-width: 700px"
      :model="ruleForm"
      :rules="rules"
      label-width="auto"
      class="userinfoform"
      :size="formSize"
      status-icon
    >
      <el-form-item>
        <el-text class="formtitme" type="primary">{{ $t('userinfo.basic_info') }}</el-text>
      </el-form-item>
      <el-form-item :label="$t('userinfo.member_id')">
        <div class="lableright">{{ ruleForm.id }}</div>
      </el-form-item>
      <el-form-item :label="$t('userinfo.account_entity')">
        <div class="lableright">
          <span>{{ ruleForm.isAuth }}</span> ({{ ruleForm.name }})
        </div>
      </el-form-item>
      <el-form-item :label="$t('userinfo.contact_person')">
        <div class="lableright">{{ ruleForm.phone }}</div>
      </el-form-item>
      <el-form-item>
        <el-text class="formtitme" type="primary">通信地址</el-text>
      </el-form-item>
      <el-form-item :label="$t('userinfo.location')" prop="region">
        <div class="selectbox">
          <el-select
            v-model="ruleForm.optionv1"
            :placeholder="$t('userinfo.select_province')"
            multiple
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
      <el-form-item :label="$t('userinfo.detailed_address')" prop="address">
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

      <el-form-item>
        <el-button class="submitbtn" type="primary" @click="submitForm(ruleFormRef)">
          {{ $t('userinfo.save') }}
        </el-button>
      </el-form-item>
    </el-form>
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
:deep(.el-form-item) {
  min-height: 40px;
}
:deep(.el-select__wrapper) {
  min-height: 40px;
}
:deep(.el-form-item__label-wrap) {
  align-items: center;
}
:deep(.el-form-item--default .el-form-item__label) {
  font-family: 'han';
}

:deep(.el-input__inner) {
  font-family: 'han';
  min-height: 40px !important;
}

.userinfoform {
  .formtitme {
    font-weight: 700;
    font-size: 16px;
    margin: 6px 0;
  }
  .selectbox {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0 10px;
  }
  .lableright {
    display: flex;
    gap: 5px;
    align-items: center;
    color: var(--el-color-success);
    span {
      color: var(--el-color-success);
    }
  }
  .submitbtn {
    min-width: 100px;
    min-height: 35px;
  }
}
</style>
