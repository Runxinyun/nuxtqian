<template>
  <ClientOnly>
    <div class="console-layout">
      <!-- Header (Fixed) -->
      <MyHeader />
      <!-- Main Content: Sidebar + Page -->
      <div class="flex mt-16">
        <!-- mt-16 留出 Header 高度 -->
        <!-- Left Sidebar (Fixed) -->
        <nav class="w-60 shrink-0 fixed top-16 bottom-0 hidden md:block border-r border-gray-300 shadow-sm">
          <ConsoleNav />
        </nav>

        <!-- Right Content (Scrollable) -->
        <main class="md:ml-60 w-full md:w-[calc(100%-242px)] bg-slate-600">
          <!-- md:ml-64 留出 Sidebar 宽度 -->
          <el-scrollbar class="scrollbar p-3 pb-[10px] w-full">
            <NuxtPage />
          </el-scrollbar>
        </main>
      </div>
    </div>
  </ClientOnly>
</template>

<script setup lang="ts">
import ConsoleNav from '@/components/console-nav/index.vue';
import MyHeader from '@/components/console/header.vue';
import { homeStore } from '~/store/modules/home';
const home = homeStore();

// 初始化用户数据
home.getUserInfo();
</script>

<style scoped>
.console-layout {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

/* 确保 el-scrollbar 占满高度 */
.scrollbar {
  height: calc(100vh - 65px); /* 减去 Header 高度 (mt-16 = 4rem) */
  background-color: #f5f7fa;
}
</style>
