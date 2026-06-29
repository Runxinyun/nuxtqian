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
          <span class="summary-value">{{ ruleForm.memberPhone || '暂无数据' }}</span>
        </div>
      </div>
    </section>

    <section class="info-panel">
      <div class="section-heading contact-profile-heading">
        <div>
          <h3 class="section-title">通信地址</h3>
          <p class="section-desc">可维护多条常用联系地址，方便业务联系及资料邮寄。</p>
        </div>
        <el-button type="primary" @click="openAddForm">新增资料</el-button>
      </div>

      <el-table v-loading="pageData.loading" :data="pageData.records" border class="contact-profile-table">
        <el-table-column label="所在地区" min-width="220">
          <template #default="{ row }">
            {{ formatRegion(row) || '--' }}
          </template>
        </el-table-column>
        <el-table-column prop="detailAddress" label="详细地址" min-width="260" show-overflow-tooltip />
        <el-table-column prop="postalCode" label="邮政编码" min-width="120" />
        <el-table-column prop="fixedPhone" label="固定电话" min-width="140" />
        <el-table-column prop="fax" label="传真" min-width="140" />
        <el-table-column label="操作" width="170" fixed="right">
          <template #default="{ row }">
            <div class="table-actions">
              <el-button class="table-action-btn" size="small" @click="openEditForm(row)">编辑</el-button>
              <el-button class="table-action-btn" size="small" :loading="deletingId === String(row.id)" @click="deleteContactProfile(row)">
                {{ deletingId === String(row.id) ? '删除中' : '删除' }}
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-wrap">
        <el-pagination
          v-model:current-page="pageData.currentPage"
          v-model:page-size="pageData.pageSize"
          :page-sizes="[10, 20, 50]"
          :total="pageData.total"
          layout="total, sizes, prev, pager, next"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>

      <el-dialog v-model="formVisible" :title="ruleForm.contactProfileId ? '编辑基本资料' : '新增基本资料'" width="720px" destroy-on-close @closed="closeForm">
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
                clearable
                @change="handleProvinceChange"
              >
                <el-option v-for="(item, index) in ruleForm.option1" :key="index" :label="item.label" :value="item.value" />
              </el-select>
              <el-select
                v-model="ruleForm.optionv2"
                :placeholder="$t('userinfo.select_city')"
                filterable
                clearable
                @change="handleCityChange"
              >
                <el-option v-for="(item, index) in ruleForm.option2" :key="index" :label="item.label" :value="item.value" />
              </el-select>
              <el-select v-model="ruleForm.optionv3" :placeholder="$t('userinfo.select_county')" filterable clearable>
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
        </el-form>

        <template #footer>
          <div class="dialog-actions">
            <el-button @click="formVisible = false">取消</el-button>
            <el-button type="primary" :loading="saving" @click="submitForm(ruleFormRef)">
              {{ $t('userinfo.save') }}
            </el-button>
          </div>
        </template>
      </el-dialog>
    </section>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref, watchEffect } from 'vue';
import type { ComponentSize, FormInstance, FormRules } from 'element-plus';
import { ElMessageBox } from 'element-plus';
import { regionData } from 'element-china-area-data';
import { homeStore } from '@/store/modules/home';
const home = homeStore();

type ApiResponse<T = unknown> = {
  code?: number;
  data?: T;
  msg?: string;
};

type PageResult<T> = {
  records?: T[];
  total?: number;
};

type SelectOption = {
  value: string;
  label: string;
};

type RegionNode = {
  code: string;
  name: string;
  children?: RegionNode[];
};

const normalizeRegionNodes = (nodes: any[] = []): RegionNode[] =>
  nodes.map((item) => ({
    code: item.value,
    name: item.label,
    children: normalizeRegionNodes(item.children),
  }));

const regionDictionary: RegionNode[] = normalizeRegionNodes(regionData);

type MemberContactProfile = {
  id?: number | string;
  memberId?: number | string;
  createTime?: string;
  provinceCode?: string;
  provinceName?: string;
  cityCode?: string;
  cityName?: string;
  districtCode?: string;
  districtName?: string;
  detailAddress?: string;
  postalCode?: string;
  fixedPhone?: string;
  fax?: string;
  sortCode?: number;
  extJson?: string;
};

interface RuleForm {
  id: string;
  memberPhone: string;
  contactProfileId: string;
  isAuth: string;
  name: string;
  address: string;
  code: string;
  phone: string;
  fax: string;
  optionv1: string | null;
  optionv2: string | null;
  optionv3: string | null;
  option1: SelectOption[];
  option2: SelectOption[];
  option3: SelectOption[];
}

const formSize = ref<ComponentSize>('default');
const ruleFormRef = ref<FormInstance>();
const ruleForm: any = reactive<RuleForm>({
  id: '',
  memberPhone: '暂无数据',
  contactProfileId: '',
  isAuth: '',
  name: '暂无数据',
  address: '',
  code: '',
  phone: '暂无数据',
  fax: '',
  optionv1: null,
  optionv2: null,
  optionv3: null,

  option1: regionDictionary.map((item) => ({ value: item.code, label: item.name })),
  option2: [],
  option3: [],
});
watchEffect(() => {
  if (home.userInfo) {
    ruleForm.id = home.userInfo.id;

    ruleForm.isAuth = home.userInfo?.realNameVerified === '1' ? '已认证' : '未认证';

    ruleForm.name = home.userInfo.name;
    ruleForm.memberPhone = home.userInfo.phone;
  }
});

const rules = reactive<FormRules<RuleForm>>({
  address: [{ required: true, message: '详细地址是必须的', trigger: 'blur' }],
  code: [{ required: true, message: '邮政编码是必须的', trigger: 'blur' }],
  phone: [{ required: true, message: '固定电话是必须的', trigger: 'blur' }],
  fax: [{ required: true, message: '传真是必须的', trigger: 'blur' }],
});

const saving = ref(false);
const deletingId = ref('');
const formVisible = ref(false);
const pageData = reactive({
  loading: false,
  records: [] as MemberContactProfile[],
  total: 0,
  currentPage: 1,
  pageSize: 10,
});

const toOptions = (nodes: RegionNode[] = []) => nodes.map((item) => ({ value: item.code, label: item.name }));

const findByCodeOrName = (nodes: RegionNode[] = [], value?: string | null) => {
  if (!value) return undefined;
  return nodes.find((item) => item.code === value || item.name === value);
};

const getProvince = () => findByCodeOrName(regionDictionary, ruleForm.optionv1);

const getCity = () => findByCodeOrName(getProvince()?.children, ruleForm.optionv2);

const getNodeValue = (nodes: RegionNode[] = [], code?: string, name?: string) => findByCodeOrName(nodes, code || name)?.code || code || '';

const updateCityOptions = () => {
  ruleForm.option2 = toOptions(getProvince()?.children);
};

const updateDistrictOptions = () => {
  ruleForm.option3 = toOptions(getCity()?.children);
};

const handleProvinceChange = () => {
  ruleForm.optionv2 = null;
  ruleForm.optionv3 = null;
  updateCityOptions();
  ruleForm.option3 = [];
};

const handleCityChange = () => {
  ruleForm.optionv3 = null;
  updateDistrictOptions();
};

const getOptionLabel = (options: SelectOption[], value: string | null) => {
  if (!value) return '';
  return options.find((item) => item.value === value)?.label || value;
};

const fillContactProfile = (profile?: MemberContactProfile) => {
  if (!profile) return;

  ruleForm.contactProfileId = String(profile.id || '');
  ruleForm.address = profile.detailAddress || '';
  ruleForm.code = profile.postalCode || '';
  ruleForm.phone = profile.fixedPhone || '';
  ruleForm.fax = profile.fax || '';

  ruleForm.option1 = toOptions(regionDictionary);
  ruleForm.optionv1 = getNodeValue(regionDictionary, profile.provinceCode, profile.provinceName) || null;

  updateCityOptions();
  ruleForm.optionv2 = getNodeValue(getProvince()?.children, profile.cityCode, profile.cityName) || null;

  updateDistrictOptions();
  ruleForm.optionv3 = getNodeValue(getCity()?.children, profile.districtCode, profile.districtName) || null;
};

const resetContactProfile = () => {
  ruleForm.contactProfileId = '';
  ruleForm.address = '';
  ruleForm.code = '';
  ruleForm.phone = '';
  ruleForm.fax = '';
  ruleForm.optionv1 = null;
  ruleForm.optionv2 = null;
  ruleForm.optionv3 = null;
  ruleForm.option1 = toOptions(regionDictionary);
  ruleForm.option2 = [];
  ruleForm.option3 = [];
};

const getContactProfile = async () => {
  pageData.loading = true;
  try {
    const { data: res } = await useApiFetch<ApiResponse<PageResult<MemberContactProfile>>>('/contact-profile/page', {
      params: {
        current: pageData.currentPage,
        size: pageData.pageSize,
        sortField: 'createTime',
        sortOrder: 'DESCEND',
      },
    });

    if (res?.code === 200) {
      pageData.records = res.data?.records || [];
      pageData.total = res.data?.total || 0;
    } else {
      pageData.records = [];
      pageData.total = 0;
    }
  } finally {
    pageData.loading = false;
  }
};

const formatRegion = (profile: MemberContactProfile) => {
  return [profile.provinceName || profile.provinceCode, profile.cityName || profile.cityCode, profile.districtName || profile.districtCode]
    .filter(Boolean)
    .join(' / ');
};

const openAddForm = () => {
  resetContactProfile();
  formVisible.value = true;
};

const openEditForm = (profile: MemberContactProfile) => {
  resetContactProfile();
  fillContactProfile(profile);
  formVisible.value = true;
};

const closeForm = () => {
  formVisible.value = false;
  resetContactProfile();
  ruleFormRef.value?.clearValidate();
};

const handleSizeChange = () => {
  pageData.currentPage = 1;
  getContactProfile();
};

const handleCurrentChange = () => {
  getContactProfile();
};

const buildSubmitPayload = () => ({
  provinceCode: ruleForm.optionv1 || '',
  provinceName: getOptionLabel(ruleForm.option1, ruleForm.optionv1),
  cityCode: ruleForm.optionv2 || '',
  cityName: getOptionLabel(ruleForm.option2, ruleForm.optionv2),
  districtCode: ruleForm.optionv3 || '',
  districtName: getOptionLabel(ruleForm.option3, ruleForm.optionv3),
  detailAddress: ruleForm.address,
  postalCode: ruleForm.code,
  fixedPhone: ruleForm.phone,
  fax: ruleForm.fax,
});

const isSelectedFromOptions = (options: SelectOption[], value: string | null) => {
  return !!value && options.some((item) => item.value === value);
};

const validateRegionSelection = () => {
  const valid =
    isSelectedFromOptions(ruleForm.option1, ruleForm.optionv1) &&
    isSelectedFromOptions(ruleForm.option2, ruleForm.optionv2) &&
    isSelectedFromOptions(ruleForm.option3, ruleForm.optionv3);

  if (!valid) {
    window.$message?.error('请选择完整的省、市、区县');
  }

  return valid;
};

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate(async (valid, fields) => {
    if (!valid) {
      console.log('error submit!', fields);
      return;
    }
    if (!validateRegionSelection()) return;

    saving.value = true;
    try {
      const payload = {
        ...(ruleForm.contactProfileId ? { id: ruleForm.contactProfileId } : {}),
        ...buildSubmitPayload(),
      };
      const url = ruleForm.contactProfileId ? '/contact-profile/edit' : '/contact-profile/add';
      const { data: res } = await useApiFetch<ApiResponse>(url, {
        method: 'POST',
        body: payload,
      });

      if (res?.code === 200) {
        window.$message?.success('保存成功');
        formVisible.value = false;
        resetContactProfile();
        await getContactProfile();
      } else {
        window.$message?.error(res?.msg || '保存失败');
      }
    } finally {
      saving.value = false;
    }
  });
};

const deleteContactProfile = async (profile?: MemberContactProfile) => {
  const id = String(profile?.id || ruleForm.contactProfileId || '');
  if (!id) return;

  try {
    await ElMessageBox.confirm('确认删除当前基本资料吗？', '删除确认', {
      type: 'warning',
      confirmButtonText: '确认删除',
      cancelButtonText: '取消',
    });
  } catch {
    return;
  }

  deletingId.value = id;
  try {
    const { data: res } = await useApiFetch<ApiResponse>('/contact-profile/delete', {
      method: 'POST',
      body: {
        id,
      },
    });

    if (res?.code === 200) {
      window.$message?.success('删除成功');
      if (ruleForm.contactProfileId === id) {
        formVisible.value = false;
        resetContactProfile();
      }
      if (pageData.records.length === 1 && pageData.currentPage > 1) {
        pageData.currentPage -= 1;
      }
      await getContactProfile();
    } else {
      window.$message?.error(res?.msg || '删除失败');
    }
  } finally {
    deletingId.value = '';
  }
};

getContactProfile();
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

.contact-profile-heading {
  justify-content: space-between;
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

.contact-profile-table {
  width: 100%;
}

.table-actions {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.pagination-wrap {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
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

.dialog-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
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

  .section-heading {
    flex-direction: column;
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
