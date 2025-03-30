import { defineStore } from 'pinia';
import { ref, reactive, watchEffect } from 'vue';
import { F as useApiFetch } from './server.mjs';
import { a as useDebounceFn } from './index-DF1_1yGJ.mjs';

const serverBuyStore = defineStore("serverBuy", () => {
  const lineDetail = ref(null);
  const priceData = ref(null);
  const collectConfig = reactive({
    regionId: null,
    availableId: null,
    lineId: null,
    cpu: null,
    ram: null,
    harddisks: 0,
    bandwidth: 0,
    defense: null,
    systemVersionId: null,
    systemClassId: null,
    loginPassword: "",
    loginPassword2: "",
    number: 0,
    months: 0
  });
  const isValidValue = (value, key) => {
    if (["regionId", "availableId", "lineId", "cpu", "ram", "defense", "systemVersionId", "systemClassId"].includes(key)) {
      return value !== null && value !== void 0;
    }
    if (["harddisks", "bandwidth", "number", "months"].includes(key)) {
      return value !== null && value !== void 0 && value > 0;
    }
    if (["loginPassword", "loginPassword2"].includes(key)) {
      return value !== null && value !== void 0 && value !== "";
    }
    return false;
  };
  const debouncedCalculate = useDebounceFn(async () => {
    const allValid = Object.entries(collectConfig).every(([key, value]) => isValidValue(value, key));
    if (allValid) {
      console.log("Debounce executed, sending request with:", { ...collectConfig });
      const { data: res } = await useApiFetch("/member/server/calculate", {
        body: { ...collectConfig, harddisks: [collectConfig.harddisks] },
        method: "POST"
      });
      if (res.code === 200) {
        console.log(res, "\u8BA1\u7B97\u4EF7\u683C");
        priceData.value = res.data;
      }
    } else {
      console.log("Conditions not met, allValid:", allValid);
    }
  }, 500);
  watchEffect(() => {
    console.log("watchEffect triggered with config:", { ...collectConfig });
    debouncedCalculate();
  });
  const userServerConf = reactive({
    region: "",
    // 可用区
    available: "",
    cpu: "",
    ram: "",
    ssd: 0,
    bandWidth: 0,
    os: "",
    version: ""
  });
  watchEffect(() => {
    if (collectConfig.harddisks !== 0) {
      userServerConf.ssd = collectConfig.harddisks;
    }
    if (collectConfig.bandwidth !== 0) {
      userServerConf.bandWidth = collectConfig.bandwidth;
    }
  });
  return { lineDetail, collectConfig, userServerConf, priceData };
});

export { serverBuyStore as s };
//# sourceMappingURL=index-CNi3c758.mjs.map
