// stores/counter.ts
import { defineStore } from 'pinia';

export const homeStore = defineStore('home', () => {
  // 从全局状态中获取用户信息 (middleware 已经设置好)
  const userInfo: any = useState('userInfo', () => null);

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
