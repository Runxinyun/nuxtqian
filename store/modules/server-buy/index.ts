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
    billingMode: 1,
    regionId: null,
    availableId: null,
    lineId: null,
    cpu: null,
    ram: null,
    dataDiskFreeSize: 0,
    bandwidth: 0,
    defense: null,
    systemVersionId: null,
    systemClassId: null,
    loginPassword: '',
    loginPassword2: '',
    number: 0,
    months: 0,
    unit: 'm',
    // 新增系统盘
    systemDiskSize: 0,
  });

  // 使用示例：
  const errors = checkCollectConfigAll(collectConfig);
  if (errors.length > 0) {
    console.log(errors); // 输出所有错误提示的数组
  } else {
    return true;
  }

  // ✅ 仅做展示校验（UI 用），保持你当前逻辑：数据盘可为 0
  function checkCollectConfigAll(config: any) {
    const errors: string[] = [];
    if (!config.regionId) errors.push('请选择地域');
    if (!config.availableId) errors.push('请选择可用区');
    if (!config.lineId) errors.push('请选择线路');
    if (!config.cpu) errors.push('请选择 cpu');
    if (!config.ram) errors.push('请选择内存');
    if (!config.systemClassId) errors.push('请选择操作系统');
    if (!config.systemVersionId) errors.push('请选择操作系统版本');
    if (config.number === 0) errors.push('请选择购买数量');
    if (config.months === 0) errors.push('请选择购买月数');
    return errors;
  }

  const isValidValue = (value: any, key: string) => {
    if (['regionId', 'availableId', 'lineId', 'cpu', 'ram', 'systemVersionId', 'systemClassId'].includes(key)) {
      return value !== null && value !== undefined;
    }
    if (['bandwidth', 'number', 'months'].includes(key)) {
      return value !== null && value !== undefined && value > 0;
    }
    if (['loginPassword', 'loginPassword2'].includes(key)) {
      return value !== null && value !== undefined && value !== '';
    }
    // 其它键不参与 allValid 判断（默认通过）
    return true;
  };
  let isLoading = ref(false);

  // 定义防抖函数
  const debouncedCalculate = useDebounceFn(async () => {
    const allValid = Object.entries(collectConfig).every(([key, value]) => isValidValue(value, key));
    if (allValid) {
      const restConfig = Object.fromEntries(
        Object.entries(collectConfig).filter(
          ([key]) =>
            key !== 'systemVersionId' &&
            key !== 'systemClassId' &&
            key !== 'availableId' &&
            key !== 'dataDiskFreeSize' &&
            key !== 'loginPassword' &&
            key !== 'loginPassword2' &&
            key !== 'months' &&
            key !== 'regionId'
        )
      );

      console.log('xxxxxxxxxxxxxxxxxxxxxxxxxxxxx', lineDetail); // 调试：确认防抖执行
      const { data: res } = await useApiFetch('/member/server/calculate', {
        body: {
          ...restConfig,
          dataDisks: [collectConfig.dataDiskFreeSize],
          duration: collectConfig.months,
          systemDisk: collectConfig.systemDiskSize,
        },
        method: 'POST',
      });
      if (res.code === 200) {
        console.log(res, '计算价格');

        priceData.value = res.data;
        isLoading.value = false;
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
    if (collectConfig.dataDiskFreeSize !== 0) {
      userServerConf.ssd = collectConfig.dataDiskFreeSize;
    }
    if (collectConfig.bandwidth !== 0) {
      userServerConf.bandWidth = collectConfig.bandwidth;
    }
    checkCollectConfigAll(collectConfig);
  });

  // 创建订单-云服务器
  const createOrderH = async () => {
    console.log(checkCollectConfigAll(collectConfig), '?????');
    if (checkCollectConfigAll(collectConfig).length === 0) {
      let obj = {
        billingMode: 1,
        regionId: collectConfig.regionId,
        availableId: collectConfig.availableId,
        lineId: collectConfig.lineId,
        // // CPU
        cpu: collectConfig.cpu,
        // 内存
        ram: collectConfig.ram,
        // // 数据盘
        dataDisks: [collectConfig.dataDiskFreeSize],
        unit: 'm',
        // 系统盘
        systemDisk: collectConfig.systemDiskSize,
        //  公网带宽
        bandwidth: collectConfig.bandwidth,
        // 防御峰值
        defense: collectConfig.defense,
        // 系统版本
        systemClassId: collectConfig.systemVersionId,
        systemId: collectConfig.systemClassId,
        // 登录密码
        loginPassword: collectConfig.loginPassword,
        // 确认密码
        loginPassword2: collectConfig.loginPassword2,
        // 购买个数
        number: collectConfig.number,
        // 购买时长
        duration: collectConfig.months,
        // 是否自动续费
        renewAuto: 1,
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
