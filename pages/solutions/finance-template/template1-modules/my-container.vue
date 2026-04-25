<template>
  <!-- 金融云面临的问题 -->
  <div class="question">
    <h1 class="text-4xl py-6 md:py-24 text-center">{{ translate('finance.problemTitle') }}</h1>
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
    <h1 class="text-4xl py-6 md:py-24 text-center">{{ translate('finance.deployTitle') }}</h1>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-12">
      <div class="md:col-span-2 flex">
        <img src="@/assets/img/web-deploy.png" alt="" class="w-full" />
      </div>

      <div class="md:col-span-1 flex">
        <el-card shadow="hover" class="flex-1 h-[100%]">
          <template #header>
            <div class="flex items-center gap-2">
              <Icon style="color: var(--el-color-primary)" class="text-3xl" name="mdi:cube-outline" />
              <span class="text-xl" style="color: var(--el-color-primary)">{{ translate('finance.architectureTitle') }}</span>
            </div>
          </template>
          <p class="leading-8" style="color: var(--el-color-info)">
            {{ translate('finance.architectureText') }}
          </p>
          <template #footer>
            <el-button size="large" type="primary" @click="router.push({ name: 'login' })">
              {{ translate('finance.onlineConsult') }}
            </el-button>
          </template>
        </el-card>
      </div>
    </div>
  </div>

  <!-- 金融云服务优势 -->
  <div class="question">
    <h1 class="text-4xl py-6 md:py-24 text-center">{{ translate('finance.advantageTitle') }}</h1>
    <div class="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-12">
      <el-card shadow="hover" v-for="(c, index) in cardData1" :key="index">
        <template #header>
          <div class="flex items-center gap-2 justify-center">
            <Icon style="color: var(--el-color-primary)" class="text-8xl" :name="c.icon" />
          </div>
        </template>
        <p class="leading-8" style="color: var(--el-color-info)">
          <span class="text-xl" style="color: var(--el-color-primary)"> {{ translate(c.title) }}： </span>{{ translate(c.text) }}
        </p>
      </el-card>
    </div>
  </div>

  <!-- 更多行业解决方案 -->
  <div class="question">
    <h1 class="text-4xl py-6 md:py-24 text-center">{{ translate('finance.moreSolutions') }}</h1>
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
    title: 'finance.latency',
    icon: 'mdi:timer-sand',
    text: 'finance.latencyText',
  },
  {
    title: 'finance.dataSecurity',
    icon: 'mdi:shield-lock-outline',
    text: 'finance.dataSecurityText',
  },
  {
    title: 'finance.stability',
    icon: 'mdi:server-security',
    text: 'finance.stabilityText',
  },
  {
    title: 'finance.compliance',
    icon: 'mdi:scale-balance',
    text: 'finance.complianceText',
  },
];

const cardData1 = [
  {
    title: 'finance.dispatch',
    icon: 'mdi:cloud-sync-outline',
    text: 'finance.dispatchText',
  },
  {
    title: 'finance.scaling',
    icon: 'mdi:cloud-braces',
    text: 'finance.scalingText',
  },
  {
    title: 'finance.network',
    icon: 'mdi:lan-connect',
    text: 'finance.networkText',
  },
  {
    title: 'finance.costOptimization',
    icon: 'mdi:currency-usd-off',
    text: 'finance.costOptimizationText',
  },
];

const cardData2 = [
  {
    title: 'finance.websiteSolution',
    icon: 'mdi:web',
  },
  {
    title: 'finance.mobileSolution',
    icon: 'mdi:cellphone-link',
  },
  {
    title: 'finance.gameSolution',
    icon: 'mdi:gamepad-square-outline',
  },
  {
    title: 'finance.ecommerceSolution',
    icon: 'mdi:cart',
  },
];
</script>

<style lang="scss" scoped></style>
