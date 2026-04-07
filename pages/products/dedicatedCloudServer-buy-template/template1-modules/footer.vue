<template>
  <section class="purchase-bar hidden md:block bg-white rounded-xl shadow-lg border border-[#e2e8f0]">
    <div v-if="compact" class="px-5 py-5">
      <div class="flex items-center justify-between gap-3">
        <div class="flex items-center gap-2">
          <div class="w-1 h-4 bg-[#0066ff] rounded"></div>
          <span class="text-sm font-medium text-[#1e293b]">当前配置</span>
        </div>
        <button
          class="config-toggle inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#e2e8f0] hover:bg-gray-50 transition-colors"
          @click="configExpanded = !configExpanded"
        >
          <Icon
            :name="configExpanded ? 'mdi:chevron-up' : 'mdi:chevron-down'"
            class="w-4 h-4 text-[#64748b] transition-transform"
          />
          <span class="text-xs text-[#64748b] whitespace-nowrap">当前配置</span>
        </button>
      </div>

      <transition name="fade-slide">
        <div v-if="configExpanded" class="config-content mt-4 border-t border-[#f1f5f9] pt-4">
          <div class="grid grid-cols-2 gap-x-4 gap-y-3">
            <div v-for="(item, index) in serverInfo" :key="index" class="min-w-0">
              <div class="text-xs text-[#94a3b8] leading-5">{{ item.label }}</div>
              <div class="mt-0.5 truncate text-sm font-medium text-[#1e293b]">{{ item.value }}</div>
            </div>
          </div>
        </div>
      </transition>

      <div class="mt-4 space-y-4 border-t border-[#f1f5f9] pt-4">
        <CouponSelector
          v-if="token"
          :coupons="independent.couponList"
          :loading="independent.couponLoading"
          :selected-coupon-code="independent.selectedCouponCode"
          :applied-coupon-code="independent.appliedCouponCode"
          @open="handleOpenCoupon"
          @apply="handleApplyCoupon"
          @clear="handleClearCoupon"
          @update:selectedCouponCode="independent.setSelectedCouponCode"
        />

        <div class="rounded-xl bg-[#f8fafc] px-4 py-4">
          <div class="text-xs text-[#64748b]">费用总计</div>
          <div class="mt-2">
            <div class="rsc flex items-center" v-show="independent.isLoading">
              <div class="loader"></div>
            </div>
            <div v-show="!independent.isLoading" class="flex items-end gap-1.5 font-mono">
              <span class="text-3xl font-bold leading-none text-[#ef4444]">
                {{ independent.priceDada?.payPrice?.toFixed?.(2) || '0.00' }}
              </span>
              <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-sm text-[#64748b]">
                {{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}
              </span>
            </div>
            <div v-show="!independent.isLoading" class="mt-2 text-xs text-[#94a3b8]">
              原价：<span class="line-through font-mono">{{ independent.priceDada?.totalPrice?.toFixed?.(2) || '0.00' }}</span>
              <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="ml-1">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
            </div>
          </div>
        </div>

        <el-button
          type="primary"
          size="large"
          class="purchase-btn !h-11 !w-full !rounded-lg !text-base !font-medium shadow shadow-[#0066ff]/20 transition-all hover:-translate-y-0.5 hover:shadow-lg"
          @click="handlePurchase"
        >
          立即购买
        </el-button>
      </div>
    </div>

    <div v-else class="purchase-info px-6">
      <transition name="fade-slide">
        <div v-if="configExpanded" class="config-content py-4 border-b border-[#e2e8f0]">
          <div class="flex items-center gap-2 mb-3">
            <div class="w-1 h-4 bg-[#0066ff] rounded"></div>
            <span class="text-sm font-medium text-[#1e293b]">当前配置</span>
          </div>
          <div class="grid grid-cols-4 gap-x-8 gap-y-3">
            <div v-for="(item, index) in serverInfo" :key="index" class="flex items-center gap-2">
              <span class="text-sm text-[#64748b] whitespace-nowrap">{{ item.label }}:</span>
              <span class="text-sm text-[#1e293b] font-medium">
                {{ item.value || '--' }}
              </span>
            </div>
          </div>
        </div>
      </transition>

      <div class="py-3 space-y-3">
        <CouponSelector
          v-if="token"
          :coupons="independent.couponList"
          :loading="independent.couponLoading"
          :selected-coupon-code="independent.selectedCouponCode"
          :applied-coupon-code="independent.appliedCouponCode"
          @open="handleOpenCoupon"
          @apply="handleApplyCoupon"
          @clear="handleClearCoupon"
          @update:selectedCouponCode="independent.setSelectedCouponCode"
        />

        <div class="flex items-center gap-6">
          <div class="price-info">
            <div class="flex items-baseline gap-3">
              <span class="text-sm text-[#64748b]">总计</span>
              <div class="rsc flex items-center" v-show="independent.isLoading">
                <div class="loader"></div>
              </div>
              <span v-show="!independent.isLoading" class="text-2xl font-semibold text-[#ef4444] font-mono">
                {{ independent.priceDada?.payPrice?.toFixed?.(2) || '0.00' }}
              </span>
              <span v-show="!independent.isLoading" v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-sm text-[#64748b]">
                {{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}
              </span>
              <span v-show="!independent.isLoading" class="text-xs text-[#94a3b8] ml-2">
                原价：<span class="line-through font-mono">{{ independent.priceDada?.totalPrice?.toFixed?.(2) || '0.00' }}</span>
                <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="ml-1">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
              </span>
            </div>
          </div>

          <div class="flex-1" />

          <div class="flex items-center gap-3">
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
    </div>
  </section>

  <div
    class="block md:hidden bg-white rounded-xl shadow-lg border border-[#e2e8f0] px-4 py-3"
  >
    <div class="mobile-purchase-info flex flex-col gap-4">
      <!-- 当前配置（可折叠，默认展开）：左侧蓝色竖条 + 标题，与参考图一致 -->
      <div class="flex items-center justify-between" @click="toggleMobileInfo">
        <div class="flex items-center gap-2">
          <div class="w-1 h-4 bg-[#0066ff] rounded flex-shrink-0" />
          <span class="text-sm font-medium text-[#1e293b]">当前配置</span>
        </div>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="w-5 h-5 text-[#64748b] transition-transform"
          :class="{ 'rotate-180': mobileInfoExpanded }"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
        </svg>
      </div>

      <!-- 展开的当前配置：横向多列排版 -->
      <transition name="fade">
        <div v-if="mobileInfoExpanded" class="grid grid-cols-2 gap-x-4 gap-y-3">
          <div v-for="(item, index) in serverInfo" :key="index" class="flex items-center gap-2 min-w-0 text-sm">
            <span class="text-[#64748b] whitespace-nowrap shrink-0">{{ item.label }}:</span>
            <span class="text-[#1e293b] font-medium truncate">
              {{ item.value || '--' }}
            </span>
          </div>
        </div>
      </transition>

      <CouponSelector
        v-if="token"
        :coupons="independent.couponList"
        :loading="independent.couponLoading"
        :selected-coupon-code="independent.selectedCouponCode"
        :applied-coupon-code="independent.appliedCouponCode"
        @open="handleOpenCoupon"
        @apply="handleApplyCoupon"
        @clear="handleClearCoupon"
        @update:selectedCouponCode="independent.setSelectedCouponCode"
      />

      <!-- 价格与按钮 -->
      <div class="flex items-center justify-between">
        <div class="flex flex-col gap-2">
          <div class="rsc flex items-center flex-center" v-show="independent.isLoading">
            <div class="loader"></div>
          </div>
          <div
            v-show="!independent.isLoading"
            class="text-lg flex items-baseline flex-nowrap font-mono"
          >
            <span class="price-label text-sm text-[#64748b] whitespace-nowrap mr-1">总计:</span>
            <span class="font-semibold text-[#ef4444] whitespace-nowrap">{{
              independent.priceDada?.payPrice.toFixed(2) || 0.0
            }}</span>
            <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-sm text-[#94a3b8] ml-1 whitespace-nowrap">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
          </div>

          <span class="text-xs text-[#94a3b8] line-through font-mono flex items-baseline whitespace-nowrap">
            原价：<span class="whitespace-nowrap">{{ independent.priceDada?.totalPrice.toFixed(2) }}</span><span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="ml-1 whitespace-nowrap">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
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
import { ref, computed } from 'vue';
import { independentStore } from '@/store/modules/independent/index';
import { serverBuyStore } from '@/store/modules/server-buy/index';
import CouponSelector from '@/components/CouponSelector.vue';

defineProps({
  compact: {
    type: Boolean,
    default: false,
  },
});

const serverBuy = serverBuyStore();
const token = useCookie('token');
const { myPush } = useLocaleRouter();
const independent = independentStore();

// 配置折叠状态（默认展开）
const configExpanded = ref(true);
const durationText = computed(() => {
  const m = independent.months;
  return m >= 12 ? `${Math.floor(m / 12)}年` : `${m}个月`;
});
const serverInfo = ref([
  { label: '地域', value: '华东-上海可用区A' },
  { label: '线路', value: 'BGP' },
  { label: '规格名称', value: 'BGP' },
  { label: '公网带宽', value: '2个' },
  { label: '防御峰值', value: '2G' },
  { label: 'IP数量', value: '0' },
  { label: '购买数量', value: '' },
  { label: '购买时长', value: '' },
  { label: '操作系统', value: '暂无数据' },
]);
watch(
  () => independent.userSelectData2,
  () => {
    serverInfo.value[0].value = independent.userSelectData2.region as any;
    serverInfo.value[1].value = independent.userSelectData2.line as any;
    serverInfo.value[2].value = independent.userSelectData2.machine as any;
    serverInfo.value[3].value = independent.userSelectData2.bandwidth as any;
    serverInfo.value[4].value = independent.userSelectData2.defense as any;
    serverInfo.value[5].value = independent.userSelectData2.ipQuantity as any;
    serverInfo.value[6].value = `${independent.number}台`;
    serverInfo.value[7].value = durationText.value;
  },
  { immediate: true, deep: true }
);
watch(
  () => [independent.number, independent.months],
  () => {
    serverInfo.value[6].value = `${independent.number}台`;
    serverInfo.value[7].value = durationText.value;
  },
  { immediate: true }
);
// 监听操作系统变化，更新显示
watch(
  () => [independent.osTypes, independent.osVersions],
  () => {
    const osVersionName = independent.osVersions.find((item: any) => item.active === true)?.name || '暂无数据';
    serverInfo.value[8].value = osVersionName;
  },
  { immediate: true, deep: true }
);

const handlePurchase = () => {
  if (token.value) {
    window.$messagebox.confirm('确定创建该订单', '提示', {
      confirmButtonText: '确认创建',
      cancelButtonText: '取消',
      type: 'warning',
      callback: (action: any) => {
        if (action === 'confirm') {
          console.log(serverBuy.collectConfig.loginPassword, serverBuy.collectConfig.loginPassword2, '8888888888888');
          if (serverBuy.collectConfig.loginPassword !== '' && serverBuy.collectConfig.loginPassword2 !== '') {
            independent.createOrderD();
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

// 移动端折叠控制
const mobileInfoExpanded = ref(true);
const toggleMobileInfo = () => {
  mobileInfoExpanded.value = !mobileInfoExpanded.value;
};

const handleOpenCoupon = async () => {
  await independent.fetchAvailableCoupons();
};

const handleApplyCoupon = async () => {
  const applied = await independent.applyCoupon();
  if (applied) {
    window.$message.success('优惠券已应用，正在重新计价');
  }
};

const handleClearCoupon = () => {
  independent.clearCoupon();
};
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
  transition: all 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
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
