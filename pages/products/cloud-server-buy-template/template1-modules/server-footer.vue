<template>
  <section
    class="purchase-bar hidden md:block sticky bottom-0 bg-white border-t border-[#e2e8f0] z-[100] shadow-[0_-4px_12px_rgba(0,0,0,0.06)]"
  >
    <div class="purchase-info max-w-7xl mx-auto px-6">
      <!-- 顶部：展开的配置信息 -->
      <transition name="fade-slide">
        <div v-if="configExpanded" class="config-content py-4 border-b border-[#e2e8f0]">
          <div class="flex items-center gap-2 mb-3">
            <div class="w-1 h-4 bg-[#0066ff] rounded"></div>
            <span class="text-sm font-medium text-[#1e293b]">当前配置</span>
          </div>
          <div class="grid grid-cols-4 gap-x-8 gap-y-3">
            <div v-for="(item, index) in serverInfo" :key="index" class="flex items-center gap-2">
              <span class="text-sm text-[#64748b] whitespace-nowrap">{{ item.label }}:</span>
              <span class="text-sm text-[#1e293b] font-medium">{{ item.value }}</span>
            </div>
          </div>
        </div>
      </transition>

      <!-- 底部：价格 + 购买选项 + 当前配置按钮 + 购买按钮 -->
      <div class="flex items-center gap-6 py-3">
        <!-- 左侧：价格信息 -->
        <div class="price-info">
          <div class="flex items-baseline gap-3">
            <span class="text-sm text-[#64748b]">总计</span>
            <div class="rsc flex items-center" v-show="serverBuy.isLoading">
              <span class="text-sm">计算中</span>
              <div class="loader !max-w-[16px]"></div>
            </div>
            <span v-show="!serverBuy.isLoading" class="text-2xl font-semibold text-[#ef4444] font-mono">
              {{ serverBuy.priceData?.payPrice || 0.0 }}
            </span>
            <span v-show="!serverBuy.isLoading" v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-sm text-[#64748b]">
              {{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}
            </span>
            <span v-show="!serverBuy.isLoading" class="text-xs text-[#94a3b8] ml-2">
              原价：<span class="line-through font-mono">{{ serverBuy.priceData?.totalPrice || 0.0 }}</span>
              <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="ml-1">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
            </span>
          </div>
        </div>

        <!-- 中间：占位（购买数量/时长已移至登录方式下方） -->
        <div class="purchase-options flex-1" />

        <!-- 右侧：当前配置按钮 + 购买按钮 -->
        <div class="flex items-center gap-3">
          <!-- 当前配置按钮 -->
          <button
            class="config-toggle flex items-center gap-2 px-4 py-3 rounded-lg border border-[#e2e8f0] hover:bg-gray-50 transition-colors"
            @click="configExpanded = !configExpanded"
          >
            <Icon
              :name="configExpanded ? 'mdi:chevron-up' : 'mdi:chevron-down'"
              class="w-4 h-4 text-[#64748b] transition-transform"
            />
            <span class="text-sm text-[#64748b] whitespace-nowrap">当前配置</span>
          </button>

          <!-- 购买按钮 -->
          <el-button
            type="primary"
            size="large"
            class="purchase-btn px-10 py-3 rounded-lg text-base font-medium hover:-translate-y-0.5 hover:shadow-lg transition-all shadow shadow-[#0066ff]/20"
            @click="handlePurchase"
          >
            立即购买
          </el-button>
        </div>
      </div>
    </div>
  </section>
  <!-- 移动端结构 (md以下) -->
  <div
    class="block md:hidden sticky bottom-0 bg-white border-t border-[#e2e8f0] z-[100] px-4 py-3 shadow-[0_-4px_12px_rgba(0,0,0,0.06)]"
  >
    <div class="mobile-purchase-info flex flex-col gap-4">
      <!-- 顶部折叠信息 -->
      <div class="flex items-center justify-between" @click="toggleMobileInfo">
        <div class="flex items-center gap-2">
          <span class="text-sm text-[#1e293b] font-medium">{{ serverInfo[0].value }}</span>
          <span class="text-xs text-[#64748b]">({{ serverBuy.collectConfig.number }}台/{{ serverBuy.collectConfig.months }}个月)</span>
        </div>
        <Icon
          :name="mobileInfoExpanded ? 'mdi:chevron-down' : 'mdi:chevron-up'"
          class="w-5 h-5 text-[#64748b] cursor-pointer"
        />
      </div>

      <!-- 展开的服务器信息（购买数量/时长已移至登录方式下方，此处仅展示当前配置） -->
      <transition name="fade">
        <div v-if="mobileInfoExpanded" class="flex flex-col gap-4">
          <div class="grid grid-cols-1 gap-2">
            <div v-for="(item, index) in serverInfo" :key="index" class="flex justify-between items-center">
              <span class="text-sm text-[#64748b]">{{ item.label }}</span>
              <span class="text-sm text-[#1e293b] font-medium">{{ item.value }}</span>
            </div>
          </div>
        </div>
      </transition>

      <!-- 价格和购买按钮 -->
      <div class="flex items-center justify-between">
        <div class="flex flex-col">
          <div class="flex items-baseline gap-1 flex-nowrap">
            <span class="text-sm text-[#64748b] whitespace-nowrap">总计</span>

            <div class="rsc flex items-center flex-center" v-show="serverBuy.isLoading">
              费用计算中
              <div class="loader"></div>
            </div>
            <span v-show="!serverBuy.isLoading" class="text-lg font-mono flex items-baseline flex-nowrap">
              <span class="font-semibold text-[#ef4444] whitespace-nowrap">{{ serverBuy.priceData?.payPrice || 0.0 }}</span>
              <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-sm text-[#94a3b8] ml-1 whitespace-nowrap">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
            </span>
          </div>
          <span class="text-xs text-[#94a3b8] line-through font-mono flex items-baseline whitespace-nowrap">
            原价：<span class="whitespace-nowrap">{{ serverBuy.priceData?.totalPrice || 0.0 }}</span><span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="ml-1 whitespace-nowrap">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
          </span>
        </div>
        <el-button
          type="primary"
          size="small"
          class="px-6 py-2 rounded-lg text-sm text-white font-medium hover:-translate-y-0.5 transition-all shadow shadow-[#0066ff]/20"
          @click="handlePurchase"
        >
          立即购买
        </el-button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { serverBuyStore } from '@/store/modules/server-buy/index';

const token = useCookie('token');
const serverBuy = serverBuyStore();
const { myPush } = useLocaleRouter();

// 配置折叠状态（默认展开）
const configExpanded = ref(true);
// 购买信息数据（含购买数量、购买时长，在当前配置中展示）
const serverInfo = computed(() => {
  const months = serverBuy.collectConfig.months;
  const durationText = months >= 12 ? `${Math.floor(months / 12)}年` : `${months}个月`;
  return [
    { label: '地域', value: serverBuy.userServerConf.region || '--' },
    { label: '可用区', value: serverBuy.userServerConf.available || '--' },
    { label: '线路', value: serverBuy.collectConfig.lineName || '--' },
    { label: '系统盘', value: `${serverBuy.collectConfig.systemDiskSize || 0}G` },
    { label: '数据盘', value: `${serverBuy.collectConfig.dataDiskFreeSize || 0}G` },
    {
      label: '配置',
      value: `${serverBuy.userServerConf.cpu}核${serverBuy.userServerConf.ram}GB |  ${serverBuy.collectConfig.bandwidth}Mbps带宽`,
    },
    { label: '防御', value: `${serverBuy.defenses.find((item: any) => item.active === true)?.v || 0}G` },
    { label: '购买数量', value: `${serverBuy.collectConfig.number}台` },
    { label: '购买时长', value: durationText },
    {
      label: '系统',
      value: `${serverBuy.osTypes.find((item: any) => item.active === true)?.name || '暂无数据'}-${
        serverBuy.osVersions.find((item: any) => item.active === true)?.name || '暂无数据'
      }`,
    },
  ];
});

const handlePurchase = () => {
  // 先判断是否登录
  if (token.value) {
    window.$messagebox.confirm('确定创建该订单', '提示', {
      confirmButtonText: '确认创建',
      cancelButtonText: '取消',
      type: 'warning',
      callback: (action: any) => {
        if (action === 'confirm') {
          console.log(serverBuy.collectConfig.loginPassword, serverBuy.collectConfig.loginPassword2, '8888888888888');
          if (serverBuy.collectConfig.loginPassword !== '' && serverBuy.collectConfig.loginPassword2 !== '') {
            serverBuy.createOrderH();
          } else {
            window.$message.warning('自定义密码格式不正确,请检查');
          }
          // this.createOrderH();
        }
      },
    });
  } else {
    window.$message.warning('请先登录');
    myPush('/login');
  }
};

// 移动端特定状态
const mobileInfoExpanded = ref(false);
const toggleMobileInfo = () => {
  mobileInfoExpanded.value = !mobileInfoExpanded.value;
};

// 初始化数据
const initData = async () => {
  serverBuy.collectConfig.number = 1;
  serverBuy.collectConfig.months = 1;
};
initData();
</script>

<style lang="scss" scoped>
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.3s ease;
}

.fade-slide-enter-from,
.fade-slide-leave-to {
  opacity: 0;
  max-height: 0;
  overflow: hidden;
}

.fade-slide-enter-to,
.fade-slide-leave-from {
  opacity: 1;
  max-height: 300px;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

:deep(.el-select) {
  max-width: 140px !important;
  
  .el-input__wrapper {
    border-radius: 8px;
    transition: all 0.3s ease;
    
    &:hover {
      border-color: #0066ff;
      box-shadow: 0 0 0 1px rgba(0, 102, 255, 0.1);
    }
  }
  
  .el-input__inner {
    font-weight: 500;
    color: #1e293b;
  }
}

:deep(.el-input-number) {
  max-width: 130px !important;
}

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
    0% {
      box-shadow: 20px 0 #ff7200, -20px 0 rgba(255, 114, 0, 0.13);
      background: #ff7200;
    }
    33% {
      box-shadow: 20px 0 #ff7200, -20px 0 rgba(255, 114, 0, 0.13);
      background: rgba(255, 114, 0, 0.13);
    }
    66% {
      box-shadow: 20px 0 rgba(255, 114, 0, 0.13), -20px 0 #ff7200;
      background: rgba(255, 114, 0, 0.13);
    }
    100% {
      box-shadow: 20px 0 rgba(255, 114, 0, 0.13), -20px 0 #ff7200;
      background: #ff7200;
    }
  }
}
</style>

<!-- 购买时长下拉：去掉外层方形边框，只保留圆角选项高亮（桌面+手机，提高优先级） -->
<style lang="scss">
.el-popper.is-light.el-select__popper.cloud-server-duration-select-popper,
.cloud-server-duration-select-popper {
  z-index: 2000 !important;
  margin-top: 12px !important;
  overflow: visible !important;
  border: none !important;
  box-shadow: none !important;
}
.cloud-server-duration-select-popper .el-select-dropdown {
  padding-top: 6px !important;
  border-radius: 10px !important;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12), 0 2px 6px rgba(0, 0, 0, 0.04) !important;
}
.cloud-server-duration-select-popper .el-select-dropdown__list {
  padding-top: 4px !important;
}
</style>
