<template></template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { loadScript } from '@/utils/loadScript';

const loading = ref(true);
const error = ref<string | null>(null);

onMounted(async () => {
  try {
    await loadScript('https://turing.captcha.qcloud.com/TJCaptcha.js');
    console.log('TJCaptcha 脚本已加载！');
    loading.value = false;
  } catch (err) {
    console.error('脚本加载失败', err);
    error.value = (err as Error).message;
    loading.value = false;
  }
});
</script>
