export default defineNuxtPlugin(async (nuxtApp: any) => {
  const { data: res } = await useApiFetch(`/member/auth/c/getLoginUser`);
  console.log(res, '用户信息');
  if (res?.code === 200) {
    const userInfoData = useState('userInfo', () => res.data);
    nuxtApp.provide('userInfo', userInfoData);
  } else {
    useCookie('token').value = '';
    nuxtApp.provide('userInfo', null);
    console.log('触发重定向到 /login');
    return { redirect: '/login' } as any;
  }
});
