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
            class="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 hover:bg-primary-100 transition-all duration-300 flex-shrink-0"
            @click="router.back()"
          >
            <Icon
              name="material-symbols:arrow-back"
              class="w-5 h-5 text-gray-600 hover:text-primary-600 transition-colors duration-300"
            />
          </button>
          <div class="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center flex-shrink-0">
            <Icon name="mdi:server-network" class="w-6 h-6 text-primary-500" />
          </div>
          <div>
            <h2 class="text-lg font-bold text-gray-800">{{ $t('server_list.cloud_server') }}</h2>
            <p class="text-xs text-gray-500 mt-0.5">管理和监控您的云服务器实例</p>
          </div>
        </div>
      </div>
    </template>
    <el-scrollbar class="scrollbar p-3 pb-[10px]">
      <el-tabs v-model="activeName" @tab-click="handleClick">
        <el-tab-pane v-for="(tab, index) in tabs" :key="index" lazy :label="$t(tab.label)" :name="tab.name">
          <!-- 修成固定值 + 只渲染激活 -->
          <serverTable v-if="activeName === tab.name" :activeName="tab.name" />
        </el-tab-pane>
      </el-tabs>
    </el-scrollbar>
  </el-card>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import serverTable from './template1-modules/server-table.vue';

const activeName: any = ref(1);
// tabs数据

const tabs: any = [
  { name: 1, vc: serverTable, label: 'server_list.normal' },
  { name: -1, vc: serverTable, label: 'server_list.expired' },
  { name: -2, vc: serverTable, label: 'server_list.deleted2' },
];

const handleClick = (tab: any, event: Event) => {
  console.log(tab, event);
  activeName.value = tab.props.name;
};
const router = useRouter();
</script>

<style lang="scss" scoped>
/* 确保 el-scrollbar 占满高度 */
.scrollbar {
  position: relative;
  height: calc(100vh - 60px);
  /* 减去 Header 高度 (mt-16 = 4rem) */
  padding-bottom: 120px !important;
}
</style>
