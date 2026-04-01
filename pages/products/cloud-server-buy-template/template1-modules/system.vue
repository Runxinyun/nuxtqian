<template>
  <section
    class="os-select p-6 bg-white rounded-xl shadow-sm min-w-0 overflow-hidden"
    id="os-selectx2"
    v-loading="loading"
    element-loading-text="加载操作系统数据中..."
    element-loading-background="rgba(255, 255, 255, 0.9)"
  >
    <h2 class="section-title text-2xl font-bold text-[#1e293b] mb-6 animate-fade-in-up">选择操作系统</h2>
    <div class="os-container mt-5 min-w-0" v-if="serverBuy.lineDetail">
      <!-- 系统镜像：移动端垂直堆叠，避免横向溢出 -->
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
              v-for="osType in serverBuy.osTypes"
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
              v-for="version in serverBuy.osVersions"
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
      <!-- 登录方式：移动端标签在上、按钮组在下，避免裁切 -->
      <div class="flex flex-col md:flex-row md:items-center gap-3 md:gap-4 mb-4">
        <span class="text-sm text-[#64748b] whitespace-nowrap shrink-0">登录方式</span>
        <div class="flex flex-wrap gap-2 min-w-0">
          <div
            role="button"
            tabindex="0"
            @click="setLoginMode('set')"
            @keydown.enter.space.prevent="setLoginMode('set')"
            :class="[
              loginMode === 'set' ? 'isactive' : '',
              'login-mode-btn px-5 py-2.5 rounded-lg border border-[#e2e8f0]/80 bg-gradient-to-br from-white to-[#f8fafc] shadow-sm cursor-pointer transition-all text-sm font-medium',
              'hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0066ff]/10',
            ]"
          >
            设置密码
          </div>
          <div
            role="button"
            tabindex="0"
            @click="setLoginMode('skip')"
            @keydown.enter.space.prevent="setLoginMode('skip')"
            :class="[
              loginMode === 'skip' ? 'isactive' : '',
              'login-mode-btn px-5 py-2.5 rounded-lg border border-[#e2e8f0]/80 bg-gradient-to-br from-white to-[#f8fafc] shadow-sm cursor-pointer transition-all text-sm font-medium',
              'hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0066ff]/10',
            ]"
          >
            自动生成
          </div>
        </div>
      </div>
      <GenaratePwd
        only-content
        :show-password-form="loginMode === 'set'"
        @back-to-auto="setLoginMode('skip')"
      />
    </div>
  </section>

  <!-- 购买量：独立区块，与独立服务器一致，不与登录方式绑在一起 -->
  <PurchaseQuantity />
</template>

<script lang="ts" setup>
import { ref, computed, watch } from 'vue';
import GenaratePwd from './genarate-pwd.vue';
import PurchaseQuantity from './purchase-quantity.vue';
import { serverBuyStore } from '@/store/modules/server-buy/index';

const loading = ref(false);
const selectedOsType = ref('');
const selectedOsVersion = ref('');
const loginMode = ref<'set' | 'skip'>('skip');

const serverBuy = serverBuyStore();

const setLoginMode = (mode: 'set' | 'skip') => {
  loginMode.value = mode;
  // 自动生成：前端生成密码传给后端，不在这里清空（由 GenaratePwd 在 onMounted / switchToAuto 中设置）
  if (mode === 'set') {
    serverBuy.collectConfig.loginPassword = '';
    serverBuy.collectConfig.loginPassword2 = '';
  }
};

const iconMap: any = {
  windows: 'devicon:windows8',
  macos: 'logos:apple',
  ubuntu: 'logos:ubuntu',
  debian: 'logos:debian',
  fedora: 'logos:fedora',
  redhat: 'logos:redhat',
  centos: 'logos:centos-icon',
  arch: 'logos:archlinux',
  android: 'devicon:android',
  ios: 'logos:apple',
  chromeos: 'simple-icons:googlechrome',
  opensuse: 'logos:opensuse',
  manjaro: 'logos:manjaro',
  linuxmint: 'logos:linux-mint',
  kali: 'simple-icons:kalilinux',
  alpine: 'simple-icons:alpinelinux',
  oraclelinux: 'logos:oracle',
  raspbian: 'logos:raspberry-pi',
  solaris: 'logos:solarwinds',
  freebsd: 'logos:freebsd',
};

const handleOsTypeChange = (value: string) => {
  selectedOsVersion.value = '';
  serverBuy.osVersions = [];
  serverBuy.osTypes = serverBuy.osTypes.map((item: any) => ({
    ...item,
    active: item.id === value,
  }));
  applyVersionsForClass(value);
};

const handleOsVersionChange = (value: string) => {
  serverBuy.osVersions = serverBuy.osVersions.map((item: any) => ({
    ...item,
    active: item.id === value,
  }));
};

const getSelectedOsIcon = computed(() => {
  const activeType = serverBuy.osTypes.find((item: any) => item.id === selectedOsType.value);
  return activeType?.icon || '';
});

/** 当前可用区下接口返回的完整版本列表，用于本地按分类筛选，避免再调分类接口产生重复项 */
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
  serverBuy.osVersions = list;
  if (list.length > 0) {
    selectedOsVersion.value = list[0].id;
  } else {
    selectedOsVersion.value = '';
    window.$message.warning('当前操作系统没有可用的操作系统版本');
  }
}

let initRequestId = 0;

const init = async () => {
  initRequestId += 1;
  const currentId = initRequestId;
  loading.value = true;
  try {
    serverBuy.osVersions = [];
    serverBuy.osTypes = [];
    zoneOsRecords.value = [];
    const aid = serverBuy.collectConfig.availableId;
    if (!aid) {
      return;
    }
    const { data: res } = await useApiFetch('/os/version/page', {
      params: {
        current: 1,
        size: 999999,
        availableId: aid,
      },
    });
    if (currentId !== initRequestId) return;
    if (res.code === 200 && res.data?.records?.length) {
      zoneOsRecords.value = res.data.records;
      serverBuy.osTypes = buildOsTypesFromRecords(res.data.records);
    } else {
      serverBuy.osTypes = [];
    }
  } finally {
    if (currentId === initRequestId) loading.value = false;
  }
};

// 切换地域/可用区/线路时，清空操作系统选择并刷新列表（store 会清空，组件内 selectedOsType/selectedOsVersion 需同步清空；lineDetail 变化时也触发，含重新获取同一线路）
watch(
  () => [
    serverBuy.collectConfig.regionId,
    serverBuy.collectConfig.availableId,
    serverBuy.collectConfig.lineId,
    serverBuy.lineDetail,
  ],
  () => {
    selectedOsType.value = '';
    selectedOsVersion.value = '';
    serverBuy.osVersions = [];
    serverBuy.osTypes = [];
    if (serverBuy.lineDetail) {
      init();
    }
  },
  { deep: true, immediate: true }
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

/* 系统镜像、操作系统版本下拉框：桌面固定宽，移动端占满宽 */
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
