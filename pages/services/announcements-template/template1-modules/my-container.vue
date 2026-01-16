<template>
  <div class="bg-gray-50 min-h-screen py-6 px-4">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div class="flex items-center gap-3">
          <Icon name="mdi:bullhorn" class="text-primary w-8 h-8" />
          <div>
            <h1 class="text-2xl font-bold text-gray-900">{{ $t('officialAnnouncement') }}</h1>
            <p class="text-sm text-gray-500 mt-1">{{ $t('latestSecurityServiceUpdates') }}</p>
          </div>
        </div>
      </div>

      <!-- Main Content with Sidebar -->
      <ClientOnly>
        <div v-if="categoryData.length > 0" class="flex gap-6">
          <!-- Left Sidebar - Custom Nav -->
          <div class="w-52 flex-shrink-0">
            <div class="bg-white rounded-lg shadow-sm overflow-hidden">
              <div
                v-for="item in categoryData"
                :key="item.value"
                @click="activeTab = item.value"
                :class="[
                  'px-5 py-3 text-sm cursor-pointer transition-colors border-l-3',
                  activeTab === item.value
                    ? 'text-primary bg-primary/5 font-medium border-primary'
                    : 'text-gray-600 hover:text-primary hover:bg-gray-50 border-transparent',
                ]"
              >
                {{ item.label }}
              </div>
            </div>
          </div>

          <!-- Right Content -->
          <div class="flex-1 bg-white rounded-lg shadow-sm p-6">
            <MyList :newsId="activeTab" :key="activeTab" />
          </div>
        </div>

        <!-- Loading State -->
        <div v-else class="bg-white rounded-lg shadow-sm p-12">
          <el-empty description="加载中..." />
        </div>
      </ClientOnly>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import MyList from './list.vue';

const route = useRoute();
const categoryData: any = ref([]);
const activeTab = ref('');

const loadCategories = async () => {
  try {
    const { data: res } = await useApiFetch('/news/newsTypeList');
    
    if (res && res.code === 200 && res.data && res.data.length > 0) {
      categoryData.value = res.data.map((item: any) => ({
        label: item.name,
        value: item.id,
      }));

      // 检查 URL 参数中是否有 category
      const categoryFromUrl = route.query.category as string;
      
      if (categoryFromUrl) {
        // 如果 URL 中有 category 参数,使用它
        activeTab.value = categoryFromUrl;
      } else {
        // 否则使用第一个分类
        activeTab.value = res.data[0].id;
      }
    }
  } catch (error) {
    console.error('Failed to load categories:', error);
  }
};

// 只在客户端挂载时加载
onMounted(() => {
  loadCategories();
});
</script>

<style scoped>
.border-l-3 {
  border-left-width: 3px;
}

@media (max-width: 1024px) {
  .flex {
    @apply flex-col;
  }

  .w-52 {
    @apply w-full;
  }

  .bg-white.rounded-lg > div {
    @apply inline-block;
  }
}
</style>
