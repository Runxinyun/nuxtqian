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

    // 延迟设置自定义 loading 图标,等待系统配置加载完成
    nuxtApp.hook('app:mounted', () => {
      setTimeout(() => {
        const logoUrl = useSysBaseConfig('RUNXIN_SYS_LOGO');
        if (logoUrl) {
          // 创建自定义 loading 样式
          const style = document.createElement('style');
          style.innerHTML = `
            /* 隐藏默认的 spinner */
            .el-loading-spinner .circular {
              display: none !important;
            }
            
            /* 自定义 loading 图标为 LOGO */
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
              background-image: url('${logoUrl}');
              background-size: contain;
              background-repeat: no-repeat;
              background-position: center;
              animation: logo-spin 1.5s linear infinite;
            }
            
            /* LOGO 旋转动画 */
            @keyframes logo-spin {
              0% {
                transform: rotate(0deg);
              }
              100% {
                transform: rotate(360deg);
              }
            }
            
            /* loading 文本样式优化 */
            .el-loading-text {
              margin-top: 12px;
              font-size: 14px;
              color: #333333;
              font-weight: 500;
            }
          `;
          document.head.appendChild(style);
        }
      }, 100);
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


