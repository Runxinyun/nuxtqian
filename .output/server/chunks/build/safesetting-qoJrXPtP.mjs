import { defineStore } from 'pinia';
import { z as useState } from './server.mjs';
import { computed } from 'vue';

const safeSettingStore = defineStore("safeSetting", () => {
  const userInfo = useState("userInfo");
  const isRealName = computed(() => {
    var _a, _b, _c;
    if (((_a = userInfo.value) == null ? void 0 : _a.realNameVerified) !== "0") {
      if ((_b = userInfo.value) == null ? void 0 : _b.userType) {
        if (((_c = userInfo.value) == null ? void 0 : _c.userType) === "PERSONAL") {
          return "1";
        } else {
          return "2";
        }
      }
    } else {
      return "0";
    }
  });
  return { isRealName };
});

export { safeSettingStore as s };
//# sourceMappingURL=safesetting-qoJrXPtP.mjs.map
