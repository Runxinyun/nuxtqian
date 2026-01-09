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
          <div class="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center flex-shrink-0">
            <Icon name="mdi:credit-card" class="w-6 h-6 text-green-500" />
          </div>
          <div>
            <h2 class="text-lg font-bold text-gray-800">{{ $t('livePayHistory.recharge_center') }}</h2>
            <p class="text-xs text-gray-500 mt-0.5">账户充值和充值记录管理</p>
          </div>
        </div>
      </div>
    </template>
    <el-scrollbar class="scrollbar p-3 pb-[10px]">
      <el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
        <el-tab-pane :label="$t('livePayHistory.online_recharge')" name="1">
          <LivePay />
        </el-tab-pane>
        <el-tab-pane :label="$t('livePayHistory.online_recharge_records')" name="0">
          <LivePayHistory />
        </el-tab-pane>
      </el-tabs>
    </el-scrollbar>
  </el-card>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import LivePay from './template1-modules/livePay.vue';
import LivePayHistory from './template1-modules/livePayHistory.vue';
const { t } = useI18n();
const router = useRouter();
const activeName = ref('1');

const handleClick = (tab: any, event: Event) => {
  console.log(tab, event);
};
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
