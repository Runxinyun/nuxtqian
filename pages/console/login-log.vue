<template>
  <el-card
    shadow="never"
    body-class="!p-2 md:!px-4 md:!py-1"
    class="!bg-white !rounded-[8px] !border-0"
    style="height: calc(100vh - 90px)"
  >
    <template #header>
      <div class="flex items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <button
            class="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 hover:bg-blue-100 transition-all duration-300"
            @click="router.back()"
          >
            <Icon
              name="material-symbols:arrow-back"
              class="w-5 h-5 text-gray-600 hover:text-blue-600 transition-colors duration-300"
            />
          </button>
          <div>
            <h2 class="text-lg font-bold text-gray-800">{{ $t('loginLog.title') }}</h2>
            <p class="text-xs text-gray-500 mt-0.5">{{ $t('loginLog.subtitle') }}</p>
          </div>
        </div>
      </div>
    </template>

    <el-scrollbar class="scrollbar p-3 pb-[10px]">
      <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full">
        <el-table
          ref="tableRef"
          v-loading="pageData.loading"
          :data="pageData.data"
          class="custom-table w-full"
          :header-cell-style="{
            background: '#f9fafb',
            color: '#6b7280',
            fontWeight: '600',
            fontSize: '12px',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }"
          style="width: 100%"
        >
          <el-table-column prop="createTime" :label="$t('loginLog.time')" min-width="170" align="center" />
          <el-table-column prop="name" :label="$t('loginLog.name')" min-width="160" align="center" show-overflow-tooltip />
          <el-table-column prop="exeStatusText" :label="$t('loginLog.status')" min-width="120" align="center">
            <template #default="{ row }">
              <span class="enterprise-tag" :class="row.exeStatusStyle">
                <Icon :name="row.exeStatusIcon" class="enterprise-tag__icon" />
                <span class="enterprise-tag__text">{{ row.exeStatusText }}</span>
              </span>
            </template>
          </el-table-column>
          <el-table-column prop="exeMessage" :label="$t('loginLog.message')" min-width="220" show-overflow-tooltip />
          <el-table-column prop="opIp" :label="$t('loginLog.ip')" min-width="140" align="center" show-overflow-tooltip />
          <el-table-column prop="opAddress" :label="$t('loginLog.address')" min-width="180" show-overflow-tooltip />
          <el-table-column :label="$t('loginLog.browser_os')" min-width="220" show-overflow-tooltip>
            <template #default="{ row }">
              <div class="flex flex-col leading-5">
                <span class="text-gray-800">{{ row.opBrowser || '-' }}</span>
                <span class="text-xs text-gray-400">{{ row.opOs || '-' }}</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column :label="$t('loginLog.request')" min-width="260" show-overflow-tooltip>
            <template #default="{ row }">
              <div class="flex flex-col leading-5">
                <span class="text-gray-800">{{ row.reqMethod || '-' }}</span>
                <span class="text-xs text-gray-400 break-all">{{ row.reqUrl || '-' }}</span>
              </div>
            </template>
          </el-table-column>
        </el-table>

        <div class="px-6 py-4 border-t border-gray-100 flex justify-end bg-gray-50/50">
          <el-pagination
            v-model:current-page="pageData.currentPage"
            v-model:page-size="pageData.pageSize"
            :page-sizes="[12, 24, 36, 48]"
            layout="total, sizes, prev, pager, next, jumper"
            :total="pageData.total"
            background
            class="custom-pagination"
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
          />
        </div>
      </div>
    </el-scrollbar>
  </el-card>
</template>

<script lang="ts" setup>
import { useDateFormat } from '@vueuse/core';

definePageMeta({
  layout: 'console',
  active: '/console/login-log',
});

useHead({
  title: '控制台-登录日志',
  meta: [
    {
      name: 'description',
      content: useSysBaseConfig('RUNXIN_SYS_DEFAULT_DESCRRIPTION'),
    },
    {
      name: 'keywords',
      content: useSysBaseConfig('RUNXIN_SYS_KEYWORDS'),
    },
  ],
});

const router = useRouter();
const { t } = useI18n();
const tableRef = ref<{ doLayout: () => void } | null>(null);

const pageData = reactive({
  currentPage: 1,
  pageSize: 12,
  data: [] as any[],
  loading: false,
  total: 0,
});

const getStatusMeta = (status: any) => {
  const raw = String(status ?? '').trim().toUpperCase();
  if (['SUCCESS', 'SUCCEED', 'SUCCESSFUL', '1', 'TRUE'].includes(raw)) {
    return {
      text: t('loginLog.success'),
      style: 'bg-green-50 text-green-700 border-green-200',
      icon: 'mdi:check-circle',
    };
  }
  if (['FAIL', 'FAILED', 'ERROR', '0', 'FALSE'].includes(raw)) {
    return {
      text: t('loginLog.failed'),
      style: 'bg-red-50 text-red-700 border-red-200',
      icon: 'mdi:close-circle-outline',
    };
  }
  return {
    text: status || t('loginLog.unknown'),
    style: 'bg-gray-50 text-gray-700 border-gray-200',
    icon: 'mdi:help-circle-outline',
  };
};

const initLoginLogs = async () => {
  pageData.loading = true;
  try {
    const { data: res } = await useApiFetch('/tools/log/login/page', {
      params: {
        current: pageData.currentPage,
        size: pageData.pageSize,
        category: 'LOGIN',
        sortField: 'opTime',
        sortOrder: 'DESCEND',
      },
    });

    if (res?.code === 200) {
      const data = res.data || {};
      const records = Array.isArray(data.records) ? data.records : [];
      pageData.total = Number(data.total || 0);
      pageData.data = records.map((item: any) => {
        const statusMeta = getStatusMeta(item.exeStatus);
        return {
          id: item.id,
          name: item.name || '-',
          exeStatusText: statusMeta.text,
          exeStatusStyle: statusMeta.style,
          exeStatusIcon: statusMeta.icon,
          exeMessage: item.exeMessage || '-',
          opIp: item.opIp || '-',
          opAddress: item.opAddress || '-',
          opBrowser: item.opBrowser || '-',
          opOs: item.opOs || '-',
          reqMethod: item.reqMethod || '-',
          reqUrl: item.reqUrl || '-',
          createTime: item.createTime ? useDateFormat(item.createTime, 'YYYY-MM-DD HH:mm:ss').value : '-',
        };
      });
    } else {
      pageData.total = 0;
      pageData.data = [];
    }
  } catch (_error) {
    pageData.total = 0;
    pageData.data = [];
  } finally {
    pageData.loading = false;
    await nextTick();
    tableRef.value?.doLayout?.();
  }
};

const handleSizeChange = (val: number) => {
  pageData.pageSize = val;
  pageData.currentPage = 1;
  initLoginLogs();
};

const handleCurrentChange = (val: number) => {
  pageData.currentPage = val;
  initLoginLogs();
};

initLoginLogs();
</script>

<style scoped>
.scrollbar {
  height: calc(100vh - 60px);
  padding: 0 !important;
  padding-bottom: 116px !important;
}

::deep(.custom-table) {
  --el-table-border-color: #f3f4f6;
  --el-table-row-hover-bg-color: #f8fafc;
}

::deep(.el-table__inner-wrapper::before) {
  background-color: transparent;
}

::deep(.custom-pagination.is-background .el-pager li:not(.is-disabled).is-active) {
  background-color: var(--el-color-primary);
}

::deep(.custom-pagination.is-background .el-pager li) {
  background-color: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
}
</style>
