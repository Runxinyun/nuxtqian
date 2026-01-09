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
          <!-- 图标 -->
          <div class="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-50">
            <Icon name="mdi:view-dashboard" class="w-6 h-6 text-blue-500" />
          </div>
          <!-- 标题和描述 -->
          <div>
            <h2 class="text-lg font-bold text-gray-800">{{ $t('console_index.console') }}</h2>
            <p class="text-xs text-gray-500 mt-0.5">管理您的资源和服务</p>
          </div>
        </div>
      </div>
    </template>
    <el-scrollbar class="scrollbar p-3 pb-[10px]">
      <iHeader></iHeader>
      <iMain></iMain>
    </el-scrollbar>
  </el-card>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import iHeader from './template1-modules/iHeader.vue';
import iMain from './template1-modules/iMain.vue';
const { t } = useI18n();
</script>

<style lang="scss" scoped>
/* 确保 el-scrollbar 占满高度 */
.scrollbar {
  height: calc(100vh - 60px);
  padding: 0px !important;
  padding-bottom: 116px !important;
}
</style>
