<template>
  <!-- 桌面端购买栏 -->
  <section
    class="purchase-bar hidden md:block sticky bottom-0 bg-white backdrop-blur-md border-t border-[#e2e8f0]/80 z-[9999999]"
  >
    <div class="purchase-info max-w-7xl mx-auto px-6 py-4 flex flex-col lg:flex-row items-center justify-between gap-6">
      <!-- 服务器信息展示 -->
      <div class="info-group flex flex-wrap gap-x-6 gap-y-2 w-full">
        <div v-for="(item, index) in serverInfo" :key="index" class="info-item flex items-center gap-2">
          <span class="info-label text-xs text-[#64748b] whitespace-nowrap">{{ item.label }}:</span>
          <span class="info-value text-xs text-[#1e293b] font-medium">
            <span v-if="item.label === '操作系统'">{{
              `${independent.osTypes.find((item: any) => item.active === true)?.name || '暂无数据'}-${
                independent.osVersions.find((item: any) => item.active === true)?.name || '暂无数据'
              }`
            }}</span>
            <span v-else>{{ item.value || '--' }}</span>
          </span>
        </div>
      </div>

      <!-- 购买选项 -->
      <div class="purchase-options flex flex-col sm:flex-row gap-6 w-full lg:w-auto">
        <div class="quantity-select flex items-center gap-3">
          <span class="option-label text-sm text-[#64748b] whitespace-nowrap">购买数量</span>
          <el-input-number v-model="independent.number" :min="1" :max="10">
            <template #suffix>
              <span>台</span>
            </template>
          </el-input-number>
        </div>

        <div class="duration-select flex items-center gap-3">
          <span class="option-label text-sm text-[#64748b] whitespace-nowrap">购买时长</span>
          <el-select v-model="independent.months" class="duration-input min-w-[100px]" placeholder="请选择时长">
            <el-option
              v-for="option in durationOptions"
              :key="option.value"
              :label="option.label"
              :value="option.value"
            />
          </el-select>
        </div>
      </div>

      <!-- 价格与操作 -->
      <div class="price-action flex items-center gap-6 w-full lg:w-auto justify-between lg:justify-end">
        <div class="price-info text-right flex flex-col gap-2">
          <div class="total-price flex items-baseline gap-2">
            <div class="rsc flex items-center flex-center" v-show="independent.isLoading">
              <div class="loader"></div>
            </div>
            <div
              v-show="!independent.isLoading"
              class="text-lg flex items-center flex-nowrap font-mono"
            >
              <span class="price-label text-sm text-[#64748b] whitespace-nowrap mr-1">总计:</span>
              <span class="font-semibold text-[#ef4444]">{{
                independent.priceDada?.payPrice.toFixed(2) || 0.0
              }}</span>
              <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-sm text-[#94a3b8] ml-1 whitespace-nowrap inline-block">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
            </div>

            <!-- <span class="price-value text-2xl font-semibold text-[#ef4444]">¥{{ totalPrice }}</span> -->
          </div>
          <div class="original-price text-xs text-[#94a3b8] line-through flex items-center whitespace-nowrap font-mono">
            原价：{{ independent.priceDada?.totalPrice.toFixed(2) }}<span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="ml-1 whitespace-nowrap inline-block">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
          </div>
        </div>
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

  <!-- 移动端购买栏 -->
  <div
    class="block md:hidden sticky bottom-0 bg-white/90 backdrop-blur-md border-t border-[#e2e8f0]/80 z-[100] px-4 py-3"
  >
    <div class="mobile-purchase-info flex flex-col gap-4">
      <!-- 基础信息折叠展示 -->
      <div class="flex items-center justify-between" @click="toggleMobileInfo">
        <div class="flex flex-col text-sm text-[#1e293b] font-medium">
          <span>{{ serverInfo[0].value }}</span>
          <span class="text-xs text-[#64748b]">{{ independent.number }} 台 / {{ independent.months }} 个月</span>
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

      <!-- 展开的服务器详情 -->
      <transition name="fade">
        <div v-if="mobileInfoExpanded" class="grid grid-cols-1 gap-y-2">
          <div v-for="(item, index) in serverInfo" :key="index" class="flex justify-between items-center text-sm">
            <span class="text-[#64748b]">{{ item.label }}</span>
            <span class="text-[#1e293b] font-medium">
              <span v-if="item.label === '操作系统'">{{
                `${independent.osTypes.find((item: any) => item.active === true)?.name || '暂无数据'}-${
                  independent.osVersions.find((item: any) => item.active === true)?.name || '暂无数据'
                }`
              }}</span>

              <span v-else>{{ item.value }}</span>
            </span>
          </div>
        </div>
      </transition>

      <!-- 数量与时长 -->
      <div class="flex flex-col gap-3">
        <div class="flex items-center justify-between">
          <span class="text-sm text-[#64748b]">购买数量</span>
          <el-input-number v-model="independent.number" :min="1" :max="10" size="small" />
        </div>
        <div class="flex items-center justify-between">
          <span class="text-sm text-[#64748b]">购买时长</span>
          <el-select v-model="independent.months" placeholder="请选择时长" size="small" class="min-w-[100px]">
            <el-option
              v-for="option in durationOptions"
              :key="option.value"
              :label="option.label"
              :value="option.value"
            />
          </el-select>
        </div>
      </div>

      <!-- 价格与按钮 -->
      <div class="flex items-center justify-between">
        <div class="flex flex-col gap-2">
          <div class="rsc flex items-center flex-center" v-show="independent.isLoading">
            <div class="loader"></div>
          </div>
          <div
            v-show="!independent.isLoading"
            class="text-lg flex items-center flex-nowrap font-mono"
          >
            <span class="price-label text-sm text-[#64748b] whitespace-nowrap mr-1">总计:</span>
            <span class="font-semibold text-[#ef4444]">{{
              independent.priceDada?.payPrice.toFixed(2) || 0.0
            }}</span>
            <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-sm text-[#94a3b8] ml-1 whitespace-nowrap inline-block">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
          </div>

          <span class="text-xs text-[#94a3b8] line-through font-mono">
            原价：{{ independent.priceDada?.totalPrice.toFixed(2) }}<span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="ml-1 whitespace-nowrap inline-block">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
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
import { useRouter, useRoute } from 'vue-router';
import { serverBuyStore } from '@/store/modules/server-buy/index';

const serverBuy = serverBuyStore();
const token = useCookie('token');
const { myPush } = useLocaleRouter();
const router = useRouter();
const route = useRoute();
const independent = independentStore();
// 静态模拟服务器信息数据
const serverInfo = ref([
  { label: '地域', value: '华东-上海可用区A' },
  { label: '线路', value: 'BGP' },
  { label: '规格名称', value: 'BGP' },
  { label: '公网带宽', value: '2个' },
  { label: '防御峰值', value: '2G' },
  { label: 'IP数量', value: '0' },
  { label: '操作系统', value: '--' },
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
    // serverInfo.value[6].value = `${independent.osTypes.find((item: any) => item.active === true)?.name || '暂无数据'}-${
    //   independent.osVersions.find((item: any) => item.active === true)?.name || '暂无数据'
    // }`;

    // console.log(independent.userSelectData2.os(), 'MMMMMMM');
  },
  {
    immediate: true,
    deep: true,
  }
);

const durationOptions = ref([
  { label: '1个月', value: 1 },
  { label: '3个月', value: 3 },
  { label: '6个月', value: 6 },
  { label: '12个月', value: 12 },
]);

// 购买
const handlePurchase = () => {
  // 这里可以添加实际的购买逻辑
  // router.push({ name: 'orderdetail' })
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
            independent.createOrderD();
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

// 移动端折叠控制
const mobileInfoExpanded = ref(false);
const toggleMobileInfo = () => {
  mobileInfoExpanded.value = !mobileInfoExpanded.value;
};
</script>

<style lang="scss" scoped>
.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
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
    margin: 0px 20px 0 20px;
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
