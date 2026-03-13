<template>
  <!-- 当前配置卡片：与上方配置区域等宽，嵌入页面流 -->
  <section class="config-summary-card bg-white rounded-xl shadow-lg border border-[#e2e8f0] p-6">
    <!-- 标题 -->
    <div class="flex items-center gap-2 mb-4">
      <div class="w-1 h-4 bg-[#0066ff] rounded"></div>
      <span class="text-sm font-medium text-[#1e293b]">当前配置</span>
    </div>

    <!-- 配置信息：4列网格 -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-3 pb-4 border-b border-[#f1f5f9]">
      <div v-for="(item, index) in serverInfo" :key="index" class="flex items-center gap-1.5 min-w-0">
        <span class="text-sm text-[#94a3b8] whitespace-nowrap shrink-0">{{ item.label }}:</span>
        <span class="text-sm text-[#1e293b] font-medium truncate">{{ item.value }}</span>
      </div>
    </div>

    <!-- 底部：费用 + 购买按钮 -->
    <div class="flex items-center justify-between pt-4">
      <!-- 费用 -->
      <div class="flex items-baseline gap-2">
        <span class="text-sm text-[#64748b]">费用总计：</span>
        <div class="rsc flex items-center" v-show="serverBuy.isLoading">
          <span class="text-sm text-[#ff8400]">计算中</span>
          <div class="loader !max-w-[16px]"></div>
        </div>
        <span v-show="!serverBuy.isLoading" class="text-2xl font-bold text-[#ef4444] font-mono">
          {{ serverBuy.priceData?.payPrice || 0.0 }}
        </span>
        <span v-show="!serverBuy.isLoading" v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-sm text-[#64748b]">
          {{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}
        </span>
        <span v-show="!serverBuy.isLoading" class="text-xs text-[#94a3b8]">
          原价：<span class="line-through font-mono">{{ serverBuy.priceData?.totalPrice || 0.0 }}</span>
          <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="ml-0.5">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
        </span>
      </div>

      <!-- 购买按钮 -->
      <el-button
        type="primary"
        size="large"
        class="purchase-btn px-10 rounded-lg font-medium hover:-translate-y-0.5 hover:shadow-lg transition-all shadow shadow-[#0066ff]/20"
        @click="handlePurchase"
      >
        立即购买
      </el-button>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { serverBuyStore } from '@/store/modules/server-buy/index';

const token = useCookie('token');
const serverBuy = serverBuyStore();
const { myPush } = useLocaleRouter();

const serverInfo = computed(() => {
  const months = serverBuy.collectConfig.months;
  const durationText = months >= 12 ? `${Math.floor(months / 12)}年` : `${months}个月`;
  return [
    { label: '地域', value: serverBuy.userServerConf.region || '--' },
    { label: '可用区', value: serverBuy.userServerConf.available || '--' },
    { label: '线路', value: serverBuy.collectConfig.lineName || '--' },
    { label: '系统盘', value: `${serverBuy.collectConfig.systemDiskSize || 0}G` },
    { label: '数据盘', value: `${serverBuy.collectConfig.dataDiskFreeSize || 0}G` },
    { label: '配置', value: `${serverBuy.userServerConf.cpu}核${serverBuy.userServerConf.ram}GB | ${serverBuy.collectConfig.bandwidth || 0}Mbps` },
    { label: '防御', value: `${serverBuy.defenses.find((item: any) => item.active === true)?.v || 0}G` },
    { label: '购买数量', value: `${serverBuy.collectConfig.number}台` },
    { label: '购买时长', value: durationText },
    { label: '系统', value: serverBuy.osVersions.find((item: any) => item.active === true)?.name || '暂无数据' },
  ];
});

const handlePurchase = () => {
  if (token.value) {
    window.$messagebox.confirm('确定创建该订单', '提示', {
      confirmButtonText: '确认创建',
      cancelButtonText: '取消',
      type: 'warning',
      callback: (action: any) => {
        if (action === 'confirm') {
          if (serverBuy.collectConfig.loginPassword !== '' && serverBuy.collectConfig.loginPassword2 !== '') {
            serverBuy.createOrderH();
          } else {
            window.$message.warning('自定义密码格式不正确,请检查');
          }
        }
      },
    });
  } else {
    window.$message.warning('请先登录');
    myPush('/login');
  }
};

const initData = async () => {
  serverBuy.collectConfig.number = 1;
  serverBuy.collectConfig.months = 1;
};
initData();
</script>

<style lang="scss" scoped>
.rsc {
  font-family: 'han';
  color: #ff8400;
  gap: 0 8px;
  .loader {
    width: 15px;
    aspect-ratio: 1;
    border-radius: 50%;
    animation: l5 1s infinite linear alternate;
    margin: 0px 8px;
  }
  @keyframes l5 {
    0%   { box-shadow: 20px 0 #ff7200, -20px 0 rgba(255,114,0,.13); background: #ff7200; }
    33%  { box-shadow: 20px 0 #ff7200, -20px 0 rgba(255,114,0,.13); background: rgba(255,114,0,.13); }
    66%  { box-shadow: 20px 0 rgba(255,114,0,.13), -20px 0 #ff7200; background: rgba(255,114,0,.13); }
    100% { box-shadow: 20px 0 rgba(255,114,0,.13), -20px 0 #ff7200; background: #ff7200; }
  }
}
</style>
