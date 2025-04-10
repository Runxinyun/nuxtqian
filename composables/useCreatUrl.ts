import { ref, onUnmounted } from 'vue';

export function useFormPage() {
  const pageUrl = ref<string | null>(null);

  const generateFormPageUrl = (formHtml: string) => {
    // 释放之前的 URL，避免内存泄漏
    if (pageUrl.value) {
      URL.revokeObjectURL(pageUrl.value);
    }

    // 生成完整的 HTML 页面
    const fullHtml = `
      <!DOCTYPE html>
      <html lang="zh">
      <head>
        <meta charset="UTF-8">
        <title>动态表单</title>
      </head>
      <body>
        ${formHtml}
      </body>
      </html>
    `;

    // 创建 Blob URL
    const blob = new Blob([fullHtml], { type: 'text/html' });
    pageUrl.value = URL.createObjectURL(blob);

    return pageUrl.value;
  };

  // 组件销毁时清理 URL
  onUnmounted(() => {
    if (pageUrl.value) {
      URL.revokeObjectURL(pageUrl.value);
    }
  });

  return { generateFormPageUrl };
}
