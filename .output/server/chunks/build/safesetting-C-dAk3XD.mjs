import { defineStore } from 'pinia';
import { computed } from 'vue';
import { z as useState } from './server.mjs';

const safeSettingStore = defineStore("safeSetting", () => {
  const userInfo = computed(() => useState("userInfo").value);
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
//# sourceMappingURL=safesetting-C-dAk3XD.mjs.map
