import { defineStore } from 'pinia';
import { ref } from 'vue';
export const resorceStore: any = defineStore('resorce', () => {
  // 获取快照图片
  const getSnapshotH = async (id: any) => {
    return await useApiFetch('/cloud/server/thumbnail', { method: 'post', body: { id } });
  };
  let loading = ref(false);
  // 获取资源监控数据
  const getResourceData = async (id: any) => {
    loading.value = true;
    const res = await useApiFetch('/cloud/server/monitor', { method: 'post', body: { id } });
    loading.value = false;
    return res;
  };
  // 获取历史CPU数据
  const getCpuHistory = async (id: any) => {
    return await useApiFetch('/cloud/server/cpuHistory', { method: 'post', body: { id } });
  };
  // 获取历史网络数据
  const getNetworkHistory = async (id: any) => {
    return await useApiFetch('/cloud/server/networkHistory', { method: 'post', body: { id } });
  };
  return { getSnapshotH, getResourceData, getCpuHistory, getNetworkHistory, loading };
});
