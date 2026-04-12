import { defineStore } from 'pinia';
import { reactive, ref } from 'vue';
import { serverStore } from '@/store/modules/server/dedserver';
export const upCpuStore: any = defineStore('dedupCpu', () => {
  const server = serverStore();
  const ruleForm = reactive({
    detail: null as any,
    originalPrice: 0,
    reducePrice: 0,
    defenseMaxSize: [
      {
        value: '0',
        label: 0,
      },
    ],
    bandwidth: null,
    bandwidthMinSize: 0,
    bandwidthMaxSize: 0,
    ipFreeSize: 0,
    ipMinSize: 0,
    ipMaxSize: 1,
    defense: null,

    // ip
  });

  const couponLoading = ref(false);
  const couponList = ref<any[]>([]);
  const selectedCouponCode = ref('');
  const appliedCouponCode = ref('');

  const isCouponAvailableForIndependent = (item: any) => {
    const status = Number(item?.status);
    const remainingUseCount = Number(item?.remainingUseCount ?? 0);
    const applyTypes = String(item?.applyProductTypes ?? '')
      .split(',')
      .map((part) => part.trim())
      .filter(Boolean);
    const matchProductType = applyTypes.length === 0 || applyTypes.includes('2');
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
        couponList.value = (res.data?.records || []).filter(isCouponAvailableForIndependent).map(normalizeCouponItem);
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

  // 查询机型详情
  const getLineDetail = async (id: string) => {
    const { data: res } = await useApiFetch(`/independent/machine/detail?id=${id}`);
    console.log(id, '查询机型详情');

    if (res.code === 200) {
      console.log('查询机型详情', res.data);
      ruleForm.detail = res.data;
      if (res.data) {
        if (res.data.defenseMaxSize) {
          ruleForm.defenseMaxSize = res.data.defenseMaxSize.split(',').map((item: any) => {
            console.log(item, 'KKK');
            return {
              value: item,
              label: item + 'G',
            };
          });
        }

        ruleForm.ipMinSize = res.data?.ipMinSize || 0;
        ruleForm.ipMaxSize = res.data?.ipMaxSize || 1;
        ruleForm.bandwidth = server.serverDetail?.bandwidth || 0;
        ruleForm.defense = server.serverDetail?.defense || 0;
        ruleForm.ipFreeSize = server.serverDetail?.ipSize || 0;
        ruleForm.bandwidthMaxSize = res.data?.bandwidthMaxSize || 0;
      }
    }
  };

  /**
   * @description  带宽升级
   */
  const upbandwidthH = async (data: any) => {
    const res = await useApiFetch('/independent/order/upgrade/bandwidth', {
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
   * @description  ip升级
   */
  const uphardDisksH = async (data: any) => {
    const res = await useApiFetch('/independent/order/upgrade/ip', {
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
    const res = await useApiFetch('/independent/order/upgrade/defense', {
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
   * @description 带宽升级计算升级后的价格
   */
  const computedbandwidthPriceH = async (data: any) => {
    const { data: res } = await useApiFetch('/independent/calculate/upgrade/bandwidth', {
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
   * @description 磁盘升级计算升级后的价格
   */
  const computedhardDisksPriceH = async (data: any) => {
    const { data: res } = await useApiFetch('/independent/calculate/upgrade/ip', {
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
   * @description 防御升级计算升级后的价格
   */
  const computeddefensesPriceH = async (data: any) => {
    const { data: res } = await useApiFetch('/independent/calculate/upgrade/defense', {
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
    fetchAvailableCoupons,
    setSelectedCouponCode,
    applyCoupon,
    clearCoupon,
    resetCouponState,
    computedbandwidthPriceH,
    computedhardDisksPriceH,
    computeddefensesPriceH,
    upbandwidthH,
    uphardDisksH,
    updefenseH,
  };
});
