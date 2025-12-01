import { defineStore } from 'pinia';
import { reactive } from 'vue';
import { P as useApiFetch } from './server.mjs';

const upCpuStore = defineStore("upCpu", () => {
  const ruleForm = reactive({
    detail: null,
    // 当前CPU核数是：
    optionV1: null,
    option1: [],
    // 当前内存配置是：
    optionV2: null,
    option2: [],
    optionV3: [],
    optionV4: null,
    optionV5: null,
    originalPrice: 0,
    reducePrice: 0,
    defenseSize: [],
    hardDiskStep: 0,
    radiosV1: "0",
    bandwidthMinSize: 0,
    bandwidthMaxSize: 0,
    hardDiskMinSize: 0,
    hardDiskMaxSize: 0,
    systemDisk: 0,
    radios1: [
      {
        value: "0",
        label: "\u4E0D\u6263\u9664"
      },
      {
        value: "1",
        label: "\u81EA\u52A8\u8BA1\u7B97"
      },
      {
        value: "2",
        label: "\u5176\u4ED6\u91D1\u989D"
      }
    ],
    optionObj: {
      optionV1: null,
      optionV2: null,
      option1: [],
      option2: []
    }
  });
  function deduplicateArrayByKey(data, key) {
    const seen = /* @__PURE__ */ new Set();
    return data.filter((item) => {
      const value = item[key];
      if (seen.has(value)) {
        return false;
      }
      seen.add(value);
      return true;
    });
  }
  const getLineDetail = async (id, cpu, ram, bandwidth, dataDisks, defense, systemDisk) => {
    const { data: res } = await useApiFetch(`/member/line/detail?id=${id}`);
    console.log(id, "\u7EBF\u8DEF\u8BE6\u60C5");
    if (res.code === 200) {
      if (res.data.serverLineSkuList.length !== 0) {
        ruleForm.detail = res.data;
        const deduplicatedData = deduplicateArrayByKey(res.data.serverLineSkuList, "cpu");
        ruleForm.optionV1 = Number(cpu);
        ruleForm.optionV2 = Number(ram);
        ruleForm.bandwidthMinSize = res.data.bandwidthMinSize;
        ruleForm.bandwidthMaxSize = res.data.bandwidthMaxSize;
        ruleForm.hardDiskMinSize = res.data.dataDiskMinSize;
        ruleForm.hardDiskMaxSize = res.data.dataDiskMaxSize;
        ruleForm.hardDiskStep = res.data.dataDiskStep;
        ruleForm.optionV4 = bandwidth;
        ruleForm.optionV3 = dataDisks;
        ruleForm.systemDisk = systemDisk;
        ruleForm.optionV5 = Number(defense);
        ruleForm.defenseSize = res.data.defenseSize.split(",").map((item) => {
          return {
            value: Number(item),
            label: `${item}G`
          };
        });
        ruleForm.option1 = deduplicatedData.map((item) => {
          return {
            value: item.cpu,
            label: `${item.cpu}\u6838`,
            disabled: Number(cpu) > item.cpu ? true : false
          };
        });
        console.log(res.data.dataDiskFreeSize, "KKKKK", ruleForm.optionV3);
      }
    }
  };
  const upCpuH = async (data) => {
    const res = await useApiFetch("/member/order/upgrade/core", { method: "post", body: data });
    return res;
  };
  const upbandwidthH = async (data) => {
    const res = await useApiFetch("/member/order/upgrade/bandwidth", { method: "post", body: data });
    return res;
  };
  const uphardDisksH = async (data) => {
    const res = await useApiFetch("/member/order/upgrade/disk", { method: "post", body: data });
    return res;
  };
  const updefenseH = async (data) => {
    const res = await useApiFetch("/member/order/upgrade/defense", { method: "post", body: data });
    return res;
  };
  const cpuClickH = async (data) => {
    ruleForm.optionV2 = null;
    const { data: res } = await useApiFetch("/member/line/sku/cpu", {
      params: {
        lineId: data.lineId,
        // 线路id
        cpu: data.cpu
        // cpu
      }
    });
    if (res.code === 200) {
      if (Number(data.routeCpu) === ruleForm.optionV1) {
        ruleForm.option2 = res.data.map((item) => {
          return {
            value: item.ram,
            label: `${item.ram}G`,
            disabled: Number(data.ram) >= item.ram ? true : false
          };
        });
      } else {
        ruleForm.option2 = res.data.map((item) => {
          return {
            value: item.ram,
            label: `${item.ram}G`,
            disabled: false
          };
        });
      }
    }
  };
  const computedCpuPriceH = async (data) => {
    const { data: res } = await useApiFetch("/member/calculate/upgrade/core", { method: "post", body: data });
    if (res.code === 200) {
      ruleForm.reducePrice = res.data.payPrice || 0;
    } else {
      ruleForm.reducePrice = 0;
    }
  };
  const computedbandwidthPriceH = async (data) => {
    const { data: res } = await useApiFetch("/member/calculate/upgrade/bandwidth", { method: "post", body: data });
    if (res.code === 200) {
      ruleForm.reducePrice = res.data.payPrice || 0;
    } else {
      ruleForm.reducePrice = 0;
    }
  };
  const computedhardDisksPriceH = async (data) => {
    const { data: res } = await useApiFetch("/member/calculate/upgrade/disk", { method: "post", body: data });
    if (res.code === 200) {
      ruleForm.reducePrice = res.data.payPrice || 0;
    } else {
      ruleForm.reducePrice = 0;
    }
  };
  const computeddefensesPriceH = async (data) => {
    const { data: res } = await useApiFetch("/member/calculate/upgrade/defense", { method: "post", body: data });
    if (res.code === 200) {
      ruleForm.reducePrice = res.data.payPrice || 0;
    } else {
      ruleForm.reducePrice = 0;
    }
  };
  return {
    ruleForm,
    getLineDetail,
    cpuClickH,
    computedCpuPriceH,
    computedbandwidthPriceH,
    computedhardDisksPriceH,
    computeddefensesPriceH,
    upCpuH,
    upbandwidthH,
    uphardDisksH,
    updefenseH
  };
});

export { upCpuStore as u };
//# sourceMappingURL=cpu-DNRIZfk1.mjs.map
