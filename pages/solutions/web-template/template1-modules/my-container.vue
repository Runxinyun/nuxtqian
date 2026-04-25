<template>
  <!-- 面临的问题 -->
  <div class="question">
    <h1 class="text-4xl py-6 md:py-24 text-center">{{ translate('solution.problemTitle') }}</h1>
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
    <h1 class="text-4xl py-6 md:py-24 text-center">{{ translate('solution.deployTitle') }}</h1>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-12">
      <!-- 图片部分 -->
      <div class="md:col-span-2 flex">
        <img src="@/assets/img/web-deploy.png" alt="" class="w-full" />
      </div>

      <!-- 卡片部分 -->
      <div class="md:col-span-1 flex">
        <el-card shadow="hover" class="flex-1 h-[100%]">
          <template #header>
            <div class="flex items-center gap-2">
              <Icon style="color: var(--el-color-primary)" class="text-3xl" name="mdi:cube-outline" />
              <span class="text-xl" style="color: var(--el-color-primary)">{{ translate('solution.architectureTitle') }}</span>
            </div>
          </template>
          <p class="leading-8" style="color: var(--el-color-info)">
            {{ translate('solution.architectureText') }}
          </p>
          <template #footer>
            <el-button size="large" type="primary" @click="router.push({ name: 'login' })">
              {{ translate('solution.onlineConsult') }}
            </el-button>
          </template>
        </el-card>
      </div>
    </div>
  </div>

  <!-- 网站云服务优势 -->
  <div class="question">
    <h1 class="text-4xl py-6 md:py-24 text-center">{{ translate('solution.advantageTitle') }}</h1>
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
    <h1 class="text-4xl py-6 md:py-24 text-center">{{ translate('solution.moreSolutions') }}</h1>
    <div class="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-12">
      <el-card class="hover:cursor-pointer" shadow="hover" v-for="(c, index) in cardData2" :key="index">
        <template #header>
          <div class="flex items-center gap-2 justify-center">
            <Icon style="color: var(--el-color-info)" class="text-8xl" :name="c.icon" />
          </div>
        </template>
        <p class="text-xl text-center" style="color: var(--el-color-primary)">
          {{ translate(c.title) }}
        </p>
      </el-card>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
const router = useRouter();
const route = useRoute();
const siteName = computed(() => useSysBaseConfig('RUNXIN_SYS_NAME') || '');
const translate = (key: string) => t(key, { RUNXIN_SYS_NAME: siteName.value });

// 面临的问题 card 数据
const cardData = [
  {
    title: 'solution.configSelection',
    icon: 'mdi:cpu-64-bit',
    text: 'solution.configSelectionText',
  },
  {
    title: 'solution.ddosAttack',
    icon: 'mdi:shield-alert-outline',
    text: 'solution.ddosAttackText',
  },
  {
    title: 'solution.dataBackup',
    icon: 'mdi:database-sync-outline',
    text: 'solution.dataBackupText',
  },
  {
    title: 'solution.ioPerformance',
    icon: 'mdi:harddisk',
    text: 'solution.ioPerformanceText',
  },
];

// 网站云服务优势 card 数据
const cardData1 = [
  {
    title: 'solution.scalableExpansion',
    icon: 'mdi:cpu-64-bit',
    text: 'solution.scalableExpansionText',
  },
  {
    title: 'solution.panoramicBackup',
    icon: 'mdi:shield-alert-outline',
    text: 'solution.panoramicBackupText',
  },
  {
    title: 'solution.selfDefense',
    icon: 'mdi:database-sync-outline',
    text: 'solution.selfDefenseText',
  },
  {
    title: 'solution.dedicatedAssistant',
    icon: 'mdi:harddisk',
    text: 'solution.dedicatedAssistantText',
  },
];

// 更多行业解决方案 card 数据
const cardData2 = [
  {
    title: 'solution.mobileSolution',
    icon: 'mdi:cellphone-link',
  },
  {
    title: 'solution.gameSolution',
    icon: 'mdi:gamepad-variant',
  },
  {
    title: 'solution.ecommerceSolution',
    icon: 'mdi:cart',
  },
  {
    title: 'solution.financeSolution',
    icon: 'mdi:bank-outline',
  },
];
</script>

<style lang="scss" scoped></style>
