import { ref } from 'vue';
import { defineStore } from 'pinia';
import { P as useApiFetch } from './server.mjs';

const netStore = defineStore("net", () => {
  let ipList = ref([
    {
      // ip
      ip: "150.138.78.221",
      // 子网掩码
      mask: "255.255.255.0",
      // 网关
      gateway: "150.138.78.1",
      // 是否是主IP
      isMain: true
    }
  ]);
  let privateIpList = ref([
    {
      // ip
      ip: "150.138.78.221",
      // 子网掩码
      mask: "255.255.255.0",
      // 网关
      gateway: "150.138.78.1"
    }
  ]);
  const getNetPageH = async (data) => {
    const res = await useApiFetch("/member/server/ip/page", { params: data });
    return res;
  };
  return { ipList, privateIpList, getNetPageH };
});

export { netStore as n };
//# sourceMappingURL=index-D9IdIcWU.mjs.map
