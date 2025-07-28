import { defineStore } from 'pinia';

export const captchaButtonStore = defineStore('captchaButton', () => {
  // 显示腾讯云验证码
  const error = ref<string | null>(null);
  let captcha: any = null;
  const showCaptcha = (): Promise<{ ticket: string; randstr: string }> => {
    return new Promise((resolve, reject) => {
      if (!window.TencentCaptcha) {
        error.value = '验证码脚本未加载';
        reject(new Error('验证码脚本未加载'));
        return;
      }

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
  return { showCaptcha };
});
