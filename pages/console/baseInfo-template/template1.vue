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
          <!-- 返回按钮 -->
          <button
            class="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 hover:bg-cyan-100 transition-all duration-300"
            @click="router.back()"
          >
            <Icon
              name="material-symbols:arrow-back"
              class="w-5 h-5 text-gray-600 hover:text-cyan-600 transition-colors duration-300"
            />
          </button>
          <!-- 图标 -->
          <div class="flex items-center justify-center w-10 h-10 rounded-lg bg-cyan-50">
            <Icon name="mdi:account-circle" class="w-6 h-6 text-cyan-500" />
          </div>
          <!-- 标题和描述 -->
          <div>
            <h2 class="text-lg font-bold text-gray-800">{{ $t('userinfo.capital_info') }}</h2>
            <p class="text-xs text-gray-500 mt-0.5">查看和管理个人资料信息</p>
          </div>
        </div>
      </div>
    </template>
    <el-scrollbar class="scrollbar p-3 pb-[10px]"> <userInfo /> </el-scrollbar>
  </el-card>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import userInfo from './template1-modules/userInfo.vue';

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
