<template>
  <el-card
    shadow="never"
    body-class="!p-2 md:!px-4 md:!py-1"
    class="!bg-white !rounded-[8px] !border-0"
    style="height: calc(100vh - 90px)"
    v-loading="loading"
    element-loading-text="加载服务器详情中..."
    element-loading-background="rgba(255, 255, 255, 0.9)"
  >
    <template #header>
      <div class="flex items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <button
            class="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 hover:bg-primary-100 transition-all duration-300 flex-shrink-0"
            @click="router.back()"
          >
            <Icon
              name="material-symbols:arrow-back"
              class="w-5 h-5 text-gray-600 hover:text-primary-600 transition-colors duration-300"
            />
          </button>
          <div>
            <h2 class="text-lg font-bold text-gray-800">{{ $t('server_list.cloud_server') }}</h2>
            <p class="text-xs text-gray-500 mt-0.5">管理和监控您的云服务器实例</p>
          </div>
        </div>
      </div>
    </template>
    <el-scrollbar class="scrollbar p-3 pb-[10px]" v-if="!loading">
      <el-tabs v-model="activeName" class="demo-tabs max-w-[88vw]" @tab-click="handleClick">
        <el-tab-pane v-for="(item, index) in tabs" :key="index" :label="item.name" :name="item.name">
          <component v-if="activeName === item.name" :is="item.vc" :key="componentKey" />
        </el-tab-pane>
      </el-tabs>
    </el-scrollbar>
  </el-card>
</template>

<script lang="ts" setup>
import { ref, defineAsyncComponent, watch } from 'vue';
import { serverStore } from '@/store/modules/server/index';

const m1 = defineAsyncComponent(() => import('./template1-modules/server-admin-index-modules/m1.vue'));
const m2 = defineAsyncComponent(() => import('./template1-modules/server-admin-index-modules/m2.vue'));
const m3 = defineAsyncComponent(() => import('./template1-modules/server-admin-index-modules/m3.vue'));
const m4 = defineAsyncComponent(() => import('./template1-modules/server-admin-index-modules/m4.vue'));
const m5 = defineAsyncComponent(() => import('./template1-modules/server-admin-index-modules/m5.vue'));
const m6 = defineAsyncComponent(() => import('./template1-modules/server-admin-index-modules/m6.vue'));
const m7 = defineAsyncComponent(() => import('./template1-modules/server-admin-index-modules/m7.vue'));
const m8 = defineAsyncComponent(() => import('./template1-modules/server-admin-index-modules/m8.vue'));
const m9 = defineAsyncComponent(() => import('./template1-modules/server-admin-index-modules/m9.vue'));

const { t } = useI18n();
const server = serverStore();
const route = useRoute();
const router = useRouter();

const activeName = ref(t('server_main.server_overview'));
const loading = ref(true);
const componentKey = ref(0);

// 初始化服务器详情
const initServerDetail = async () => {
  loading.value = true;
  // 清空旧数据，避免显示上一个服务器的详情
  server.serverDetail = null;
  componentKey.value++;
  
  try {
    await server.getServerDetail(route.query.id as string);
  } finally {
    loading.value = false;
  }
};

// 监听路由查询参数变化（切换服务器时）
watch(
  () => route.query.id,
  (newId, oldId) => {
    if (newId && newId !== oldId) {
      // 切换服务器时，重置到第一个 tab
      activeName.value = t('server_main.server_overview');
      initServerDetail();
    }
  },
  { immediate: true }
);

const handleClick = (tab: any, event: Event) => {
  console.log(tab, event);
};

onMounted(() => {
  console.log(route.query.shareIp, 'MMMM');
});

const isResourcePoolServer = computed(() => {
  const areaName = String(server.serverDetail?.areaName || server.serverDetail?.availableName || '');
  return areaName.includes('资源池');
});

// tabs数据
const tabs = computed(() => {
  return [
    { name: t('server_main.server_overview'), vc: m1 },
    { name: t('server_main.resource_monitoring'), vc: m2 },
    { name: t('server_main.network_configuration'), vc: m3 },
    { name: t('server_main.optical_drive'), vc: m4 },
    { name: t('server_main.snapshot'), vc: m5 },
    { name: t('server_main.backup'), vc: m6 },
    { name: t('server_main.firewall_policy'), vc: m7 },
    { name: t('server_main.operation_log'), vc: m8 },
    ...(route.query.shareIp === '1' && !isResourcePoolServer.value
      ? [{ name: t('server_main.port_mapping'), vc: m9 }]
      : []),
  ];
});
</script>

<style lang="scss" scoped>
/* 确保 el-scrollbar 占满高度 */
.scrollbar {
  height: calc(100vh - 60px);
  /* 减去 Header 高度 (mt-16 = 4rem) */
  padding: 0px !important;
  padding-bottom: 116px !important;
}

/* 修复移动端tabs左右切换按钮 */
.demo-tabs {
  :deep(.el-tabs__nav-wrap) {
    overflow: hidden !important;
  }
  
  :deep(.el-tabs__nav-scroll) {
    overflow: hidden !important;
  }
  
  /* 优化左右箭头按钮样式 */
  :deep(.el-tabs__nav-prev),
  :deep(.el-tabs__nav-next) {
    width: 30px;
    height: 30px;
    line-height: 30px;
    background: #3b82f6;
    border-radius: 6px;
    color: #ffffff;
    box-shadow: 0 2px 4px rgba(59, 130, 246, 0.3);
    transition: all 0.3s;
    
    &:hover {
      background: #2563eb;
      box-shadow: 0 4px 8px rgba(59, 130, 246, 0.4);
    }
    
    &.is-disabled {
      background: #e5e7eb;
      color: #9ca3af;
      box-shadow: none;
    }
  }
}
</style>
