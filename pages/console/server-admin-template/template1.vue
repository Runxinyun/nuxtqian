<template>
  <el-card shadow="never"
    body-class="!p-2 md:!px-4 md:!py-1"
    class="!bg-white !rounded-[8px] !border-0"
    style="height: calc(100vh - 90px)">
    <template #header>
      <div class="flex items-center gap-x-4">
        <button
          class="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 hover:bg-blue-100 transition-all duration-300"
          @click="router.back()">
          <Icon name="material-symbols:arrow-back"
            class="w-6 h-6 text-gray-600 hover:text-blue-600 transition-colors duration-300" />
        </button>
        <span class="font-bold text-gray-800">{{ $t('server_main.cloud_server_details') }}</span>
      </div>
    </template>
    <el-scrollbar class="scrollbar p-3 pb-[10px]">
      <el-tabs v-model="activeName"
        class="demo-tabs max-w-[88vw]"
        @tab-click="handleClick">
        <el-tab-pane v-for="(item, index) in tabs"
          :key="index"
          :label="item.name"
          :name="item.name">
          <component v-if="activeName === item.name"
            :is="item.vc"
            :key="index" />
        </el-tab-pane>
      </el-tabs>
    </el-scrollbar>
  </el-card>
</template>

<script lang="ts" setup>
import { ref, defineAsyncComponent } from 'vue';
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
const { t } = useI18n()
const activeName = ref(t('server_main.server_overview'));
const server = serverStore();

const route = useRoute();
const handleClick = (tab: any, event: Event) => {
  console.log(tab, event);
};
const router = useRouter();
onMounted(() => {
  console.log(route.query.shareIp, 'MMMM');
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
    ...(route.query.shareIp === '1' ? [{ name: t('server_main.port_mapping'), vc: m9 }] : []),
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
</style>
