import { defineStore } from 'pinia';
import { ref, reactive } from 'vue';

const logStore = defineStore("log", () => {
  const tableData = ref([]);
  let pageObj = reactive({
    currentPage: 1,
    pageSize: 100,
    total: 50
  });
  return { pageObj, tableData };
});

export { logStore as l };
//# sourceMappingURL=index-6YFU19lD.mjs.map
