export function loadScript(url: string): Promise<void> {
  return new Promise((resolve, reject) => {
    console.log('loadScript 开始', url);
    
    // 检查脚本是否已加载
    const existingScript = document.querySelector(`script[src="${url}"]`);
    if (existingScript) {
      console.log('脚本标签已存在，等待 window.TencentCaptcha 可用...');
      // 脚本标签已存在，但需要等待脚本执行完成
      // 对于腾讯验证码，需要等待 window.TencentCaptcha 可用
      if (url.includes('TJCaptcha.js')) {
        let attempts = 0;
        const maxAttempts = 50; // 5秒
        const checkInterval = setInterval(() => {
          attempts++;
          console.log(`等待 window.TencentCaptcha，尝试 ${attempts}/${maxAttempts}`, !!window.TencentCaptcha);
          if (window.TencentCaptcha) {
            console.log('window.TencentCaptcha 已可用');
            clearInterval(checkInterval);
            resolve(undefined);
          } else if (attempts >= maxAttempts) {
            console.error('等待 window.TencentCaptcha 超时');
            clearInterval(checkInterval);
            reject(new Error('验证码脚本加载超时'));
          }
        }, 100);
      } else {
        resolve(undefined);
      }
      return;
    }

    const script = document.createElement('script');
    script.src = url;
    script.async = true;

    script.onload = () => {
      console.log('脚本 onload 事件触发', url);
      // 对于腾讯验证码，需要等待 window.TencentCaptcha 可用
      if (url.includes('TJCaptcha.js')) {
        console.log('等待 window.TencentCaptcha 可用...');
        let attempts = 0;
        const maxAttempts = 50; // 5秒
        const checkInterval = setInterval(() => {
          attempts++;
          console.log(`等待 window.TencentCaptcha，尝试 ${attempts}/${maxAttempts}`, !!window.TencentCaptcha);
          if (window.TencentCaptcha) {
            console.log('window.TencentCaptcha 已可用');
            clearInterval(checkInterval);
            resolve(undefined);
          } else if (attempts >= maxAttempts) {
            console.error('等待 window.TencentCaptcha 超时');
            clearInterval(checkInterval);
            reject(new Error('验证码脚本加载超时'));
          }
        }, 100);
      } else {
        resolve(undefined);
      }
    };
    script.onerror = () => reject(new Error(`Failed to load script: ${url}`));

    document.head.appendChild(script);
  });
}
