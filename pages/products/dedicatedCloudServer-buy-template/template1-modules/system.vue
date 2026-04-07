<template>
  <section 
    class="os-select p-5 xl:p-4 bg-white rounded-xl shadow-sm min-w-0 overflow-hidden" 
    id="os-selectx"
    v-loading="loading"
    element-loading-text="加载操作系统数据中..."
    element-loading-background="rgba(255, 255, 255, 0.9)"
  >
    <h2 class="section-title text-2xl font-bold text-[#1e293b] mb-6 animate-fade-in-up">选择操作系统</h2>
    <div class="os-container mt-5 min-w-0">
      <!-- 系统镜像：与云服务器一致，手机端垂直堆叠，避免横向溢出 -->
      <div class="flex flex-col md:flex-row md:items-center gap-3 md:gap-4 mb-6">
        <span class="text-sm text-[#64748b] whitespace-nowrap shrink-0">系统镜像</span>
        <div class="flex flex-col sm:flex-row gap-3 w-full min-w-0">
          <el-select 
            v-model="selectedOsType" 
            placeholder="请选择操作系统" 
            @change="handleOsTypeChange"
            class="os-type-select w-full"
          >
            <template #prefix>
              <Icon v-if="getSelectedOsIcon" :name="getSelectedOsIcon" class="w-6 h-6 text-[#64748b]" />
            </template>
            <el-option
              v-for="osType in independent.osTypes"
              :key="osType.id"
              :label="osType.name"
              :value="osType.id"
            >
              <div class="flex items-center gap-2">
                <Icon :name="osType.icon" class="w-5 h-5" />
                <span>{{ osType.name }}</span>
              </div>
            </el-option>
          </el-select>
          <el-select 
            v-model="selectedOsVersion" 
            placeholder="请选择操作系统版本" 
            @change="handleOsVersionChange"
            class="os-version-select w-full"
            :disabled="!selectedOsType"
          >
            <template #prefix>
              <Icon v-if="getSelectedOsIcon" :name="getSelectedOsIcon" class="w-6 h-6 text-[#64748b]" />
            </template>
            <el-option
              v-for="version in independent.osVersions"
              :key="version.id"
              :label="version.name"
              :value="version.id"
            >
              <div class="flex items-center gap-2">
                <Icon :name="getSelectedOsIcon" class="w-5 h-5" />
                <span>{{ version.name }}</span>
              </div>
            </el-option>
          </el-select>
        </div>
      </div>
      <!-- 登录方式：与云服务器一致，手机端标签在上、按钮组在下 -->
      <div class="flex flex-col md:flex-row md:items-center gap-3 md:gap-4 mb-4">
        <span class="text-sm text-[#64748b] whitespace-nowrap shrink-0">登录方式</span>
        <div class="flex flex-wrap gap-2 min-w-0">
          <button
            type="button"
            :class="[
              loginMode === 'set'
                ? 'border-[#0066ff] text-[#0066ff] bg-[#f0f7ff]'
                : 'border-[#e2e8f0] text-[#64748b] bg-white hover:border-[#0066ff]/50',
              'px-5 py-2.5 rounded-lg border text-sm font-medium transition-all',
            ]"
            @click="setLoginMode('set')"
          >
            设置密码
          </button>
          <button
            type="button"
            :class="[
              loginMode === 'skip'
                ? 'border-[#0066ff] text-[#0066ff] bg-[#f0f7ff]'
                : 'border-[#e2e8f0] text-[#64748b] bg-white hover:border-[#0066ff]/50',
              'px-5 py-2.5 rounded-lg border text-sm font-medium transition-all',
            ]"
            @click="setLoginMode('skip')"
          >
            自动生成
          </button>
        </div>
      </div>
      <GenaratePwd
        only-content
        :show-password-form="loginMode === 'set'"
        @back-to-auto="setLoginMode('skip')"
      />
    </div>
  </section>

  <DedicatedPurchaseQuantity />
</template>

<script lang="ts" setup>
import { ref, computed, watch } from 'vue';
import { independentStore } from '@/store/modules/independent/index';
import { serverBuyStore } from '@/store/modules/server-buy/index';
import GenaratePwd from '@/pages/products/cloud-server-buy-template/template1-modules/genarate-pwd.vue';
import DedicatedPurchaseQuantity from './purchase-quantity.vue';

const loading = ref(false);
const selectedOsType = ref('');
const selectedOsVersion = ref('');
const loginMode = ref<'set' | 'skip'>('skip'); // 登录方式：设置密码 | 自动生成

const independent = independentStore();
const serverBuy = serverBuyStore();

const setLoginMode = (mode: 'set' | 'skip') => {
  loginMode.value = mode;
  // 自动生成：前端生成密码传给后端，不在这里清空（由 GenaratePwd 在 onMounted / switchToAuto 中设置）
  if (mode === 'set') {
    serverBuy.collectConfig.loginPassword = '';
    serverBuy.collectConfig.loginPassword2 = '';
  }
};
// 图标映射
const iconMap: any = {
  windows: 'devicon:windows8', // Windows
  macos: 'logos:apple', // macOS
  ubuntu: 'logos:ubuntu', // Ubuntu
  debian: 'logos:debian', // Debian
  fedora: 'logos:fedora', // Fedora
  redhat: 'logos:redhat', // Red Hat
  centos: 'logos:centos-icon', // CentOS
  arch: 'logos:archlinux', // Arch Linux
  android: 'devicon:android', // Android
  ios: 'logos:apple', // iOS
  chromeos: 'simple-icons:googlechrome', // Chrome OS
  opensuse: 'logos:opensuse', // openSUSE
  manjaro: 'logos:manjaro', // Manjaro
  linuxmint: 'logos:linux-mint', // Linux Mint
  kali: 'simple-icons:kalilinux', // Kali Linux
  alpine: 'simple-icons:alpinelinux', // Alpine Linux
  oraclelinux: 'logos:oracle', // Oracle Linux
  raspbian: 'logos:raspberry-pi', // Raspbian
  solaris: 'logos:solarwinds', // Solaris (尝试使用 logos 库中的 sun 图标)
  freebsd: 'logos:freebsd', // FreeBSD
};

// 处理操作系统类型变化：版本列表由当前线路下已拉取的 zoneOsRecords 本地筛选（与云服务器购买页一致）
const handleOsTypeChange = (value: string) => {
  selectedOsVersion.value = '';
  independent.setOsVersions([]);
  independent.setOsTypes(
    independent.osTypes.map((item: any) => ({
      ...item,
      active: item.id === value,
    })),
  );
  applyVersionsForClass(value);
};

// 处理操作系统版本变化
const handleOsVersionChange = (value: string) => {
  console.log('选择操作系统版本:', value);
  
  // 更新 osVersions 的 active 状态
  independent.setOsVersions(
    independent.osVersions.map((item: any) => ({
      ...item,
      active: item.id === value
    }))
  );
};

// 获取当前选中的操作系统图标
const getSelectedOsIcon = computed(() => {
  const activeType = independent.osTypes.find((item: any) => item.id === selectedOsType.value);
  return activeType?.icon || '';
});

/** 当前线路下接口返回的完整版本列表，用于按 osClassId 聚合分类并本地筛选版本 */
const zoneOsRecords = ref<any[]>([]);

function classIdOf(record: any): string | null {
  const cid = record?.osClassId ?? record?.classId;
  if (cid == null || cid === '') return null;
  return String(cid);
}

function buildOsTypesFromRecords(records: any[]) {
  const byClass = new Map<string, { id: string; name: string }>();
  for (const item of records) {
    const sid = classIdOf(item);
    if (!sid || byClass.has(sid)) continue;
    const name = item.osClassName ?? item.className ?? '';
    byClass.set(sid, { id: sid, name: String(name || sid) });
  }
  return Array.from(byClass.values())
    .map((t) => {
      const key = (t.name || '').toLowerCase();
      return {
        name: t.name,
        icon: iconMap[key] || iconMap[t.name] || '',
        active: false,
        id: t.id,
      };
    })
    .sort((a, b) => (a.name || '').localeCompare(b.name || '', 'zh-CN'));
}

function applyVersionsForClass(osClassId: string) {
  const list = zoneOsRecords.value
    .filter((item: any) => classIdOf(item) === String(osClassId))
    .map((item: any, index: number) => ({
      name: item.osName,
      active: index === 0,
      id: item.id,
    }));
  independent.setOsVersions(list);
  if (list.length > 0) {
    selectedOsVersion.value = list[0].id;
  } else {
    selectedOsVersion.value = '';
    window.$message.warning('当前操作系统没有可用的操作系统版本');
  }
}

/** osList/{lineId} 返回多为 data 数组；兼容 records 分页结构 */
function normalizeIndependentOsListResponse(res: any): any[] {
  const d = res?.data;
  if (Array.isArray(d)) return d;
  const raw = d?.records ?? d?.list;
  return Array.isArray(raw) ? raw : [];
}

// 请求序号，用于忽略过时响应
let initRequestId = 0;

/** 按当前选中线路拉取镜像版本（GET /independent/os/version/osList/{lineId}），再聚合分类 */
const init = async () => {
  initRequestId += 1;
  const currentId = initRequestId;
  loading.value = true;
  try {
    independent.setOsVersions([]);
    independent.setOsTypes([]);
    zoneOsRecords.value = [];
    const lineId = independent.selectGroups[1]?.options?.find((item: any) => item.active)?.id;
    if (!lineId) {
      return;
    }
    const { data: res } = await useApiFetch(`/independent/os/version/osList/${encodeURIComponent(String(lineId))}`);
    if (currentId !== initRequestId) return;
    const records = normalizeIndependentOsListResponse(res);
    if (res.code === 200 && records.length) {
      zoneOsRecords.value = records;
      independent.setOsTypes(buildOsTypesFromRecords(records));
    } else {
      independent.setOsTypes([]);
    }
  } finally {
    if (currentId === initRequestId) loading.value = false;
  }
};

// 切换地域/线路等时，清空操作系统并重新按线路拉取版本列表
watch(
  () => independent.selectGroups,
  () => {
    selectedOsType.value = '';
    selectedOsVersion.value = '';
    independent.setOsVersions([]);
    independent.setOsTypes([]);
    init();
  },
  { deep: true, immediate: true },
);
</script>

<style lang="scss" scoped>
.isactive {
  border: 1px solid var(--el-color-primary-light-5);
  background: #f0f7ff;
  color: var(--el-color-primary);
}

:deep(.el-button + .el-button) {
  margin-left: 0;
}

/* 系统镜像、操作系统版本下拉框：桌面固定宽，手机端占满宽（与云服务器一致） */
:deep(.os-type-select),
:deep(.os-version-select) {
  width: 180px !important;
  min-width: 180px !important;
  max-width: 180px !important;
}
@media (max-width: 768px) {
  :deep(.os-type-select),
  :deep(.os-version-select) {
    width: 100% !important;
    min-width: 0 !important;
    max-width: 100% !important;
  }
}
:deep(.os-type-select .el-select__wrapper),
:deep(.os-type-select .el-input__wrapper),
:deep(.os-version-select .el-select__wrapper),
:deep(.os-version-select .el-input__wrapper) {
  min-width: 0 !important;
  max-width: 100% !important;
  min-height: 36px !important;
  padding: 6px 12px !important;
  font-size: 14px !important;
}
</style>
