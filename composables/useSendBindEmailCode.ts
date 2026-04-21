import { ref, h, reactive } from 'vue';
import { useI18n } from 'vue-i18n';
import GetPhoneCodeDialog from '@/components/login/getPhoneCodeDialog.vue';
import { loginStore } from '@/store/modules/login/index';
import { captchaButtonStore } from '@/store/modules/captchaButton/index';

const CaptchaButton = captchaButtonStore();
const EMAIL_REG = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function useSendBindEmailCode(options = { countdownTime: 60 }) {
  const { t } = useI18n();
  const countdown = ref(0);
  const isSending = ref(false);
  const login = loginStore();

  const startCountdown = () => {
    countdown.value = options.countdownTime;
    const timer = setInterval(() => {
      countdown.value--;
      if (countdown.value <= 0) clearInterval(timer);
    }, 1000);
  };

  const GetPhoneCodeDialogData = reactive({ validCode: '', validCodeReqNo: '' });

  const showCaptchaDialog = () => {
    return new Promise((resolve, reject) => {
      window.$messagebox({
        title: t('captcha_title'),
        message: h(GetPhoneCodeDialog),
        customClass: 'captcha-message-box',
        showCancelButton: true,
        confirmButtonText: t('confirm'),
        cancelButtonText: t('cancel'),
        beforeClose: async (action: string, instance: any, done: () => void) => {
          if (action === 'confirm') {
            if (instance.message.component.exposed.ipt.value === '') {
              window.$message?.warning({ message: t('captcha-required'), customClass: '!z-[99999999]' });
              return false;
            }
            instance.confirmButtonLoading = true;
            instance.confirmButtonText = t('loading');
            try {
              GetPhoneCodeDialogData.validCode = instance.message.component.exposed.ipt.value;
              GetPhoneCodeDialogData.validCodeReqNo = instance.message.component.exposed.picData.value.validCodeReqNo;
              done();
              resolve(true);
            } catch (err) {
              window.$message?.error(t('captcha_verify_failed') + (err instanceof Error ? `: ${err.message}` : ''));
              instance.confirmButtonLoading = false;
              instance.confirmButtonText = t('confirm');
            }
          } else {
            done();
            reject(new Error('用户取消'));
          }
        },
      });
    });
  };

  const sendCode = async (email: string, validateFn?: () => Promise<boolean>) => {
    const captchaType = useSysBaseConfig('RUNXIN_SYS_DEFAULT_CAPTCHA_TYPE');
    console.log('useSendBindEmailCode.sendCode 开始', { email, captchaType });
    
    if (captchaType === 'LOCAL') {
      try {
        isSending.value = true;
        
        if (validateFn) {
          const ok = await validateFn();
          if (!ok) {
            window.$message?.error(t('email_format_error'));
            return;
          }
        }
        if (!EMAIL_REG.test(email)) {
          window.$message?.error(t('email_format_error'));
          return;
        }
        await showCaptchaDialog();
        const { data: res } = await login.sendBindEmailCode({
          email,
          validCode: GetPhoneCodeDialogData.validCode,
          validCodeReqNo: GetPhoneCodeDialogData.validCodeReqNo,
        });
        if (res.code === 200) {
          window.$message?.success(t('code_sent_success'));
          startCountdown();
          return { data: res.data };
        } else {
          window.$message?.error(res.msg || t('send_code_failed'));
          return false;
        }
      } catch (e: any) {
        if (e.message !== '用户取消') {
          window.$message?.error(t('send_code_failed') + (e instanceof Error ? `: ${e.message}` : ''));
        }
        return false;
      } finally {
        isSending.value = false;
      }
    }
    if (captchaType === 'TENCENT') {
      return new Promise(async (resolve) => {
        try {
          const res2 = await CaptchaButton.showCaptcha();
          isSending.value = true;
          const { data: res } = await login.sendBindEmailCode({
            email,
            validCode: res2.ticket,
            validCodeReqNo: res2.randstr,
          });
          if (res.code === 200) {
            window.$message?.success(t('code_sent_success'));
            startCountdown();
            // res.data 是服务器返回的邮箱验证码请求号（雪花ID），不是腾讯验证码的 ticket
            resolve({ data: res.data });
          } else {
            console.error('发送邮箱验证码失败', res);
            resolve(false);
          }
        } catch (e) {
          console.error('发送邮箱验证码异常', e);
          resolve(false);
        } finally {
          isSending.value = false;
        }
      });
    }
    
    // 如果配置类型不匹配或未配置
    console.error('验证码配置错误或未配置', { captchaType });
    window.$message?.error('验证码配置错误，请联系管理员');
    return Promise.resolve(false);
  };

  return { countdown, isSending, sendCode };
}
