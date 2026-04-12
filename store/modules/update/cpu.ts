import { defineStore } from 'pinia';
import { reactive, ref } from 'vue';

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

  const couponLoading = ref(false);
  const couponList = ref<any[]>([]);
  const selectedCouponCode = ref('');
  const appliedCouponCode = ref('');

  const isCouponAvailableForCloud = (item: any) => {
    const status = Number(item?.status);
    const remainingUseCount = Number(item?.remainingUseCount ?? 0);
    const applyTypes = String(item?.applyProductTypes ?? '')
      .split(',')
      .map((part) => part.trim())
      .filter(Boolean);
    const matchProductType = applyTypes.length === 0 || applyTypes.includes('1');
    return status === 0 && remainingUseCount > 0 && matchProductType;
  };

  const isCouponRelatedError = (msg?: string) => {
    const text = String(msg ?? '');
    return text.includes('优惠券') || text.toLowerCase().includes('coupon');
  };

  const normalizeCouponItem = (item: any) => ({
    ...item,
    couponName: item?.couponName || '未命名优惠券',
    couponDescription: item?.couponDescription || '',
    couponCode: item?.couponCode || '',
    remainingUseCount: Number(item?.remainingUseCount ?? 0),
    usedCount: Number(item?.usedCount ?? 0),
  });

  const fetchAvailableCoupons = async () => {
    couponLoading.value = true;
    try {
      const { data: res } = await useApiFetch('/marketing/coupon/page', {
        params: {
          status: '0',
          current: 1,
          size: 100,
          sortField: 'createTime',
          sortOrder: 'DESCEND',
        },
      });

      if (res.code === 200) {
        couponList.value = (res.data?.records || []).filter(isCouponAvailableForCloud).map(normalizeCouponItem);
        if (selectedCouponCode.value && !couponList.value.some((item: any) => item.couponCode === selectedCouponCode.value)) {
          selectedCouponCode.value = '';
        }
        if (appliedCouponCode.value && !couponList.value.some((item: any) => item.couponCode === appliedCouponCode.value)) {
          appliedCouponCode.value = '';
        }
        return couponList.value;
      }

      couponList.value = [];
      return [];
    } finally {
      couponLoading.value = false;
    }
  };

  const setSelectedCouponCode = (couponCode = '') => {
    selectedCouponCode.value = String(couponCode || '').trim();
  };

  const applyCoupon = async () => {
    const code = selectedCouponCode.value.trim();
    if (!code) {
      window.$message.warning('请输入优惠券码');
      return false;
    }
    appliedCouponCode.value = code;
    return true;
  };

  const clearCoupon = (silent = false) => {
    selectedCouponCode.value = '';
    appliedCouponCode.value = '';
    if (!silent) window.$message.success('已清空优惠券');
  };

  const resetCouponState = () => {
    couponList.value = [];
    clearCoupon(true);
  };

  const buildCouponPayload = () => ({
    orderCoupon: appliedCouponCode.value ? 1 : 0,
    couponCode: appliedCouponCode.value || '',
  });

  const handleCouponFailure = (msg?: string) => {
    if (appliedCouponCode.value && isCouponRelatedError(msg)) {
      window.$message.warning(msg || '优惠券不可用，已为您恢复原价');
      clearCoupon(true);
      return true;
    }
    return false;
  };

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
    const { data: res } = await useApiFetch(`/line/detail?id=${id}`);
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
    const res = await useApiFetch('/order/upgrade/core', {
      method: 'post',
      body: {
        ...data,
        ...buildCouponPayload(),
      },
    });
    handleCouponFailure(res.data?.msg);
    return res;
  };

  /**
   * @description  带宽升级
   */

  const upbandwidthH = async (data: any) => {
    const res = await useApiFetch('/order/upgrade/bandwidth', {
      method: 'post',
      body: {
        ...data,
        ...buildCouponPayload(),
      },
    });
    handleCouponFailure(res.data?.msg);
    return res;
  };

  /**
   * @description  磁盘升级
   */

  const uphardDisksH = async (data: any) => {
    const res = await useApiFetch('/order/upgrade/disk', {
      method: 'post',
      body: {
        ...data,
        ...buildCouponPayload(),
      },
    });
    handleCouponFailure(res.data?.msg);
    return res;
  };

  /**
   * @description  防御升级
   */

  const updefenseH = async (data: any) => {
    const res = await useApiFetch('/order/upgrade/defense', {
      method: 'post',
      body: {
        ...data,
        ...buildCouponPayload(),
      },
    });
    handleCouponFailure(res.data?.msg);
    return res;
  };

  /**
   * @description 点击cpu查询这个cpu下的内存
   */
  const cpuClickH = async (data: any) => {
    ruleForm.optionV2 = null;
    const { data: res } = await useApiFetch('/line/sku/cpu', {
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
    const { data: res } = await useApiFetch('/calculate/upgrade/core', {
      method: 'post',
      body: {
        ...data,
        ...buildCouponPayload(),
      },
    });
    if (res.code === 200) {
      ruleForm.reducePrice = res.data.payPrice || 0;
    } else {
      ruleForm.reducePrice = 0;
      handleCouponFailure(res?.msg);
    }
    return res;
  };

  /**
   * @description 带宽升级计算升级后的cpu价格
   */
  const computedbandwidthPriceH = async (data: any) => {
    const { data: res } = await useApiFetch('/calculate/upgrade/bandwidth', {
      method: 'post',
      body: {
        ...data,
        ...buildCouponPayload(),
      },
    });
    if (res.code === 200) {
      ruleForm.reducePrice = res.data.payPrice || 0;
    } else {
      ruleForm.reducePrice = 0;
      handleCouponFailure(res?.msg);
    }
    return res;
  };

  /**
   * @description 磁盘升级计算升级后的cpu价格
   */
  const computedhardDisksPriceH = async (data: any) => {
    const { data: res } = await useApiFetch('/calculate/upgrade/disk', {
      method: 'post',
      body: {
        ...data,
        ...buildCouponPayload(),
      },
    });
    if (res.code === 200) {
      ruleForm.reducePrice = res.data.payPrice || 0;
    } else {
      ruleForm.reducePrice = 0;
      handleCouponFailure(res?.msg);
    }
    return res;
  };

  /**
   * @description 防御升级计算升级后的cpu价格
   */
  const computeddefensesPriceH = async (data: any) => {
    const { data: res } = await useApiFetch('/calculate/upgrade/defense', {
      method: 'post',
      body: {
        ...data,
        ...buildCouponPayload(),
      },
    });
    if (res.code === 200) {
      ruleForm.reducePrice = res.data.payPrice || 0;
    } else {
      ruleForm.reducePrice = 0;
      handleCouponFailure(res?.msg);
    }
    return res;
  };

  return {
    ruleForm,
    couponLoading,
    couponList,
    selectedCouponCode,
    appliedCouponCode,
    getLineDetail,
    cpuClickH,
    fetchAvailableCoupons,
    setSelectedCouponCode,
    applyCoupon,
    clearCoupon,
    resetCouponState,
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
