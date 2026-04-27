import { defineStore } from 'pinia';
import wxCode from '../order-detail/modules/wxCode.vue';

export interface UsdtPayData {
  walletAddress: string;
  amountUsdt: number;
  orderNo: string;
  chain: string;
  rate?: number;
  source?: 'recharge' | 'order';
  rechargeId?: string;
}

interface FaceQrPayData {
  orderNo?: string;
  outTradeNo?: string;
  payType?: number;
  payMode?: string;
  qrCode?: string;
  expireTime?: string;
  rechargeId?: string;
}

const getWechatPayLink = (payload: unknown) => {
  if (typeof payload === 'string') return payload;
  if (payload && typeof payload === 'object' && 'payData' in payload && typeof payload.payData === 'string') {
    return payload.payData;
  }
  return '';
};

const getRechargeId = (payload: unknown) => {
  if (payload && typeof payload === 'object') {
    if ('rechargeId' in payload && typeof payload.rechargeId === 'string') {
      return payload.rechargeId;
    }
    if ('orderNo' in payload && typeof payload.orderNo === 'string') {
      return payload.orderNo;
    }
  }
  return '';
};

const isPayFormHtml = (value: string) => /<form[\s>]/i.test(value);

const submitPayForm = (formHtml: string) => {
  if (!import.meta.client) return false;

  const container = document.createElement('div');
  container.style.display = 'none';
  container.innerHTML = formHtml;

  const form = container.querySelector('form');
  if (!(form instanceof HTMLFormElement)) return false;
  form.style.display = 'none';

  if (!form.getAttribute('target')) {
    form.setAttribute('target', '_self');
  }

  document.body.appendChild(form);
  HTMLFormElement.prototype.submit.call(form);
  return true;
};

const isFaceQrPayData = (payload: unknown): payload is FaceQrPayData => {
  if (!payload || typeof payload !== 'object') return false;
  const value = payload as FaceQrPayData;
  return Number(value.payType) === 2 && value.payMode === 'FACE_QR' && typeof value.qrCode === 'string' && value.qrCode.length > 0;
};

export const rechargeStore = defineStore('recharge', () => {
  /** USDT 支付页展示用数据，跳转 usdt-pay 后由页面读取并清空 */
  const usdtPayData = ref<UsdtPayData | null>(null);

  const startRechargePoll = (rechargeId: string) => {
    let pollTimer: ReturnType<typeof setInterval> | null = null;
    let pollStopped = false;
    let pollInFlight = false;

    const stopRechargePoll = () => {
      pollStopped = true;
      if (pollTimer !== null) {
        clearInterval(pollTimer);
        pollTimer = null;
      }
    };

    const checkRechargePaid = async () => {
      if (!rechargeId || pollStopped || pollInFlight) return;
      pollInFlight = true;
      try {
        const { data: detailRes } = await useApiFetch('/recharge/detail', {
          params: { id: rechargeId },
        });
        if (pollStopped) return;
        if (detailRes?.code === 200 && Number(detailRes.data?.status) === 2) {
          stopRechargePoll();
          window.$messagebox.close();
          window.$message.success('充值成功');
        }
      } finally {
        pollInFlight = false;
      }
    };

    pollTimer = setInterval(() => {
      checkRechargePaid();
    }, 3000);
    checkRechargePaid();

    return stopRechargePoll;
  };

  const showRechargeQrDialog = ({
    link,
    payChannel,
    orderNo,
    expireTime,
    rechargeId,
  }: {
    link: string;
    payChannel: 'wechat' | 'alipay';
    orderNo: string;
    expireTime?: string;
    rechargeId: string;
  }) => {
    const stopRechargePoll = startRechargePoll(rechargeId);
    window.$messagebox({
      title: '扫码支付',
      message: h(wxCode, {
        link,
        payChannel,
        orderNo,
        expireTime: expireTime || '',
      }),

      showConfirmButton: false,
      beforeClose: async (action, instance, done) => {
        stopRechargePoll();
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
  };

  // 用户充值
  const rechargeH = async (data?: any) => {
    const { data: res } = await useApiFetch('/pay/recharge', { method: 'post', body: data });
    const { isIOS, isPC, isMobile, isWeChatOfficial, isMiniProgram, isApp } = useEnvironment('YourAppName');
    console.log(isIOS.value, isPC.value, isMobile.value, isWeChatOfficial.value, isMiniProgram.value, isApp.value);
    if (res.code === 200) {
      if (data.payType === 1) {
        const wechatPayLink = getWechatPayLink(res.data);
        const rechargeId = getRechargeId(res.data);
        if (wechatPayLink && isPayFormHtml(wechatPayLink) && submitPayForm(wechatPayLink)) {
          return true;
        }

        if (isMobile.value) {
          // h5
          if (wechatPayLink) window.location.href = wechatPayLink;
        } else {
          let link = ref('');
          link.value = wechatPayLink;
          if (rechargeId && link.value) {
            // 微信充值
            showRechargeQrDialog({
              link: link.value,
              payChannel: 'wechat',
              orderNo: rechargeId,
              rechargeId,
            });
          }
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
            source: 'recharge',
            rechargeId: getRechargeId(res.data),
          };
          navigateTo('/console/usdt-pay?source=recharge');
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
        // 支付宝充值：兼容网页支付 HTML 和 FACE_QR 对象两种返回
        if (isFaceQrPayData(res.data)) {
          const rechargeId = getRechargeId(res.data);
          if (rechargeId) {
            showRechargeQrDialog({
              link: res.data.qrCode || '',
              payChannel: 'alipay',
              orderNo: String(res.data.orderNo || res.data.outTradeNo || rechargeId),
              expireTime: res.data.expireTime,
              rechargeId,
            });
          }
        } else if (typeof res.data === 'string') {
          if (isIOS.value) {
            const { generateFormPageUrl } = useFormPage();
            const url = generateFormPageUrl(res.data);
            window.location.href = url;
          } else {
            const { openExternalWindow } = useExternalWindow();
            openExternalWindow(res.data, `云服务器支付`);
          }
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
      source: payload.source,
      rechargeId: payload.rechargeId,
    };
  };

  return { rechargeH, usdtPayData, clearUsdtPayData, setUsdtPayData };
});
