<template>
  <!-- 移动云面临的问题 -->
  <div class="question">
    <h1 class="text-4xl py-6 md:py-24 text-center">{{ translate('mobile.problemTitle') }}</h1>
    <div class="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-12">
      <el-card shadow="hover" v-for="(c, index) in cardData" :key="index">
        <template #header>
          <div class="flex items-center gap-2">
            <Icon style="color: var(--el-color-primary)" class="text-3xl" :name="c.icon" />
            <span class="text-xl" style="color: var(--el-color-primary)">{{ translate(c.title) }}</span>
          </div>
        </template>
        <p class="leading-8" style="color: var(--el-color-info)">
          {{ translate(c.text) }}
        </p>
      </el-card>
    </div>
  </div>

  <!-- 解决方案构架部署 -->
  <div class="question">
    <h1 class="text-4xl py-6 md:py-24 text-center">{{ translate('mobile.deployTitle') }}</h1>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-12">
      <div class="md:col-span-2 flex">
        <img src="@/assets/img/web-deploy.png" alt="" class="w-full" />
      </div>

      <div class="md:col-span-1 flex">
        <el-card shadow="hover" class="flex-1 h-[100%]">
          <template #header>
            <div class="flex items-center gap-2">
              <Icon style="color: var(--el-color-primary)" class="text-3xl" name="mdi:cube-outline" />
              <span class="text-xl" style="color: var(--el-color-primary)">{{ translate('mobile.architectureTitle') }}</span>
            </div>
          </template>
          <p class="leading-8" style="color: var(--el-color-info)">
            {{ translate('mobile.architectureText') }}
          </p>
          <template #footer>
            <el-button size="large" type="primary" @click="router.push({ name: 'login' })">
              {{ translate('mobile.onlineConsult') }}
            </el-button>
          </template>
        </el-card>
      </div>
    </div>
  </div>

  <!-- 移动云服务优势 -->
  <div class="question">
    <h1 class="text-4xl py-6 md:py-24 text-center">{{ translate('mobile.advantageTitle') }}</h1>
    <div class="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-12">
      <el-card shadow="hover" v-for="(c, index) in cardData1" :key="index">
        <template #header>
          <div class="flex items-center gap-2 justify-center">
            <Icon style="color: var(--el-color-primary)" class="text-8xl" :name="c.icon" />
          </div>
        </template>
        <p class="leading-8" style="color: var(--el-color-info)">
          <span class="text-xl" style="color: var(--el-color-primary)">{{ translate(c.title) }}：</span>{{ translate(c.text) }}
        </p>
      </el-card>
    </div>
  </div>

  <!-- 更多行业解决方案 -->
  <div class="question">
    <h1 class="text-4xl py-6 md:py-24 text-center">{{ translate('mobile.moreSolutions') }}</h1>
    <div class="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-12">
      <el-card class="hover:cursor-pointer" shadow="hover" v-for="(c, index) in cardData2" :key="index">
        <template #header>
          <div class="flex items-center gap-2 justify-center">
            <Icon style="color: var(--el-color-info)" class="text-8xl" :name="c.icon" />
          </div>
        </template>
        <p class="text-xl text-center" style="color: var(--el-color-primary)">{{ translate(c.title) }}</p>
      </el-card>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
const router = useRouter();
const route = useRoute();
const siteName = computed(() => useSysBaseConfig('RUNXIN_SYS_NAME') || '');
const translate = (key: string) => t(key, { RUNXIN_SYS_NAME: siteName.value });

const cardData = [
  {
    title: 'mobile.latency',
    icon: 'mdi:clock-alert-outline',
    text: 'mobile.latencyText',
  },
  {
    title: 'mobile.stability',
    icon: 'mdi:server-network',
    text: 'mobile.stabilityText',
  },
  {
    title: 'mobile.heterogeneity',
    icon: 'mdi:access-point-network',
    text: 'mobile.heterogeneityText',
  },
  {
    title: 'mobile.serviceQuality',
    icon: 'mdi:cloud-check-outline',
    text: 'mobile.serviceQualityText',
  },
];

const cardData1 = [
  {
    title: 'mobile.loadBalance',
    icon: 'mdi:swap-horizontal-bold',
    text: 'mobile.loadBalanceText',
  },
  {
    title: 'mobile.scalability',
    icon: 'mdi:cloud-upload-outline',
    text: 'mobile.scalabilityText',
  },
  {
    title: 'mobile.network',
    icon: 'mdi:access-point-network',
    text: 'mobile.networkText',
  },
  {
    title: 'mobile.costSaving',
    icon: 'mdi:cash-multiple',
    text: 'mobile.costSavingText',
  },
];

const cardData2 = [
  {
    title: 'mobile.websiteSolution',
    icon: 'mdi:web',
  },
  {
    title: 'mobile.gameSolution',
    icon: 'mdi:gamepad-variant',
  },
  {
    title: 'mobile.ecommerceSolution',
    icon: 'mdi:cart',
  },
  {
    title: 'mobile.financeSolution',
    icon: 'mdi:bank-outline',
  },
];
</script>

<style lang="scss" scoped></style>
