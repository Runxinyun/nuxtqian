import { defineStore } from 'pinia';

export const appStore = defineStore('app', () => {
  // 应用模板
  const template = ref('template1');
  return { template };
});
