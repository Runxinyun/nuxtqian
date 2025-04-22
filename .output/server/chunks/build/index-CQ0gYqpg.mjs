import { defineStore } from 'pinia';
import { ref } from 'vue';
import { aC as useApiFetch } from './server.mjs';

const resorceStore = defineStore("resorce", () => {
  const getSnapshotH = async (id) => {
    return await useApiFetch("/member/cloud/server/thumbnail", { method: "post", body: { id } });
  };
  let loading = ref(false);
  const getResourceData = async (id) => {
    loading.value = true;
    const res = await useApiFetch("/member/cloud/server/monitor", { method: "post", body: { id } });
    loading.value = false;
    return res;
  };
  return { getSnapshotH, getResourceData, loading };
});

export { resorceStore as r };
//# sourceMappingURL=index-CQ0gYqpg.mjs.map
