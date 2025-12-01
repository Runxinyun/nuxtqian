import { defineStore } from 'pinia';
import { reactive } from 'vue';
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

  // 查询机型详情
  const getLineDetail = async (id: string) => {
    const { data: res } = await useApiFetch(`/member/independent/machine/detail?id=${id}`);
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
    const res = await useApiFetch('/member/independent/order/upgrade/bandwidth', { method: 'post', body: data });
    return res;
  };

  /**
   * @description  ip升级
   */
  const uphardDisksH = async (data: any) => {
    const res = await useApiFetch('/member/independent/order/upgrade/ip', { method: 'post', body: data });
    return res;
  };

  /**
   * @description  防御升级
   */
  const updefenseH = async (data: any) => {
    const res = await useApiFetch('/member/independent/order/upgrade/defense', { method: 'post', body: data });
    return res;
  };

  /**
   * @description 带宽升级计算升级后的价格
   */
  const computedbandwidthPriceH = async (data: any) => {
    const { data: res } = await useApiFetch('/member/independent/calculate/upgrade/bandwidth', {
      method: 'post',
      body: data,
    });
    if (res.code === 200) {
      ruleForm.reducePrice = res.data.payPrice || 0;
    } else {
      ruleForm.reducePrice = 0;
    }
  };

  /**
   * @description 磁盘升级计算升级后的价格
   */
  const computedhardDisksPriceH = async (data: any) => {
    const { data: res } = await useApiFetch('/member/independent/calculate/upgrade/ip', { method: 'post', body: data });
    if (res.code === 200) {
      ruleForm.reducePrice = res.data.payPrice || 0;
    } else {
      ruleForm.reducePrice = 0;
    }
  };

  /**
   * @description 防御升级计算升级后的价格
   */
  const computeddefensesPriceH = async (data: any) => {
    const { data: res } = await useApiFetch('/member/independent/calculate/upgrade/defense', {
      method: 'post',
      body: data,
    });
    if (res.code === 200) {
      ruleForm.reducePrice = res.data.payPrice || 0;
    } else {
      ruleForm.reducePrice = 0;
    }
  };

  return {
    ruleForm,
    getLineDetail,
    computedbandwidthPriceH,
    computedhardDisksPriceH,
    computeddefensesPriceH,
    upbandwidthH,
    uphardDisksH,
    updefenseH,
  };
});
