import { defineStore } from 'pinia';
import { ref, reactive, watchEffect } from 'vue';
import { u as useLocaleRouter } from './usePush-D6aSaMm8.mjs';
import { P as useApiFetch } from './server.mjs';
import { e as useDebounceFn } from './index-BX8I2q4p.mjs';

const useScrollIntoView = () => {
  const scrollIntoView = (id) => {
    const el = (void 0).getElementById(id);
    if (!el)
      return;
    el.scrollIntoView({
      behavior: "smooth",
      // 平滑滚动
      block: "center"
      // 对齐到可视区顶部
    });
  };
  return {
    scrollIntoView
  };
};
const serverBuyStore = defineStore("serverBuy", () => {
  const { myPush } = useLocaleRouter();
  const lineDetail = ref(null);
  const priceData = ref(null);
  const osTypes = ref([]);
  const osVersions = ref([]);
  const defenses = ref([]);
  const collectConfig = reactive({
    billingMode: 1,
    regionId: null,
    availableId: null,
    lineId: null,
    cpu: null,
    ram: null,
    dataDiskFreeSize: 0,
    bandwidth: 0,
    defense: 0,
    systemVersionId: null,
    systemClassId: null,
    loginPassword: "",
    loginPassword2: "",
    number: 0,
    months: 0,
    unit: "m",
    // 新增系统盘
    systemDiskSize: 0,
    // 线路
    lineName: ""
  });
  const errors = checkCollectConfigAll(collectConfig);
  if (errors.length > 0) {
    console.log(errors);
  } else {
    return true;
  }
  function checkCollectConfigAll(config) {
    const errors2 = [];
    if (!config.regionId)
      errors2.push("\u8BF7\u9009\u62E9\u5730\u57DF");
    if (!config.availableId)
      errors2.push("\u8BF7\u9009\u62E9\u53EF\u7528\u533A");
    if (!config.lineId)
      errors2.push("\u8BF7\u9009\u62E9\u7EBF\u8DEF");
    if (!config.cpu)
      errors2.push("\u8BF7\u9009\u62E9 cpu");
    if (!config.ram)
      errors2.push("\u8BF7\u9009\u62E9\u5185\u5B58");
    if (config.number === 0)
      errors2.push("\u8BF7\u9009\u62E9\u8D2D\u4E70\u6570\u91CF");
    if (config.months === 0)
      errors2.push("\u8BF7\u9009\u62E9\u8D2D\u4E70\u6708\u6570");
    return errors2;
  }
  const isValidValue = (value, key) => {
    if (["regionId", "availableId", "lineId", "cpu", "ram"].includes(key)) {
      return value !== null && value !== void 0;
    }
    if (["bandwidth", "number", "months"].includes(key)) {
      return value !== null && value !== void 0 && value > 0;
    }
    if (["loginPassword", "loginPassword2"].includes(key)) {
      return value !== null && value !== void 0 && value !== "";
    }
    return true;
  };
  let isLoading = ref(false);
  const debouncedCalculate = useDebounceFn(async () => {
    var _a;
    const allValid = Object.entries(collectConfig).every(([key, value]) => isValidValue(value, key));
    if (allValid) {
      const restConfig = Object.fromEntries(
        Object.entries(collectConfig).filter(
          ([key]) => key !== "systemVersionId" && key !== "systemClassId" && key !== "availableId" && key !== "dataDiskFreeSize" && key !== "loginPassword" && key !== "loginPassword2" && key !== "months" && key !== "regionId"
        )
      );
      const { data: res } = await useApiFetch("/member/server/calculate", {
        body: {
          ...restConfig,
          dataDisks: [collectConfig.dataDiskFreeSize],
          duration: collectConfig.months,
          systemDisk: collectConfig.systemDiskSize,
          defense: ((_a = defenses.value.find((item) => item.active === true)) == null ? void 0 : _a.v) || 0
        },
        method: "POST"
      });
      if (res.code === 200) {
        console.log(res, "\u8BA1\u7B97\u4EF7\u683C");
        priceData.value = res.data;
        isLoading.value = false;
      }
    } else {
      console.log("Conditions not met, allValid:", allValid);
    }
  }, 500);
  watchEffect(async () => {
    isLoading.value = true;
    console.log("watchEffect triggered with config:", { ...collectConfig });
    await debouncedCalculate();
  });
  const userServerConf = reactive({
    region: "",
    // 可用区
    available: "",
    // 线路
    lineName: "",
    // 防御
    defense: 0,
    // 系统盘
    systemDisk: 0,
    cpu: "",
    ram: "",
    ssd: 0,
    bandWidth: 0,
    os: "",
    version: ""
  });
  watchEffect(() => {
    checkCollectConfigAll(collectConfig);
  });
  const createOrderH = async () => {
    var _a, _b, _c, _d, _e;
    console.log((_a = osVersions.value.find((item) => item.active === true)) == null ? void 0 : _a.id, "\u521B\u5EFA\u8BA2\u5355");
    if (!((_b = osVersions.value.find((item) => item.active === true)) == null ? void 0 : _b.id)) {
      (void 0).$message.warning("\u8BF7\u9009\u62E9\u64CD\u4F5C\u7CFB\u7EDF");
      const { scrollIntoView } = useScrollIntoView();
      scrollIntoView("os-selectx2");
      return false;
    }
    if (checkCollectConfigAll(collectConfig).length === 0) {
      let obj = {
        billingMode: 1,
        regionId: collectConfig.regionId,
        availableId: collectConfig.availableId,
        lineId: collectConfig.lineId,
        // // CPU
        cpu: collectConfig.cpu,
        // 内存
        ram: collectConfig.ram,
        // // 数据盘
        dataDisks: [collectConfig.dataDiskFreeSize],
        unit: "m",
        // 系统盘
        systemDisk: collectConfig.systemDiskSize,
        //  公网带宽
        bandwidth: collectConfig.bandwidth,
        // 防御峰值
        defense: ((_c = defenses.value.find((item) => item.active === true)) == null ? void 0 : _c.v) || 0,
        // 系统版本
        systemClassId: (_d = osTypes.value.find((item) => item.active === true)) == null ? void 0 : _d.id,
        systemId: (_e = osVersions.value.find((item) => item.active === true)) == null ? void 0 : _e.id,
        // 登录密码
        loginPassword: collectConfig.loginPassword,
        // 确认密码
        loginPassword2: collectConfig.loginPassword2,
        // 购买个数
        number: collectConfig.number,
        // 购买时长
        duration: collectConfig.months,
        // 是否自动续费
        renewAuto: 1
      };
      const { data: res } = await useApiFetch("/member/order/create", { method: "post", body: obj });
      if (res.code === 200) {
        (void 0).$message.success("\u521B\u5EFA\u8BA2\u5355\u6210\u529F");
        myPush(`/console/orderDetail?id=${res.data.orderNo}`);
      }
    }
  };
  return {
    lineDetail,
    collectConfig,
    userServerConf,
    priceData,
    errors,
    createOrderH,
    isLoading,
    osTypes,
    osVersions,
    defenses
  };
});

export { serverBuyStore as s, useScrollIntoView as u };
//# sourceMappingURL=index-DHzEID3G.mjs.map
