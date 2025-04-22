<template>
  <div>
    <!-- 提示信息 -->
    <div class="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-8 border border-gray-100">
      <h2 class="text-xl text-gray-800 flex items-center mb-4">
        <Icon name="mdi:alert-circle-outline"
          class="w-8 h-8 mr-3 text-yellow-500 drop-shadow-md" />
        <span class="relative"> {{ $t('livePay.recharge_notice') }} </span>
      </h2>
      <ul class="space-y-3 text-gray-700 text-sm md:text-base">
        <li v-for="(tip, index) in tips"
          :key="index"
          class="flex items-start">
          <Icon name="mdi:check-circle-outline"
            class="w-5 h-5 mr-2 text-green-500 flex-shrink-0" />
          <span>{{ tip }}</span>
        </li>
      </ul>
    </div>

    <!-- 充值中心内容 -->
    <div class="bg-white rounded-xl p-6 border border-gray-100">
      <!-- 账户余额 -->
      <div>
        <h3 class="text-gray-800 flex items-center mb-4">
          <Icon name="mdi:wallet-outline"
            class="w-7 h-7 text-gray-700 mr-3 drop-shadow-md" />
          {{ $t('livePay.current_account_balance') }}
        </h3>
        <div class="flex items-center">
          <span class="md:text-3xl font-bold text-gray-800">
            <span class="bg-gradient-to-r from-yellow-500 to-orange-500 text-transparent bg-clip-text">
              {{ balance }}￥
            </span>
          </span>
        </div>
      </div>
      <el-divider class="!my-4" />
      <!-- 充值金额 -->
      <div class="mb-8">
        <h3 class="text-gray-800 flex items-center mb-4">
          <Icon name="mdi:currency-cny"
            class="w-7 h-7 mr-3 text-gray-700 drop-shadow-md" />
          {{ $t('livePay.recharge_amount') }}
        </h3>
        <el-input v-model="rechargeAmount"
          type="number"
          :placeholder="$t('livePay.enter_recharge_amount')"
          :min="1"
          step="1"
          clearable
          class="!w-[100%] md:!w-[40%] min-h-[39px]">
          <template #append>
            <span class="text-gray-600">￥</span>
          </template>
        </el-input>
      </div>
      <el-divider class="!my-4" />

      <!-- 充值方式 -->
      <div class="flex flex-col">
        <h3 class="text-gray-800 flex items-center mb-4">
          <Icon name="mdi:credit-card-outline"
            class="w-7 h-7 mr-3 text-gray-700 drop-shadow-md" />
          {{ $t('livePay.recharge_method') }}
        </h3>
        <el-radio-group v-model="selectedPayment"
          class="!flex items-center !gap-4">
          <el-radio v-for="(method, index) in paymentMethods"
            :key="index"
            :label="method.value"
            class="m-0">
            <div
              class="flex items-center !min-w-fit !max-w-[180px] p-3 bg-gradient-to-r from-gray-50 to-white rounded-lg border border-gray-200 hover:border-indigo-400 hover:bg-indigo-50 transition-all duration-200 cursor-pointer group">
              <Icon :name="method.icon"
                class="w-10 h-10 mr-4 transform group-hover:scale-110 transition-transform duration-200 drop-shadow-sm"
                :class="method.iconColor" />
              <span
                class="text-gray-800 text-lg group-hover:text-indigo-600 transition-colors duration-200 flex items-center">
                {{ method.label }}
              </span>
            </div>
          </el-radio>
        </el-radio-group>
      </div>

      <!-- 立即充值 -->
      <div class="flex mt-[50px]">
        <el-button type="primary"
          round
          :disabled="Number(rechargeAmount) < 1"
          @click="handleRecharge"
          class="!py-3 !min-h-[50px] !px-8 !text-lg !flex !items-center !bg-gradient-to-r !from-[#23B266] !to-[#1E8E53] hover:!from-[#1E9E5A] hover:!to-[#177A43] !shadow-md hover:!shadow-lg !transition-all !duration-200">
          <Icon name="mdi:rocket-launch"
            class="w-6 h-6 mr-2 animate-bounce text-white" />
          <span class="flex items-center"> {{ $t('livePay.recharge_now') }} </span>
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { rechargeStore } from '@/store/modules/recharge/index';
const { t } = useI18n()
const recharge = rechargeStore();
// 提示信息
const tips = computed(() => {
  return [
    t('livePay.recharge_minimum_notice'),
    t('livePay.payment_process_notice'),
    t('livePay.recharge_issue_notice'),
  ];
})

// 模拟账户余额
const balance = ref(50.0);
onMounted(async () => {
  const { data: res } = await useApiFetch('/detail');
  if (res.code === 200) {
    balance.value = res.data.balance;
  }
});
// 充值金额和支付方式
const rechargeAmount = ref(0);
const selectedPayment = ref(2);
const paymentMethods = computed(() => {
  return [
    { value: 2, label: t('livePay.alipay_payment'), icon: 'simple-icons:alipay', iconColor: 'text-blue-600' },
    { value: 1, label: t('livePay.wechat_payment'), icon: 'mdi:wechat', iconColor: 'text-green-500' },
  ]
})

// 充值操作
const handleRecharge = () => {
  // 重置表单
  // rechargeAmount.value = '';

  window.$messagebox({
    title: t('livePay.prompt'),
    message: `${t('livePay.confirm_payment')}${rechargeAmount.value}￥`,
    confirmButtonText: '确认',
    cancelButtonText: '取消',
    showCancelButton: true,
    beforeClose: async (action, instance, done) => {
      if (action === 'confirm') {
        //  异步
        instance.confirmButtonLoading = true;
        instance.confirmButtonText = 'Loading...';

        const { isIOS, isPC, isMobile, isWeChatOfficial, isMiniProgram, isApp } = useEnvironment('YourAppName');
        console.log(isIOS.value, isPC.value, isMobile.value, isWeChatOfficial.value, isMiniProgram.value, isApp.value);
        let platform = '';
        if (isPC.value) {
          // pc
          platform = 'PC';
        } else if (isMobile.value) {
          // 手机浏览器展示内容
          platform = 'H5';
        } else if (isWeChatOfficial.value) {
          // 微信公众号展示内容
          platform = 'OA';
        } else if (isMiniProgram.value) {
          // 小程序展示内容
          platform = 'MP';
        } else if (isApp.value) {
          // APP展示内容
          platform = 'APP';
        }

        const rs = await recharge.rechargeH({
          amount: rechargeAmount.value,
          payType: selectedPayment.value,
          platform,
        });
        console.log(rs, 'rs');
        instance.confirmButtonLoading = false;

        // recharge.payRecordH({
        //   current: recharge.pagenation.pageNum,
        //   size: recharge.pagenation.size,
        //   ...(recharge.pagenation.str ? { searchKey: recharge.pagenation.str } : {}),
        // });

        if (rs) {
          done();
        }
      } else {
        done();
      }
    },
  });
};
</script>

<style scoped>
/* 自定义输入框样式 */
.el-input {
  --el-input-border-radius: 8px;
  --el-input-focus-border-color: #6366f1;
}

:deep(.el-radio) {
  height: 100% !important;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .el-input {
    width: 100% !important;
  }
}

:deep(.el-radio__inner) {
  height: 20px !important;
  width: 20px !important;
}
</style>
