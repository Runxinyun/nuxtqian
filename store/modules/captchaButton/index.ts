import { defineStore } from 'pinia';
import { loadScript } from '@/utils/loadScript';

export const captchaButtonStore = defineStore('captchaButton', () => {
  // 显示腾讯云验证码
  const error = ref<string | null>(null);
  let captcha: any = null;
  let scriptLoading = false;
  let scriptLoaded = false;
  
  // 等待 TencentCaptcha 可用
  const waitForTencentCaptcha = (): Promise<void> => {
    return new Promise((resolve, reject) => {
      // 如果已经可用，直接返回
      if (window.TencentCaptcha) {
        resolve();
        return;
      }
      
      // 轮询检查，最多等待5秒
      let attempts = 0;
      const maxAttempts = 50; // 5秒，每100ms检查一次
      const checkInterval = setInterval(() => {
        attempts++;
        if (window.TencentCaptcha) {
          clearInterval(checkInterval);
          resolve();
        } else if (attempts >= maxAttempts) {
          clearInterval(checkInterval);
          reject(new Error('验证码脚本加载超时'));
        }
      }, 100);
    });
  };
  
  // 确保脚本已加载
  const ensureScriptLoaded = async (): Promise<void> => {
    console.log('ensureScriptLoaded 开始，window.TencentCaptcha:', !!window.TencentCaptcha, 'scriptLoading:', scriptLoading);
    
    // 如果已经加载，直接返回
    if (window.TencentCaptcha) {
      console.log('window.TencentCaptcha 已存在，直接返回');
      scriptLoaded = true;
      return;
    }
    
    // 如果正在加载，等待加载完成
    if (scriptLoading) {
      console.log('脚本正在加载，等待完成...');
      await waitForTencentCaptcha();
      scriptLoaded = true;
      return;
    }
    
    // 开始加载脚本
    scriptLoading = true;
    try {
      console.log('开始加载脚本...');
      // loadScript 内部已经会等待 window.TencentCaptcha 可用
      await loadScript('https://turing.captcha.qcloud.com/TJCaptcha.js');
      console.log('loadScript 完成，检查 window.TencentCaptcha:', !!window.TencentCaptcha);
      
      // 再次确认 window.TencentCaptcha 可用（双重保险）
      if (!window.TencentCaptcha) {
        console.log('loadScript 完成后 window.TencentCaptcha 仍不可用，等待...');
        await waitForTencentCaptcha();
        console.log('waitForTencentCaptcha 完成，检查 window.TencentCaptcha:', !!window.TencentCaptcha);
      }
      
      scriptLoaded = true;
    } catch (err) {
      console.error('验证码脚本加载失败', err);
      error.value = '验证码脚本加载失败';
      throw err;
    } finally {
      scriptLoading = false;
    }
  };
  
  const showCaptcha = async (): Promise<{ ticket: string; randstr: string }> => {
    console.log('showCaptcha 开始，检查 window.TencentCaptcha:', !!window.TencentCaptcha);
    
    // 先确保脚本已加载
    try {
      await ensureScriptLoaded();
      console.log('ensureScriptLoaded 完成，检查 window.TencentCaptcha:', !!window.TencentCaptcha);
    } catch (err) {
      console.error('ensureScriptLoaded 失败', err);
      throw err;
    }
    
    // 再次确认 window.TencentCaptcha 可用
    if (!window.TencentCaptcha) {
      console.error('window.TencentCaptcha 仍然不可用，尝试再次等待...');
      try {
        await waitForTencentCaptcha();
        console.log('waitForTencentCaptcha 完成，检查 window.TencentCaptcha:', !!window.TencentCaptcha);
      } catch (waitErr) {
        console.error('waitForTencentCaptcha 失败', waitErr);
        error.value = '验证码脚本未加载';
        throw new Error('验证码脚本未加载');
      }
    }
    
    if (!window.TencentCaptcha) {
      console.error('window.TencentCaptcha 最终检查仍然不可用');
      error.value = '验证码脚本未加载';
      throw new Error('验证码脚本未加载');
    }
    
    return new Promise((resolve, reject) => {

      try {
        const captcha = new window.TencentCaptcha(
          '194629399',
          (res: { ret: number; ticket?: string; randstr?: string }) => {
            if (res.ret === 0) {
              // 验证成功
              console.log('验证成功', { ticket: res.ticket, randstr: res.randstr });
              resolve({ ticket: res.ticket!, randstr: res.randstr! });
            } else if (res.ret === 2) {
              // 用户关闭验证码
              console.log('用户关闭验证码');
              reject(new Error('用户关闭验证码'));
            } else {
              // 验证失败
              console.log('验证失败', res);
              reject(new Error('验证码验证失败'));
            }
          },
          {
            userLanguage: 'zh-cn',
          }
        );
        captcha.show();
      } catch (err) {
        console.error('验证码初始化失败', err);
        error.value = '验证码初始化失败';
        reject(err);
      }
    });
  };
  return { showCaptcha, ensureScriptLoaded };
});
