<template>
  <div class="console-layout">
    <!-- Header (Fixed) -->
    <header class="bg-blue-500 text-white p-4 fixed top-0 left-0 right-0 z-10">
      <h1 class="text-xl font-bold">Header</h1>
    </header>

    <!-- Main Content: Sidebar + Page -->
    <div class="flex mt-16">
      <!-- mt-16 留出 Header 高度 -->
      <!-- Left Sidebar (Fixed) -->
      <nav class="bg-gray-200 p-4 w-64 shrink-0 fixed top-16 bottom-0 hidden md:block">
        <h2 class="text-lg font-semibold">Nav</h2>
      </nav>

      <!-- Right Content (Scrollable) -->
      <main class="bg-pink-600 flex-1 p-4 md:ml-64">
        <!-- md:ml-64 留出 Sidebar 宽度 -->
        <el-scrollbar class="h-full">
          <NuxtPage />
        </el-scrollbar>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
// 可选：添加日志确认布局加载
console.log('Console layout loaded');
</script>

<style scoped>
.console-layout {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

/* 确保 el-scrollbar 占满高度 */
.el-scrollbar {
  height: calc(100vh - 4rem); /* 减去 Header 高度 (mt-16 = 4rem) */
}
</style>
