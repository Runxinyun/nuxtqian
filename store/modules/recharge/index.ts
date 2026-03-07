import { defineStore } from 'pinia';
import wxCode from '../order-detail/modules/wxCode.vue';

export interface UsdtPayData {
  walletAddress: string;
  amountUsdt: number;
  orderNo: string;
  chain: string;
  rate?: number;
}

export const rechargeStore = defineStore('recharge', () => {
  /** USDT 支付页展示用数据，跳转 usdt-pay 后由页面读取并清空 */
  const usdtPayData = ref<UsdtPayData | null>(null);

  // 用户充值
  const rechargeH = async (data?: any) => {
    const { data: res } = await useApiFetch('/pay/recharge', { method: 'post', body: data });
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
      } else if (data.payType === 5) {
        // USDT 充值：返回对象时跳转 USDT 支付页
        if (res.data && typeof res.data === 'object' && res.data.walletAddress) {
          usdtPayData.value = {
            walletAddress: res.data.walletAddress,
            amountUsdt: res.data.amountUsdt,
            orderNo: res.data.orderNo,
            chain: res.data.chain || 'TRC20',
            rate: res.data.rate,
          };
          navigateTo('/console/usdt-pay');
        } else if (res.data && typeof res.data === 'string') {
          if (isIOS.value) {
            const { generateFormPageUrl } = useFormPage();
            const url = generateFormPageUrl(res.data);
            window.location.href = url;
          } else {
            const { openExternalWindow } = useExternalWindow();
            openExternalWindow(res.data, `USDT充值`);
          }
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

  const clearUsdtPayData = () => {
    usdtPayData.value = null;
  };

  /** 设置 USDT 支付数据（订单支付等与在线充值共用 USDT 支付页时调用） */
  const setUsdtPayData = (payload: UsdtPayData) => {
    usdtPayData.value = {
      walletAddress: payload.walletAddress,
      amountUsdt: payload.amountUsdt,
      orderNo: payload.orderNo,
      chain: payload.chain || 'TRC20',
      rate: payload.rate,
    };
  };

  return { rechargeH, usdtPayData, clearUsdtPayData, setUsdtPayData };
});
