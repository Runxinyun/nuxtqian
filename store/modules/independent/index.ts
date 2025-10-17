import { defineStore } from 'pinia';

interface SelectItem {
  name: string;
  active: boolean;
  specs?: any;
  id?: any;
  v?: any;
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
}

export const independentStore = defineStore('independent', () => {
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
      options: [
        { name: '支持', active: true },
        { name: '不支持', active: false },
      ],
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
      bandwidthMinSize: 1,
      bandwidthMaxSize: 100,
    },
    {
      label: '防御峰值',
      key: 'defen',
      defense: 0,
      options: [
        { name: `${88}G`, active: true },
        { name: `${88}G`, active: false },
      ],
    },
    {
      label: '带宽',
      key: 'bandwidth',
      options: [],
      bandwidth: 0,
      bandwidthMinSize: 1,
      bandwidthMaxSize: 100,
    },
  ]);
  let months = ref(1);
  let number = ref(1);
  let osTypes: any = ref([]);
  let osVersions: any = ref([]);

  // 设置激活项
  const setActive = (selectedIndex: number, groupIndex: number, key: string, item: any) => {
    console.log(key, 'keykeykey');
    const group = selectGroups.value[groupIndex];
    group.options.forEach((item, idx) => {
      item.active = idx === selectedIndex;
    });

    // 开始逻辑
    if (key === 'region') {
      console.log(item, '选择的当前地域');
      getLine(item.id);
    } else if (key === 'line') {
      console.log(item, '选择的当前线路');
      getLineDetail(item.id);
    } else if (key === 'conf') {
      console.log(item, '选择的当前机型规格');
      getMachineDetail(item.id);
    }
  };
  // 获取并初始化地域
  const getRegion = async () => {
    const { data: res } = await useApiFetch('/member/independent/region/purchase');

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
    const { data: res } = await useApiFetch(`/member/independent/line/region?regionId=${id}`);
    if (res.code === 200) {
      if (res.data.length === 0) {
        selectGroups.value[1].options = [];
        selectGroups.value[3].options = [];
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
    const { data: res } = await useApiFetch(`/member/independent/machine/find/line?lineId=${id}`);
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
                disk: item.disksInfo || '---',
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
                disk: item.disksInfo || '---',
                cpu: item.ipFreeSize + '个',
                monthlyPrice: item.machineMonthPrice,
              },
            };
          }
        });
      } else {
        selectGroups.value[3].options = [];
      }
    }
  };

  // 根据机型规格查询机型详情
  const getMachineDetail = async (id: string) => {
    const { data: res } = await useApiFetch(`/member/independent/machine/detail?id=${id}`);
    if (res.code === 200) {
      console.log(res, '根据机型规格查询机型详情');
      // 设置带宽
      selectGroups.value[6].bandwidth = res.data.bandwidthFreeSize;
      selectGroups.value[6].bandwidthMinSize = res.data.bandwidthMinSize;
      selectGroups.value[6].bandwidthMaxSize = res.data.bandwidthMaxSize;
      // 设置IP
      selectGroups.value[4].bandwidth = res.data.ipFreeSize;
      selectGroups.value[4].bandwidthMinSize = res.data.ipMinSize;
      selectGroups.value[4].bandwidthMaxSize = res.data.ipMaxSize;
      // 设置防御峰值
      selectGroups.value[5].defense = res.data.defenseFreeSize;
      if (res.data.length !== 0) {
        selectGroups.value[5].options = res.data.defenseMaxSize.split(',').map((item: any, index: number) => {
          if (index === 0) {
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
        let str1 = osTypes.value.find((item: any) => item.active === true)?.name || '暂无数据';
        let str2 = osVersions.value.find((item: any) => item.active === true)?.name || '暂无数据';

        return str1 + '-' + str2;
      },
    };
  });

  // 计算价格
  let isLoading = ref(false);
  let priceDada: any = ref(null);
  function isFieldsTruthy(data: Record<string, any>, requiredFields: string[]): boolean {
    return requiredFields.every((field) => Boolean(data[field]));
  }

  // 定义防抖函数
  const debouncedCalculate = useDebounceFn(async () => {
    console.log(userSelectData.value, 'userSelectDatauserSelectData', selectGroups.value);

    const body = {
      billingMode: 1,
      machineId: userSelectData.value.machineId,
      bandwidth: userSelectData.value.bandwidth,
      defense: userSelectData.value.defense,
      ipSize: userSelectData.value.ipQuantity,
      unit: 'm',
      duration: userSelectData.value.months,
      number: userSelectData.value.number,
    };
    const { data: res } = await useApiFetch('/member/independent/server/calculate', {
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
      const requiredFields = ['regionId', 'machineId', 'bandwidth', 'defense', 'ipQuantity', 'months', 'number'];
      const isValid = isFieldsTruthy(userSelectData.value, requiredFields);
      console.log(selectGroups.value, 'isValid', userSelectData.value);
      if (isValid) {
        console.log('watchEffect triggered with config:'); // 调试：确认 watchEffect 触发
        await debouncedCalculate();
      }
    },
    { deep: true, immediate: true }
  );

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
  };
});
