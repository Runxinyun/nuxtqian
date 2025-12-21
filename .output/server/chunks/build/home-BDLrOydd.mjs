import { defineStore } from 'pinia';
import { ref } from 'vue';
import { Q as useApiFetch } from './server.mjs';

const homeStore = defineStore("home", () => {
  const userInfo = ref(null);
  const getUserInfo = async () => {
    const { data: res } = await useApiFetch(`/auth/c/getLoginUser`);
    console.log(res, "resresresresresres8888888888888888888");
    if ((res == null ? void 0 : res.code) === 200) {
      userInfo.value = res.data;
    }
  };
  return {
    getUserInfo,
    userInfo
  };
});

export { homeStore as h };
//# sourceMappingURL=home-BDLrOydd.mjs.map
