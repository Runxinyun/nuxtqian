import { defineStore } from 'pinia';
import { ref } from 'vue';
export const resorceStore: any = defineStore('resorce', () => {
  // 获取快照图片
  const getSnapshotH = async (id: any) => {
    return await useApiFetch('/member/cloud/server/thumbnail', { method: 'post', body: { id } });
  };
  let loading = ref(false);
  // 获取资源监控数据
  const getResourceData = async (id: any) => {
    loading.value = true;
    const res = await useApiFetch('/member/cloud/server/monitor', { method: 'post', body: { id } });
    loading.value = false;
    return res;
  };
  return { getSnapshotH, getResourceData, loading };
});
