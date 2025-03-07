// plugins/initConfig.server.ts
export default defineNuxtPlugin(async (nuxtApp) => {
  // 调用 API 获取基础配置
  const { data, error } = await useApiFetch(`/member/tools/config/sysBaseList`, {
    method: 'GET',
  });

  console.log(data.value, '////////', error.value);
  if (data.value.data) {
    // 使用 useState 创建一个全局状态来存储配置
    const sysBaseConfig = useState('sysBaseConfig', () => data.value.data);

    // 提供给应用其他部分使用（可选）
    nuxtApp.provide('sysBaseConfig', sysBaseConfig);
  } else {
    // 提供给应用其他部分使用（可选）
    nuxtApp.provide('sysBaseConfig', []);
  }
});
