<template>
  <el-card
    shadow="never"
    body-class="!p-2 md:!px-4 md:!py-1"
    class="!bg-white !rounded-[8px] !border-0"
    style="height: calc(100vh - 90px)"
  >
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
