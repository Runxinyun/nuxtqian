export function loadScript(url: string): Promise<void> {
  return new Promise((resolve, reject) => {
    // 检查脚本是否已加载
    if (document.querySelector(`script[src="${url}"]`)) {
      resolve(undefined); // 显式传递 undefined
      return;
    }

    const script = document.createElement('script');
    script.src = url;
    script.async = true;

    script.onload = () => resolve(undefined); // 显式传递 undefined
    script.onerror = () => reject(new Error(`Failed to load script: ${url}`));

    document.head.appendChild(script);
  });
}
