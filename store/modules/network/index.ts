import { computed, ref, shallowRef } from 'vue';

import { defineStore } from 'pinia';

export const netStore = defineStore('net', () => {
  // 分配IP列表数据
  // 分配IP列表数据
  let ipList = ref([
    {
      // ip
      ip: '150.138.78.221',
      // 子网掩码
      mask: '255.255.255.0',
      // 网关
      gateway: '150.138.78.1',
      // 是否是主IP
      isMain: true,
    },
  ]);
  // 私网IP数据
  let privateIpList = ref([
    {
      // ip
      ip: '150.138.78.221',
      // 子网掩码
      mask: '255.255.255.0',
      // 网关
      gateway: '150.138.78.1',
    },
  ]);
  /**
   * @description 获取网络配置ip分页
   */
  const getNetPageH = async (data: any) => {
    const res = await useApiFetch('/member/server/ip/page', { params: data });
    return res;
  };
  return { ipList, privateIpList, getNetPageH };
});
