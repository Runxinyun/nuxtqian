<template>
  <div class="dialog0" v-if="!isLastStep">
    <el-alert
      show-icon
      title="您所选的一台独立服务器将执行重装系统操作，是否确定该操作？请在重装前确认数据已备份，释放后数据无法找回"
      type="warning"
      :closable="false"
    />
    <p>
      同Windows系统或同Linux系统，只格式化系统盘，数据盘不变； Windows系列和Linux系列互换，系统盘和数据盘将同时格式化。
    </p>
  </div>
  <div class="dialog1 flex-col" v-else>
    <el-alert
      show-icon
      title="操作系统将重装，请在重装前确认数据已备份，释放后数据无法找回！"
      type="warning"
      :closable="false"
    />
    <el-form
      ref="ruleFormRef"
      :model="ruleForm"
      :rules="rules"
      label-width="auto"
      class="demo-ruleForm"
      :size="formSize"
      label-position="top"
      status-icon
    >
      <el-form-item label-position="left" label="IP地址"> {{ route.query.ip }}</el-form-item>
      <el-form-item label="远程操作系统" prop="optionObj">
        <div class="box1 flex">
          <el-select @change="changeH" v-model="ruleForm.optionObj.optionV1" placeholder="请选择选择系统">
            <template #prefix>
              <Icon v-if="selectedClassIcon" :name="selectedClassIcon" class="reinstall-os-select__icon" />
            </template>
            <el-option
              v-for="item in ruleForm.optionObj.option1"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            >
              <div class="reinstall-os-option-row">
                <Icon v-if="item.icon" :name="item.icon" class="reinstall-os-select__icon reinstall-os-select__icon--opt" />
                <span>{{ item.label }}</span>
              </div>
            </el-option>
          </el-select>
          <el-select
            v-model="ruleForm.optionObj.optionV2"
            placeholder="请选择选择系统版本"
            :disabled="!ruleForm.optionObj.optionV1"
          >
            <template #prefix>
              <Icon v-if="selectedClassIcon" :name="selectedClassIcon" class="reinstall-os-select__icon" />
            </template>
            <el-option
              v-for="item in ruleForm.optionObj.option2"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            >
              <div class="reinstall-os-option-row">
                <Icon v-if="selectedClassIcon" :name="selectedClassIcon" class="reinstall-os-select__icon reinstall-os-select__icon--opt" />
                <span>{{ item.label }}</span>
              </div>
            </el-option>
          </el-select>
        </div>
      </el-form-item>
      <el-form-item label="重装后的系统密码" prop="inputValue">
        <div class="flex gap-x-4 w-full">
          <el-input v-model="ruleForm.inputValue" placeholder="≥14位，须含大小写+数字+特殊符号" type="password" show-password />
          <el-button @click="generatePwd" type="primary">
            <template #icon>
              <Icon name="mdi-key-plus" class="text-24px" />
            </template>
            生成随机密码
          </el-button>
        </div>
      </el-form-item>
    </el-form>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, reactive, ref, computed } from 'vue';
import { getOsLoginPasswordError } from '@/composables/osLoginPassword';
import { resolveOsClassIcon } from '@/composables/osTypeIcon';
const { generatePassword } = useGeneratePassword();
import { useRouter, useRoute } from 'vue-router';

const router = useRouter();
const route = useRoute();
import type { ComponentSize, FormInstance, FormRules } from 'element-plus';
// 是否是最后一步
const isLastStep = ref(false);
interface RuleForm {
  inputValue: string;
  optionObj: any;
}

const formSize = ref<ComponentSize>('default');
const ruleFormRef = ref<FormInstance>();
const ruleForm: any = reactive({
  inputValue: null,
  optionObj: {
    optionV1: null,
    optionV2: null,
    option1: [],
    option2: [],
  },
});

/** 当前线路下完整版本列表：按线路拉取后聚合分类，与独立服务器购买页一致 */
const zoneOsRecords = ref<any[]>([]);

function classIdOf(record: any): string | null {
  const cid = record?.osClassId ?? record?.classId;
  if (cid == null || cid === '') return null;
  return String(cid);
}

function buildClassOptionsFromRecords(records: any[]) {
  const byClass = new Map<string, { id: string; name: string }>();
  for (const item of records) {
    const sid = classIdOf(item);
    if (!sid || byClass.has(sid)) continue;
    const name = item.osClassName ?? item.className ?? '';
    byClass.set(sid, { id: sid, name: String(name || sid) });
  }
  return Array.from(byClass.values())
    .map((t) => ({
      label: t.name,
      value: t.id,
      icon: resolveOsClassIcon(t.name),
    }))
    .sort((a, b) => (a.label || '').localeCompare(b.label || '', 'zh-CN'));
}

const selectedClassIcon = computed(() => {
  const id = ruleForm.optionObj.optionV1;
  const row = ruleForm.optionObj.option1.find((x: any) => x.value === id);
  return row?.icon || '';
});

/** osList/{lineId} 返回多为 data 数组；兼容 records / list */
function normalizeIndependentOsListResponse(res: any): any[] {
  const d = res?.data;
  if (Array.isArray(d)) return d;
  const raw = d?.records ?? d?.list;
  return Array.isArray(raw) ? raw : [];
}

function applyVersionsForClass(osClassId: string) {
  ruleForm.optionObj.option2 = zoneOsRecords.value
    .filter((item: any) => classIdOf(item) === String(osClassId))
    .map((item: any) => ({
      label: item.osName,
      value: item.id,
      osName: item.osName,
    }));
  if (ruleForm.optionObj.option2.length === 0) {
    window.$message.warning('当前操作系统没有可用的操作系统版本');
  }
}

const loadOsByLine = async () => {
  ruleForm.optionObj.option1 = [];
  ruleForm.optionObj.option2 = [];
  ruleForm.optionObj.optionV1 = null;
  ruleForm.optionObj.optionV2 = null;
  zoneOsRecords.value = [];
  const lineId = route.query.lineId as string | undefined;
  if (!lineId) {
    return;
  }
  const { data: res } = await useApiFetch(`/independent/os/version/osList/${encodeURIComponent(String(lineId))}`);
  const records = normalizeIndependentOsListResponse(res);
  if (res.code === 200 && records.length) {
    zoneOsRecords.value = records;
    ruleForm.optionObj.option1 = buildClassOptionsFromRecords(records);
  }
};

onMounted(() => {
  loadOsByLine();
});

// 本地筛选版本，不再请求 osList/osTypeList
const changeH = (value: any) => {
  ruleForm.optionObj.optionV2 = null;
  applyVersionsForClass(String(value));
};

const validator1 = (rule: any, value: any, callback: any) => {
  const err = getOsLoginPasswordError(String(value ?? ''), '请输入重装后的系统密码');
  if (err) {
    callback(new Error(err));
    return;
  }
  callback();
};
const validator2 = (rule: any, value: any, callback: any) => {
  if (value.optionV1 === null) {
    callback(new Error('请选择操作系统'));
  } else if (value.optionV2 === null) {
    callback(new Error('请选择操作系统版本'));
  } else {
    callback();
  }
};

const rules = reactive<FormRules<RuleForm>>({
  inputValue: [
    {
      required: true,
      trigger: 'change',

      validator: validator1,
    },
  ],
  optionObj: {
    required: true,
    trigger: 'change',
    validator: validator2,
  },
});
const generatePwd = () => {
  ruleForm.inputValue = generatePassword() as any;
};
defineExpose({
  ruleFormRef,
  ruleForm,
  isLastStep,
});
</script>

<style lang="scss" scoped>
:deep(.el-form-item--label-top .el-form-item__label) {
  font-family: 'han';
}
:deep(.el-form-item--label-left .el-form-item__label) {
  font-family: 'han';
}
:deep(.el-input__inner) {
  font-family: 'han';
}
:deep(.el-select__placeholder) {
  font-family: 'han';
}
.reinstall-os-select__icon {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  color: #64748b;
}
.reinstall-os-select__icon--opt {
  color: #64748b;
}
.reinstall-os-option-row {
  display: flex;
  align-items: center;
  gap: 8px;
}
.dialog0 {
  padding: 10px 15px;
  p {
    margin: 20px 0px 10px 0;
    font-size: var(--font0);
    color: var(--text-color2);
  }
}
.dialog1 {
  width: auto !important;

  padding: 10px 15px;
  gap: 25px 0;
  .box1 {
    width: 100%;
    gap: 0 15px;
  }
}
:deep(.el-alert__title.with-description) {
  font-size: var(--font1);
}
</style>
