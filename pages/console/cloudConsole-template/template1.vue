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
      <el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
        <el-tab-pane :label="$t('server_list.normal')" :name="1">
          <serverTable :activeName="activeName" />
        </el-tab-pane>

        <el-tab-pane :label="$t('已过期')" :name="-1">
          <serverTable :activeName="activeName" />
        </el-tab-pane>
        <el-tab-pane :label="$t('server_list.deleted2')" :name="-2">
          <serverTable :activeName="activeName" />
        </el-tab-pane>
      </el-tabs>
    </el-scrollbar>
  </el-card>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import serverTable from './template1-modules/server-table.vue';

const activeName: any = ref(1);

const handleClick = (tab: any, event: Event) => {
  console.log(tab, event);
};
const router = useRouter();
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
