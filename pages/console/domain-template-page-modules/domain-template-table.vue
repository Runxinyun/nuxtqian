<template>
  <div class="domain-template-table-container rounded-2xl">
    <!-- 顶部操作区域：与云服务器列表一致 -->
    <div class="table-top flex flex-col gap-3 pt-0.5 pb-4 md:flex-row md:items-center">
      <div class="top-left w-full md:w-auto">
        <el-button
          size="small"
          class="!h-9 !px-4 !rounded-lg !bg-primary-50 hover:!bg-primary-100 !border !border-primary-200 hover:!border-primary-300 !text-primary-600 hover:!text-primary-700 !font-medium !shadow-none hover:!shadow-sm !transition-all !duration-200"
          @click="openAdd"
        >
          <div class="!flex !items-center !gap-1.5">
            <Icon name="mdi:plus" class="!text-base" />
            <span>创建模板</span>
          </div>
        </el-button>
      </div>
      <div class="search-bar flex w-full flex-col gap-2 md:w-auto md:flex-row md:flex-wrap md:items-center">
        <el-input
          v-model="pageData.searchKey"
          placeholder="模板名称关键词"
          clearable
          class="search-bar-value search-bar-input w-full max-w-[240px] md:!max-w-none md:!w-[200px]"
          size="default"
          @keyup.enter="handleSearch"
        />
        <el-button type="primary" size="default" class="search-bar-btn self-start" @click="handleSearch">查询</el-button>
      </div>
    </div>

    <!-- 表格主体 -->
    <el-table ref="tableRef" size="small" v-loading="pageData.loading" :data="pageData.data" style="width: 100%">
      <el-table-column prop="name" label="模板名称" min-width="150" align="center" show-overflow-tooltip />
      <el-table-column prop="status" label="状态" min-width="80" align="center">
        <template #default="{ row }">
          <span
            class="inline-flex items-center rounded-full border px-2 py-0.5 text-[12px] font-semibold leading-5"
            :class="row.status === 1 ? 'bg-success-50 text-success-700 border-success-200' : 'bg-gray-100 text-gray-600 border-gray-200'"
          >
            {{ row.status === 1 ? '启用' : '禁用' }}
          </span>
        </template>
      </el-table-column>
      <el-table-column prop="auditStatus" label="审核状态" min-width="100" align="center">
        <template #default="{ row }">
          <span
            class="inline-flex items-center rounded-full border px-2 py-0.5 text-[12px] font-semibold leading-5"
            :class="auditStatusClass(row.auditStatus)"
          >
            {{ auditStatusText(row.auditStatus) }}
          </span>
        </template>
      </el-table-column>
      <el-table-column prop="auditReason" label="审核失败原因" min-width="150" align="center" show-overflow-tooltip />
      <el-table-column prop="createTime" label="创建时间" min-width="160" align="center">
        <template #default="{ row }">
          {{ formatTime(row.createTime) }}
        </template>
      </el-table-column>
      <el-table-column label="操作" min-width="160" align="center">
        <template #default="{ row }">
          <div class="flex items-center justify-center gap-2">
            <el-button class="table-action-btn" @click="openDetail(row.id)">详情</el-button>
            <el-dropdown trigger="click" style="z-index: 999999" @command="(cmd) => handleTemplateMoreCommand(cmd, row)">
              <el-button class="table-action-btn">
              更多
              <Icon name="mdi:chevron-down" class="ml-0.5 align-middle" />
              </el-button>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item
                    command="edit"
                    :disabled="row.auditStatus !== 0 && row.auditStatus !== 3"
                  >
                    <Icon name="mdi:pencil-outline" class="mr-1.5 align-middle text-base" />
                    编辑
                  </el-dropdown-item>
                  <el-dropdown-item
                    command="audit"
                    :disabled="row.auditStatus === 2 || submitAuditLoadingId === row.id"
                  >
                    <Icon name="mdi:send-check-outline" class="mr-1.5 align-middle text-base" />
                    {{ row.auditStatus === 1 ? '同步审核' : '提交审核' }}
                  </el-dropdown-item>
                  <el-dropdown-item command="delete">
                    <Icon name="mdi:delete-outline" class="mr-1.5 align-middle text-base" />
                    删除
                  </el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>
        </template>
      </el-table-column>
    </el-table>

    <div class="flex flex-wrap justify-end gap-2 px-3 py-4 border-t border-gray-100 bg-gray-50/50 md:px-6 md:gap-0">
      <el-pagination
        v-model:current-page="pageData.currentPage"
        v-model:page-size="pageData.pageSize"
        :pager-count="isMobile ? 3 : 5"
        :page-sizes="[12, 24, 36, 48]"
        :layout="isMobile ? 'total, prev, pager, next' : 'total, sizes, prev, pager, next, jumper'"
        :total="pageData.total"
        background
        class="custom-pagination pagination-mobile"
        @size-change="fetchList"
        @current-change="fetchList"
      />
    </div>

    <!-- 创建/编辑 弹窗：接口 /domain/template/add 结构 name + status + templateInfo -->
    <el-dialog
      v-model="formVisible"
      :title="formId ? '编辑模板' : '创建模板'"
      width="680px"
      destroy-on-close
      @close="resetForm"
    >
      <el-form ref="formRef" :model="form" :rules="formRules" label-width="140px" class="max-h-[60vh] overflow-y-auto pr-2">
        <div class="text-sm font-medium text-gray-700 mb-3">基本信息</div>
        <el-form-item label="模板名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入模板名称" clearable />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="form.status">
            <el-radio :label="0">禁用</el-radio>
            <el-radio :label="1">启用</el-radio>
          </el-radio-group>
        </el-form-item>

        <div class="text-sm font-medium text-gray-700 mb-3 mt-4">模板信息（templateInfo）</div>
        <el-form-item label="用户类型" prop="templateInfo.userType">
          <el-select v-model="form.templateInfo.userType" placeholder="请选择" class="w-full">
            <el-option label="企业" value="C" />
            <el-option label="个人" value="P" />
          </el-select>
        </el-form-item>
        <el-form-item :label="organizeNameCnLabel" prop="templateInfo.organizeNameCn">
          <el-input v-model="form.templateInfo.organizeNameCn" :placeholder="organizeNameCnPlaceholder" clearable />
        </el-form-item>
        <el-form-item :label="organizeNameUkLabel" prop="templateInfo.organizeNameUk">
          <el-input v-model="form.templateInfo.organizeNameUk" :placeholder="organizeNameUkPlaceholder" clearable />
        </el-form-item>
        <el-form-item label="注册联系人中文" prop="templateInfo.userNameCn">
          <el-input v-model="form.templateInfo.userNameCn" placeholder="注册联系人中文" clearable />
        </el-form-item>
        <el-form-item label="联系人英文-姓" prop="templateInfo.userSurnameUk">
          <el-input v-model="form.templateInfo.userSurnameUk" placeholder="姓" clearable />
        </el-form-item>
        <el-form-item label="联系人英文-名" prop="templateInfo.userNameUk">
          <el-input v-model="form.templateInfo.userNameUk" placeholder="名" clearable />
        </el-form-item>
        <el-form-item label="英文国家" prop="templateInfo.publicCountryUk">
          <el-input v-model="form.templateInfo.publicCountryUk" placeholder="固定为 CN" disabled />
        </el-form-item>
        <el-form-item label="省份" prop="templateInfo.publicProvinceUk">
          <el-select
            v-model="form.templateInfo.publicProvinceUk"
            placeholder="请选择省份"
            filterable
            class="w-full"
            @change="onProvinceChange"
          >
            <el-option
              v-for="item in provinceOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="城市" prop="templateInfo.publicCityUk">
          <el-select
            v-model="form.templateInfo.publicCityUk"
            placeholder="请选择城市"
            filterable
            class="w-full"
            :disabled="!form.templateInfo.publicProvinceUk"
          >
            <el-option
              v-for="item in cityOptionsForProvince"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="中文地址" prop="templateInfo.publicStreetCn">
          <el-input v-model="form.templateInfo.publicStreetCn" placeholder="注册人中文地址" clearable />
        </el-form-item>
        <el-form-item label="英文地址" prop="templateInfo.publicStreetUk">
          <el-input v-model="form.templateInfo.publicStreetUk" placeholder="注册人英文地址" clearable />
        </el-form-item>
        <el-form-item label="邮政编码" prop="templateInfo.publicZipCode">
          <el-input v-model="form.templateInfo.publicZipCode" placeholder="注册人邮政编码" clearable />
        </el-form-item>
        <el-form-item label="电话国家码" prop="templateInfo.userPhoneInter">
          <el-input v-model="form.templateInfo.userPhoneInter" placeholder="请输入电话国家码" clearable />
        </el-form-item>
        <el-form-item label="电话区号" prop="templateInfo.userPhoneArea">
          <el-input v-model="form.templateInfo.userPhoneArea" placeholder="座机必填" clearable />
        </el-form-item>
        <el-form-item label="电话号码" prop="templateInfo.userPhoneNumber">
          <el-input v-model="form.templateInfo.userPhoneNumber" placeholder="注册人电话号码" clearable />
        </el-form-item>
        <el-form-item label="电话分机" prop="templateInfo.userPhoneExt">
          <el-input v-model="form.templateInfo.userPhoneExt" placeholder="固定为 0" disabled />
        </el-form-item>
        <el-form-item label="传真国家码" prop="templateInfo.userFaxInter">
          <el-input v-model="form.templateInfo.userFaxInter" placeholder="默认86" clearable />
        </el-form-item>
        <el-form-item label="传真区号" prop="templateInfo.userFaxArea">
          <el-input v-model="form.templateInfo.userFaxArea" placeholder="选填" clearable />
        </el-form-item>
        <el-form-item label="传真号码" prop="templateInfo.userFaxNumber">
          <el-input v-model="form.templateInfo.userFaxNumber" placeholder="填写电话号码" clearable />
        </el-form-item>
        <el-form-item label="传真分机" prop="templateInfo.userFaxExt">
          <el-input v-model="form.templateInfo.userFaxExt" placeholder="固定为 0" disabled />
        </el-form-item>
        <el-form-item label="注册人邮箱" prop="templateInfo.userEmail">
          <el-input v-model="form.templateInfo.userEmail" placeholder="注册人邮箱" clearable />
        </el-form-item>
        <el-form-item label="证件类型" prop="templateInfo.idType">
          <el-select v-model="form.templateInfo.idType" placeholder="请选择证件类型" clearable class="w-full">
            <el-option label="身份证 (SFZ)" value="SFZ" />
            <el-option label="营业执照 (YYZZ)" value="YYZZ" />
            <el-option label="护照 (HZ)" value="HZ" />
            <el-option label="港澳居民来往内地通行证 (GAT)" value="GAT" />
            <el-option label="台湾居民来往大陆通行证 (TWT)" value="TWT" />
            <el-option label="统一社会信用代码 (TYDMZ)" value="TYDMZ" />
            <el-option label="其他 (QT)" value="QT" />
          </el-select>
        </el-form-item>
        <el-form-item :label="organCodeLabel" prop="templateInfo.organCode">
          <el-input v-model="form.templateInfo.organCode" :placeholder="organCodePlaceholder" clearable />
        </el-form-item>
        <el-form-item :label="organizeFileLabel" prop="templateInfo.organizeFile">
          <el-upload
            class="cert-upload"
            drag
            :limit="1"
            :auto-upload="false"
            :disabled="certUploading"
            accept=".jpg,.jpeg,.png,.gif"
            :on-change="onCertFileChange"
            :on-remove="removeCertFile"
            :file-list="certFileList"
          >
            <el-icon class="el-icon--upload"><Icon name="mdi:cloud-upload" /></el-icon>
            <div class="el-upload__text">拖拽到此处或 <em>点击上传</em></div>
            <template #tip>
              <span class="text-gray-400 text-xs">支持 JPG、JPEG、PNG、GIF，必传</span>
            </template>
          </el-upload>
          <div v-if="certPreviewSrc" class="mt-2 flex items-center gap-2">
            <img
              :src="certPreviewSrc"
              class="h-20 w-20 object-cover rounded border"
              :alt="organizeFileLabel"
            />
            <span class="text-xs text-gray-500">已上传</span>
          </div>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="formVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="submitForm">确定</el-button>
      </template>
    </el-dialog>

    <!-- 详情弹窗 -->
    <el-dialog v-model="detailVisible" title="模板详情" width="520px" destroy-on-close>
      <el-descriptions v-if="detail" :column="1" border size="small">
        <el-descriptions-item label="模板名称">{{ detail.name ?? detail.templateName ?? '--' }}</el-descriptions-item>
        <el-descriptions-item label="联系人">{{ detail.contactName || '--' }}</el-descriptions-item>
        <el-descriptions-item label="邮箱">{{ detail.email || '--' }}</el-descriptions-item>
        <el-descriptions-item label="手机">{{ detail.phone || '--' }}</el-descriptions-item>
        <el-descriptions-item label="证件号">{{ detail.idCard || '--' }}</el-descriptions-item>
        <el-descriptions-item label="省/市">{{ [detail.province, detail.city].filter(Boolean).join(' / ') || '--' }}</el-descriptions-item>
        <el-descriptions-item label="详细地址">{{ detail.address || '--' }}</el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ formatTime(detail.createTime) }}</el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref, computed, onMounted } from 'vue';

const { isMobile } = useDevice();
const formRef = ref();
const formVisible = ref(false);
const detailVisible = ref(false);
const submitLoading = ref(false);
const formId = ref<string | number>('');
const detail = ref<Record<string, any> | null>(null);
const certFileList = ref<any[]>([]);
const certPreviewUrl = ref('');
const certUploading = ref(false);
const submitAuditLoadingId = ref<string | number>('');

const pageData = reactive({
  loading: false,
  data: [] as any[],
  total: 0,
  currentPage: 1,
  pageSize: 12,
  searchKey: '' as string,
  sortField: '' as string,
  sortOrder: '' as string,
});

// 创建接口 /domain/template/add: { name, status, templateInfo }
const form = reactive<{
  name: string;
  status: number;
  templateInfo: Record<string, string>;
}>({
  name: '',
  status: 0,
  templateInfo: {
    templateName: '',
    userType: 'P',
    organizeNameCn: '',
    organizeNameUk: '',
    userNameCn: '',
    userSurnameUk: '',
    userNameUk: '',
    publicCountryUk: 'CN',
    publicProvinceUk: '',
    publicCityUk: '',
    publicStreetCn: '',
    publicStreetUk: '',
    publicZipCode: '',
    userPhoneInter: '86',
    userPhoneArea: '',
    userPhoneNumber: '',
    userPhoneExt: '0',
    userFaxInter: '86',
    userFaxArea: '',
    userFaxNumber: '',
    userFaxExt: '0',
    userEmail: '',
    idType: '',
    organCode: '',
    organizeFile: '',
  },
});

// 省市区接口：GET /domain/template/regions 返回 data.regions（省份列表，每省含 children 城市列表）
// 展示用 label，提交/编辑用 value（publicProvinceUk / publicCityUk）
interface RegionCityVO {
  value: string;
  label: string;
}
interface RegionProvinceVO {
  value: string;
  label: string;
  children?: RegionCityVO[];
}
const regionsList = ref<RegionProvinceVO[]>([]);

const fetchRegions = async () => {
  try {
    const { data: res } = await useApiFetch<{
      code: number;
      data?: { success?: boolean; msg?: string; regions?: RegionProvinceVO[] };
      msg?: string;
    }>('/domain/template/regions');
    if (res?.code === 200 && res?.data?.regions) {
      regionsList.value = Array.isArray(res.data.regions) ? res.data.regions : [];
    } else {
      regionsList.value = [];
    }
  } catch (_) {
    regionsList.value = [];
  }
};

// 省份选项：展示 label，值为 value
const provinceOptions = computed(() =>
  regionsList.value.map((r) => ({ label: r.label, value: r.value }))
);
// 当前选中省份下的城市列表（接口 children 即 { value, label }）
const cityOptionsForProvince = computed(() => {
  const provinceValue = form.templateInfo.publicProvinceUk;
  if (!provinceValue) return [];
  const province = regionsList.value.find((p) => p.value === provinceValue);
  return province?.children ?? [];
});
// 切换省份时，若当前城市不在新省份下则清空
const onProvinceChange = () => {
  const list = cityOptionsForProvince.value;
  const hasCurrent = list.some((c) => c.value === form.templateInfo.publicCityUk);
  if (!hasCurrent) form.templateInfo.publicCityUk = '';
};

const EMAIL_REG = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_PHONE_REG = /^1[3-9]\d{9}$/;
const LANDLINE_NUMBER_REG = /^\d{6,12}$/;
const AREA_CODE_REG = /^\d{2,6}$/;

const isLandlinePhone = (value?: string) => {
  const text = String(value ?? '').trim();
  return !!text && !MOBILE_PHONE_REG.test(text) && LANDLINE_NUMBER_REG.test(text);
};

const validateEmail = (_rule: any, value: string, callback: (error?: Error) => void) => {
  const text = String(value ?? '').trim();
  if (!text) return callback(new Error('请输入注册人邮箱'));
  if (!EMAIL_REG.test(text)) return callback(new Error('请输入正确的邮箱格式'));
  callback();
};

const validatePhoneNumber = (_rule: any, value: string, callback: (error?: Error) => void) => {
  const text = String(value ?? '').trim();
  if (!text) return callback(new Error('请输入电话号码'));
  if (MOBILE_PHONE_REG.test(text) || LANDLINE_NUMBER_REG.test(text)) return callback();
  callback(new Error('请输入正确的手机号或座机号码'));
};

const validatePhoneArea = (_rule: any, value: string, callback: (error?: Error) => void) => {
  const text = String(value ?? '').trim();
  if (isLandlinePhone(form.templateInfo.userPhoneNumber)) {
    if (!text) return callback(new Error('座机号码必须填写电话区号'));
    if (!AREA_CODE_REG.test(text)) return callback(new Error('请输入正确的电话区号'));
  }
  callback();
};

const validateFaxNumber = (_rule: any, value: string, callback: (error?: Error) => void) => {
  const text = String(value ?? '').trim();
  if (!text) return callback(new Error('请输入传真号码'));
  if (MOBILE_PHONE_REG.test(text) || LANDLINE_NUMBER_REG.test(text)) return callback();
  callback(new Error('请输入正确的传真号码'));
};

const validateRequiredUpload = (_rule: any, value: string, callback: (error?: Error) => void) => {
  const text = String(value ?? '').trim();
  if (!text) {
    return callback(new Error(form.templateInfo.userType === 'C' ? '请上传企业营业执照' : '请上传证件扫描件'));
  }
  callback();
};

const isEnterpriseUser = computed(() => form.templateInfo.userType === 'C');
const organizeNameCnLabel = computed(() => (isEnterpriseUser.value ? '企业名称中文' : '注册所有人中文'));
const organizeNameUkLabel = computed(() => (isEnterpriseUser.value ? '企业名称英文' : '注册所有人英文'));
const organizeNameCnPlaceholder = computed(() =>
  isEnterpriseUser.value ? '请输入企业名称中文' : '注册所有人中文',
);
const organizeNameUkPlaceholder = computed(() =>
  isEnterpriseUser.value ? '请输入企业名称英文' : '注册所有人英文名字',
);
const organCodeLabel = computed(() => (isEnterpriseUser.value ? '企业信用代码' : '所有人证件号码'));
const organCodePlaceholder = computed(() =>
  isEnterpriseUser.value ? '请输入企业信用代码' : '注册所有人证件号码',
);
const organizeFileLabel = computed(() => (isEnterpriseUser.value ? '企业营业执照' : '证件扫描件'));

const formRules = computed(() => ({
  name: [{ required: true, message: '请输入模板名称', trigger: 'blur' }],
  'templateInfo.userType': [{ required: true, message: '请选择用户类型', trigger: 'change' }],
  'templateInfo.organizeNameCn': [
    {
      required: true,
      message: isEnterpriseUser.value ? '请输入企业名称中文' : '请输入注册所有人中文',
      trigger: 'blur',
    },
  ],
  'templateInfo.organizeNameUk': [
    {
      required: true,
      message: isEnterpriseUser.value ? '请输入企业名称英文' : '请输入注册所有人英文',
      trigger: 'blur',
    },
  ],
  'templateInfo.userNameCn': [{ required: true, message: '请输入注册联系人中文', trigger: 'blur' }],
  'templateInfo.userSurnameUk': [{ required: true, message: '请输入联系人英文-姓', trigger: 'blur' }],
  'templateInfo.userNameUk': [{ required: true, message: '请输入联系人英文-名', trigger: 'blur' }],
  'templateInfo.publicCountryUk': [{ required: true, message: '英文国家不能为空', trigger: 'blur' }],
  'templateInfo.publicProvinceUk': [{ required: true, message: '请选择省份', trigger: 'change' }],
  'templateInfo.publicCityUk': [{ required: true, message: '请选择城市', trigger: 'change' }],
  'templateInfo.publicStreetCn': [{ required: true, message: '请输入中文地址', trigger: 'blur' }],
  'templateInfo.publicStreetUk': [{ required: true, message: '请输入英文地址', trigger: 'blur' }],
  'templateInfo.publicZipCode': [{ required: true, message: '请输入邮政编码', trigger: 'blur' }],
  'templateInfo.userPhoneInter': [{ required: true, message: '请输入电话国家码', trigger: 'blur' }],
  'templateInfo.userPhoneArea': [{ validator: validatePhoneArea, trigger: 'blur' }],
  'templateInfo.userPhoneNumber': [{ validator: validatePhoneNumber, trigger: 'blur' }],
  'templateInfo.userFaxNumber': [{ validator: validateFaxNumber, trigger: 'blur' }],
  'templateInfo.userEmail': [{ validator: validateEmail, trigger: 'blur' }],
  'templateInfo.idType': [{ required: true, message: '请选择证件类型', trigger: 'change' }],
  'templateInfo.organCode': [
    {
      required: true,
      message: isEnterpriseUser.value ? '请输入企业信用代码' : '请输入所有人证件号码',
      trigger: 'blur',
    },
  ],
  'templateInfo.organizeFile': [{ validator: validateRequiredUpload, trigger: 'change' }],
}));

const formatTime = (v: string) => {
  if (!v) return '--';
  try {
    const d = new Date(v);
    if (Number.isNaN(d.getTime())) return v;
    const Y = d.getFullYear();
    const M = String(d.getMonth() + 1).padStart(2, '0');
    const D = String(d.getDate()).padStart(2, '0');
    const h = String(d.getHours()).padStart(2, '0');
    const m = String(d.getMinutes()).padStart(2, '0');
    return `${Y}-${M}-${D} ${h}:${m}`;
  } catch {
    return v;
  }
};

// 审核状态：0 未提交 1 审核中 2 审核通过 3 审核拒绝
const auditStatusText = (v: number | string | undefined) => {
  const n = Number(v);
  if (Number.isNaN(n)) return '--';
  const map: Record<number, string> = { 0: '未提交', 1: '审核中', 2: '审核通过', 3: '审核拒绝' };
  return map[n] ?? '--';
};
const auditStatusClass = (v: number | string | undefined) => {
  const n = Number(v);
  if (Number.isNaN(n)) return 'bg-gray-100 text-gray-600 border-gray-200';
  const map: Record<number, string> = {
    0: 'bg-gray-100 text-gray-600 border-gray-200',
    1: 'bg-warning-50 text-warning-700 border-warning-200',
    2: 'bg-success-50 text-success-700 border-success-200',
    3: 'bg-danger-50 text-danger-700 border-danger-200',
  };
  return map[n] ?? 'bg-gray-100 text-gray-600 border-gray-200';
};

// 分页列表 GET /domain/template/page
// 请求参数：current, size, sortField?, sortOrder?, searchKey?
// 返回：id, name, status(0禁用 1启用), createTime
const fetchList = async () => {
  pageData.loading = true;
  try {
    const params: Record<string, string | number> = {
      current: pageData.currentPage,
      size: pageData.pageSize,
    };
    if (pageData.sortField) params.sortField = pageData.sortField;
    if (pageData.sortOrder) params.sortOrder = pageData.sortOrder;
    if (pageData.searchKey?.trim()) params.searchKey = pageData.searchKey.trim();
    const { data: res } = await useApiFetch<{ code: number; data?: { records?: any[]; total?: number }; msg?: string }>('/domain/template/page', {
      params,
    });
    if (res?.code === 200 && res?.data) {
      const list = (res.data as any).records ?? (res.data as any).list ?? [];
      pageData.data = Array.isArray(list) ? list : [];
      pageData.total = (res.data as any).total ?? pageData.data.length;
    } else {
      pageData.data = [];
      pageData.total = 0;
    }
  } catch (e) {
    pageData.data = [];
    pageData.total = 0;
  } finally {
    pageData.loading = false;
    await nextTick();
    tableRef.value?.doLayout?.();
  }
};

const tableRef = ref<{ doLayout: () => void } | null>(null);

const handleSearch = () => {
  pageData.currentPage = 1;
  fetchList();
};

// 解析详情返回的 extJson（扩展信息，存新网创建模板参数字段 JSON）
function parseDetailExtJson(extJson: string | object | null | undefined): Record<string, any> {
  if (extJson == null) return {};
  try {
    return typeof extJson === 'string' ? JSON.parse(extJson) : extJson;
  } catch (_) {
    return {};
  }
}

// 详情 GET /domain/template/detail
// 返回: { code, msg, data: DomainTemplate }，data 含 id, name, status, extJson, createTime 等
const openDetail = async (id: string | number) => {
  try {
    const { data: res } = await useApiFetch<{ code: number; data?: any; msg?: string }>('/domain/template/detail', { params: { id } });
    if (res?.code === 200 && res?.data) {
      const d = res.data;
      const info = parseDetailExtJson(d.extJson);
      // 合并主表与 extJson，并映射详情展示字段
      detail.value = {
        ...d,
        ...info,
        templateName: info.templateName ?? d.name,
        contactName: info.userType === 'E' ? (info.organizeNameCn || info.organizeNameUk) : info.userNameCn,
        email: info.userEmail,
        phone: [info.userPhoneArea, info.userPhoneNumber].filter(Boolean).join(' ') || info.userPhoneNumber || '--',
        idCard: info.organCode,
        province: info.publicProvinceUk,
        city: info.publicCityUk,
        address: info.publicStreetCn || info.publicStreetUk,
        createTime: d.createTime,
      };
      detailVisible.value = true;
    } else {
      window.$message?.error(res?.msg || '获取详情失败');
    }
  } catch (e) {
    window.$message?.error('获取详情失败');
  }
};

const getDefaultTemplateInfo = () => ({
  templateName: '',
  userType: 'P',
  organizeNameCn: '',
  organizeNameUk: '',
  userNameCn: '',
  userSurnameUk: '',
  userNameUk: '',
  publicCountryUk: 'CN',
  publicProvinceUk: '',
  publicCityUk: '',
  publicStreetCn: '',
  publicStreetUk: '',
  publicZipCode: '',
  userPhoneInter: '86',
  userPhoneArea: '',
  userPhoneNumber: '',
  userPhoneExt: '0',
  userFaxInter: '86',
  userFaxArea: '',
  userFaxNumber: '',
  userFaxExt: '0',
  userEmail: '',
  idType: '',
  organCode: '',
  organizeFile: '',
});

const resetForm = () => {
  formId.value = '';
  form.name = '';
  form.status = 0;
  Object.assign(form.templateInfo, getDefaultTemplateInfo());
  formRef.value?.resetFields?.();
  certFileList.value = [];
  revokeCertPreviewUrl();
};

function isCertImageUrl(str: string) {
  return typeof str === 'string' && (str.startsWith('http://') || str.startsWith('https://'));
}

const certPreviewSrc = computed(() => certPreviewUrl.value || (isCertImageUrl(form.templateInfo.organizeFile) ? form.templateInfo.organizeFile : ''));

const revokeCertPreviewUrl = () => {
  if (certPreviewUrl.value) {
    URL.revokeObjectURL(certPreviewUrl.value);
    certPreviewUrl.value = '';
  }
};

function removeCertFile() {
  revokeCertPreviewUrl();
  form.templateInfo.organizeFile = '';
  certFileList.value = [];
}

// 先上传图片，拿到返回的 url/fileId 后再写入 organizeFile
const onCertFileChange = async (uploadFile: { raw: File; name: string; uid: number }) => {
  const file = uploadFile?.raw;
  if (!file) return;
  certUploading.value = true;
  try {
    const formData = new FormData();
    formData.append('file', file);
    const { data: res } = await useApiFetch<{ code: number; msg?: string; data?: string }>('/tools/file/uploadDynamicReturnUrl', {
      method: 'POST',
      body: formData,
    });
    if (res?.code === 200 && res?.data) {
      revokeCertPreviewUrl();
      certPreviewUrl.value = URL.createObjectURL(file);
      form.templateInfo.organizeFile = String(res.data);
      certFileList.value = [{ name: file.name, uid: uploadFile.uid }];
      formRef.value?.validateField?.('templateInfo.organizeFile');
      window.$message?.success('图片上传成功');
    } else {
      certFileList.value = [];
      form.templateInfo.organizeFile = '';
      window.$message?.error(res?.msg || '图片上传失败');
    }
  } catch (_) {
    certFileList.value = [];
    form.templateInfo.organizeFile = '';
    window.$message?.error('图片上传失败');
  } finally {
    certUploading.value = false;
  }
};

const openAdd = async () => {
  resetForm();
  if (regionsList.value.length === 0) await fetchRegions();
  formVisible.value = true;
};

const handleTemplateMoreCommand = (command: string, row: any) => {
  if (command === 'edit') openEdit(row);
  else if (command === 'audit') (row.auditStatus === 1 ? handleSyncAudit(row) : handleSubmitAudit(row));
  else if (command === 'delete') handleDelete(row);
};

const openEdit = async (row: any) => {
  // 仅审核状态为未提交(0)或审核失败(3)时允许编辑
  if (row.auditStatus !== 0 && row.auditStatus !== 3) {
    window.$message?.warning?.('仅审核状态为未提交或审核失败时可编辑');
    return;
  }
  formId.value = row.id;
  form.name = row.name ?? '';
  form.status = row.status ?? 0;
  if (regionsList.value.length === 0) await fetchRegions();
  // 编辑需拉取详情，模板参数字段在 data.extJson 中
  try {
    const { data: res } = await useApiFetch<{ code: number; data?: any }>('/domain/template/detail', { params: { id: row.id } });
    if (res?.code === 200 && res?.data) {
      const d = res.data;
      const info = parseDetailExtJson(d.extJson);
      form.name = d.name ?? info.templateName ?? '';
      form.templateInfo.templateName = info.templateName ?? form.name;
      form.templateInfo.userType = info.userType ?? 'P';
      form.templateInfo.organizeNameCn = info.organizeNameCn ?? '';
      form.templateInfo.organizeNameUk = info.organizeNameUk ?? '';
      form.templateInfo.userNameCn = info.userNameCn ?? '';
      form.templateInfo.userSurnameUk = info.userSurnameUk ?? '';
      form.templateInfo.userNameUk = info.userNameUk ?? '';
      form.templateInfo.publicCountryUk = info.publicCountryUk ?? 'CN';
      // 省份、城市：编辑回显使用 value（与 /domain/template/regions 一致）
      form.templateInfo.publicProvinceUk = info.publicProvinceUk ?? '';
      form.templateInfo.publicCityUk = info.publicCityUk ?? '';
      form.templateInfo.publicStreetCn = info.publicStreetCn ?? '';
      form.templateInfo.publicStreetUk = info.publicStreetUk ?? '';
      form.templateInfo.publicZipCode = info.publicZipCode ?? '';
      form.templateInfo.userPhoneInter = info.userPhoneInter ?? '86';
      form.templateInfo.userPhoneArea = info.userPhoneArea ?? '';
      form.templateInfo.userPhoneNumber = info.userPhoneNumber ?? '';
      form.templateInfo.userPhoneExt = info.userPhoneExt ?? '0';
      form.templateInfo.userFaxInter = info.userFaxInter ?? '86';
      form.templateInfo.userFaxArea = info.userFaxArea ?? '';
      form.templateInfo.userFaxNumber = info.userFaxNumber ?? '';
      form.templateInfo.userFaxExt = info.userFaxExt ?? '0';
      form.templateInfo.userEmail = info.userEmail ?? '';
      form.templateInfo.idType = info.idType ?? '';
      form.templateInfo.organCode = info.organCode ?? '';
      form.templateInfo.organizeFile = info.organizeFile ?? '';
    }
  } catch (_) {}
  revokeCertPreviewUrl();
  certFileList.value = [];
  formVisible.value = true;
};

// 创建 POST /domain/template/add  body: { name, status, templateInfo }
// 编辑 POST /domain/template/edit（若接口结构一致则传 id + name + status + templateInfo）
const submitForm = async () => {
  form.templateInfo.publicCountryUk = 'CN';
  form.templateInfo.userPhoneExt = '0';
  form.templateInfo.userFaxExt = '0';
  const valid = await formRef.value?.validate?.().then(() => true).catch(() => false);
  if (!valid) return;
  if (certUploading.value) {
    window.$message?.warning(`${organizeFileLabel.value}上传中，请稍后再试`);
    return;
  }
  submitLoading.value = true;
  try {
    const templateInfo = {
      ...form.templateInfo,
      templateName: form.name,
      // 省份、城市提交 value（与 /domain/template/regions 的 publicProvinceUk/publicCityUk 一致）
      publicProvinceUk: form.templateInfo.publicProvinceUk,
      publicCityUk: form.templateInfo.publicCityUk,
    };
    if (formId.value) {
      const body = { id: formId.value, name: form.name, status: form.status, templateInfo };
      const { data: res } = await useApiFetch<{ code: number; msg?: string }>('/domain/template/edit', { method: 'POST', body });
      if (res?.code === 200) {
        window.$message?.success('编辑成功');
        formVisible.value = false;
        fetchList();
      } else {
        window.$message?.error(res?.msg || '操作失败');
      }
    } else {
      const body = { name: form.name, status: form.status, templateInfo };
      const { data: res } = await useApiFetch<{ code: number; msg?: string }>('/domain/template/add', { method: 'POST', body });
      if (res?.code === 200) {
        window.$message?.success('创建成功');
        formVisible.value = false;
        fetchList();
      } else {
        window.$message?.error(res?.msg || '操作失败');
      }
    }
  } catch (e) {
    // ignore
  } finally {
    submitLoading.value = false;
  }
};

// 提交审核 POST /domain/template/submit  body: { id }
const handleSubmitAudit = async (row: any) => {
  try {
    await window.$messagebox?.confirm?.('确认提交该模板进行审核？', '提示', { type: 'warning' });
  } catch {
    return;
  }
  submitAuditLoadingId.value = row.id;
  try {
    const { data: res } = await useApiFetch<{ code: number; msg?: string }>('/domain/template/submit', {
      method: 'POST',
      body: { id: row.id == null ? '' : String(row.id) },
    });
    if (res?.code === 200) {
      window.$message?.success('提交审核成功');
      fetchList();
    } else {
      window.$message?.error(res?.msg || '提交审核失败');
    }
  } catch (e) {
    window.$message?.error('提交审核失败');
  } finally {
    submitAuditLoadingId.value = '';
  }
};

// 同步审核（审核中时）POST /domain/template/syncStatus  body: { id }
const handleSyncAudit = async (row: any) => {
  submitAuditLoadingId.value = row.id;
  try {
    const { data: res } = await useApiFetch<{ code: number; msg?: string }>('/domain/template/syncStatus', {
      method: 'POST',
      body: { id: row.id == null ? '' : String(row.id) },
    });
    if (res?.code === 200) {
      window.$message?.success('同步审核成功');
      fetchList();
    } else {
      window.$message?.error(res?.msg || '同步审核失败');
    }
  } catch (e) {
    window.$message?.error('同步审核失败');
  } finally {
    submitAuditLoadingId.value = '';
  }
};

// 删除 POST /domain/template/delete
const handleDelete = async (row: any) => {
  try {
    await window.$messagebox?.confirm?.('确认删除该模板？', '提示', { type: 'warning' });
  } catch {
    return;
  }
  try {
    const { data: res } = await useApiFetch<{ code: number; msg?: string }>('/domain/template/delete', {
      method: 'POST',
      body: { id: row.id == null ? '' : String(row.id) },
    });
    if (res?.code === 200) {
      window.$message?.success('删除成功');
      fetchList();
    } else {
      window.$message?.error(res?.msg || '删除失败');
    }
  } catch (e) {
    window.$message?.error('删除失败');
  }
};

onMounted(() => {
  // 仅拉取模板列表；省市区 fetchRegions 在打开创建/编辑弹窗时按需请求（openAdd/openEdit 内已判断 regionsList.length）
  fetchList();
});
</script>

<style scoped>
/* 手机端表格容器允许横向滚动，避免挤压布局 */
.domain-template-table-container {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}
</style>

<style lang="scss" scoped>
.domain-template-table-container {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.search-bar-select,
.search-bar-value,
.search-bar-input {
  :deep(.el-input__wrapper) {
    border-radius: 0.5rem;
  }
}

/* 分页定制：与云服务器列表完全一致 */
:deep(.custom-pagination.is-background .el-pager li:not(.is-disabled).is-active) {
  background-color: var(--el-color-primary);
}
:deep(.custom-pagination.is-background .el-pager li) {
  background-color: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
}

/* 表格列宽自然贴合：全局 elementplus.override.scss 已通过 table-layout:auto 处理 */

@media (max-width: 767px) {
  :deep(.pagination-mobile.el-pagination) {
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px;
  }
  :deep(.pagination-mobile .el-pager) {
    margin: 0;
  }
}
</style>
