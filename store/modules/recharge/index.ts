import { defineStore } from 'pinia';
import wxCode from '../order-detail/modules/wxCode.vue';

export const rechargeStore = defineStore('recharge', () => {
  // 用户充值
  const rechargeH = async (data?: any) => {
    const { data: res } = await useApiFetch('/member/pay/recharge', { method: 'post', body: data });
    const { isIOS, isPC, isMobile, isWeChatOfficial, isMiniProgram, isApp } = useEnvironment('YourAppName');
    console.log(isIOS.value, isPC.value, isMobile.value, isWeChatOfficial.value, isMiniProgram.value, isApp.value);
    if (res.code === 200) {
      if (data.payType === 1) {
        if (isMobile.value) {
          // h5
          window.location.href = res.data;
        } else {
          let link = ref('');
          link.value = res.data;

          // 微信充值
          window.$messagebox({
            title: '扫码支付',
            message: h(wxCode, { link: link.value }),

            showConfirmButton: false,
            beforeClose: async (action, instance, done) => {
              if (action === 'confirm') {
                instance.confirmButtonLoading = true;
                instance.confirmButtonText = 'Loading...';

                instance.confirmButtonLoading = false;
                instance.confirmButtonText = '确定';
              } else {
                done();
              }
            },
          });
        }
      } else {
        if (isIOS.value) {
          // ios
          //  支付宝支付
          const { generateFormPageUrl } = useFormPage();
          const url = generateFormPageUrl(res.data);
          window.location.href = url;
        } else {
          const { openExternalWindow } = useExternalWindow();
          openExternalWindow(res.data, `云服务器支付`);
        }
      }

      return true;
    } else {
      return false;
    }
  };

  return { rechargeH };
});
