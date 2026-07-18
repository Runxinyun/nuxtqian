<template>
  <el-card
    shadow="never"
    body-class="!p-2 md:!px-4 md:!py-1"
    class="!bg-white !rounded-[8px] !border-0"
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
.scrollbar {
  height: auto;
  padding: 0px !important;
}
</style>
