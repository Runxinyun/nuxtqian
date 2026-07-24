import { defineStore } from 'pinia';
import { serverBuyStore } from '@/store/modules/server-buy/index';

interface SelectItem {
  name: string;
  active: boolean;
  specs?: any;
  id?: any;
  v?: any;
  lineId?: any;
}

interface SelectGroup {
  label: string;
  key: string;
  options: SelectItem[];
  bandwidth?: number;
  bandwidthMinSize?: number;
  bandwidthMaxSize?: number;
  defense?: any;
  ipQuantity?: any;
  flag?: boolean;
}

export const independentStore = defineStore('independent', () => {
  const serverBuy = serverBuyStore();
  const { myPush } = useLocaleRouter();
  const couponLoading = ref(false);
  const couponList = ref<any[]>([]);
  const selectedCouponCode = ref('');
  const appliedCouponCode = ref('');

  // 使用统一结构管理所有选项组
  const selectGroups = ref<SelectGroup[]>([
    {
      label: '地域',
      key: 'region',
      options: [
        // { name: '888', active: true },
        // { name: '888', active: false },
      ],
    },
    {
      label: '线路',
      key: 'line',
      options: [
        // { name: '888', active: true },
        // { name: '888', active: false },
      ],
    },
    {
      label: '自动化',
      key: 'auto',
      options: [],
    },
    {
      label: '机型规格',
      key: 'conf',
      ipQuantity: 0,
      options: [],
    },
    {
      label: '独立IP',
      key: 'ip',
      options: [],
      bandwidth: 0,
      flag: false,
      bandwidthMinSize: 1,
      bandwidthMaxSize: 100,
    },
    {
      label: '防御峰值',
      key: 'defen',
      flag: false,
      defense: 0,
      options: [],
    },
    {
      label: '带宽',
      key: 'bandwidth',
      options: [],
      flag: false,
      bandwidth: 0,
      bandwidthMinSize: 1,
      bandwidthMaxSize: 100,
    },
  ]);
  let months = ref(1);
  let number = ref(1);
  let osTypes: any = ref([]);
  let osVersions: any = ref([]);

  const setOsTypes = (data: any[]) => {
    osTypes.value = data;
  };
  const setOsVersions = (data: any[]) => {
    osVersions.value = data;
  };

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

  // 下单（计价与下单均需线路 ID）
  const requiredFields = ['regionId', 'lineId', 'machineId', 'bandwidth', 'defense', 'ipQuantity', 'months', 'number'];
  const requiredFields1 = ['regionId', 'lineId', 'machineId', 'bandwidth', 'defense', 'ipQuantity', 'months', 'number'];
  let lineRequestToken = 0;
  let lineDetailRequestToken = 0;
  let machineDetailRequestToken = 0;

  const clearAutomationOptions = () => {
    selectGroups.value[2].options = [];
  };

  const setAutomationOptions = (automation: unknown) => {
    if (automation === null || automation === undefined || String(automation).trim() === '') {
      clearAutomationOptions();
      return;
    }

    const automationValue = Number(automation);
    if (Number.isNaN(automationValue)) {
      clearAutomationOptions();
      return;
    }

    selectGroups.value[2].options = [
      {
        name: automationValue === 0 ? '库存自动化' : '无库存人工服务机型',
        active: true,
      },
    ];
  };

  // 设置激活项
  const setActive = (selectedIndex: number, groupIndex: number, key: string, item: any) => {
    if (key === 'auto') return;
    console.log(key, 'keykeykey');
    const group = selectGroups.value[groupIndex];

    console.log(group, '防御峰值888');
    group.options.forEach((item, idx) => {
      item.active = idx === selectedIndex;
    });

    // 开始逻辑
    if (key === 'region') {
      console.log(item, '选择的当前地域');
      lineDetailRequestToken += 1;
      machineDetailRequestToken += 1;
      // 切换地域时，清空线路、机型、配置等数据
      selectGroups.value[1].options = []; // 清空线路
      clearAutomationOptions();
      selectGroups.value[3].options = []; // 清空机型规格
      selectGroups.value[4].flag = false; // 隐藏独立IP
      selectGroups.value[4].bandwidth = 0; // 重置IP数量
      selectGroups.value[5].options = []; // 清空防御峰值选项
      selectGroups.value[5].flag = false; // 隐藏防御峰值
      selectGroups.value[6].flag = false; // 隐藏带宽
      selectGroups.value[6].bandwidth = 0; // 重置带宽
      // 重置操作系统
      osTypes.value.forEach((item: any) => {
        item.active = false;
      });
      osVersions.value = [];
      // 获取新线路
      getLine(item.id);
    } else if (key === 'line') {
      console.log(item, '选择的当前线路');
      lineDetailRequestToken += 1;
      machineDetailRequestToken += 1;
      // 切换线路时，清空机型规格和配置数据
      clearAutomationOptions();
      selectGroups.value[3].options = []; // 清空机型规格
      selectGroups.value[4].flag = false; // 隐藏独立IP
      selectGroups.value[4].bandwidth = 0; // 重置IP数量
      selectGroups.value[5].options = []; // 清空防御峰值选项
      selectGroups.value[5].flag = false; // 隐藏防御峰值
      selectGroups.value[6].flag = false; // 隐藏带宽
      selectGroups.value[6].bandwidth = 0; // 重置带宽
      // 重置操作系统和操作系统版本
      osTypes.value.forEach((item: any) => {
        item.active = false;
      });
      osVersions.value.forEach((item: any) => {
        item.active = false;
      });
      osVersions.value = [];
      // 获取机型规格
      getLineDetail(item.id);
    } else if (key === 'conf') {
      console.log(item, '选择的当前机型规格');
      getMachineDetail(item.id);
    }
  };
  // 获取并初始化地域
  const getRegion = async () => {
    const { data: res } = await useApiFetch('/independent/region/purchase');

    if (res.code === 200) {
      if (res.data.length === 0) {
        selectGroups.value[0].options = [];
        selectGroups.value[1].options = [];
      } else {
        console.log(res, '购买独立服务器时显示地域');
        selectGroups.value[0].options = res.data.map((item: any, index: number) => {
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
  // 根据地域查询线路
  const getLine = async (id: string) => {
    const requestToken = ++lineRequestToken;
    const { data: res } = await useApiFetch(`/independent/line/region?regionId=${id}`);
    if (requestToken !== lineRequestToken) return;
    if (res.code === 200) {
      if (res.data.length === 0) {
        // 没有线路时，清空所有后续配置
        selectGroups.value[1].options = [];
        clearAutomationOptions();
        selectGroups.value[3].options = [];
        selectGroups.value[4].flag = false;
        selectGroups.value[4].bandwidth = 0;
        selectGroups.value[5].options = [];
        selectGroups.value[5].flag = false;
        selectGroups.value[6].flag = false;
        selectGroups.value[6].bandwidth = 0;
        window.$message.warning('当前地域下没有可用的线路');
      } else {
        selectGroups.value[1].options = res.data.map((item: any, index: number) => {
          if (index === 0) {
            clearAutomationOptions();
            getLineDetail(item.id);
            return { name: item.name, active: true, id: item.id };
          } else {
            return { name: item.name, active: false, id: item.id };
          }
        });
      }
    }
  };

  // 根据线路查询机型规格
  const getLineDetail = async (id: string) => {
    const requestToken = ++lineDetailRequestToken;
    const { data: res } = await useApiFetch(`/independent/machine/find/line?lineId=${id}`);
    if (requestToken !== lineDetailRequestToken) return;
    if (res.code === 200) {
      console.log(res, '根据线路查询配置详情');

      if (res.data.length !== 0) {
        // 设置机型规格
        selectGroups.value[3].options = res.data.map((item: any, index: number) => {
          console.log(item, 'RRRRRRRRRRRRRRRRRRRR');
          if (index === 0) {
            getMachineDetail(item.id);
            return {
              id: item.id,
              name: item.name,
              active: true,

              specs: {
                core: item.cpuInfo,
                memory: item.ramInfo + 'G',
                disk: item.disksInfo
                  ? `${item.disksInfo.split(':')[1]}G ${item.disksInfo.split(':')[2]}*${item.disksInfo.split(':')[0]}`
                  : '---',
                bandwidth: `${item.bandwidthMinSize ?? 0}Mbps`,
                cpu: item.ipFreeSize + '个',
                monthlyPrice: item.machineMonthPrice,
              },
            };
          } else {
            return {
              id: item.id,
              name: item.name,
              active: false,
              specs: {
                core: item.cpuInfo,
                memory: item.ramInfo + 'G',
                disk: item.disksInfo
                  ? `${item.disksInfo.split(':')[1]}G ${item.disksInfo.split(':')[2]}*${item.disksInfo.split(':')[0]}`
                  : '---',
                bandwidth: `${item.bandwidthMinSize ?? 0}Mbps`,
                cpu: item.ipFreeSize + '个',
                monthlyPrice: item.machineMonthPrice,
              },
            };
          }
        });
      } else {
        // 没有机型规格时，清空所有后续配置
        clearAutomationOptions();
        selectGroups.value[3].options = [];
        selectGroups.value[4].flag = false;
        selectGroups.value[4].bandwidth = 0;
        selectGroups.value[5].options = [];
        selectGroups.value[5].flag = false;
        selectGroups.value[6].flag = false;
        selectGroups.value[6].bandwidth = 0;
        window.$message.warning('当前线路下没有可用的机型规格');
      }
    }
  };

  // 根据机型规格查询机型详情
  const getMachineDetail = async (id: string) => {
    const requestToken = ++machineDetailRequestToken;
    const { data: res } = await useApiFetch(`/independent/machine/detail?id=${id}`);
    if (requestToken !== machineDetailRequestToken) return;
    if (res.code === 200) {
      console.log(res, '根据机型规格查询机型详情WWWWWWWWWWWWWWWWWWWWWWWWWWWw');
      // 设置自动化
      setAutomationOptions(res.data.automation);
      // 设置带宽
      selectGroups.value[6].flag = true;
      selectGroups.value[6].bandwidth = res.data.bandwidthMinSize;
      selectGroups.value[6].bandwidthMinSize = res.data.bandwidthMinSize;
      selectGroups.value[6].bandwidthMaxSize = res.data.bandwidthMaxSize;
      // 设置IP
      selectGroups.value[4].flag = true;

      selectGroups.value[4].bandwidth = res.data.ipMinSize;
      selectGroups.value[4].bandwidthMinSize = res.data.ipMinSize;
      selectGroups.value[4].bandwidthMaxSize = res.data.ipMaxSize;
      // 设置防御峰值（res.data 为对象，不能用 res.data.length；无匹配档位时用赠送防御兜底）
      selectGroups.value[5].flag = true;
      const defenseFreeSize = res.data.defenseFreeSize;
      selectGroups.value[5].defense = defenseFreeSize;
      const rawMax = res.data.defenseMaxSize;
      let defenseParts =
        rawMax != null && String(rawMax).trim() !== ''
          ? String(rawMax)
              .split(',')
              .map((s: string) => s.trim())
              .filter(Boolean)
          : [];
      const freeNum = Number(defenseFreeSize);
      // 可选档位里若没有「赠送峰值」对应值，补到最前，默认选中赠送（与旧逻辑一致）
      if (defenseParts.length > 0 && !Number.isNaN(freeNum) && !defenseParts.some((p) => Number(p) === freeNum)) {
        defenseParts = [String(defenseFreeSize), ...defenseParts];
      }
      if (defenseParts.length > 0) {
        selectGroups.value[5].options = defenseParts.map((item: string) => {
          const num = Number(item);
          return {
            name: `${item}G`,
            active: Number(num) === freeNum,
            v: num,
          };
        });
        if (!selectGroups.value[5].options.some((o: any) => o.active)) {
          const idx = selectGroups.value[5].options.findIndex((o: any) => o.v === freeNum);
          if (idx >= 0) selectGroups.value[5].options[idx].active = true;
          else selectGroups.value[5].options[0].active = true;
        }
      } else {
        const v = !Number.isNaN(freeNum) ? freeNum : 0;
        selectGroups.value[5].options = [{ name: `${v}G`, active: true, v }];
      }
    }
  };

  //  收集数据
  const userSelectData = computed(() => {
    // 赠送峰值存在 selectGroups[5].defense（机型详情 defenseFreeSize）；计价默认传赠送，用户改选档位后传选中 v
    const giftedDefense = selectGroups.value[5].defense;
    const defenseActive = selectGroups.value[5].options.find((item) => item.active === true);
    let defenseVal: number | undefined;
    if (defenseActive?.v !== undefined && defenseActive?.v !== null && defenseActive?.v !== '') {
      defenseVal = Number(defenseActive.v);
    } else if (giftedDefense !== undefined && giftedDefense !== null && giftedDefense !== '') {
      defenseVal = Number(giftedDefense);
    }
    return {
      regionId: selectGroups.value[0].options.find((item) => item.active === true)?.id,
      lineId: selectGroups.value[1].options.find((item) => item.active === true)?.id,
      machineId: selectGroups.value[3].options.find((item) => item.active === true)?.id,
      bandwidth: selectGroups.value[6].bandwidth ?? 0,
      defense: defenseVal,
      ipQuantity: selectGroups.value[4].bandwidth ?? 0,
      months: months.value,
      renewAuto: 1,
      number: number.value,
      actionType: 1,
    };
  });
  const userSelectData2 = computed(() => {
    return {
      // 地域id
      region: selectGroups.value[0].options.find((item) => item.active === true)?.name || '暂无数据',
      // 线路id
      line: selectGroups.value[1].options.find((item) => item.active === true)?.name || '暂无数据',
      // 机型id
      machine: selectGroups.value[3].options.find((item) => item.active === true)?.name || '暂无数据',
      // 公网带宽
      bandwidth: selectGroups.value[6].bandwidth + 'Mbps',
      // 防御峰值：有选中显示档位名；否则显示赠送峰值
      defense:
        selectGroups.value[5].options.find((item) => item.active === true)?.name ||
        (selectGroups.value[5].defense != null && selectGroups.value[5].defense !== ''
          ? `${selectGroups.value[5].defense}G`
          : '暂无数据'),
      // 用户所选ip数量
      ipQuantity: selectGroups.value[4].bandwidth || '暂无数据',
      months: months.value,
      renewAuto: 1,
      number: number.value,
      // 操作系统
      os: () => {
        console.log(osTypes.value, osVersions.value, '操作系统');
        let str1 = osTypes.value.find((item: any) => item.active === true)?.name || '暂无数据';
        let str2 = osVersions.value.find((item: any) => item.active === true)?.name || '暂无数据';

        return str1 + '-' + str2;
      },
    };
  });

  // 计算价格
  let isLoading = ref(false);
  let priceDada: any = ref(null);

  function isFieldsTruthy(data: Record<string, any>, requiredFields: string[], isShowMessage = false): boolean {
    return requiredFields.every((field) => {
      const v = data[field];
      if (field === 'months' || field === 'number') {
        return typeof v === 'number' && !Number.isNaN(v) && v > 0;
      }
      if (field === 'bandwidth' || field === 'defense' || field === 'ipQuantity') {
        const n = Number(v);
        return v !== null && v !== undefined && v !== '' && !Number.isNaN(n) && n >= 0;
      }
      if (v === null || v === undefined) return false;
      if (typeof v === 'string') return v.trim().length > 0;
      return Boolean(v);
    });
  }

  const canCalculateIndependent = (data: Record<string, any>) => {
    if (!isFieldsTruthy(data, ['regionId', 'lineId', 'machineId', 'months', 'number'], false)) {
      return false;
    }
    if (!selectGroups.value[4].flag || !selectGroups.value[5].flag || !selectGroups.value[6].flag) {
      return false;
    }

    const bandwidth = Number(data.bandwidth);
    const ipQuantity = Number(data.ipQuantity);
    const defense = Number(data.defense);

    return !Number.isNaN(bandwidth)
      && bandwidth > 0
      && !Number.isNaN(ipQuantity)
      && ipQuantity > 0
      && !Number.isNaN(defense)
      && defense >= 0;
  };

  // 定义防抖函数（独立服务器计价接口不含操作系统参数，与下单必填镜像无关）
  const debouncedCalculate = useDebounceFn(async () => {
    if (!canCalculateIndependent(userSelectData.value)) {
      isLoading.value = false;
      return;
    }
    console.log(selectGroups.value[1].options.find((item) => item.active === true)?.id, '88888888');

    const body = {
      billingMode: 1,
      regionId: userSelectData.value.regionId,
      lineId: userSelectData.value.lineId,
      machineId: userSelectData.value.machineId,
      bandwidth: userSelectData.value.bandwidth,
      defense: userSelectData.value.defense,
      ipSize: userSelectData.value.ipQuantity,
      unit: 'm',
      duration: userSelectData.value.months,
      number: userSelectData.value.number,
      ...(appliedCouponCode.value ? { couponCode: appliedCouponCode.value } : {}),
    };
    const { data: res } = await useApiFetch('/independent/server/calculate', {
      body,
      method: 'POST',
    });
    if (res.code === 200) {
      console.log(res.data, '计算价格');
      priceDada.value = res.data;
    } else if (appliedCouponCode.value && isCouponRelatedError(res?.msg)) {
      window.$message.warning(res.msg || '优惠券不可用，已为您恢复原价');
      appliedCouponCode.value = '';
      selectedCouponCode.value = '';
    }
    isLoading.value = false;
  }, 500); // 1000ms 防抖延迟

  watch(
    () => userSelectData.value,
    async () => {
      isLoading.value = true;
      const isValid = canCalculateIndependent(userSelectData.value);
      console.log(selectGroups.value, 'isValid', userSelectData.value);
      if (isValid) {
        console.log('watchEffect triggered with config:'); // 调试：确认 watchEffect 触发
        await debouncedCalculate();
      } else {
        isLoading.value = false;
        priceDada.value = null;
      }
    },
    { deep: true, immediate: true }
  );
  watch(appliedCouponCode, () => {
    if (!canCalculateIndependent(userSelectData.value)) {
      isLoading.value = false;
      return;
    }
    isLoading.value = true;
    debouncedCalculate();
  });

  // 创建订单-独立云服务器
  const createOrderD = async () => {
    console.log(osVersions.value.find((item: any) => item.active === true)?.id, '创建订单');

    if (!osVersions.value.find((item: any) => item.active === true)?.id) {
      window.$message.warning('请选择操作系统');
      const { scrollIntoView } = useScrollIntoView();
      scrollIntoView('os-selectx');

      return false;
    }
    const isValid = isFieldsTruthy(userSelectData.value, requiredFields, true);
    console.log(selectGroups.value[1].options.find((item: any) => item.active === true)?.id);

    const obj = {
      billingMode: 1,
      lineId: selectGroups.value[1].options.find((item: any) => item.active === true)?.id,
      machineId: userSelectData.value.machineId,
      bandwidth: userSelectData.value.bandwidth,
      defense: userSelectData.value.defense,
      ipSize: userSelectData.value.ipQuantity,
      unit: 'm',
      duration: userSelectData.value.months,
      number: userSelectData.value.number,
      loginPassword: serverBuy.collectConfig.loginPassword,
      loginPassword2: serverBuy.collectConfig.loginPassword2,
      systemClassId: osTypes.value.find((item: any) => item.active === true)?.id,
      systemId: osVersions.value.find((item: any) => item.active === true)?.id,
      regionId: selectGroups.value[0].options.find((item: any) => item.active === true)?.id,
      ...(appliedCouponCode.value ? { couponCode: appliedCouponCode.value } : {}),
    };
    console.log(obj, '88888888');
    if (isValid) {
      // 创建订单
      const { data: res } = await useApiFetch('/independent/order/create', { method: 'post', body: obj });
      if (res.code === 200) {
        window.$message.success('创建订单成功');

        console.log(res, '创建订单成功');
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
    setOsTypes,
    setOsVersions,
    isLoading,
    priceDada,
    createOrderD,
    couponLoading,
    couponList,
    selectedCouponCode,
    appliedCouponCode,
    fetchAvailableCoupons,
    setSelectedCouponCode,
    applyCoupon,
    clearCoupon,
  };
});
