<template>
  <Header />
  <div class="body pt-[60px] xl:pt-[67.8px]">
    <WxCallback />
    <!-- footer -->
    <Footer />
  </div>
</template>

<script lang="ts" setup>
import WxCallback from './template1-modules/wx-callback.vue';
import { loginStore } from '@/store/modules/login/index';
import { useI18n } from 'vue-i18n';
const { t } = useI18n();

const login = loginStore();
onMounted(async () => {
  const params = new URLSearchParams(window.location.search);
  console.log('paramsparamsparams', params);
  if (params.size > 0) {
    // const { data: res } = await homeStore().getWxLoginResult({
    //   code: params.get('code'),
    //   state: params.get('state'),
    //   platform: 'WECHAT',
    // })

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
      });
      navigateTo('/');
    }
    // const { data: res } = await $fetch('/member/auth/third/callback', {
    //   params: {
    //     code: params.get('code'),
    //     state: params.get('state'),
    //     platform: 'WECHAT',
    //   },
    // });
    // console.log(res, '888888888888888888888888888888888888888888888888888');
    // if (res.code === 200) {
    //   console.log(res, '微信扫码登录返回的数据');
    //   login.wxUser = res.datas;
    // }
  }
});
</script>

<style lang="scss" scoped></style>
