<template>
  <Header />
  <div class="body pt-[60px] xl:pt-[67.8px]">
    <!-- Banner Section -->
    <section
      class="hero-section flex flex-col justify-center items-center min-h-[380px] md:min-h-[550px] relative overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 md:py-20"
    >
      <div
        class="hero-bg absolute inset-0 bg-no-repeat bg-left-center bg-[70%] opacity-80"
        style="background-image: url('https://cache.yisu.com/www/images/cloud-server-banner.png')"
      >
        <div class="bg-overlay absolute inset-0 bg-gradient-to-r from-gray-900/80 via-gray-900/60 to-gray-900/80"></div>
      </div>
      <div
        class="hero-content relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-10 lg:gap-24 !w-full text-left"
      >
        <div class="hero-left flex-1 text-left md:text-left">
          <div class="hero-header mb-8">
            <div class="title-group mb-4">
              <h1 class="hero-title text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white">
                {{ $t('console_index.newsNotices') }}
              </h1>
            </div>
          </div>
          <p class="hero-desc text-base sm:text-lg leading-relaxed mb-8 text-white/90 max-w-xl">
            我们将实时发布{{
              useSysBaseConfig('RUNXIN_SYS_NAME')
            }}服务动态与最新资讯，助力您更好地了解和使用{{
              useSysBaseConfig('RUNXIN_SYS_NAME')
            }}产品与服务。
          </p>
        </div>
      </div>
    </section>

    <!-- Main Content -->
    <div class="bg-gray-50 min-h-screen">
      <div class="max-w-7xl mx-auto px-4 xl:px-6 py-8">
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

        <div class="flex gap-6">
            <!-- Left Sidebar - Categories -->
            <div class="w-52 flex-shrink-0">
              <div class="bg-white rounded-lg shadow-sm overflow-hidden sticky top-4">
                <div class="px-4 py-3 border-b border-gray-100 lg:block hidden">
                  <h3 class="text-sm font-semibold text-gray-900">新闻分类</h3>
                </div>
                <div class="category-list">
                  <div
                    v-for="item in categoryData"
                    :key="item.value"
                    @click="switchCategory(item.value)"
                    :class="[
                      'category-item px-4 py-3 text-sm cursor-pointer transition-colors border-l-3',
                      currentCategoryId === item.value
                        ? 'text-primary bg-primary/5 font-medium border-primary'
                        : 'text-gray-600 hover:text-primary hover:bg-gray-50 border-transparent',
                    ]"
                  >
                    {{ item.label }}
                  </div>
                </div>
              </div>
            </div>

            <!-- Right Content Area -->
            <div class="flex-1">
              <!-- 面包屑导航 -->
              <div class="mb-6 flex items-center gap-2 text-sm flex-wrap">
                <span class="text-gray-600 cursor-pointer hover:text-primary transition-colors" @click="goBack">
                  {{ $t('officialAnnouncement') }}
                </span>
                <Icon name="mdi:chevron-right" class="text-gray-400 text-xs" />
                <span v-if="currentCategoryName" class="text-gray-600">{{ currentCategoryName }}</span>
                <Icon v-if="currentCategoryName" name="mdi:chevron-right" class="text-gray-400 text-xs" />
                <span class="text-gray-900 font-medium max-w-3xl truncate">{{ notices?.title || '公告详情' }}</span>
              </div>

              <!-- Right Content - News Detail -->
              <div class="bg-white rounded-lg shadow-sm">
                <div class="p-8">
                  <!-- 标题 -->
                  <h1 class="text-2xl font-bold text-gray-900 mb-4 text-center">{{ notices?.title }}</h1>

                  <!-- 发布时间 -->
                  <div class="text-sm text-gray-500 mb-8 flex items-center justify-center gap-2">
                    <span>发布时间：</span>
                    <span>{{ notices?.createTime ? useDateFormat(notices?.createTime, 'YYYY-MM-DD HH:mm:ss') : '------' }}</span>
                  </div>

                  <!-- 分割线 -->
                  <div class="border-t border-gray-200 mb-8"></div>

                  <!-- 内容 -->
                  <div class="prose max-w-none text-gray-700 leading-relaxed" v-html="notices?.content"></div>
                </div>

                <!-- 底部署名和日期 -->
                <div v-if="notices?.author || notices?.signDate" class="px-8 pb-8">
                  <div class="text-right text-sm text-gray-600 space-y-1">
                    <div v-if="notices?.author">{{ notices.author }}</div>
                    <div v-if="notices?.signDate">{{ notices.signDate }}</div>
                  </div>
                </div>
              </div>
            </div>
        </div>
      </div>

      <Footer />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, onMounted, ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useDateFormat } from '@vueuse/core';

const router = useRouter();
const route = useRoute();
const { myPush } = useLocaleRouter();

// 数据
const notices: any = ref(null);
const categoryData: any = ref([]);
const currentCategoryId = ref('');
const currentCategoryName = ref('');
const sysBaseConfig = useState<any[]>('sysBaseConfig');

const getSysConfigValue = (key: string) =>
  sysBaseConfig.value?.find((item: any) => item.configKey === key)?.configValue;

const pageTitle = computed(() => {
  const siteName = getSysConfigValue('RUNXIN_SYS_NAME') || getSysConfigValue('RUNXIN_SYS_TITLE') || '';
  const newsTitle = String(notices.value?.title || '').trim();
  return [siteName, '新闻公告', newsTitle].filter(Boolean).join('-');
});

const pageDescription = computed(() => {
  const raw = String(notices.value?.description || notices.value?.content || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return raw.slice(0, 160);
});

useHead(() => ({
  title: pageTitle.value,
  meta: [
    ...(pageDescription.value
      ? [{ name: 'description', content: pageDescription.value }]
      : []),
  ],
}));

// 加载分类
const loadCategories = async () => {
  try {
    const { data: res } = await useApiFetch('/news/newsTypeList', {
      key: 'news-type-list',
    });

    if (res && res.code === 200 && res.data && res.data.length > 0) {
      categoryData.value = res.data.map((item: any) => ({
        label: item.name,
        value: item.id,
      }));

      if (currentCategoryId.value) {
        const category = categoryData.value.find((item: any) => item.value === currentCategoryId.value);
        if (category) {
          currentCategoryName.value = category.label;
        }
      }
    }
  } catch (error) {
    console.error('Failed to load categories:', error);
  }
};

// 加载新闻详情
const initNews = async (id: string) => {
  if (!id) return;
  const { data: res } = await useApiFetch(`/news/getNewsById/${id}`, {
    key: `news-detail-${id}`,
  });
  if (res?.code === 200 && res.data) {
    notices.value = res.data;
    currentCategoryId.value = res.data.newsTypeId || '';

    if (categoryData.value.length > 0 && currentCategoryId.value) {
      const category = categoryData.value.find((item: any) => item.value === currentCategoryId.value);
      if (category) {
        currentCategoryName.value = category.label;
      }
    }
  }
};

// 切换分类(跳转到公告列表页)
const switchCategory = (categoryId: string) => {
  myPush(`/services/announcements?category=${categoryId}`);
};

// 返回公告列表
const goBack = () => {
  myPush('/services/announcements');
};

// 初始化：硬刷新时也在服务端完成首屏数据，避免详情区域空白。
const newsId = String(route.query.id || '');
if (newsId) {
  await initNews(newsId);
  await loadCategories();
}

onMounted(async () => {
  if (!newsId || notices.value) return;
  await initNews(newsId);
  await loadCategories();
});
</script>

<style scoped>
.border-l-3 {
  border-left-width: 3px;
}

/* 优化内容样式 */
.prose :deep(p) {
  margin-bottom: 1rem;
  overflow-wrap: anywhere;
  word-break: break-word;
  white-space: normal;
}

.prose :deep(ol),
.prose :deep(ul) {
  margin-left: 1.5rem;
  margin-bottom: 1rem;
}

.prose :deep(li) {
  margin-bottom: 0.5rem;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.prose :deep(a),
.prose :deep(span) {
  overflow-wrap: anywhere;
  word-break: break-word;
}

.prose :deep(code),
.prose :deep(pre) {
  white-space: pre-wrap;
  word-break: break-word;
}

.prose :deep(h1),
.prose :deep(h2),
.prose :deep(h3) {
  margin-top: 1.5rem;
  margin-bottom: 1rem;
  font-weight: 600;
}

@media (max-width: 1024px) {
  .max-w-7xl > .flex {
    @apply flex-col;
  }

  .max-w-7xl .w-52 {
    @apply w-full;
  }

  .category-list {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    padding: 1rem;
  }

  .category-item {
    display: inline-flex;
    align-items: center;
    padding: 0.5rem 1rem !important;
    border-radius: 9999px;
    border-left-width: 0 !important;
    white-space: nowrap;
  }

  .category-item.text-primary {
    background: var(--el-color-primary);
    color: white !important;
  }
  
  .hero-section {
    padding: 40px 0;
  }
}
</style>
