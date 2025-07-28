<template>
  <div class="mt-8 grid gap-6">
    <div
      v-for="item in listData"
      @click="toNewsDetail(item.id)"
      :key="item.id"
      class="bg-gray-50 rounded-xl p-6 transition-all duration-300 border border-gray-100 hover:border-blue-200 flex items-start gap-4"
    >
      <!-- Date with Clock Icon -->
      <div class="text-center min-w-[100px] flex items-center gap-2">
        <Icon name="mdi:clock-outline" class="text-blue-500 w-6 h-6" />
        <div>
          <div class="text-3xl font-bold text-gray-900">{{ item.day }}</div>
          <div class="text-sm text-gray-500">{{ item.month }} {{ item.year }}</div>
        </div>
      </div>
      <!-- Content -->
      <div class="flex-1">
        <h3
          class="text-xl font-semibold text-gray-900 hover:text-blue-600 cursor-pointer transition-colors duration-200 flex items-center gap-2"
        >
          <Icon :name="item.icon" class="text-blue-500" />
          {{ item.title }}
        </h3>
        <p class="mt-2 text-gray-600 line-clamp-2">{{ item.description }}</p>
      </div>
    </div>
  </div>
  <!-- Pagination -->
  <div class="mt-8 flex justify-center">
    <el-pagination
      v-model:current-page="currentPage"
      :page-size="pageSize"
      :total="total"
      layout="total,prev, pager, next"
      background
      @current-change="handlePageChange"
      class="announcement-pagination"
    />
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
const { myPush } = useLocaleRouter();

const props = defineProps({
  newsId: {
    type: String,
    default: '',
  },
});
// 数据
const listData: any = ref([]);
// Pagination
const currentPage = ref(1);
const pageSize = ref(12);
const total = ref(0);

const handlePageChange = (page: any) => {
  currentPage.value = page;
  getNewsList();
};

// 获取数据
const getNewsList = async () => {
  const { data: res } = await useApiFetch('/member/news/page', {
    params: {
      typeId: props.newsId,
      current: currentPage.value,
      size: pageSize.value,
    },
  });
  if (res.code === 200) {
    total.value = res.data.total;
    if (res.data.records.length !== 0) {
      listData.value = res.data.records.map((item: any) => {
        // 解析 createTime 为日期格式
        const date = new Date(item.createTime);
        return {
          id: item.id,
          day: date.getDate().toString().padStart(2, '0'), // 提取日期，例如 "31"
          month: `${date.getMonth() + 1}月`, // 提取月份，例如 "03月"
          year: date.getFullYear().toString(), // 提取年份，例如 "2023"
          title: item.title, // 后端返回的标题
          description: item.description, // 后端返回的描述
          icon: 'mdi:alert', // 根据 typeId 设置图标
        };
      });
    } else {
      listData.value = [];
    }
  }
};
onMounted(() => {
  if (props.newsId !== '') {
    getNewsList();
  }
});

watch(
  () => props.newsId,
  () => {
    console.log(props.newsId, 'props.newsId ');
    if (props.newsId !== '') {
      getNewsList();
    }
  }
);
const toNewsDetail = (id: string) => {
  myPush(`/newsDetail?id=${id}`);
};
</script>

<style lang="scss" scoped></style>
