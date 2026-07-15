import { defineStore } from 'pinia';
import wxCode from './modules/wxCode.vue';
import { rechargeStore } from '@/store/modules/recharge/index';

interface FaceQrPayData {
  orderNo?: string;
  outTradeNo?: string;
  payType?: number;
  payMode?: string;
  qrCode?: string;
  expireTime?: string;
}

const getWechatPayLink = (payload: unknown) => {
  if (typeof payload === 'string') return payload;
  if (payload && typeof payload === 'object' && 'payData' in payload && typeof payload.payData === 'string') {
    return payload.payData;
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

const buildPayBody = ({
  orderNo,
  actionType,
  renewAuto,
  payType,
  platform,
  couponCode,
}: {
  orderNo: string;
  actionType: string;
  renewAuto: boolean;
  payType: number;
  platform: string;
  couponCode?: string;
}) => {
  const body: Record<string, any> = {
    orderNo,
    actionType,
    renewAuto,
    payType,
    platform,
  };
  const normalizedCouponCode = String(couponCode ?? '').trim();
  if (normalizedCouponCode) body.couponCode = normalizedCouponCode;
  return body;
};

export const orderDetailStore = defineStore('orderDetail', () => {
  // 点击支付函数
  const clickPay = async (data: any, t?: any) => {
    console.log(data, '点击支付函数点击支付函数');
    const isBareMetal = data.productType === 2;
    const isDomain = data.productType === 3;
    const isDns = data.productType === 4;
    const renewAuto = isDomain || isDns ? false : (isBareMetal ? data.memberIndependentOrderServerConfig?.renewAuto : data.memberServerConfig?.renewAuto);
    // 允许支付
    // 第一个data是创建订单时候的传参。
    // 第二个orderObj是订单详情响应结果

    window.$messagebox.confirm(t('store.confirm_payment_order'), t('store.prompt'), {
      confirmButtonText: t('store.confirm'),
      cancelButtonText: t('store.cancel'),
      type: 'warning',

      beforeClose: async (action, instance, done) => {
        if (action === 'confirm') {
          console.log('点击了确认');

          const { isIOS, isPC, isMobile, isWeChatOfficial, isMiniProgram, isApp } = useEnvironment('YourAppName');
          console.log(
            isIOS.value,
            isPC.value,
            isMobile.value,
            isWeChatOfficial.value,
            isMiniProgram.value,
            isApp.value
          );
          let platform = '';
          if (isPC.value) {
            // pc
            platform = 'PC';
          } else if (isMobile.value) {
            // 手机浏览器展示内容
            platform = 'H5';
          } else if (isWeChatOfficial.value) {
            // 微信公众号展示内容
            platform = 'OA';
          } else if (isMiniProgram.value) {
            // 小程序展示内容
            platform = 'MP';
          } else if (isApp.value) {
            // APP展示内容
            platform = 'APP';
          }
          console.log(platform, 'platformplatformplatformplatform');
          instance.confirmButtonLoading = true;
          instance.confirmButtonText = 'Loading...';
          const startOrderPayPoll = (orderNoForPoll: string) => {
            let pollTimer: ReturnType<typeof setInterval> | null = null;
            let pollStopped = false;
            let pollInFlight = false;

            const stopOrderPayPoll = () => {
              pollStopped = true;
              if (pollTimer !== null) {
                clearInterval(pollTimer);
                pollTimer = null;
              }
            };

            const checkOrderPaid = async () => {
              if (pollStopped || pollInFlight) return;
              pollInFlight = true;
              try {
                const { data: detailRes } = await useApiFetch('/order/detail', {
                  params: { orderNo: orderNoForPoll },
                });
                if (pollStopped) return;
                if (detailRes?.code === 200 && Number(detailRes.data?.orderStatus) === 1) {
                  stopOrderPayPoll();
                  window.$messagebox.close();
                  window.$message.success(t('store.payment_success'));
                  window.location.reload();
                }
              } finally {
                pollInFlight = false;
              }
            };

            pollTimer = setInterval(() => {
              checkOrderPaid();
            }, 3000);
            checkOrderPaid();

            return stopOrderPayPoll;
          };

          const showQrPayDialog = ({
            link,
            payChannel,
            orderNo,
            expireTime,
          }: {
            link: string;
            payChannel: 'wechat' | 'alipay';
            orderNo: string;
            expireTime?: string;
          }) => {
            const stopOrderPayPoll = startOrderPayPoll(orderNo);
            window.$messagebox({
              title: '扫码支付',
              message: h(wxCode, {
                link,
                payChannel,
                orderNo,
                expireTime: expireTime || '',
              }),
              showConfirmButton: false,
              beforeClose: async (closeAction, closeInstance, closeDone) => {
                stopOrderPayPoll();
                if (closeAction === 'confirm') {
                  closeInstance.confirmButtonLoading = true;
                  closeInstance.confirmButtonText = 'Loading...';
                  closeInstance.confirmButtonLoading = false;
                  closeInstance.confirmButtonText = '确定';
                } else {
                  closeDone();
                }
              },
            });
          };
          if (data.type === 1) {
            // 微信支付

            if (platform === 'H5') {
              // 微信支付
              const { data: res } = await useApiFetch('/order/pay', {
                method: 'post',
                body: buildPayBody({
                  orderNo: data.orderNo,
                  actionType: '1',
                  renewAuto,
                  payType: data.type,
                  platform,
                  couponCode: data.couponCode,
                }),
              });
              if (res.code === 200) {
                console.log(res, '///////');
                const wechatPayLink = getWechatPayLink(res.data);
                if (wechatPayLink && isPayFormHtml(wechatPayLink) && submitPayForm(wechatPayLink)) {
                  return;
                }
                // 跳转到res.data
                if (wechatPayLink) window.location.href = wechatPayLink;
              }
            } else {
              let link = ref('');

              const { data: res } = await useApiFetch('/order/pay', {
                method: 'post',
                body: buildPayBody({
                  orderNo: data.orderNo,
                  actionType: '1',
                  renewAuto,
                  payType: data.type,
                  platform,
                  couponCode: data.couponCode,
                }),
              });

              if (res.code === 200) {
                console.log(res, '///////');
                link.value = getWechatPayLink(res.data);
                if (link.value && isPayFormHtml(link.value) && submitPayForm(link.value)) {
                  return;
                }
                if (link.value) {
                  // PC 微信扫码无法自动跳回，轮询订单详情（即 /member/order/detail）直至已支付
                  showQrPayDialog({
                    link: link.value,
                    payChannel: 'wechat',
                    orderNo: String(data.orderNo ?? ''),
                  });
                }
              }
            }
          } else if (data.type === 2) {
            // 支付宝支付：兼容网页支付 HTML 和 FACE_QR 对象两种返回
            const { data: res } = await useApiFetch('/order/pay', {
              method: 'post',
              body: buildPayBody({
                orderNo: data.orderNo,
                actionType: '1',
                renewAuto,
                payType: data.type,
                platform,
                couponCode: data.couponCode,
              }),
            });

            if (res.code === 200) {
              if (isFaceQrPayData(res.data)) {
                showQrPayDialog({
                  link: res.data.qrCode || '',
                  payChannel: 'alipay',
                  orderNo: String(res.data.orderNo || res.data.outTradeNo || data.orderNo || ''),
                  expireTime: res.data.expireTime,
                });
              } else if (typeof res.data === 'string') {
                if (isIOS.value) {
                  console.log(res, 'iosres');
                  const { generateFormPageUrl } = useFormPage();
                  const url = generateFormPageUrl(res.data);
                  window.location.href = url;
                } else {
                  const { openExternalWindow } = useExternalWindow();
                  openExternalWindow(res.data, `云服务器支付`);
                }
              }
            } else if (res.msg === '用户余额不足') {
              window.$message.error('用户余额不足,需要跳转到充值页面');
            }
          } else if (data.type === 5) {
            // USDT 订单支付：与在线充值一致，返回钱包地址等数据后跳转 USDT 支付页
            const { data: res } = await useApiFetch('/order/pay', {
              method: 'post',
              body: buildPayBody({
                orderNo: data.orderNo,
                actionType: '1',
                renewAuto,
                payType: data.type,
                platform,
                couponCode: data.couponCode,
              }),
            });
            if (res.code === 200 && res.data && typeof res.data === 'object' && res.data.walletAddress) {
              const recharge = rechargeStore();
              recharge.setUsdtPayData({
                walletAddress: res.data.walletAddress,
                amountUsdt: res.data.amountUsdt,
                orderNo: res.data.orderNo,
                chain: res.data.chain || 'TRC20',
                rate: res.data.rate,
                source: 'order',
              });
              done();
              instance.confirmButtonLoading = false;
              navigateTo('/console/usdt-pay?source=order');
              return;
            }
          } else {
            // 余额支付
            const { data: res } = await useApiFetch('/order/pay', {
              method: 'post',
              body: buildPayBody({
                orderNo: data.orderNo,
                actionType: '4',
                renewAuto,
                payType: data.type,
                platform,
                couponCode: data.couponCode,
              }),
            });
            if (res.code === 200) {
              // // 创建一个新的窗口
              console.log(res.data);
              window.$message.success(t('store.payment_success'));
              window.location.reload();
            } else if (res.msg === '用户余额不足') {
              window.$message.error('用户余额不足,需要跳转到充值页面');
            }
          }
          done();

          instance.confirmButtonLoading = false;
        } else {
          done();
        }
      },
    });
  };
  return {
    clickPay,
  };
});
