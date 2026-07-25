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

    // 配置异步到达后再注入 loading LOGO（保留后端 base64，不再只读一次快照）
    nuxtApp.hook('app:mounted', () => {
      const logoUrl = useSysBaseConfigRef('RUNXIN_SYS_LOGO');
      let styleEl: HTMLStyleElement | null = null;

      watch(
        logoUrl,
        (url) => {
          if (!url) return;
          if (!styleEl) {
            styleEl = document.createElement('style');
            styleEl.setAttribute('data-el-loading-logo', '1');
            document.head.appendChild(styleEl);
          }
          styleEl.innerHTML = `
            .el-loading-spinner .circular {
              display: none !important;
            }
            .el-loading-spinner {
              display: flex;
              justify-content: center;
              align-items: center;
            }
            .el-loading-spinner::before {
              content: '';
              display: block;
              width: 48px;
              height: 48px;
              background-image: url('${url}');
              background-size: contain;
              background-repeat: no-repeat;
              background-position: center;
              animation: logo-spin 1.5s linear infinite;
            }
            @keyframes logo-spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
            .el-loading-text {
              margin-top: 12px;
              font-size: 14px;
              color: #333333;
              font-weight: 500;
            }
          `;
        },
        { immediate: true },
      );
    });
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


