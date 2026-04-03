import { defineStore } from 'pinia';
import { watchEffect, ref, reactive, watch } from 'vue';
import { useDebounceFn } from '@vueuse/core';

export const serverBuyStore: any = defineStore('serverBuy', () => {
  const { myPush } = useLocaleRouter();

  // 线路详情数据
  const lineDetail: any = ref(null);

  // 计算的价格数据
  const priceData: any = ref(null);

  // 操作系统
  const osTypes: any = ref([]);
  const osVersions: any = ref([]);

  // 防御峰值
  const defenses = ref<any[]>([]);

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
    defense: 0,
    systemVersionId: null,
    systemClassId: null,
    loginPassword: '',
    loginPassword2: '',
    number: 1,  // ✅ 默认购买数量为 1
    months: 1,  // ✅ 默认购买时长为 1个月
    unit: 'm',
    // 新增系统盘
    systemDiskSize: 0,
    // 线路
    lineName: '',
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
    if (config.number === 0) errors.push('请选择购买数量');
    if (config.months === 0) errors.push('请选择购买月数');
    return errors;
  }

  /** 镜像在组件里用 osTypes/osVersions 的 active 维护，与 collectConfig.systemVersionId 不同步，计价前必须已选镜像 */
  const hasSelectedOperatingSystem = () => {
    const typeOk = osTypes.value.some((t: any) => t.active && t.id != null && t.id !== '');
    const verOk = osVersions.value.some((v: any) => v.active && v.id != null && v.id !== '');
    return typeOk && verOk;
  };

  /** 登录密码不应参与计价门槛（自动生成密码会导致未选系统时仍通过旧校验） */
  const canCalculateCloudPrice = () => {
    if (!lineDetail.value) return false;
    const c = collectConfig;
    if (c.regionId == null || c.availableId == null || c.lineId == null) return false;
    if (c.cpu == null || c.ram == null) return false;
    if (c.bandwidth == null || c.bandwidth <= 0) return false;
    if (c.number == null || c.number <= 0) return false;
    if (c.months == null || c.months <= 0) return false;
    if (c.systemDiskSize == null || c.systemDiskSize <= 0) return false;
    if (!hasSelectedOperatingSystem()) return false;
    return true;
  };

  let isLoading = ref(false);

  // 定义防抖函数
  const debouncedCalculate = useDebounceFn(async () => {
    console.log('🔍 开始校验配置:', { ...collectConfig });
    const allValid = canCalculateCloudPrice();
    console.log('✅ 校验结果 allValid:', allValid);
    if (!allValid) {
      console.log('❌ 条件不满足，不调用计价接口. allValid:', allValid);
      priceData.value = null;
      isLoading.value = false;
      return;
    }
    console.log('🚀 准备调用计价接口...');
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

    const { data: res } = await useApiFetch('/server/calculate', {
      body: {
        ...restConfig,
        dataDisks: [collectConfig.dataDiskFreeSize],
        duration: collectConfig.months,
        systemDisk: collectConfig.systemDiskSize,
        defense: defenses.value.find((item: any) => item.active === true)?.v || 0,
      },
      method: 'POST',
    });
    console.log('📡 计价接口返回:', res);
    if (res.code === 200) {
      console.log(res, '计算价格');

      priceData.value = res.data;
    }
    isLoading.value = false;
  }, 500); // 1000ms 防抖延迟

  const schedulePriceCalculate = () => {
    isLoading.value = true;
    console.log('📢 配置/镜像/线路变化，触发计价');
    debouncedCalculate();
  };

  // 监听配置变化并触发计价
  watch(collectConfig, schedulePriceCalculate, { deep: true, immediate: true });
  // 镜像、线路详情、防御档位不写在 collectConfig 上，需单独监听，否则 OS 默认选中后不会重新计价
  watch([osTypes, osVersions, lineDetail, defenses], schedulePriceCalculate, { deep: true });

  // 底部用户选择的数据
  const userServerConf = reactive({
    region: '',
    // 可用区
    available: '',
    // 线路
    lineName: '',
    // 防御
    defense: 0,
    // 系统盘
    systemDisk: 0,
    cpu: '',
    ram: '',
    ssd: 0,
    bandWidth: 0,
    os: '',
    version: '',
  });

  watchEffect(() => {
    checkCollectConfigAll(collectConfig);
  });

  // 创建订单-云服务器
  const createOrderH = async () => {
    console.log(osVersions.value.find((item: any) => item.active === true)?.id, '创建订单');

    if (!osVersions.value.find((item: any) => item.active === true)?.id) {
      window.$message.warning('请选择操作系统');
      const { scrollIntoView } = useScrollIntoView();
      scrollIntoView('os-selectx2');

      return false;
    }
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
        defense: defenses.value.find((item: any) => item.active === true)?.v || 0,
        // 系统版本
        systemClassId: osTypes.value.find((item: any) => item.active === true)?.id,
        systemId: osVersions.value.find((item: any) => item.active === true)?.id,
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

      const { data: res } = await useApiFetch('/order/create', { method: 'post', body: obj });
      if (res.code === 200) {
        window.$message.success('创建订单成功');
        myPush(`/console/orderDetail?id=${res.data.orderNo}`);
      }
    }
  };

  return {
    lineDetail,
    collectConfig,
    userServerConf,
    priceData,
    errors,
    createOrderH,
    isLoading,
    osTypes,
    osVersions,
    defenses,
  };
});
