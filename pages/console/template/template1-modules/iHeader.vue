<template>
  <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
    <!-- 1. 账户信息 -->
    <div class="card-box p-5 flex flex-col">
      <p class="section-title">账户信息</p>
      <div class="flex items-center gap-3 mb-3">
        <el-avatar
          fit="cover"
          :size="52"
          src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png"
          class="flex-shrink-0 shadow-md"
        />
        <div class="flex-1 min-w-0">
          <p class="text-xs text-gray-400 mb-0.5">{{ $t('console_index.welcomeBack') }}</p>
          <div class="flex items-center gap-2">
            <span class="font-bold text-xl text-primary-500 truncate">{{ home.userInfo?.account }}</span>
          </div>
          <div class="flex items-center gap-1 mt-0.5">
            <Icon name="mdi:card-account-details-outline" class="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
            <span class="text-xs text-gray-500">会员ID：{{ home.userInfo?.id }}</span>
          </div>
        </div>
      </div>
      <!-- 认证状态徽标 -->
      <div class="flex items-center gap-2 flex-wrap">
        <el-tooltip
          placement="bottom"
          v-for="(item, index) in iconData"
          :key="index"
          effect="light"
        >
          <template #content>
            <div class="flex items-center gap-2">
              <span :class="item.isSuccess ? 'successx' : 'infox'">{{ item.t }}</span>
              <span
                v-if="!item.isSuccess"
                @click="myPush(item.url)"
                class="text-primary-500 underline cursor-pointer hover:text-primary-600"
              >{{ $t('console_index.clickToBind') }}</span>
            </div>
          </template>
          <div
            class="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border cursor-pointer transition-all"
            :class="item.isSuccess
              ? 'bg-green-50 text-green-600 border-green-200 hover:bg-green-100'
              : 'bg-gray-50 text-gray-400 border-gray-200 hover:bg-gray-100'"
            @click="myPush(item.url)"
          >
            <Icon :name="item.isSuccess ? 'mdi:check-circle' : 'mdi:close-circle'" class="w-3 h-3" />
            <span>{{ item.label }}</span>
          </div>
        </el-tooltip>
      </div>
    </div>

    <!-- 2. 财务概览 -->
    <div class="card-box p-5 flex flex-col">
      <p class="section-title">财务概览</p>
      <div class="grid grid-cols-3 gap-3 mb-4">
        <div>
          <p class="text-xs text-gray-400 mb-0.5">账户余额({{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') || '元' }})</p>
          <p class="text-xl font-bold text-blue-500">
            <count-to :key="balance" :startVal="0" :endVal="balance" :decimals="2" :duration="3000" />
          </p>
        </div>
        <div>
          <p class="text-xs text-gray-400 mb-0.5">代金券</p>
          <p class="text-xl font-bold text-blue-500">{{ couponCount }}<span class="text-sm font-normal text-gray-400 ml-0.5">张</span></p>
        </div>
        <div>
          <p class="text-xs text-gray-400 mb-0.5">积分</p>
          <p class="text-xl font-bold text-blue-500">{{ points }}</p>
        </div>
      </div>
      <el-button type="primary" size="default" @click="myPush('/console/payment')" class="!text-sm !mb-3 !w-auto self-start">
        在线充值
      </el-button>
      <div class="flex items-center gap-4 text-xs text-blue-500">
        <span class="cursor-pointer hover:underline" @click="myPush('/console/money')">账户总览</span>
        <span class="cursor-pointer hover:underline" @click="myPush('/console/order')">订单管理</span>
        <span class="cursor-pointer hover:underline" @click="myPush('/console/payment?tab=record')">充值记录</span>
        <span class="cursor-pointer hover:underline">发票申请</span>
      </div>
    </div>

    <!-- 3. 消费趋势 -->
    <div class="card-box p-5 flex flex-col">
      <p class="section-title">消费趋势</p>
      <div class="grid grid-cols-2 gap-4 mb-4">
        <div class="bg-blue-50 rounded-lg p-3 text-center">
          <p class="text-xs text-gray-400 mb-1">本月充值</p>
          <p class="text-xl font-bold text-blue-500">{{ monthRecharge }}<span class="text-sm font-normal ml-0.5">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') || '元' }}</span></p>
        </div>
        <div class="bg-amber-50 rounded-lg p-3 text-center">
          <p class="text-xs text-gray-400 mb-1">本月消费</p>
          <p class="text-xl font-bold text-amber-500">{{ monthConsume }}<span class="text-sm font-normal ml-0.5">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') || '元' }}</span></p>
        </div>
      </div>
      <div class="flex items-center justify-between text-xs text-gray-500">
        <span>今日消费：<span class="text-gray-700 font-medium">{{ todayConsume }} {{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') || '元' }}</span></span>
        <span>总消费：<span class="text-gray-700 font-medium">{{ totalConsume }} {{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') || '元' }}</span></span>
        <span class="text-orange-500 cursor-pointer hover:underline" @click="myPush('/console/order')">查看消费明细</span>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref, onMounted } from 'vue';
import { CountTo } from 'vue3-count-to';
const { t } = useI18n();
import { homeStore } from '@/store/modules/home';

const home = homeStore();
const { myPush } = useLocaleRouter();

const toNumber = (value: unknown) => {
  const numberValue = Number(value);
  return Number.isFinite(numberValue) ? numberValue : 0;
};

const balanceFromApi = ref<number | null>(null);

async function fetchBalance() {
  const { data: res } = await useApiFetch('/balance/detail');
  if (res?.code === 200 && res?.data != null) {
    balanceFromApi.value = toNumber(res.data.balance);
  }
}

// 余额来自 /balance/detail，其他财务概览字段来自登录用户信息接口。
const balance = computed(() => balanceFromApi.value ?? toNumber(home.userInfo?.balance));
const couponCount = computed(() => toNumber(home.userInfo?.couponCount));
const points = computed(() => toNumber(home.userInfo?.points));
const monthRecharge = computed(() => toNumber(home.userInfo?.currentMonthRechargeAmount));
const monthConsume = computed(() => toNumber(home.userInfo?.currentMonthConsumeAmount));
const todayConsume = computed(() => toNumber(home.userInfo?.todayConsumeAmount));
const totalConsume = computed(() => toNumber(home.userInfo?.totalConsumeAmount));

onMounted(async () => {
  await Promise.all([home.getUserInfo(), fetchBalance()]);
});

// 认证状态徽标
interface IconDataT {
  icon: string;
  label: string;
  t: string;
  isSuccess: boolean;
  url: string;
}
const iconData = computed<IconDataT[]>(() => {
  const verified = home.userInfo?.realNameVerified === '1';
  const hasPhone = !!home.userInfo?.phone;
  const hasEmail = !!home.userInfo?.email;
  return [
    {
      icon: verified ? 'solar:user-check-bold-duotone' : 'solar:user-cross-bold-duotone',
      label: '已实名认证',
      t: verified ? t('console_index.authVerified') : t('console_index.authPending'),
      isSuccess: verified,
      url: '/console/verified',
    },
    {
      icon: hasPhone ? 'solar:phone-calling-rounded-bold-duotone' : 'solar:phone-rounded-bold-duotone',
      label: '已绑定手机',
      t: hasPhone ? t('console_index.mobileLinked') : t('console_index.mobileUnlinked'),
      isSuccess: hasPhone,
      url: '/console/safesetting',
    },
    {
      icon: hasEmail ? 'solar:letter-opened-bold-duotone' : 'solar:letter-unread-bold-duotone',
      label: '已绑定邮箱',
      t: hasEmail ? t('console_index.mailAttached') : t('console_index.mailDetached'),
      isSuccess: hasEmail,
      url: '/console/safesetting',
    },
  ];
});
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
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 12px;
}
</style>
<style>
.successx { color: #67c23a; font-weight: 500; }
.infox { color: #909399; }
</style>
