import { ref, computed } from 'vue';

export function useAddMonthsToDate(initialDate: any, initialMonthsToAdd: any) {
  console.log(initialDate, initialMonthsToAdd, 'initialDate, initialMonthsToAddinitialDate, initialMonthsToAdd');
  // 初始日期
  const date = ref(new Date(initialDate || new Date())); // 如果没有传入初始值，默认为当前日期
  // 要添加的月份数
  const monthsToAdd = ref(initialMonthsToAdd || 0);

  // 计算新的日期
  const newDate = computed(() => {
    const baseDate = new Date(date.value); // 确保日期是一个有效的 Date 对象
    baseDate.setMonth(baseDate.getMonth() + Number(monthsToAdd.value)); // 增加月份
    return baseDate;
  });

  // 格式化日期
  const formattedDate = computed(() => {
    const year = newDate.value.getFullYear();
    const month = String(newDate.value.getMonth() + 1).padStart(2, '0'); // 月份从 0 开始
    const day = String(newDate.value.getDate()).padStart(2, '0');
    const hours = String(newDate.value.getHours()).padStart(2, '0');
    const minutes = String(newDate.value.getMinutes()).padStart(2, '0');
    const seconds = String(newDate.value.getSeconds()).padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  });

  return {
    date,
    monthsToAdd,
    newDate,
    formattedDate,
  };
}
