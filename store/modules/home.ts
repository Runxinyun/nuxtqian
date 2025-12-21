// stores/counter.ts
import { defineStore } from 'pinia';

export const homeStore = defineStore('home', () => {
  // 用户信息
  const userInfo: any = ref(null);

  // 获取用户数据
  const getUserInfo = async () => {
    const { data: res } = await useApiFetch(`/auth/c/getLoginUser`);
    console.log(res, 'resresresresresres8888888888888888888');
    if (res?.code === 200) {
      userInfo.value = res.data;
    }
  };

  return {
    getUserInfo,
    userInfo,
  };
});
