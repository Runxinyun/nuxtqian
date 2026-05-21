import { createPinia } from 'pinia';

/** 每个 Nuxt 请求创建独立 Pinia 实例，避免 SSR 跨请求共享 store 状态 */
export default defineNuxtPlugin((nuxtApp) => {
  const pinia = createPinia();
  nuxtApp.vueApp.use(pinia);
});
