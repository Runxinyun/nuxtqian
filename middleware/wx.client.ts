// middleware/auth.global.ts
import { defineNuxtRouteMiddleware, navigateTo } from 'nuxt/app';

export default defineNuxtRouteMiddleware(async (to, from) => {
  const { myPush } = useLocaleRouter();
  const WX_BIND_CONTEXT_KEY = 'wx_bind_context';
  // 获取 token 从 Cookie
  if (to.path.includes('wxloginbackup') && process.client) {
    // 如果是微信扫码并且是客户端
    const params = new URLSearchParams(window.location.search);
    console.log('微信回调鉴权');

    // 检查是否有 code 和 state 参数
    const code = params.get('code');
    const state = params.get('state');
    
    if (code && state) {
      // 检查是否已经处理过这个 code（防止重复调用）
      const processedCode = sessionStorage.getItem('wx_processed_code');
      if (processedCode === code) {
        console.log('⚠️ 该授权码已处理过，跳过重复调用');
        return;
      }

      // 标记该 code 已处理
      sessionStorage.setItem('wx_processed_code', code);

      try {
        const token = useCookie('token');
        const bindContextRaw = sessionStorage.getItem(WX_BIND_CONTEXT_KEY);
        const bindContext = bindContextRaw
          ? (() => {
              try {
                return JSON.parse(bindContextRaw);
              } catch {
                return null;
              }
            })()
          : null;
        const redirectPath = bindContext?.redirect || '/console/safesetting';
        const { data: res }: any = await useApiFetch('/auth/third/callback', {
          method: 'GET',
          params: {
            code: code,
            state: state,
            platform: 'WECHAT',
          },
        });
        console.log(res, '微信回调接口返回结果');

        if (bindContext?.scene === 'account_security_bind' && token.value) {
          if (res.code === 200) {
            sessionStorage.removeItem('wx_processed_code');
            sessionStorage.removeItem(WX_BIND_CONTEXT_KEY);
            window.history.replaceState({}, '', '/wxloginbackup');
            window.$message?.error('该微信已绑定其他账号，无法绑定到当前账号');
            myPush(redirectPath);
            return;
          }

          const wxUser = useState('wxUser');
          wxUser.value = res.data;

          const { data: bindRes }: any = await useApiFetch('/auth/third/bind', {
            method: 'POST',
            body: {
              authUser: res.data,
            },
          });

          sessionStorage.removeItem('wx_processed_code');
          sessionStorage.removeItem(WX_BIND_CONTEXT_KEY);
          window.history.replaceState({}, '', '/wxloginbackup');

          if (bindRes?.code === 200) {
            const { data: userRes } = await useApiFetch(`/auth/c/getLoginUser`);
            if (userRes?.code === 200) {
              const userInfo2 = useState('userInfo');
              userInfo2.value = userRes.data;
            }
            window.$message?.success('微信绑定成功');
          } else {
            window.$message?.error(bindRes?.msg || '微信绑定失败，请重试');
          }

          myPush(redirectPath);
          return;
        }

        if (res.code === 200) {
          console.log('✅ 微信账号已绑定，直接登录成功');
          token.value = res.data; // 存储 token
          
          const { data: res2 } = await useApiFetch(`/auth/c/getLoginUser`, {
            headers: {
              token: token.value, // 手动添加 token 到请求头
            } as any,
          });
          console.log(res2, 'userInfo');
          const userInfo: any = res2.data;
          
          // 更新 userInfo
          const userInfo2 = useState('userInfo');
          userInfo2.value = res2.data;

          window.$notification({
            title: '欢迎回来',
            message: h('div', { class: 'flex items-center gap-3' }, [
              h('div', { class: 'flex flex-col' }, [
                h('span', { class: 'text-xs text-gray-500' }, `account: ${userInfo.account}`),
              ]),
            ]),
            type: 'success',
            duration: 3000,
            position: 'top-left',
          });
          
          // 清除 URL 参数，跳转到控制台
          sessionStorage.removeItem('wx_processed_code');
          window.history.replaceState({}, '', '/wxloginbackup');
          myPush('/console');
        } else {
          console.log('⚠️ 微信账号未绑定，需要关联或注册');
          // 保存微信用户信息，供后续绑定使用
          const wxUser = useState('wxUser');
          wxUser.value = res.data;
          
          // 清除 URL 中的参数，保持页面干净
          window.history.replaceState({}, '', '/wxloginbackup');
        }
      } catch (error) {
        console.error('❌ 微信回调接口调用失败:', error);
        sessionStorage.removeItem('wx_processed_code');
        window.$message?.error('微信登录失败，请重试');
      }
    }
  }
});
