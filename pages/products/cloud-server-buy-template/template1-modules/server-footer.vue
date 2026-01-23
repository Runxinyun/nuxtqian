<template>
  <section
    class="purchase-bar hidden md:block sticky bottom-0 bg-white/90 backdrop-blur-md border-t border-[#e2e8f0]/80 z-[100]"
  >
    <div class="purchase-info max-w-7xl mx-auto px-6 py-4 flex flex-col lg:flex-row items-center justify-between gap-6">
      <!-- 服务器信息 -->
      <div class="info-group flex flex-wrap gap-5">
        <div v-for="(item, index) in serverInfo" :key="index" class="info-item flex flex-col gap-1">
          <span class="info-label text-xs text-[#64748b]">{{ item.label }}</span>
          <span class="info-value text-xs text-[#1e293b] font-medium">{{ item.value }}</span>
        </div>
      </div>

      <!-- 购买选项 -->
      <div class="purchase-options flex flex-col sm:flex-row gap-6 w-full lg:w-auto">
        <!-- 数量选择 -->
        <div class="quantity-select flex items-center gap-3">
          <span class="option-label text-[#64748b] text-[13px]">购买数量</span>
          <div class="number-input flex items-center gap-2">
            <el-input-number
              class="max-w-[130px]"
              v-model="serverBuy.collectConfig.number"
              :min="1"
              :max="serverBuy.lineDetail?.maxOpenNum"
            >
              <template #suffix>
                <span>台</span>
              </template>
            </el-input-number>
          </div>
        </div>

        <!-- 时长选择 -->
        <div class="duration-select flex items-center gap-3">
          <span class="option-label text-[#64748b] text-[13px] whitespace-nowrap"> 购买时长 </span>
          <el-select
            v-model="serverBuy.collectConfig.months"
            class="duration-input min-w-[100px] max-w-[110px]"
            placeholder="请选择时长"
          >
            <el-option
              v-for="option in durationOptions"
              :key="option.value"
              :label="option.label"
              :value="option.value"
            />
          </el-select>
        </div>
      </div>

      <!-- 价格和操作 -->
      <div class="price-action flex items-center gap-6 w-full lg:w-auto justify-between lg:justify-end">
        <!-- 价格信息 -->
        <div class="price-info text-right">
          <div class="total-price flex items-baseline gap-2">
            <span class="price-label text-sm text-[#64748b] whitespace-nowrap" v-show="!serverBuy.isLoading">总计</span>

            <div class="rsc flex items-center flex-center" v-show="serverBuy.isLoading">
              <span class="text-[15px] text-nowrap">计算中</span>
              <div class="loader !max-w-[20px]"></div>
            </div>
            <span v-show="!serverBuy.isLoading" class="text-lg font-mono">
              <span class="font-semibold text-[#ef4444]">{{ serverBuy.priceData?.payPrice || 0.0 }}</span>
              <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-sm text-[#94a3b8] ml-1 whitespace-nowrap inline-block">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
            </span>
          </div>
          <div class="original-price text-xs text-[#94a3b8] line-through font-mono">
            原价：{{ serverBuy.priceData?.totalPrice || 0.0 }}<span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="ml-1 whitespace-nowrap inline-block">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
          </div>
        </div>
        <!-- 购买按钮 -->
        <el-button
          type="primary"
          size="large"
          class="purchase-btn px-8 py-3 rounded-lg text-base text-white font-medium hover:-translate-y-0.5 hover:shadow-lg transition-all shadow shadow-[#0066ff]/20"
          @click="handlePurchase"
        >
          立即购买
        </el-button>
      </div>
    </div>
  </section>
  <!-- 移动端结构 (md以下) -->
  <div
    class="block md:hidden sticky bottom-0 bg-white/90 backdrop-blur-md border-t border-[#e2e8f0]/80 z-[100] px-4 py-3"
  >
    <div class="mobile-purchase-info flex flex-col gap-4">
      <!-- 顶部折叠信息 -->
      <div class="flex items-center justify-between" @click="toggleMobileInfo">
        <div class="flex items-center gap-2">
          <span class="text-sm text-[#1e293b] font-medium">{{ serverInfo[0].value }}</span>
          <span class="text-xs text-[#64748b]">({{ quantity }}台/{{ duration }}个月)</span>
        </div>
        <Icon
          :name="mobileInfoExpanded ? 'mdi:chevron-down' : 'mdi:chevron-up'"
          class="w-5 h-5 text-[#64748b] cursor-pointer"
        />
      </div>

      <!-- 展开的服务器信息和选择区域 -->
      <transition name="fade">
        <div v-if="mobileInfoExpanded" class="flex flex-col gap-4">
          <!-- 服务器信息 -->
          <div class="grid grid-cols-1 gap-2">
            <div v-for="(item, index) in serverInfo" :key="index" class="flex justify-between items-center">
              <span class="text-sm text-[#64748b]">{{ item.label }}</span>
              <span class="text-sm text-[#1e293b] font-medium">{{ item.value }}</span>
            </div>
          </div>

          <!-- 数量和时长选择 -->
          <div class="flex flex-col gap-3">
            <div class="flex items-center justify-between">
              <span class="text-sm text-[#64748b]">购买数量</span>
              <div class="flex items-center gap-2">
                <el-input-number v-model="serverBuy.collectConfig.number" :min="1" :max="10">
                  <template #suffix>
                    <span>台</span>
                  </template>
                </el-input-number>
              </div>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-sm text-[#64748b]">购买时长</span>
              <el-select
                v-model="serverBuy.collectConfig.months"
                class="min-w-[100px]"
                placeholder="请选择时长"
                size="small"
              >
                <el-option
                  v-for="option in durationOptions"
                  :key="option.value"
                  :label="option.label"
                  :value="option.value"
                />
              </el-select>
            </div>
          </div>
        </div>
      </transition>

      <!-- 价格和购买按钮 -->
      <div class="flex items-center justify-between">
        <div class="flex flex-col">
          <div class="flex items-baseline gap-1">
            <span class="text-sm text-[#64748b]">总计</span>

            <div class="rsc flex items-center flex-center" v-show="serverBuy.isLoading">
              费用计算中
              <div class="loader"></div>
            </div>
            <span v-show="!serverBuy.isLoading" class="text-lg font-mono">
              <span class="font-semibold text-[#ef4444]">{{ serverBuy.priceData?.payPrice || 0.0 }}</span>
              <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-sm text-[#94a3b8] ml-1 whitespace-nowrap inline-block">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
            </span>
          </div>
          <span class="text-xs text-[#94a3b8] line-through font-mono">
            原价：{{ serverBuy.priceData?.totalPrice || 0.0 }}<span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="ml-1 whitespace-nowrap inline-block">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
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
// 购买信息数据
const serverInfo = computed(() => {
  return [
    { label: '地域', value: serverBuy.userServerConf.region || '--' },
    { label: '可用区', value: serverBuy.userServerConf.available || '--' },
    { label: '线路', value: serverBuy.collectConfig.lineName || '--' },
    { label: '系统盘', value: `${serverBuy.collectConfig.systemDiskSize || 0}G` },
    { label: '数据盘', value: `${serverBuy.collectConfig.dataDiskFreeSize || 0}G` },
    { label: '防御', value: `${serverBuy.defenses.find((item: any) => item.active === true)?.v || 0}G` },

    {
      label: '配置',
      value: `${serverBuy.userServerConf.cpu}核${serverBuy.userServerConf.ram}GB |  ${serverBuy.collectConfig.bandwidth}Mbps带宽`,
    },
    {
      label: '系统',
      value: `${serverBuy.osTypes.find((item: any) => item.active === true)?.name || '暂无数据'}-${
        serverBuy.osVersions.find((item: any) => item.active === true)?.name || '暂无数据'
      }`,
    },
  ];
});

// 价格计算
const unitPrice = 99; // 单价（示例）
const totalPrice = computed(() => `¥${(quantity.value * duration.value * unitPrice).toFixed(2)}`);
const quantity = ref(1); // 默认数量 1
const duration = ref(1); // 默认时长 1个月
const durationOptions = computed(() => {
  if (serverBuy.lineDetail) {
    return serverBuy.lineDetail.purchaseDurations.map((item: any) => ({
      label: `${item}个月`,
      value: item,
    }));
  }
});

const handlePurchase = () => {
  console.log(`购买: 数量=${quantity.value}, 时长=${duration.value}个月, 总价=${totalPrice.value}`);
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
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

:deep(.el-select) {
  max-width: 120px !important;
}
.rsc {
  font-family: 'han';
  color: #ff8400;
  gap: 0 20px;
  /* HTML: <div class="loader"></div> */
  .loader {
    width: 15px;
    aspect-ratio: 1;
    border-radius: 50%;
    animation: l5 1s infinite linear alternate;
    margin: 0px 20px 0 10px;
  }

  @keyframes l5 {
    0% {
      box-shadow: 20px 0 #ff7200, -20px 0 rgba(255, 114, 0, 0.13); /* 使用 rgba 来表示透明度 */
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
