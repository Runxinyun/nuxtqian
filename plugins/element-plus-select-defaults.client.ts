import { ElSelect, ElSelectV2 } from 'element-plus';

const patchFitInputWidth = (component: any) => {
  const fitInputWidth = component?.props?.fitInputWidth;
  if (!fitInputWidth) return;

  if (typeof fitInputWidth === 'object' && fitInputWidth !== null) {
    fitInputWidth.default = true;
  }
};

patchFitInputWidth(ElSelect);
patchFitInputWidth(ElSelectV2);

export default defineNuxtPlugin(() => {});
