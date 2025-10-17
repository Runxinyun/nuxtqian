<template>
  <div class="bg-white min-h-screen py-8 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="text-center mb-12">
        <h1 class="text-4xl font-bold text-gray-900 sm:text-5xl flex items-center justify-center gap-3">
          <Icon name="mdi:bullhorn" class="text-blue-600 w-10 h-10" />
          {{ $t('officialAnnouncement') }}
        </h1>
        <p class="mt-3 text-gray-600 text-lg">{{ $t('latestSecurityServiceUpdates') }}</p>
      </div>

      <!-- Tabs -->
      <el-tabs v-if="categoryData.length !== 0" :lazy="true" v-model="activeTab" class="announcement-tabs">
        <el-tab-pane v-for="(item, index) in categoryData" :key="item.value" :label="item.label" :name="item.value">
          <MyList :newsId="item.value" v-if="activeTab === item.value" />
        </el-tab-pane>
      </el-tabs>

      <!-- 没有数据 -->
      <el-empty v-else description="暂无数据" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import MyList from './list.vue';
// 获取类别
const categoryData: any = ref([]);
// 永远的第一位
const activeTab = ref('');

const getCategory = async () => {
  const { data: res } = await useApiFetch('/member/news/newsTypeList');
  if (res.code === 200) {
    console.log(res, 'KKK');
    if (res.data.length === 0) return;
    activeTab.value = res.data[0].id;
    categoryData.value = res.data.map((item: any) => {
      return {
        label: item.name,
        value: item.id,
      };
    });
  }
};

getCategory();
</script>

<style scoped>
.announcement-tabs :deep(.el-tabs__item) {
  @apply text-lg font-medium text-gray-600 hover:text-blue-600;
}

.announcement-tabs :deep(.el-tabs__item.is-active) {
  @apply text-blue-600 font-semibold;
}

.announcement-tabs :deep(.el-tabs__active-bar) {
  @apply bg-blue-600;
}

.announcement-pagination :deep(.el-pager li) {
  @apply mx-1 bg-gray-50 hover:bg-blue-50 text-gray-700;
}

.announcement-pagination :deep(.el-pager li.is-active) {
  @apply bg-blue-600 text-white;
}

@media (max-width: 640px) {
  .announcement-tabs :deep(.el-tabs__item) {
    @apply text-base;
  }
}
</style>
