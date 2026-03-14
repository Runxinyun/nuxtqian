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
            <h2 class="text-lg font-bold text-gray-800">{{ $t('console_index.domainProduct') }}</h2>
            <p class="text-xs text-gray-500 mt-0.5">{{ $t('domain_list.subtitle') }}</p>
          </div>
        </div>
      </div>
    </template>
    <el-scrollbar class="scrollbar p-3 pb-[10px]">
      <domain-table />
    </el-scrollbar>
  </el-card>
</template>

<script lang="ts" setup>
import domainTable from './template1-modules/domain-table.vue';
const router = useRouter();
</script>

<style lang="scss" scoped>
.scrollbar {
  position: relative;
  height: calc(100vh - 60px);
  padding-bottom: 120px !important;
}
</style>
