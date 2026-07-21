<template>
  <el-card
    shadow="never"
    body-class="!p-2 md:!px-4 md:!py-1"
    class="!bg-white !rounded-[8px] !border-0"
    style="min-height: calc(100vh - 90px)"
  >
    <iHeader></iHeader>
    <iMain></iMain>
  </el-card>
</template>

<script lang="ts" setup>
import iHeader from './template1-modules/iHeader.vue';
import iMain from './template1-modules/iMain.vue';
</script>

<style lang="scss" scoped></style>
