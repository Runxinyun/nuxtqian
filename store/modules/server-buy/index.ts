import { defineStore } from 'pinia';
import { watchEffect, ref, reactive } from 'vue';
import { useDebounceFn } from '@vueuse/core';

export const serverBuyStore: any = defineStore('serverBuy', () => {
  const { myPush } = useLocaleRouter();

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

  function checkCollectConfigAll(config: any) {
    const errors = [];
    if (!config.regionId) errors.push('请选择地域');
    if (!config.availableId) errors.push('请选择可用区');
    if (!config.lineId) errors.push('请选择线路');
    if (!config.cpu) errors.push('请选择 cpu');
    if (!config.ram) errors.push('请选择内存');
    if (config.harddisks === 0) errors.push('请选择数据盘');
    if (config.bandwidth === 0) errors.push('请选择带宽');
    if (!config.systemClassId) errors.push('请选择操作系统');
    if (!config.systemVersionId) errors.push('请选择操作系统版本');
    if (config.number === 0) errors.push('请选择购买数量');
    if (config.months === 0) errors.push('请选择购买月数');
    return errors;
  }

  // 使用示例：
  const errors = checkCollectConfigAll(collectConfig);
  if (errors.length > 0) {
    console.log(errors); // 输出所有错误提示的数组
  } else {
    return true;
  }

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
  let isLoading = ref(false);

  // 定义防抖函数
  const debouncedCalculate = useDebounceFn(async () => {
    const allValid = Object.entries(collectConfig).every(([key, value]) => isValidValue(value, key));
    if (allValid) {
      const restConfig = Object.fromEntries(
        Object.entries(collectConfig).filter(([key]) => key !== 'systemVersionId' && key !== 'systemClassId')
      );

      console.log('Debounce executed, sending request with:', { ...restConfig }); // 调试：确认防抖执行
      const { data: res } = await useApiFetch('/member/server/calculate', {
        body: { ...restConfig, harddisks: [collectConfig.harddisks] },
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
  watchEffect(async () => {
    isLoading.value = true;
    console.log('watchEffect triggered with config:', { ...collectConfig }); // 调试：确认 watchEffect 触发
    await debouncedCalculate();
    isLoading.value = false;
  });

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
    checkCollectConfigAll(collectConfig);
  });

  // 创建订单
  const createOrderH = async () => {
    console.log(checkCollectConfigAll(collectConfig), '?????');
    if (checkCollectConfigAll(collectConfig).length === 0) {
      let obj = {
        regionId: collectConfig.regionId,
        availableId: collectConfig.availableId,
        lineId: collectConfig.lineId,
        // // CPU
        cpu: collectConfig.cpu,
        // 内存
        ram: collectConfig.ram,
        // // 数据盘
        harddisks: [collectConfig.harddisks],
        //  公网带宽
        bandwidth: collectConfig.bandwidth,
        // 防御峰值
        defense: collectConfig.defense,
        // 操作系统
        systemVersionId: collectConfig.systemClassId,
        // 系统版本
        systemClassId: collectConfig.systemVersionId,
        // 登录密码
        loginPassword: collectConfig.loginPassword,
        // 确认密码
        loginPassword2: collectConfig.loginPassword2,
        // 购买个数
        number: collectConfig.number,
        // 购买时长
        months: collectConfig.months,
      };

      const { data: res } = await useApiFetch('/member/order/create', { method: 'post', body: obj });
      if (res.code === 200) {
        console.log(res, '787878');
        window.$message.success('创建订单成功');

        myPush(`/console/orderDetail?id=${res.data.orderNo}`);
      }
    } else {
      window.$message.warning('请选择配置');
    }
  };

  return { lineDetail, collectConfig, userServerConf, priceData, errors, createOrderH, isLoading };
});
