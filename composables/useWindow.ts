import { ref } from 'vue';

// 检测是否是苹果设备
const isAppleDevice = /iPhone|iPad|Macintosh/.test(navigator.userAgent);

interface UseExternalWindowResult {
  openExternalWindow: (htmlContent: string, title?: string, url?: string) => void;
  isWindowOpened: boolean;
}

export function useExternalWindow(): UseExternalWindowResult {
  const isWindowOpened = ref(false);

  const openExternalWindow = async (htmlContent: string, title: string = '新窗口', url?: string): Promise<void> => {
    let externalWindow: Window | null = null;

    // 如果是苹果设备，先打开空白窗口
    if (isAppleDevice) {
      externalWindow = window.open('', '_blank');
      if (!externalWindow) {
        console.error('无法打开新窗口，请检查浏览器是否阻止弹出窗口。');
        isWindowOpened.value = false;
        return;
      }
      isWindowOpened.value = true;

      // 异步完成后更新窗口内容
      try {
        if (url) {
          // 如果有目标 URL，跳转到目标地址
          // await new Promise((resolve) => setTimeout(resolve, 1000)) // 模拟异步操作
          externalWindow.location.href = url;
        } else {
          // 写入 HTML 内容
          // await new Promise((resolve) => setTimeout(resolve, 1000)) // 模拟异步操作
          externalWindow.document.open();
          externalWindow.document.write(`
            <html>
              <head><title>${title}</title></head>
              <body>${htmlContent}</body>
            </html>
          `);
          externalWindow.document.close();
        }
      } catch (error) {
        console.error('更新窗口内容时出错:', error);
        externalWindow.close();
        isWindowOpened.value = false;
      }
    } else {
      // 非苹果设备直接打开新窗口
      externalWindow = window.open('', '_blank');
      if (externalWindow) {
        isWindowOpened.value = true;
        if (url) {
          externalWindow.location.href = url;
        } else {
          externalWindow.document.open();
          externalWindow.document.write(`
            <html>
              <head><title>${title}</title></head>
              <body>${htmlContent}</body>
            </html>
          `);
          externalWindow.document.close();
        }
      } else {
        console.error('无法打开新窗口，请检查浏览器是否阻止弹出窗口。');
        isWindowOpened.value = false;
      }
    }
  };

  return {
    openExternalWindow,
    isWindowOpened: isWindowOpened.value,
  };
}
