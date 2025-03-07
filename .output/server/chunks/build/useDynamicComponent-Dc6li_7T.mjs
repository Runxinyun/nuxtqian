import { ref, defineAsyncComponent, computed } from 'vue';
import { defineStore } from 'pinia';

const appStore = defineStore("app", () => {
  const template = ref("template1");
  return { template };
});
const componentMap = {
  index: {
    template1: defineAsyncComponent(() => import('./template1-62Rdxx1f.mjs')),
    template2: defineAsyncComponent(() => import('./template2-Cp0t47JX.mjs'))
  },
  server: {
    template1: defineAsyncComponent(() => import('./template1-BKxsiMUk.mjs')),
    template2: defineAsyncComponent(() => import('./template2-DbKYHWBg.mjs'))
  },
  products: {
    template1: defineAsyncComponent(() => import('./template1-Cvpt0Tj5.mjs')),
    template2: defineAsyncComponent(() => import('./template2-BUARL1Rz.mjs'))
  },
  solutions: {
    template1: defineAsyncComponent(() => import('./template1-Cl1nN6R8.mjs')),
    template2: defineAsyncComponent(() => import('./template2-C97CIj5l.mjs'))
  },
  services: {
    template1: defineAsyncComponent(() => import('./template1-BfWDwUno.mjs')),
    template2: defineAsyncComponent(() => import('./template2-DhUJ1GMl.mjs'))
  },
  partnerships: {
    template1: defineAsyncComponent(() => import('./template1-BmaNGf7k.mjs')),
    template2: defineAsyncComponent(() => import('./template2-CIlIH5Kw.mjs'))
  },
  about: {
    template1: defineAsyncComponent(() => import('./template1-XFqpNEu4.mjs')),
    template2: defineAsyncComponent(() => import('./template2-BzSSkAJt.mjs'))
  }
};
function useDynamicPageComponent(pageType) {
  const app = appStore();
  const template = computed(() => app.template);
  const component = computed(() => {
    var _a;
    return (_a = componentMap[pageType]) == null ? void 0 : _a[template.value];
  });
  return { component };
}

export { appStore as a, useDynamicPageComponent as u };
//# sourceMappingURL=useDynamicComponent-Dc6li_7T.mjs.map
