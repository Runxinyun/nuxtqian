export default defineNuxtPlugin(async (nuxtApp: any) => {
  const { data: res } = await useApiFetch(`/auth/c/getLoginUser`);
  console.log(res, 'resresresresresres8888888888888888888');
  if (res?.code === 200) {
    const userInfoData = useState('userInfo', () => res.data);
    nuxtApp.provide('userInfo', userInfoData);
  } else {
    useCookie('token').value = '';
    nuxtApp.provide('userInfo', null);
    return { redirect: '/login' } as any;
  }
});
