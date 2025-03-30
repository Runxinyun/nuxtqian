import { defineStore } from 'pinia';
import { watchEffect, ref, reactive } from 'vue';
import { useDebounceFn } from '@vueuse/core';

export const serverBuyStore = defineStore('serverBuy', () => {
  // 线路详情数据
  const lineDetail: any = ref(null);

  // 计算的价格数据
  const priceData: any = ref(null);

  // 收集配置数据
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
    loginPassword: '',
    loginPassword2: '',
    number: 0,
    months: 0,
  });

  // 检查是否为有效值
  const isValidValue = (value: any, key: any) => {
    if (
      ['regionId', 'availableId', 'lineId', 'cpu', 'ram', 'defense', 'systemVersionId', 'systemClassId'].includes(key)
    ) {
      return value !== null && value !== undefined;
    }
    if (['harddisks', 'bandwidth', 'number', 'months'].includes(key)) {
      return value !== null && value !== undefined && value > 0;
    }
    if (['loginPassword', 'loginPassword2'].includes(key)) {
      return value !== null && value !== undefined && value !== '';
    }
    return false;
  };

  // 定义防抖函数
  const debouncedCalculate = useDebounceFn(async () => {
    const allValid = Object.entries(collectConfig).every(([key, value]) => isValidValue(value, key));
    if (allValid) {
      console.log('Debounce executed, sending request with:', { ...collectConfig }); // 调试：确认防抖执行
      const { data: res } = await useApiFetch('/member/server/calculate', {
        body: { ...collectConfig, harddisks: [collectConfig.harddisks] },
        method: 'POST',
      });
      if (res.code === 200) {
        console.log(res, '计算价格');
        priceData.value = res.data;
      }
    } else {
      console.log('Conditions not met, allValid:', allValid); // 调试：条件不满足时
    }
  }, 500); // 1000ms 防抖延迟

  // 监听变化并触发防抖
  watchEffect(() => {
    console.log('watchEffect triggered with config:', { ...collectConfig }); // 调试：确认 watchEffect 触发
    debouncedCalculate();
  });
  // const userServerConf = reactive({
  //   region: '华东-杭州可用区A',
  //   // 可用区
  //   available: '华东-杭州可用区A',
  //   conf: '2核4GB | 50GB SSD | 50GB Mbps 带宽',
  //   system: 'CentOS-7.9',
  // });
  // 底部用户选择的数据
  const userServerConf = reactive({
    region: '',
    // 可用区
    available: '',
    cpu: '',
    ram: '',
    ssd: 0,
    bandWidth: 0,
    os: '',
    version: '',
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
