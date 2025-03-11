// plugins/initConfig.server.ts
export default defineNuxtPlugin(async (nuxtApp) => {
  // 调用 API 获取基础配置
  const { data: res } = await useApiFetch(`/member/auth/c/getLoginUser`);
  console.log(res, '///////////////////res');

  if (res.code === 200) {
    // 使用 useState 创建一个全局状态来存储配置
    const userInfoData = useState('userInfo', () => res.data);

    // 提供给应用其他部分使用（可选）
    nuxtApp.provide('userInfo', userInfoData);
  } else {
    nuxtApp.provide('userInfo', null);
  }
});
