import { defineStore } from 'pinia';
import { useI18n } from 'vue-i18n';
import GetPhoneCodeDialog from '@/components/login/getPhoneCodeDialog.vue';
import { captchaButtonStore } from '@/store/modules/captchaButton/index';
export const loginStore = defineStore('login', () => {
  const { t } = useI18n();
  const getCaptchaButton = () => captchaButtonStore();
  const localePath = useLocalePath(); // 获取生成路径的方法

  // 退出登录
  const logout = () => {
    // 1. 清除 token
    const token = useCookie('token');
    token.value = null; // 建议用 null

    // 4. (可选) 如果希望彻底清除所有状态，可以强制刷新页面
    // 这种方式最稳妥，能保证所有 Pinia 状态和 useState 归零并重新通过 SSR 获取
    navigateTo('/');
    window.$message?.success('退出登录成功！');
  };

  // 获取放刷验证码
  const getPhoneCode = async () => {
    const { data: res } = await useApiFetch('/auth/c/getPicCaptcha');
    if (res.code === 200) {
      return res.data;
    }
  };

  // 发送手机验证码
  const sendPhoneCode = async (params: any, flag?: number) => {
    // 用户注册时候调用获取手机号验证码接口为:/member/auth/c/getPhoneValidCode
    // 用户登陆时候调用获取手机号验证码接口为:/member/auth/c/getLoginValidCode
    // 用户找回密码时候调用获取手机号验证码为:/member/auth/c/getLoginValidCode
    // flag: 0-用户注册 1-用户登陆 2-用户找回

    let flagStr =
      flag === 0
        ? '/auth/c/getRegisterValidCode'
        : flag === 1
        ? '/auth/c/getLoginValidCode'
        : '/auth/c/getResetLoginValidCode';

    return await useApiFetch(flagStr, {
      params,
    });
  };

  // 发送邮箱验证码（C端注册）
  const sendEmailCode = async (params: { email: string; validCode: string; validCodeReqNo: string }) => {
    return await useApiFetch('/auth/c/getRegisterEmailValidCode', { params });
  };

  // 发送邮箱验证码（C端找回密码）
  const sendEmailResetCode = async (params: { email: string; validCode: string; validCodeReqNo: string }) => {
    return await useApiFetch('/auth/c/getResetPasswordEmailValidCode', { params });
  };

  // 发送邮箱验证码（C端绑定邮箱）
  const sendBindEmailCode = async (params: { email: string; validCode: string; validCodeReqNo: string }) => {
    return await useApiFetch('/auth/c/getBindEmailValidCode', { params });
  };

  // 发送手机验证码（C端绑定手机）
  const sendBindPhoneCode = async (params: { phone: string; validCode: string; validCodeReqNo: string }) => {
    return await useApiFetch('/auth/c/getBindPhoneValidCode', { params });
  };

  // 账号密码登录
  const handleLogin = (data: any) => {
    // CaptchaButton.showCaptcha();
    console.log(useSysBaseConfig('RUNXIN_SYS_DEFAULT_CAPTCHA_TYPE'), '888888888888');

    if (useSysBaseConfig('RUNXIN_SYS_DEFAULT_CAPTCHA_TYPE') === 'LOCAL') {
      // 先进行防刷
      window.$messagebox({
        title: t('captcha_title'),
        message: h(GetPhoneCodeDialog), // 使用动态组件
        customClass: 'captcha-message-box',
        showCancelButton: true,
        confirmButtonText: t('confirm'),
        cancelButtonText: t('cancel'),
        beforeClose: async (action, instance: any, done) => {
          if (action === 'confirm') {
            console.log(instance.message.component.exposed);
            instance.confirmButtonLoading = true;
            instance.confirmButtonText = t('loading');
            const { encryptMessage } = useSM2Encrypt();
            const { data: res } = await useApiFetch('/auth/c/doLogin', {
              method: 'post',
              body: {
                account: data.account,
                password: encryptMessage(data.password),
                validCode: instance.message.component.exposed.ipt.value,
                validCodeReqNo: instance.message.component.exposed.picData.value.validCodeReqNo,
              },
            });
            if (res.code === 200) {
              console.log(res);
              const token = useCookie('token');
              token.value = res.data; // 存储 token

              const { data: res2 } = await useApiFetch(`/auth/c/getLoginUser`, {
                headers: {
                  token: token.value, // 手动添加 token 到请求头
                } as any,
              });
              console.log(res2, 'userInfouserInfouserInfouserInfouserInfo');
              const userInfo: any = res2.data;
              // 更新 userInfo
              const userInfo2 = useState('userInfo');
              userInfo2.value = res2.data;
              window.$notification({
                title: t('welcomeBack'),
                message: h('div', { class: 'flex items-center gap-3' }, [
                  // 用户信息
                  h('div', { class: 'flex flex-col' }, [
                    h('span', { class: 'text-sm font-semibold' }, `${t('username')}: ${userInfo.name}`),
                    h('span', { class: 'text-xs text-gray-500' }, `${t('account')}: ${userInfo.account}`),
                  ]),
                ]),
                type: 'success', // 设置为成功类型
                duration: 3000, // 持续 3 秒
                position: 'top-left',
              });
              navigateTo('/console');

              done();
            } else {
              done();
              instance.confirmButtonLoading = false;
              instance.confirmButtonText = t('confirm');
            }
          } else {
            done();
          }
        },
      });
    } else if (useSysBaseConfig('RUNXIN_SYS_DEFAULT_CAPTCHA_TYPE') === 'TENCENT') {
      getCaptchaButton().showCaptcha().then(async (res2: any) => {
        console.log(res2, 'fffffffffffffff');
        const { encryptMessage } = useSM2Encrypt();
        const { data: res } = await useApiFetch('/auth/c/doLogin', {
          method: 'post',
          body: {
            account: data.account,
            password: encryptMessage(data.password),
            validCode: res2.ticket,
            validCodeReqNo: res2.randstr,
          },
        });
        if (res.code === 200) {
          console.log(res);
          const token = useCookie('token');
          token.value = res.data; // 存储 token
          const { data: res2 } = await useApiFetch(`/auth/c/getLoginUser`, {
            headers: {
              token: token.value, // 手动添加 token 到请求头
            } as any,
          });
          console.log(res2, 'userInfouserInfouserInfouserInfouserInfo');
          const userInfo: any = res2.data;
          // 更新 userInfo
          const userInfo2 = useState('userInfo');
          userInfo2.value = res2.data;
          window.$notification({
            title: t('welcomeBack'),
            message: h('div', { class: 'flex items-center gap-3' }, [
              // 用户信息
              h('div', { class: 'flex flex-col' }, [
                h('span', { class: 'text-sm font-semibold' }, `${t('username')}: ${userInfo.name}`),
                h('span', { class: 'text-xs text-gray-500' }, `${t('account')}: ${userInfo.account}`),
              ]),
            ]),
            type: 'success', // 设置为成功类型
            duration: 3000, // 持续 3 秒
            position: 'top-left',
          });
          navigateTo('/console');
        }
      });
    }
  };

  // 手机号登录
  const handleLoginByPhone = async (data: any) => {
    const wxUser = useState('wxUser');

    const { data: res } = await useApiFetch('/auth/c/doLoginByPhone', {
      method: 'post',
      body: {
        phone: data.phone,
        validCode: data.validCode,
        validCodeReqNo: data.validCodeReqNo,
        ...(wxUser.value ? { authUser: wxUser.value } : {}),
      },
    });
    if (res.code === 200) {
      console.log('手机号登录成功');
      console.log(res);
      const token = useCookie('token');
      token.value = res.data; // 存储 token

      const { data: res2 } = await useApiFetch(`/auth/c/getLoginUser`, {
        headers: {
          token: token.value, // 手动添加 token 到请求头
        } as any,
      });
      console.log(res2, 'userInfouserInfouserInfouserInfouserInfo');
      const userInfo: any = res2.data;
      // 更新 userInfo
      const userInfo2 = useState('userInfo');
      userInfo2.value = res2.data;
      window.$notification({
        title: t('welcomeBack'),
        message: h('div', { class: 'flex items-center gap-3' }, [
          // 用户信息
          h('div', { class: 'flex flex-col' }, [
            h('span', { class: 'text-sm font-semibold' }, `${t('username')}: ${userInfo.name}`),
            h('span', { class: 'text-xs text-gray-500' }, `${t('account')}: ${userInfo.account}`),
          ]),
        ]),
        type: 'success', // 设置为成功类型
        duration: 3000, // 持续 3 秒
        position: 'top-left',
      });
      navigateTo('/console');
    }
  };

  // 获取用户详情更新用户信息
  const getUserInfo = async () => {
    const { data: res2 } = await useApiFetch(`/auth/c/getLoginUser`);
    console.log(res2, 'userInfouserInfouserInfouserInfouserInfo');
    // 更新 userInfo
    const userInfo2 = useState('userInfo');
    userInfo2.value = res2.data;
    console.log(userInfo2.value, 'userInfo2.valueuserInfo2.value');
  };

  return {
    getPhoneCode,
    handleLogin,
    logout,
    sendPhoneCode,
    sendEmailCode,
    sendEmailResetCode,
    sendBindEmailCode,
    sendBindPhoneCode,
    handleLoginByPhone,
    getUserInfo,
  };
});
