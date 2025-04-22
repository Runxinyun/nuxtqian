import { defineStore } from 'pinia';
import { reactive, h, ref } from 'vue';

export const logStore = defineStore('log', () => {
  // 表格数据
  const tableData: any = ref([]);
  // 分页数据
  let pageObj = reactive({
    currentPage: 1,
    pageSize: 100,
    total: 50,
  });

  return { pageObj, tableData };
});
