import { ref, h } from 'vue';
import { useI18n } from 'vue-i18n';
import GetPhoneCodeDialog from '@/components/login/getPhoneCodeDialog.vue';
import { loginStore } from '@/store/modules/login/index';

export function useSendCode(options = { countdownTime: 60 }) {
  const { t } = useI18n();
  const countdown = ref(0);
  const isSending = ref(false);
  const login = loginStore();
  // 开始倒计时
  const startCountdown = () => {
    countdown.value = options.countdownTime;
    const timer = setInterval(() => {
      countdown.value--;
      if (countdown.value <= 0) {
        clearInterval(timer);
      }
    }, 1000);
  };

  // 验证码弹窗示例
  const GetPhoneCodeDialogData = reactive({
    validCode: '',
    validCodeReqNo: '',
  });

  // 显示验证码弹窗
  const showCaptchaDialog = () => {
    return new Promise((resolve, reject) => {
      window.$messagebox({
        title: t('captcha_title'),
        message: h(GetPhoneCodeDialog), // 使用动态组件
        showCancelButton: true,
        confirmButtonText: t('confirm'),
        cancelButtonText: t('cancel'),
        beforeClose: async (action, instance: any, done) => {
          if (action === 'confirm') {
            if (instance.message.component.exposed.ipt.value === '') {
              window.$message?.warning({
                message: t('captcha-required'),
                customClass: '!z-[99999999]',
              });
              return false;
            }

            instance.confirmButtonLoading = true;
            instance.confirmButtonText = t('loading');
            try {
              // const captchaId = (getPhoneCodeDialog() as any).captcha?.value?.captchaId; // 获取当前验证码 ID
              // await verifyCaptcha(captchaInput, captchaId);
              GetPhoneCodeDialogData.validCode = instance.message.component.exposed.ipt.value;
              GetPhoneCodeDialogData.validCodeReqNo = instance.message.component.exposed.picData.value.validCodeReqNo;
              done();
              resolve(true);
            } catch (error) {
              window.$message?.error(t('captcha_verify_failed') + (error instanceof Error ? `: ${error.message}` : ''));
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

  const sendCode = async (phone: string, validateFn?: () => Promise<boolean>) => {
    try {
      isSending.value = true;
      if (validateFn) {
        const isValid = await validateFn();
        if (!isValid) {
          window.$message?.error(t('phone_format_error'));
          return;
        }
      }
      if (!/^1[3-9]\d{9}$/.test(phone)) {
        window.$message?.error(t('phone_format_error'));
        return;
      }
      await showCaptchaDialog();
      console.log('发送验证码逻辑', phone, GetPhoneCodeDialogData.validCode, GetPhoneCodeDialogData.validCodeReqNo);

      // 发送验证码逻辑
      const { data: res } = await login.sendPhoneCode({
        phone: phone,
        validCode: GetPhoneCodeDialogData.validCode,
        validCodeReqNo: GetPhoneCodeDialogData.validCodeReqNo,
      });
      if (res.code === 200) {
        window.$message?.success(t('code_sent_success'));
        startCountdown();
        console.log(res.data, 'MMMMM');
        return {
          data: res.data,
        };
      } else {
        return false;
      }
    } catch (error: any) {
      if (error.message !== '用户取消') {
        window.$message?.error(t('send_code_failed') + (error instanceof Error ? `: ${error.message}` : ''));
      }
      return false;
    } finally {
      isSending.value = false;
    }
  };

  return { countdown, isSending, sendCode };
}
