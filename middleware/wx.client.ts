// middleware/auth.global.ts
import { defineNuxtRouteMiddleware, navigateTo } from 'nuxt/app';

export default defineNuxtRouteMiddleware(async (to, from) => {
  const { myPush } = useLocaleRouter();
  // 获取 token 从 Cookie
  if (to.path.includes('wxloginbackup') && process.client) {
    // 如果是微信扫码并且是客户端
    const params = new URLSearchParams(window.location.search);
    console.log('微信回调鉴权');

    if (params.size > 0) {
      const res: any = await $fetch('https://template.reckonkvm.com/member-api/member/auth/third/callback', {
        method: 'GET',
        params: {
          code: params.get('code'),
          state: params.get('state'),
          platform: 'WECHAT',
        },
      });
      console.log(res, '888888888888888888888888888888888888888888888888888');
      if (res.code === 200) {
        console.log('手机号登录成功');
        console.log(res);
        const token = useCookie('token');
        token.value = res.data; // 存储 token
        const { data: res2 } = await useApiFetch(`/member/auth/c/getLoginUser`, {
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
          title: '欢迎回来',
          message: h('div', { class: 'flex items-center gap-3' }, [
            // 用户信息
            h('div', { class: 'flex flex-col' }, [
              h('span', { class: 'text-sm font-semibold' }, `用户名: ${userInfo.name}`),
              h('span', { class: 'text-xs text-gray-500' }, `account: ${userInfo.account}`),
            ]),
          ]),
          type: 'success', // 设置为成功类型
          duration: 3000, // 持续 3 秒
          position: 'top-left',
        });
        // 先刷新再跳转
        window.location.reload();
        myPush('/console');
      } else {
        const wxUser = useState('wxUser');
        wxUser.value = res.data;
      }
    }
  }
});
