<template>
  <el-card
    shadow="never"
    body-class="!p-2 md:!px-4 md:!py-1"
    class="!bg-white !rounded-[8px] !border-0"
    style="height: calc(100vh - 90px)"
  >
    <template #header>
      <div class="flex items-center gap-x-4">
        <button
          class="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 hover:bg-blue-100 transition-all duration-300"
          @click="router.back()"
        >
          <Icon
            name="material-symbols:arrow-back"
            class="w-6 h-6 text-gray-600 hover:text-blue-600 transition-colors duration-300"
          />
        </button>
        <span class="font-bold text-gray-800">{{ $t('server_list.cloud_server') }}</span>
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
