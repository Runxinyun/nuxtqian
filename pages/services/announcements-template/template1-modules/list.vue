<template>
  <div v-loading="loading" :element-loading-text="'加载中...'" class="min-h-[320px]">
    <h2 class="announcement-list-title">{{ activeCategoryName || '公告列表' }}</h2>
    <div class="space-y-0">
      <!-- News List -->
      <div
        v-for="item in listData"
        :key="item.id"
        class="announcement-list-item group"
      >
        <div class="flex items-center gap-6">
          <!-- Logo -->
          <div class="announcement-list-logo">
            <img
              v-if="siteLogo"
              :src="siteLogo"
              alt="logo"
              class="w-full h-full object-contain"
            />
            <Icon v-else name="mdi:bulletin-board" class="w-8 h-8 text-gray-400" />
          </div>

          <!-- Content -->
          <div class="flex-1 min-w-0">
            <div class="mb-3 flex flex-wrap items-center gap-3">
              <span class="announcement-list-tag">{{ activeCategoryName || '公告' }}</span>
              <span class="text-xs text-gray-400">{{ item.year }}-{{ item.month.replace('月', '').padStart(2, '0') }}-{{ item.day }}</span>
            </div>

            <!-- Title -->
            <h3 class="text-base md:text-lg font-semibold text-gray-900 group-hover:text-primary transition-colors mb-3 line-clamp-1">
              {{ item.title }}
            </h3>

            <!-- Description -->
            <p class="text-sm text-gray-600 line-clamp-2 leading-relaxed">
              {{ item.description || item.title }}
            </p>
          </div>

          <!-- Read More Button -->
          <div
            @click="toNewsDetail(item.id)"
            class="announcement-list-more"
          >
            <span>阅读全文</span>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="!loading && listData.length === 0" class="text-center py-12">
        <Icon name="mdi:inbox" class="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <p class="text-gray-500">暂无公告</p>
      </div>
    </div>

    <!-- Pagination -->
    <div v-if="total > 0" class="announcement-pagination">
      <el-pagination
        v-model:current-page="currentPage"
        :page-size="pageSize"
        :total="total"
        layout="total, prev, pager, next"
        background
        @current-change="handlePageChange"
        class="custom-pagination"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';

const { myPush } = useLocaleRouter();
const siteLogo = useSysBaseConfigRef('RUNXIN_SYS_LOGO');

const props = defineProps({
  newsId: {
    type: String,
    default: '',
  },
  categoryName: {
    type: String,
    default: '',
  },
});
const emit = defineEmits<{
  (event: 'total-change', total: number): void;
}>();

const listData: any = ref([]);
const currentPage = ref(1);
const pageSize = ref(10);
const total = ref(0);
const loading = ref(false);
const activeCategoryName = computed(() => props.categoryName);

const handlePageChange = (page: any) => {
  currentPage.value = page;
  getNewsList();
};

const getNewsList = async () => {
  if (!props.newsId) return;
  loading.value = true;
  try {
    const { data: res } = await useApiFetch('/news/page', {
      key: `news-page-${props.newsId}-${currentPage.value}-${pageSize.value}`,
      params: {
        typeId: props.newsId,
        current: currentPage.value,
        size: pageSize.value,
      },
    });

    if (res && res.code === 200) {
      total.value = res.data.total;
      emit('total-change', total.value);
      listData.value = res.data.records.map((item: any) => {
        const date = new Date(item.createTime);
        return {
          id: item.id,
          day: date.getDate().toString().padStart(2, '0'),
          month: `${date.getMonth() + 1}月`,
          year: date.getFullYear().toString(),
          title: item.title,
          description: item.description,
        };
      });
    } else {
      listData.value = [];
      total.value = 0;
      emit('total-change', 0);
    }
  } catch (error) {
    console.error('Failed to load news list:', error);
    listData.value = [];
    total.value = 0;
    emit('total-change', 0);
  } finally {
    loading.value = false;
  }
};

// 首屏直接 await，保证公告列表进入 SSR；切换分类时再拉
if (props.newsId) {
  await getNewsList();
}

watch(
  () => props.newsId,
  (newVal) => {
    if (newVal) {
      currentPage.value = 1;
      getNewsList();
    }
  },
);

const toNewsDetail = (id: string) => {
  myPush(`/newsDetail?id=${id}`);
};
</script>

<style scoped>
.announcement-list-title {
  margin: 0 0 24px;
  font-size: 22px;
  font-weight: 700;
  color: #111827;
}

.announcement-list-item {
  padding: 28px 0;
  border-bottom: 1px solid #edf1f6;
  transition: background-color 0.2s ease;
}

.announcement-list-item:hover {
  background: linear-gradient(90deg, rgba(37, 99, 235, 0.03), transparent 45%);
}

.announcement-list-logo {
  width: 180px;
  height: 120px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: 12px;
  background: linear-gradient(135deg, #f8fbff, #eef6ff);
}

.announcement-list-tag {
  display: inline-flex;
  align-items: center;
  padding: 5px 10px;
  background: #eef5ff;
  color: var(--el-color-primary);
  font-size: 13px;
  font-weight: 600;
}

.announcement-list-more {
  flex-shrink: 0;
  min-width: 128px;
  height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #cfe0ff;
  color: var(--el-color-primary);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.announcement-list-more:hover {
  background: var(--el-color-primary);
  border-color: var(--el-color-primary);
  color: #fff;
}

.announcement-pagination {
  margin-top: 22px;
  padding-top: 22px;
  display: flex;
  justify-content: center;
}

.custom-pagination {
  :deep(.el-pager li) {
    @apply bg-white hover:text-primary;
  }

  :deep(.el-pager li.is-active) {
    @apply bg-primary text-white;
  }

  :deep(.btn-prev),
  :deep(.btn-next) {
    @apply bg-white hover:text-primary;
  }
}

@media (max-width: 768px) {
  .announcement-list-title {
    margin-bottom: 16px;
    font-size: 20px;
  }

  .announcement-list-item {
    padding: 22px 0;
  }

  .announcement-list-item > .flex {
    flex-direction: column;
    align-items: stretch;
    gap: 16px;
  }

  .announcement-list-logo {
    width: 100%;
    height: 150px;
  }

  .announcement-list-more {
    width: 100%;
  }
}
</style>
