export const useScrollIntoView = () => {
  const scrollIntoView = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    el.scrollIntoView({
      behavior: 'smooth', // 平滑滚动
      block: 'center', // 对齐到可视区顶部
    });
  };
  return {
    scrollIntoView,
  };
};
