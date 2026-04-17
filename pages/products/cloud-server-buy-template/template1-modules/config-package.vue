<template>
  <section
    class="config-package p-6 bg-white rounded-xl shadow-sm"
    v-loading="!serverBuy.lineDetail"
    element-loading-text="请先选择地域与线路"
    element-loading-background="rgba(255, 255, 255, 0.9)"
  >
    <h2 class="section-title text-2xl font-bold text-[#1e293b] mb-6 animate-fade-in-up">实例套餐</h2>

    <template v-if="serverBuy.lineDetail && cardList.length">
      <div class="package-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div
          v-for="(item, index) in cardList"
          :key="item.id"
          :class="[
            'package-card rounded-lg border border-gray-200 bg-white cursor-pointer transition-all',
            selectedSpec === item.id
              ? 'border-l-4 border-l-[#0066ff] shadow-md'
              : 'hover:border-gray-300 hover:shadow-sm',
          ]"
          @click="selectCard(item)"
        >
          <div class="p-4">
            <!-- 卡片顶部：图标 + 规格名称 + 描述 -->
            <div class="card-header flex items-start gap-2 mb-3 pb-3 border-b border-gray-100">
              <Icon name="mdi:server" class="w-5 h-5 text-gray-400 shrink-0 mt-0.5" />
              <div class="min-w-0">
                <h3
                  :class="[
                    'text-base font-semibold truncate',
                    selectedSpec === item.id ? 'text-[#0066ff]' : 'text-gray-800',
                  ]"
                >
                  {{ item.name }}
                </h3>
              </div>
            </div>
            <div class="spec-list text-sm">
              <div class="spec-row flex justify-between items-center py-2.5 border-b border-gray-100">
                <span class="text-gray-500 shrink-0">CPU:</span>
                <span class="text-gray-800 font-medium">{{ item.vcpu }}核</span>
              </div>
              <div class="spec-row flex justify-between items-center py-2.5 border-b border-gray-100">
                <span class="text-gray-500 shrink-0">内存:</span>
                <span class="text-gray-800 font-medium">{{ item.memory }}G</span>
              </div>
              <div class="spec-row flex justify-between items-center py-2.5 border-b border-gray-100">
                <span class="text-gray-500 shrink-0">带宽:</span>
                <span class="text-gray-800 font-medium">{{ item.bandwidth }}M</span>
              </div>
              <div class="spec-row flex justify-between items-center py-2.5 border-b border-gray-100">
                <span class="text-gray-500 shrink-0">下行带宽:</span>
                <span class="text-gray-800 font-medium">{{ item.downlinkBandwidth }}M</span>
              </div>
              <div class="spec-row flex justify-between items-center py-2.5 border-b border-gray-100">
                <span class="text-gray-500 shrink-0">弹性IP:</span>
                <span class="text-gray-800 font-medium">{{ item.ipNum }}个</span>
              </div>
              <div class="spec-row flex justify-between items-center py-2.5 border-b border-gray-100">
                <span class="text-gray-500 shrink-0">系统盘:</span>
                <span class="text-gray-800 font-medium">{{ item.systemDisk }}GB(赠送)</span>
              </div>
              <div class="spec-row flex justify-between items-center py-2.5 border-b border-gray-100">
                <span class="text-gray-500 shrink-0">数据盘:</span>
                <span class="text-gray-800 font-medium">{{ item.dataDisk }}GB</span>
              </div>
              <div class="spec-row flex justify-between items-center py-2.5 border-b border-gray-100">
                <span class="text-gray-500 shrink-0">防御峰值:</span>
                <span class="text-gray-800 font-medium">{{ item.defense }}G</span>
              </div>
              <div class="spec-row flex justify-between items-center py-2.5">
                <span class="text-gray-500 shrink-0">价格预估</span>
                <span class="text-[#ef4444] font-semibold">
                  {{ item.price }}
                  <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-gray-500 font-normal text-xs">{{
                    useSysBaseConfig('PAYMENT_AMOUNT_UNIT')
                  }}</span>
                  <span class="text-gray-400 text-xs">/月</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="mt-4 flex items-center gap-2 text-[13px] text-gray-500">
        <span>当前已选择:</span>
        <span class="text-[#0066ff] font-medium">{{ currentSpecLabel }}</span>
      </div>
    </template>

    <p v-else-if="serverBuy.lineDetail && !cardList.length" class="text-[#64748b] py-6">
      当前线路暂无可用套餐，请切换线路或地域。
    </p>
  </section>
</template>

<script lang="ts" setup>
import { ref, computed, watch } from 'vue';
import { serverBuyStore } from '@/store/modules/server-buy/index';

const serverBuy = serverBuyStore();

const selectedSpec = ref<string>('');

// 卡片列表：来自接口 serverLineSkuList，系统盘/数据盘/带宽/防御用当前线路默认赠送值
const cardList = computed(() => {
  const detail = serverBuy.lineDetail;
  if (!detail || !detail.serverLineSkuList?.length) return [];
  const systemDisk = detail.systemDiskMinSize ?? 0;
  const dataDisk = detail.dataDiskMinSize ?? 0;
  const bandwidth = detail.bandwidthMinSize ?? 0;
  const ipNum = detail.ipMinSize ?? 0;
  const downlinkBandwidth = detail.bandwidthInValue ?? 0;
  const defense = detail.defenseFreeSize ?? 0;
  return detail.serverLineSkuList.map((item: any) => ({
    id: item.id,
    name: item.name,
    vcpu: item.cpu,
    memory: item.ram,
    price: item.coreMonthPrice,
    systemDisk,
    dataDisk,
    bandwidth,
    ipNum,
    downlinkBandwidth,
    defense,
  }));
});

const currentSpecLabel = computed(() => {
  const item = cardList.value.find((c) => c.id === selectedSpec.value);
  if (!item) return '请选择套餐';
  return `${item.name} · ${item.vcpu}核${item.memory}G · ${item.price}${useSysBaseConfig('PAYMENT_AMOUNT_UNIT') || ''}/月`;
});

function selectCard(item: (typeof cardList.value)[0]) {
  selectedSpec.value = item.id;
  serverBuy.collectConfig.cpu = item.vcpu;
  serverBuy.collectConfig.ram = item.memory;
  serverBuy.collectConfig.systemDiskSize = item.systemDisk;
  serverBuy.collectConfig.dataDiskFreeSize = item.dataDisk;
  serverBuy.collectConfig.bandwidth = item.bandwidth;
  serverBuy.collectConfig.ipNum = item.ipNum;
  serverBuy.userServerConf.cpu = String(item.vcpu);
  serverBuy.userServerConf.ram = String(item.memory);
  serverBuy.defenses = [
    { name: `${item.defense}G`, active: true, v: Number(item.defense) },
  ];
}

// 线路切换时：选中第一个套餐并写入 store
watch(
  () => serverBuy.lineDetail?.serverLineSkuList,
  (list) => {
    if (list?.length) {
      selectedSpec.value = list[0].id;
      const first = cardList.value[0];
      if (first) selectCard(first);
    }
  },
  { immediate: true, deep: true }
);
</script>

<style lang="scss" scoped>
.package-card .spec-row:last-child {
  border-bottom: none;
}
</style>
