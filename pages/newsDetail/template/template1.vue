<template>
  <Header />
  <div class="body pt-[60px] xl:pt-[67.8px] bg-gradient-to-b from-blue-50 to-white min-h-screen px-4 xl:px-20">
    <div
      class="bg-white rounded-xl p-8 mt-6 border border-blue-100 flex flex-col items-center justify-center gap-4 mb-8"
    >
      <!-- 标题 -->
      <h1 class="text-3xl font-bold text-blue-700 mb-4">{{ notices?.title }}</h1>

      <!-- 发布时间 -->
      <div class="text-sm text-gray-500 mb-6 flex items-center gap-2">
        <Icon name="mdi:clock-outline" class="text-blue-500" />
        <span>{{ notices?.createTime ? useDateFormat(notices?.createTime, 'YYYY-MM-DD HH:mm:ss') : '------' }}</span>
      </div>

      <!-- 内容 -->
      <div class="text-base text-gray-800 leading-relaxed mb-10" v-html="notices?.content"></div>

      <!-- 下一条按钮 -->
      <!-- <div class="text-right">
        <el-button type="primary" size="large" class="bg-blue-600 hover:bg-blue-700 border-none">
          <template #icon>
            <Icon name="mdi:arrow-right-bold" />
          </template>
          下一条公告
        </el-button>
      </div> -->
    </div>

    <Footer />
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useDateFormat, useNow } from '@vueuse/core';

const router = useRouter();
const route = useRoute();
// 模拟数据列表
const notices: any = ref(null);
// 初始化新闻
const initNews = async (id: string) => {
  const { data: res } = await useApiFetch(`/member/news/getNewsById/${id}`);
  if (res.code === 200) {
    console.log(res);
    notices.value = res.data;
  }
};
initNews(route.query.id as string);
</script>

<style lang="scss" scoped></style>
