<template>
  <el-card
    shadow="never"
    body-class="!p-2 md:!px-4 md:!py-1"
    class="!bg-white !rounded-[8px] !border-0"
    style="height: calc(100vh - 90px)"
  >
    <template #header>
      <div class="dns-record-page-header">
        <div class="dns-record-title-row">
          <button
            class="dns-record-back-btn"
            @click="router.back()"
          >
            <Icon
              name="material-symbols:arrow-back"
              class="w-5 h-5"
            />
          </button>
          <h2 class="dns-record-domain">{{ displayDomainName }}</h2>
          <span class="dns-record-package-tag">{{ displayPackageName }}</span>
        </div>
      </div>
    </template>
    <el-scrollbar class="scrollbar p-3 pb-[10px]">
      <el-tabs v-model="activeTab" class="dns-record-tabs">
        <el-tab-pane label="解析设置" name="record">
          <DnsRecordTable />
        </el-tab-pane>
        <el-tab-pane label="解析日志" name="log" lazy>
          <DnsResolveLogTable ref="resolveLogTableRef" />
        </el-tab-pane>
      </el-tabs>
    </el-scrollbar>
  </el-card>
</template>

<script lang="ts" setup>
import DnsRecordTable from './template1-modules/dns-record-table.vue';
import DnsResolveLogTable from './template1-modules/dns-resolve-log-table.vue';

const router = useRouter();
const route = useRoute();
const activeTab = ref('record');
const resolveLogTableRef = ref<{ refresh: () => void } | null>(null);
const displayDomainName = computed(() => String(route.query.domainName || 'DNS解析记录'));
const displayPackageName = computed(() => String(route.query.packageInstanceName || '免费版'));

watch(activeTab, async (value) => {
  if (value !== 'log') return;
  await nextTick();
  resolveLogTableRef.value?.refresh();
});
</script>

<style lang="scss" scoped>
.scrollbar {
  position: relative;
  height: calc(100vh - 60px);
  padding-bottom: 120px !important;
}

.dns-record-page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.dns-record-title-row {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 10px;
}

.dns-record-back-btn {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: 0;
  border-radius: 50%;
  background: #f3f4f6;
  color: #64748b;
  transition: all 0.2s ease;
}

.dns-record-back-btn:hover {
  background: #e8f1ff;
  color: var(--el-color-primary);
}

.dns-record-domain {
  min-width: 0;
  margin: 0;
  color: #111827;
  font-size: 26px;
  font-weight: 700;
  line-height: 1.2;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dns-record-package-tag {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 0 10px;
  border: 1px solid #e5e7eb;
  border-radius: 4px;
  background: #fff;
  color: #374151;
  font-size: 13px;
  font-weight: 500;
}

:deep(.dns-record-tabs > .el-tabs__header) {
  margin-bottom: 14px;
}

:deep(.dns-record-tabs .el-tabs__item) {
  font-weight: 600;
}
</style>
