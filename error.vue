<script lang="ts" setup>
const reloadH = () => {
  if (import.meta.client) {
    window.location.reload();
  }
};
</script>

<template>
  <div class="min-h-screen flex flex-col items-center justify-center px-4 py-8 bg-gray-50 text-center">
    <div class="w-full max-w-md">
      <img
        src="@/assets/svg/service-error.svg"
        alt="服务错误"
        class="w-full max-h-[500px] object-contain mx-auto mb-8"
      />
      <h1 class="text-3xl font-semibold text-red-600 mb-2">500 - 服务器内部错误</h1>
      <p class="text-gray-600 mb-6">发生了意外错误，请稍后再试或联系开发人员。</p>
      <button
        @click="reloadH"
        class="inline-flex items-center px-6 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-md transition"
      >
        重新加载页面
      </button>
    </div>
  </div>
</template>

<style scoped></style>
