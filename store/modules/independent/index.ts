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
      options: [
        {
          name: 'E5-32G',
          active: true,
          specs: {
            cpu: 'E5-2683 V3',
            core: '14 核28线程 * 1',
            memory: 'DDR4 2133 32GB',
            disk: 'SSD 500GB *1',
            monthlyPrice: 99,
          },
        },
        {
          name: 'E5-64G',
          active: false,
          specs: {
            cpu: 'E5-2696 V3',
            core: '18 核36线程 * 1',
            memory: 'DDR4 2133 64GB',
            disk: 'SSD 1TB *1',
            monthlyPrice: 99,
          },
        },
      ],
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
  // 下单
  const requiredFields = ['regionId', 'machineId', 'bandwidth', 'defense', 'ipQuantity', 'months', 'number'];
  // 计算

  const requiredFields1 = ['regionId', 'machineId', 'bandwidth', 'defense', 'ipQuantity', 'months', 'number'];

  // 设置激活项
  const setActive = (selectedIndex: number, groupIndex: number, key: string, item: any) => {
    console.log(key, 'keykeykey');
    const group = selectGroups.value[groupIndex];

    console.log(group, '防御峰值888');
    group.options.forEach((item, idx) => {
      item.active = idx === selectedIndex;
    });

    // 开始逻辑
    if (key === 'region') {
      console.log(item, '选择的当前地域');
      // 切换地域时，清空线路、机型、配置等数据
      selectGroups.value[1].options = []; // 清空线路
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
      // 切换线路时，清空机型规格和配置数据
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
    const { data: res } = await useApiFetch(`/independent/line/region?regionId=${id}`);
    if (res.code === 200) {
      if (res.data.length === 0) {
        // 没有线路时，清空所有后续配置
        selectGroups.value[1].options = [];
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
    const { data: res } = await useApiFetch(`/independent/machine/find/line?lineId=${id}`);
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
                cpu: item.ipFreeSize + '个',
                monthlyPrice: item.machineMonthPrice,
              },
            };
          }
        });
      } else {
        // 没有机型规格时，清空所有后续配置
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
    const { data: res } = await useApiFetch(`/independent/machine/detail?id=${id}`);
    if (res.code === 200) {
      console.log(res, '根据机型规格查询机型详情WWWWWWWWWWWWWWWWWWWWWWWWWWWw');
      // 设置自动化
      if (res.data.automation === 0) {
        selectGroups.value[2].options = [
          { name: '库存自动化', active: true },
          { name: '无库存人工服务机型', active: false },
        ];
      } else {
        selectGroups.value[2].options = [
          { name: '库存自动化', active: false },
          { name: '无库存人工服务机型', active: true },
        ];
      }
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
      // 设置防御峰值
      selectGroups.value[5].flag = true;
      selectGroups.value[5].defense = res.data.defenseFreeSize;
      if (res.data.length !== 0) {
        selectGroups.value[5].options = res.data.defenseMaxSize.split(',').map((item: any, index: number) => {
          // if (index === 0) {
          //   return { name: `${item}G`, active: false, v: item };
          // } else {
          //   return { name: `${item}G`, active: false, v: item };
          // }
          // 找到和selectGroups.value[5].defense相等的设置active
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

  //  收集数据
  const userSelectData = computed(() => {
    return {
      // 地域id
      regionId: selectGroups.value[0].options.find((item) => item.active === true)?.id,
      // 机型id
      machineId: selectGroups.value[3].options.find((item) => item.active === true)?.id,
      // 公网带宽
      bandwidth: selectGroups.value[6].bandwidth,
      // 防御峰值
      defense: selectGroups.value[5].options.find((item) => item.active === true)?.v,
      // 用户所选ip数量
      ipQuantity: selectGroups.value[4].bandwidth,
      // 用户所选月数
      months: months.value,
      // 是否自动续费
      renewAuto: 1,
      // 用户购买数量
      number: number.value,
      // 操作类型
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
      // 防御峰值
      defense: selectGroups.value[5].options.find((item) => item.active === true)?.name || '暂无数据',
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
      // else if (field === 'systemId') {
      //   window.$message.warning('请选择操作系统版本');
      //   goSection('os-select');
      // }
      return Boolean(data[field]);
    });
  }

  // 定义防抖函数
  const debouncedCalculate = useDebounceFn(async () => {
    console.log(selectGroups.value[1].options.find((item) => item.active === true)?.id, '88888888');

    const body = {
      billingMode: 1,
      machineId: userSelectData.value.machineId,
      bandwidth: userSelectData.value.bandwidth,
      defense: userSelectData.value.defense,
      ipSize: userSelectData.value.ipQuantity,
      unit: 'm',
      duration: userSelectData.value.months,
      number: userSelectData.value.number,
      regionId: selectGroups.value[0].options.find((item) => item.active === true)?.id,
      lineId: selectGroups.value[1].options.find((item) => item.active === true)?.id,
    };
    const { data: res } = await useApiFetch('/independent/server/calculate', {
      body,
      method: 'POST',
    });
    if (res.code === 200) {
      console.log(res.data, '计算价格');
      priceDada.value = res.data;
    }
    isLoading.value = false;
  }, 500); // 1000ms 防抖延迟

  watch(
    () => userSelectData.value,
    async () => {
      isLoading.value = true;
      const isValid = isFieldsTruthy(userSelectData.value, requiredFields1, false);
      console.log(selectGroups.value, 'isValid', userSelectData.value);
      if (isValid) {
        console.log('watchEffect triggered with config:'); // 调试：确认 watchEffect 触发
        await debouncedCalculate();
      }
    },
    { deep: true, immediate: true }
  );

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
    isLoading,
    priceDada,
    createOrderD,
  };
});
