<template>
  <!-- 游戏云产品 -->
  <div class="question">
    <h1 class="text-4xl py-6 md:py-24 text-center">{{ translate('game.problemTitle') }}</h1>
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
    <h1 class="text-4xl py-6 md:py-24 text-center">{{ translate('game.deployTitle') }}</h1>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-12">
      <div class="md:col-span-2 flex">
        <img src="@/assets/img/web-deploy.png" alt="" class="w-full" />
      </div>

      <div class="md:col-span-1 flex">
        <el-card shadow="hover" class="flex-1 h-[100%]">
          <template #header>
            <div class="flex items-center gap-2">
              <Icon style="color: var(--el-color-primary)" class="text-3xl" name="mdi:cube-outline" />
              <span class="text-xl" style="color: var(--el-color-primary)">{{ translate('game.architectureTitle') }}</span>
            </div>
          </template>
          <p class="leading-8" style="color: var(--el-color-info)">
            {{ translate('game.architectureText') }}
          </p>
          <template #footer>
            <el-button size="large" type="primary" @click="router.push({ name: 'login' })">
              {{ translate('game.onlineConsult') }}
            </el-button>
          </template>
        </el-card>
      </div>
    </div>
  </div>

  <!-- 游戏云服务优势 -->
  <div class="question">
    <h1 class="text-4xl py-6 md:py-24 text-center">{{ translate('game.advantageTitle') }}</h1>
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
    <h1 class="text-4xl py-6 md:py-24 text-center">{{ translate('game.moreSolutions') }}</h1>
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
    title: 'game.highLatency',
    icon: 'mdi:clock-fast',
    text: 'game.highLatencyText',
  },
  {
    title: 'game.serverStability',
    icon: 'mdi:server-outline',
    text: 'game.serverStabilityText',
  },
  {
    title: 'game.concurrent',
    icon: 'mdi:account-group-outline',
    text: 'game.concurrentText',
  },
  {
    title: 'game.security',
    icon: 'mdi:shield-lock-outline',
    text: 'game.securityText',
  },
];

const cardData1 = [
  {
    title: 'game.lowLatencyNetwork',
    icon: 'mdi:network-outline',
    text: 'game.lowLatencyNetworkText',
  },
  {
    title: 'game.scalability',
    icon: 'mdi:cloud-upload-outline',
    text: 'game.scalabilityText',
  },
  {
    title: 'game.performance',
    icon: 'mdi:chart-bar',
    text: 'game.performanceText',
  },
  {
    title: 'game.fullProtection',
    icon: 'mdi:shield-check-outline',
    text: 'game.fullProtectionText',
  },
];

const cardData2 = [
  {
    title: 'game.websiteSolution',
    icon: 'mdi:web',
  },
  {
    title: 'game.mobileSolution',
    icon: 'mdi:cellphone-link',
  },
  {
    title: 'game.ecommerceSolution',
    icon: 'mdi:cart',
  },
  {
    title: 'game.financeSolution',
    icon: 'mdi:bank-outline',
  },
];
</script>

<style lang="scss" scoped></style>
