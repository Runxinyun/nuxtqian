// plugins/element-plus.client.ts
import { defineNuxtPlugin } from '#app';
import 'element-plus/dist/index.css';

// 导入 MessageBox 相关方法

export default defineNuxtPlugin((nuxtApp) => {
  // 仅在客户端运行
  if (process.client) {
    // 注册 ElementPlus 插件
    nuxtApp.vueApp.use(ElMessageBox);

    // 将 ElMessageBox 挂载到全局 window 对象
    window.$messagebox = ElMessageBox;
    window.$message = ElMessage;
    window.$notification = ElNotification;
  }
});

// 扩展全局 Window 类型（可选，解决 TypeScript 报错）
declare global {
  interface Window {
    $messagebox: typeof ElMessageBox;
    $message: typeof ElMessage;
    $notification: typeof ElNotification;
  }
}
