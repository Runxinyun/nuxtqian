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

      <!-- Main Content with Top Tabs -->
      <ClientOnly>
        <div v-if="categoryData.length > 0" class="announcement-panel">
          <div class="announcement-tabs">
            <div class="announcement-tabs__nav">
              <div
                v-for="item in categoryData"
                :key="item.value"
                @click="activeTab = item.value"
                :class="[
                  'announcement-tabs__item',
                  activeTab === item.value ? 'announcement-tabs__item--active' : '',
                ]"
              >
                {{ item.label }}
              </div>
            </div>
            <div class="announcement-tabs__count">共 {{ activeTotal }} 条</div>
          </div>

          <div class="announcement-content">
            <MyList :newsId="activeTab" :category-name="activeCategoryName" :key="activeTab" @total-change="activeTotal = $event" />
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
import { computed, ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import MyList from './list.vue';

const route = useRoute();
const categoryData: any = ref([]);
const activeTab = ref('');
const activeTotal = ref(0);
const activeCategoryName = computed(() => categoryData.value.find((item: any) => item.value === activeTab.value)?.label || '');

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
.announcement-panel {
  overflow: hidden;
  border-radius: 16px;
  background: #fff;
  border: 1px solid #eef2f7;
  box-shadow: 0 12px 34px rgba(15, 23, 42, 0.05);
}

.announcement-tabs {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 0 32px;
  border-bottom: 1px solid #edf1f6;
}

.announcement-tabs__nav {
  display: flex;
  align-items: center;
  gap: 34px;
  min-width: 0;
  overflow-x: auto;
}

.announcement-tabs__item {
  position: relative;
  padding: 22px 0 20px;
  flex-shrink: 0;
  font-size: 16px;
  font-weight: 600;
  color: #334155;
  cursor: pointer;
  transition: color 0.2s ease;
}

.announcement-tabs__item:hover,
.announcement-tabs__item--active {
  color: var(--el-color-primary);
}

.announcement-tabs__item--active::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 3px;
  border-radius: 999px 999px 0 0;
  background: var(--el-color-primary);
}

.announcement-tabs__count {
  flex-shrink: 0;
  padding: 8px 16px;
  background: #f3f7ff;
  font-size: 14px;
  font-weight: 600;
  color: var(--el-color-primary);
}

.announcement-content {
  padding: 26px 32px 34px;
}

@media (max-width: 768px) {
  .announcement-tabs {
    padding: 0 18px;
  }

  .announcement-tabs__nav {
    gap: 22px;
  }

  .announcement-tabs__item {
    padding: 18px 0 16px;
    font-size: 15px;
  }

  .announcement-content {
    padding: 20px 16px 28px;
  }
}
</style>
