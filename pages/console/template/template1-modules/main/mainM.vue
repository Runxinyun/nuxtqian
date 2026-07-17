<template>
  <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
    <!-- 左：待办事项 -->
    <div class="card-box p-4 md:col-span-2">
      <div class="section-title mb-3">
        <Icon name="mdi:clipboard-list" class="text-red-500" />
        <span>{{ $t('console_index.todoList') }}</span>
      </div>
      <div class="flex flex-col gap-2">
        <div
          v-for="(item, index) in todoList"
          :key="index"
          @click="item.h?.()"
          class="flex items-center justify-between px-3 py-2 rounded border border-gray-100 bg-gray-50 hover:bg-blue-50 hover:border-blue-200 cursor-pointer transition-all"
        >
          <div class="flex items-center gap-2 text-sm text-gray-600">
            <Icon :name="item.icon" class="w-4 h-4 text-gray-400" />
            <span>{{ item.t }}</span>
          </div>
          <div class="flex items-center gap-1">
            <span class="text-lg font-bold" :style="{ color: item.n > 0 ? '#ef4444' : '#9ca3af' }">{{ item.n }}</span>
            <Icon name="mdi:chevron-right" class="w-4 h-4 text-gray-300" />
          </div>
        </div>
        <!-- 未读通知 -->
        <div class="flex items-center justify-between px-3 py-2 rounded border border-gray-100 bg-gray-50 hover:bg-blue-50 hover:border-blue-200 cursor-pointer transition-all">
          <div class="flex items-center gap-2 text-sm text-gray-600">
            <Icon name="mdi:bell-outline" class="w-4 h-4 text-gray-400" />
            <span>未读通知</span>
          </div>
          <div class="flex items-center gap-1">
            <span class="text-lg font-bold text-gray-400">0</span>
            <Icon name="mdi:chevron-right" class="w-4 h-4 text-gray-300" />
          </div>
        </div>
      </div>
    </div>

    <!-- 右：专属客服 -->
    <div class="card-box p-4 flex flex-col">
      <div class="section-title mb-3">
        <Icon name="mdi:headset" class="text-blue-500" />
        <span>专属客服</span>
      </div>
      <div class="flex items-center gap-4 flex-1">
        <!-- 二维码 -->
        <div class="flex-shrink-0 flex flex-col items-center justify-center gap-2">
          <img class="w-24 h-24 object-cover rounded border border-gray-100" src="@/assets/svg/code.svg" alt="客服二维码" />
          <el-button type="success" size="small" class="!text-xs !px-2 !h-6 w-full" plain>
            <Icon name="mdi:wechat" class="w-3 h-3 mr-1" />专属微信售后客服
          </el-button>
        </div>
        <!-- 客服信息 -->
        <div class="flex-1 flex flex-col gap-3 text-sm">
          <div>
            <p class="font-semibold text-gray-800 mb-1">专属客户经理</p>
            <p class="text-orange-500 text-xs">当前账号未分配客服</p>
          </div>
          <div class="space-y-2 text-xs text-gray-500">
            <div class="flex items-center gap-2">
              <Icon name="mdi:account-tie" class="w-3.5 h-3.5 text-gray-400" />
              <span>业务经理：-</span>
            </div>
            <div class="flex items-center gap-2">
              <Icon name="mdi:phone" class="w-3.5 h-3.5 text-gray-400" />
              <span>售后电话：{{ servicePhone || '-' }}</span>
            </div>
            <div class="flex items-center gap-2">
              <Icon name="mdi:clock-outline" class="w-3.5 h-3.5 text-gray-400" />
              <span>服务时间：周一至周五 9:00 - 18:00</span>
            </div>
            <div class="flex items-center gap-2">
              <Icon name="mdi:email-outline" class="w-3.5 h-3.5 text-gray-400" />
              <span>工单支持：7×24小时</span>
            </div>
          </div>
          <div class="flex items-center gap-2 mt-auto pt-1">
            <el-button size="small" class="!text-xs !h-7 !px-3" plain>
              <Icon name="mdi:wechat" class="w-3 h-3 mr-1 text-green-500" />微信扫码咨询
            </el-button>
            <el-button size="small" class="!text-xs !h-7 !px-3" plain @click="myPush('/console/service')">
              <Icon name="mdi:ticket-outline" class="w-3 h-3 mr-1 text-blue-400" />提交工单
            </el-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue';
import { homeStore } from '@/store/modules/home';
const { t } = useI18n();
const { myPush } = useLocaleRouter();
const home = homeStore();

const servicePhone = ref('');

const toNumber = (value: unknown) => {
  const numberValue = Number(value);
  return Number.isFinite(numberValue) ? numberValue : 0;
};

const todoList = computed(() => [
  { n: 0, t: t('console_index.pendingRenewal'), icon: 'mdi:credit-card-refresh' },
  {
    n: toNumber(home.userInfo?.unfinishedOrderCount),
    t: t('console_index.pendingPayment'),
    icon: 'mdi:cart-arrow-right',
    h: () => myPush('/console/order?orderStatus=0'),
  },
  {
    n: toNumber(home.userInfo?.unprocessedWorkOrderCount),
    t: t('console_index.pendingTicket'),
    icon: 'mdi:ticket-confirmation-outline',
    h: () => myPush('/console/service?statusOut=0'),
  },
]);
</script>

<style lang="scss" scoped>
.card-box {
  background: #fff;
  border-radius: 8px;
  border: 1px solid #f0f0f0;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  font-family: 'han';
}
.section-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 15px;
  font-weight: 600;
  color: #1f2937;
}
</style>
