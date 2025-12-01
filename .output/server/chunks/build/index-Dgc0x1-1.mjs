import { defineStore } from 'pinia';
import { s as serverBuyStore, u as useScrollIntoView } from './index-DHzEID3G.mjs';
import { u as useLocaleRouter } from './usePush-D6aSaMm8.mjs';
import { ref, computed, watch } from 'vue';
import { P as useApiFetch } from './server.mjs';
import { e as useDebounceFn } from './index-BX8I2q4p.mjs';

const independentStore = defineStore("independent", () => {
  const serverBuy = serverBuyStore();
  const { myPush } = useLocaleRouter();
  const selectGroups = ref([
    {
      label: "\u5730\u57DF",
      key: "region",
      options: [
        // { name: '888', active: true },
        // { name: '888', active: false },
      ]
    },
    {
      label: "\u7EBF\u8DEF",
      key: "line",
      options: [
        // { name: '888', active: true },
        // { name: '888', active: false },
      ]
    },
    {
      label: "\u81EA\u52A8\u5316",
      key: "auto",
      options: []
    },
    {
      label: "\u673A\u578B\u89C4\u683C",
      key: "conf",
      ipQuantity: 0,
      options: [
        {
          name: "E5-32G",
          active: true,
          specs: {
            cpu: "E5-2683 V3",
            core: "14 \u683828\u7EBF\u7A0B * 1",
            memory: "DDR4 2133 32GB",
            disk: "SSD 500GB *1",
            monthlyPrice: 99
          }
        },
        {
          name: "E5-64G",
          active: false,
          specs: {
            cpu: "E5-2696 V3",
            core: "18 \u683836\u7EBF\u7A0B * 1",
            memory: "DDR4 2133 64GB",
            disk: "SSD 1TB *1",
            monthlyPrice: 99
          }
        }
      ]
    },
    {
      label: "\u72EC\u7ACBIP",
      key: "ip",
      options: [],
      bandwidth: 0,
      flag: false,
      bandwidthMinSize: 1,
      bandwidthMaxSize: 100
    },
    {
      label: "\u9632\u5FA1\u5CF0\u503C",
      key: "defen",
      flag: false,
      defense: 0,
      options: []
    },
    {
      label: "\u5E26\u5BBD",
      key: "bandwidth",
      options: [],
      flag: false,
      bandwidth: 0,
      bandwidthMinSize: 1,
      bandwidthMaxSize: 100
    }
  ]);
  let months = ref(1);
  let number = ref(1);
  let osTypes = ref([]);
  let osVersions = ref([]);
  const requiredFields = ["regionId", "machineId", "bandwidth", "defense", "ipQuantity", "months", "number"];
  const requiredFields1 = ["regionId", "machineId", "bandwidth", "defense", "ipQuantity", "months", "number"];
  const setActive = (selectedIndex, groupIndex, key, item) => {
    console.log(key, "keykeykey");
    const group = selectGroups.value[groupIndex];
    console.log(group, "\u9632\u5FA1\u5CF0\u503C888");
    group.options.forEach((item2, idx) => {
      item2.active = idx === selectedIndex;
    });
    if (key === "region") {
      console.log(item, "\u9009\u62E9\u7684\u5F53\u524D\u5730\u57DF");
      getLine(item.id);
    } else if (key === "line") {
      console.log(item, "\u9009\u62E9\u7684\u5F53\u524D\u7EBF\u8DEF");
      getLineDetail(item.id);
      osTypes.value.forEach((item2) => {
        item2.active = false;
      });
      osVersions.value.forEach((item2) => {
        item2.active = false;
      });
      osVersions.value = [];
    } else if (key === "conf") {
      console.log(item, "\u9009\u62E9\u7684\u5F53\u524D\u673A\u578B\u89C4\u683C");
      getMachineDetail(item.id);
    }
  };
  const getRegion = async () => {
    const { data: res } = await useApiFetch("/member/independent/region/purchase");
    if (res.code === 200) {
      if (res.data.length === 0) {
        selectGroups.value[0].options = [];
        selectGroups.value[1].options = [];
      } else {
        console.log(res, "\u8D2D\u4E70\u72EC\u7ACB\u670D\u52A1\u5668\u65F6\u663E\u793A\u5730\u57DF");
        selectGroups.value[0].options = res.data.map((item, index) => {
          if (index === 0) {
            getLine(item.id);
            return { name: item.name, active: true, id: item.id };
          } else {
            return { name: item.name, active: false, id: item.id };
          }
        });
        console.log(selectGroups.value[0].options);
      }
    }
  };
  const getLine = async (id) => {
    const { data: res } = await useApiFetch(`/member/independent/line/region?regionId=${id}`);
    if (res.code === 200) {
      if (res.data.length === 0) {
        selectGroups.value[1].options = [];
        selectGroups.value[3].options = [];
        selectGroups.value[4].flag = false;
        selectGroups.value[5].options = [];
        selectGroups.value[6].flag = false;
        (void 0).$message.warning("\u5F53\u524D\u7EBF\u8DEF\u6CA1\u6709\u53EF\u7528\u7684\u7EBF\u8DEF");
      } else {
        selectGroups.value[1].options = res.data.map((item, index) => {
          if (index === 0) {
            getLineDetail(item.id);
            return { name: item.name, active: true, id: item.id };
          } else {
            return { name: item.name, active: false, id: item.id };
          }
        });
      }
    }
  };
  const getLineDetail = async (id) => {
    const { data: res } = await useApiFetch(`/member/independent/machine/find/line?lineId=${id}`);
    if (res.code === 200) {
      console.log(res, "\u6839\u636E\u7EBF\u8DEF\u67E5\u8BE2\u914D\u7F6E\u8BE6\u60C5");
      if (res.data.length !== 0) {
        selectGroups.value[3].options = res.data.map((item, index) => {
          console.log(item, "RRRRRRRRRRRRRRRRRRRR");
          if (index === 0) {
            getMachineDetail(item.id);
            return {
              id: item.id,
              name: item.name,
              active: true,
              specs: {
                core: item.cpuInfo,
                memory: item.ramInfo + "G",
                disk: item.disksInfo ? `${item.disksInfo.split(":")[1]}G ${item.disksInfo.split(":")[2]}*${item.disksInfo.split(":")[0]}` : "---",
                cpu: item.ipFreeSize + "\u4E2A",
                monthlyPrice: item.machineMonthPrice
              }
            };
          } else {
            return {
              id: item.id,
              name: item.name,
              active: false,
              specs: {
                core: item.cpuInfo,
                memory: item.ramInfo + "G",
                disk: item.disksInfo ? `${item.disksInfo.split(":")[1]}G ${item.disksInfo.split(":")[2]}*${item.disksInfo.split(":")[0]}` : "---",
                cpu: item.ipFreeSize + "\u4E2A",
                monthlyPrice: item.machineMonthPrice
              }
            };
          }
        });
      } else {
        selectGroups.value[3].options = [];
        selectGroups.value[4].flag = false;
        selectGroups.value[5].options = [];
        selectGroups.value[6].flag = false;
        (void 0).$message.warning("\u5F53\u524D\u7EBF\u8DEF\u6CA1\u6709\u53EF\u7528\u7684\u673A\u578B\u89C4\u683C");
      }
    }
  };
  const getMachineDetail = async (id) => {
    const { data: res } = await useApiFetch(`/member/independent/machine/detail?id=${id}`);
    if (res.code === 200) {
      console.log(res, "\u6839\u636E\u673A\u578B\u89C4\u683C\u67E5\u8BE2\u673A\u578B\u8BE6\u60C5WWWWWWWWWWWWWWWWWWWWWWWWWWWw");
      if (res.data.automation === 0) {
        selectGroups.value[2].options = [
          { name: "\u5E93\u5B58\u81EA\u52A8\u5316", active: true },
          { name: "\u65E0\u5E93\u5B58\u4EBA\u5DE5\u670D\u52A1\u673A\u578B", active: false }
        ];
      } else {
        selectGroups.value[2].options = [
          { name: "\u5E93\u5B58\u81EA\u52A8\u5316", active: false },
          { name: "\u65E0\u5E93\u5B58\u4EBA\u5DE5\u670D\u52A1\u673A\u578B", active: true }
        ];
      }
      selectGroups.value[6].flag = true;
      selectGroups.value[6].bandwidth = res.data.bandwidthMinSize;
      selectGroups.value[6].bandwidthMinSize = res.data.bandwidthMinSize;
      selectGroups.value[6].bandwidthMaxSize = res.data.bandwidthMaxSize;
      selectGroups.value[4].flag = true;
      selectGroups.value[4].bandwidth = res.data.ipMinSize;
      selectGroups.value[4].bandwidthMinSize = res.data.ipMinSize;
      selectGroups.value[4].bandwidthMaxSize = res.data.ipMaxSize;
      selectGroups.value[5].flag = true;
      selectGroups.value[5].defense = res.data.defenseFreeSize;
      if (res.data.length !== 0) {
        selectGroups.value[5].options = res.data.defenseMaxSize.split(",").map((item, index) => {
          if (Number(item) === selectGroups.value[5].defense) {
            return { name: `${item}G`, active: true, v: item };
          } else {
            return { name: `${item}G`, active: false, v: item };
          }
        });
      } else {
        selectGroups.value[6].options = [];
        selectGroups.value[6].bandwidth = 0;
        selectGroups.value[6].bandwidthMinSize = 1;
        selectGroups.value[6].bandwidthMaxSize = 100;
        selectGroups.value[4].bandwidth = 0;
        selectGroups.value[4].bandwidthMinSize = 1;
        selectGroups.value[4].bandwidthMaxSize = 100;
      }
    }
  };
  const userSelectData = computed(() => {
    var _a, _b, _c;
    return {
      // 地域id
      regionId: (_a = selectGroups.value[0].options.find((item) => item.active === true)) == null ? void 0 : _a.id,
      // 机型id
      machineId: (_b = selectGroups.value[3].options.find((item) => item.active === true)) == null ? void 0 : _b.id,
      // 公网带宽
      bandwidth: selectGroups.value[6].bandwidth,
      // 防御峰值
      defense: (_c = selectGroups.value[5].options.find((item) => item.active === true)) == null ? void 0 : _c.v,
      // 用户所选ip数量
      ipQuantity: selectGroups.value[4].bandwidth,
      // 用户所选月数
      months: months.value,
      // 是否自动续费
      renewAuto: 1,
      // 用户购买数量
      number: number.value,
      // 操作类型
      actionType: 1
    };
  });
  const userSelectData2 = computed(() => {
    var _a, _b, _c, _d;
    return {
      // 地域id
      region: ((_a = selectGroups.value[0].options.find((item) => item.active === true)) == null ? void 0 : _a.name) || "\u6682\u65E0\u6570\u636E",
      // 线路id
      line: ((_b = selectGroups.value[1].options.find((item) => item.active === true)) == null ? void 0 : _b.name) || "\u6682\u65E0\u6570\u636E",
      // 机型id
      machine: ((_c = selectGroups.value[3].options.find((item) => item.active === true)) == null ? void 0 : _c.name) || "\u6682\u65E0\u6570\u636E",
      // 公网带宽
      bandwidth: selectGroups.value[6].bandwidth + "Mbps",
      // 防御峰值
      defense: ((_d = selectGroups.value[5].options.find((item) => item.active === true)) == null ? void 0 : _d.name) || "\u6682\u65E0\u6570\u636E",
      // 用户所选ip数量
      ipQuantity: selectGroups.value[4].bandwidth || "\u6682\u65E0\u6570\u636E",
      months: months.value,
      renewAuto: 1,
      number: number.value,
      // 操作系统
      os: () => {
        var _a2, _b2;
        console.log(osTypes.value, osVersions.value, "\u64CD\u4F5C\u7CFB\u7EDF");
        let str1 = ((_a2 = osTypes.value.find((item) => item.active === true)) == null ? void 0 : _a2.name) || "\u6682\u65E0\u6570\u636E";
        let str2 = ((_b2 = osVersions.value.find((item) => item.active === true)) == null ? void 0 : _b2.name) || "\u6682\u65E0\u6570\u636E";
        return str1 + "-" + str2;
      }
    };
  });
  let isLoading = ref(false);
  let priceDada = ref(null);
  function isFieldsTruthy(data, requiredFields2, isShowMessage = false) {
    return requiredFields2.every((field) => {
      return Boolean(data[field]);
    });
  }
  const debouncedCalculate = useDebounceFn(async () => {
    var _a, _b, _c;
    console.log((_a = selectGroups.value[1].options.find((item) => item.active === true)) == null ? void 0 : _a.id, "88888888");
    const body = {
      billingMode: 1,
      machineId: userSelectData.value.machineId,
      bandwidth: userSelectData.value.bandwidth,
      defense: userSelectData.value.defense,
      ipSize: userSelectData.value.ipQuantity,
      unit: "m",
      duration: userSelectData.value.months,
      number: userSelectData.value.number,
      regionId: (_b = selectGroups.value[0].options.find((item) => item.active === true)) == null ? void 0 : _b.id,
      lineId: (_c = selectGroups.value[1].options.find((item) => item.active === true)) == null ? void 0 : _c.id
    };
    const { data: res } = await useApiFetch("/member/independent/server/calculate", {
      body,
      method: "POST"
    });
    if (res.code === 200) {
      console.log(res.data, "\u8BA1\u7B97\u4EF7\u683C");
      priceDada.value = res.data;
    }
    isLoading.value = false;
  }, 500);
  watch(
    () => userSelectData.value,
    async () => {
      isLoading.value = true;
      const isValid = isFieldsTruthy(userSelectData.value, requiredFields1, false);
      console.log(selectGroups.value, "isValid", userSelectData.value);
      if (isValid) {
        console.log("watchEffect triggered with config:");
        await debouncedCalculate();
      }
    },
    { deep: true, immediate: true }
  );
  const createOrderD = async () => {
    var _a, _b, _c, _d, _e, _f, _g;
    console.log((_a = osVersions.value.find((item) => item.active === true)) == null ? void 0 : _a.id, "\u521B\u5EFA\u8BA2\u5355");
    if (!((_b = osVersions.value.find((item) => item.active === true)) == null ? void 0 : _b.id)) {
      (void 0).$message.warning("\u8BF7\u9009\u62E9\u64CD\u4F5C\u7CFB\u7EDF");
      const { scrollIntoView } = useScrollIntoView();
      scrollIntoView("os-selectx");
      return false;
    }
    const isValid = isFieldsTruthy(userSelectData.value, requiredFields, true);
    console.log((_c = selectGroups.value[1].options.find((item) => item.active === true)) == null ? void 0 : _c.id);
    const obj = {
      billingMode: 1,
      lineId: (_d = selectGroups.value[1].options.find((item) => item.active === true)) == null ? void 0 : _d.id,
      machineId: userSelectData.value.machineId,
      bandwidth: userSelectData.value.bandwidth,
      defense: userSelectData.value.defense,
      ipSize: userSelectData.value.ipQuantity,
      unit: "m",
      duration: userSelectData.value.months,
      number: userSelectData.value.number,
      loginPassword: serverBuy.collectConfig.loginPassword,
      loginPassword2: serverBuy.collectConfig.loginPassword2,
      systemClassId: (_e = osTypes.value.find((item) => item.active === true)) == null ? void 0 : _e.id,
      systemId: (_f = osVersions.value.find((item) => item.active === true)) == null ? void 0 : _f.id,
      regionId: (_g = selectGroups.value[0].options.find((item) => item.active === true)) == null ? void 0 : _g.id
    };
    console.log(obj, "88888888");
    if (isValid) {
      const { data: res } = await useApiFetch("/member/independent/order/create", { method: "post", body: obj });
      if (res.code === 200) {
        (void 0).$message.success("\u521B\u5EFA\u8BA2\u5355\u6210\u529F");
        console.log(res, "\u521B\u5EFA\u8BA2\u5355\u6210\u529F");
        myPush(`/console/orderDetail?id=${res.data.orderNo}`);
      }
    }
  };
  return {
    selectGroups,
    getRegion,
    setActive,
    getLine,
    months,
    number,
    userSelectData,
    userSelectData2,
    osTypes,
    osVersions,
    isLoading,
    priceDada,
    createOrderD
  };
});

export { independentStore as i };
//# sourceMappingURL=index-Dgc0x1-1.mjs.map
