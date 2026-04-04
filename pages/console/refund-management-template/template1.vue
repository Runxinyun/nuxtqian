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
          <div>
            <h2 class="text-lg font-bold text-gray-800">退款管理</h2>
            <p class="text-xs text-gray-500 mt-0.5">查看可申请退款的正常业务服务器</p>
          </div>
        </div>
      </div>
    </template>
    <el-scrollbar class="scrollbar p-3 pb-[10px]">
      <el-tabs v-model="activeName">
        <el-tab-pane label="云服务器" name="cloud" lazy>
          <CloudTable v-if="activeName === 'cloud'" />
        </el-tab-pane>
        <el-tab-pane label="独立服务器" name="independent" lazy>
          <IndependentTable v-if="activeName === 'independent'" />
        </el-tab-pane>
      </el-tabs>
    </el-scrollbar>
  </el-card>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import CloudTable from './template1-modules/cloud-table.vue';
import IndependentTable from './template1-modules/independent-table.vue';

const router = useRouter();
const activeName = ref('cloud');
</script>

<style lang="scss" scoped>
.scrollbar {
  position: relative;
  height: calc(100vh - 60px);
  padding-bottom: 120px !important;
}
</style>
