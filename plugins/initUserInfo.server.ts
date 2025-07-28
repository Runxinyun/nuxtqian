export default defineNuxtPlugin(async (nuxtApp: any) => {
  const { data: res } = await useApiFetch(`/member/auth/c/getLoginUser`);
  if (res?.code === 200) {
    const userInfoData = useState('userInfo', () => res.data);
    nuxtApp.provide('userInfo', userInfoData);
  } else {
    useCookie('token').value = '';
    nuxtApp.provide('userInfo', null);
    return { redirect: '/login' } as any;
  }
});
