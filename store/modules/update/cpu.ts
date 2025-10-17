import { defineStore } from 'pinia';
import { reactive } from 'vue';

export const upCpuStore: any = defineStore('upCpu', () => {
  const ruleForm: any = reactive({
    detail: null as any,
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
    radiosV1: '0',
    bandwidthMinSize: 0,
    bandwidthMaxSize: 0,
    hardDiskMinSize: 0,
    hardDiskMaxSize: 0,
    systemDisk: 0,
    radios1: [
      {
        value: '0',
        label: '不扣除',
      },
      {
        value: '1',
        label: '自动计算',
      },
      {
        value: '2',
        label: '其他金额',
      },
    ],
    optionObj: {
      optionV1: null,
      optionV2: null,
      option1: [],
      option2: [],
    },
  });

  /**
   *  @description 获取线路详情
   */
  /**
   * 按照指定的对象键对数组去重
   * @param {Array} data - 对象数组
   * @param {string} key - 对象中的键，用于去重
   * @returns {Array} - 去重后的数组
   */
  function deduplicateArrayByKey(data: any, key: any) {
    const seen = new Set(); // 用于存储唯一键值
    return data.filter((item: any) => {
      const value = item[key];
      if (seen.has(value)) {
        return false; // 如果键值已存在，过滤掉
      }
      seen.add(value); // 否则记录该键值
      return true; // 保留该项
    });
  }

  const getLineDetail = async (
    id: string,
    cpu: any,
    ram: any,
    bandwidth: any,
    dataDisks: any,
    defense: any,
    systemDisk: any
  ) => {
    const { data: res } = await useApiFetch(`/member/line/detail?id=${id}`);
    console.log(id, '线路详情');

    if (res.code === 200) {
      if (res.data.serverLineSkuList.length !== 0) {
        // 过滤掉相同的 cpu 属性值
        ruleForm.detail = res.data;
        const deduplicatedData = deduplicateArrayByKey(res.data.serverLineSkuList, 'cpu');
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

        ruleForm.defenseSize = res.data.defenseSize.split(',').map((item: any) => {
          return {
            value: Number(item),
            label: `${item}G`,
          };
        });
        ruleForm.option1 = deduplicatedData.map((item: any) => {
          return {
            value: item.cpu,
            label: `${item.cpu}核`,
            disabled: Number(cpu) > item.cpu ? true : false,
          };
        });

        console.log(res.data.dataDiskFreeSize, 'KKKKK', ruleForm.optionV3);
      }
    }
  };

  /**
   * @description cpu内存升级
   */

  const upCpuH = async (data: any) => {
    const res = await useApiFetch('/member/order/upgrade/core', { method: 'post', body: data });
    return res;
  };

  /**
   * @description  带宽升级
   */

  const upbandwidthH = async (data: any) => {
    const res = await useApiFetch('/member/order/upgrade/bandwidth', { method: 'post', body: data });
    return res;
  };

  /**
   * @description  磁盘升级
   */

  const uphardDisksH = async (data: any) => {
    const res = await useApiFetch('/member/order/upgrade/disk', { method: 'post', body: data });
    return res;
  };

  /**
   * @description  防御升级
   */

  const updefenseH = async (data: any) => {
    const res = await useApiFetch('/member/order/upgrade/defense', { method: 'post', body: data });
    return res;
  };

  /**
   * @description 点击cpu查询这个cpu下的内存
   */
  const cpuClickH = async (data: any) => {
    ruleForm.optionV2 = null;
    const { data: res } = await useApiFetch('/member/line/sku/cpu', {
      params: {
        lineId: data.lineId, // 线路id
        cpu: data.cpu, // cpu
      },
    });

    if (res.code === 200) {
      if (Number(data.routeCpu) === ruleForm.optionV1) {
        ruleForm.option2 = res.data.map((item: any) => {
          return {
            value: item.ram,
            label: `${item.ram}G`,
            disabled: Number(data.ram) >= item.ram ? true : false,
          };
        });
      } else {
        ruleForm.option2 = res.data.map((item: any) => {
          return {
            value: item.ram,
            label: `${item.ram}G`,
            disabled: false,
          };
        });
      }
    }
  };

  /**
   * @description 配置升级计算升级后的cpu价格
   */

  const computedCpuPriceH = async (data: any) => {
    const { data: res } = await useApiFetch('/member/calculate/upgrade/core', { method: 'post', body: data });
    if (res.code === 200) {
      ruleForm.reducePrice = res.data.payPrice || 0;
    } else {
      ruleForm.reducePrice = 0;
    }
  };

  /**
   * @description 带宽升级计算升级后的cpu价格
   */
  const computedbandwidthPriceH = async (data: any) => {
    const { data: res } = await useApiFetch('/member/calculate/upgrade/bandwidth', { method: 'post', body: data });
    if (res.code === 200) {
      ruleForm.reducePrice = res.data.payPrice || 0;
    } else {
      ruleForm.reducePrice = 0;
    }
  };

  /**
   * @description 磁盘升级计算升级后的cpu价格
   */
  const computedhardDisksPriceH = async (data: any) => {
    const { data: res } = await useApiFetch('/member/calculate/upgrade/disk', { method: 'post', body: data });
    if (res.code === 200) {
      ruleForm.reducePrice = res.data.payPrice || 0;
    } else {
      ruleForm.reducePrice = 0;
    }
  };

  /**
   * @description 防御升级计算升级后的cpu价格
   */
  const computeddefensesPriceH = async (data: any) => {
    const { data: res } = await useApiFetch('/member/calculate/upgrade/defense', { method: 'post', body: data });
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
    updefenseH,
  };
});
