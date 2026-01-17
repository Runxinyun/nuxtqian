<template>
  <div v-loading="loading" :element-loading-text="'加载中...'" class="min-h-[400px]">
    <div class="space-y-4">
      <!-- News List -->
      <div
        v-for="item in listData"
        :key="item.id"
        class="group border border-gray-200 rounded-lg p-4 hover:border-primary hover:shadow-md transition-all duration-200"
      >
        <div class="flex items-start gap-4">
          <!-- Logo -->
          <div class="flex-shrink-0 w-16 h-16 bg-gray-50 rounded-lg flex items-center justify-center overflow-hidden">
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
            <!-- Title -->
            <h3 class="text-base font-semibold text-gray-900 group-hover:text-primary transition-colors mb-2 line-clamp-1">
              {{ item.title }}
            </h3>

            <!-- Description -->
            <p class="text-sm text-gray-600 line-clamp-2 leading-relaxed mb-3">
              {{ item.description }}
            </p>

            <!-- Bottom Row: Date (Left) + Read More (Right) -->
            <div class="flex items-center justify-between">
              <!-- Date -->
              <div class="flex items-center gap-1 text-xs text-gray-500">
                <Icon name="mdi:calendar" class="w-3.5 h-3.5" />
                <span>{{ item.year }}-{{ item.month.replace('月', '').padStart(2, '0') }}-{{ item.day }}</span>
              </div>

              <!-- Read More Button -->
              <div
                @click="toNewsDetail(item.id)"
                class="inline-flex items-center gap-1 text-xs text-primary hover:text-primary-dark cursor-pointer group/btn"
              >
                <span>查看详情</span>
                <Icon name="mdi:chevron-right" class="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
              </div>
            </div>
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
    <div v-if="total > 0" class="mt-6 flex justify-center">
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
const siteLogo = useSysBaseConfig('RUNXIN_SYS_LOGO');

const props = defineProps({
  newsId: {
    type: String,
    default: '',
  },
});

const listData: any = ref([]);
const currentPage = ref(1);
const pageSize = ref(10);
const total = ref(0);
const loading = ref(false);

const handlePageChange = (page: any) => {
  currentPage.value = page;
  getNewsList();
};

const getNewsList = async () => {
  loading.value = true;
  try {
    const { data: res } = await useApiFetch('/news/page', {
      params: {
        typeId: props.newsId,
        current: currentPage.value,
        size: pageSize.value,
      },
    });
    
    if (res && res.code === 200) {
      total.value = res.data.total;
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
    }
  } catch (error) {
    console.error('Failed to load news list:', error);
    listData.value = [];
    total.value = 0;
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  if (props.newsId) {
    getNewsList();
  }
});

watch(
  () => props.newsId,
  (newVal) => {
    if (newVal) {
      currentPage.value = 1;
      getNewsList();
    }
  }
);

const toNewsDetail = (id: string) => {
  myPush(`/newsDetail?id=${id}`);
};
</script>

<style scoped>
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
</style>
