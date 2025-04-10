import { ref, defineAsyncComponent, computed } from 'vue';
import { defineStore } from 'pinia';

const appStore = defineStore("app", () => {
  const template = ref("template1");
  return { template };
});
const componentMap = {
  index: {
    template1: defineAsyncComponent(() => import('./template1-CLBCO6Km.mjs')),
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
  },
  login: {
    template1: defineAsyncComponent(() => import('./template1-BMhzGOd8.mjs')),
    template2: defineAsyncComponent(() => import('./template2-CGihejBA.mjs'))
  },
  console: {
    template1: defineAsyncComponent(() => import('./template1-DgqmDs2b.mjs')),
    template2: defineAsyncComponent(() => import('./template2-C7nsE9lT.mjs'))
  },
  cloudConsole: {
    template1: defineAsyncComponent(() => import('./template1-BhavA0kp.mjs')),
    template2: defineAsyncComponent(() => import('./template2-DHQup2UE.mjs'))
  },
  wxloginbackup: {
    template1: defineAsyncComponent(() => import('./template1-D1LcUXpY.mjs')),
    template2: defineAsyncComponent(() => import('./template2-BcTkM9yz.mjs'))
  },
  regist: {
    template1: defineAsyncComponent(() => import('./template1-CUQQDlAh.mjs')),
    template2: defineAsyncComponent(() => import('./template2-mwUdQyPI.mjs'))
  },
  cloud_server: {
    template1: defineAsyncComponent(() => import('./template1-CD03mpGy.mjs')),
    template2: defineAsyncComponent(() => import('./template2-D_Y8n6K9.mjs'))
  },
  "cloud-server-buy": {
    template1: defineAsyncComponent(() => import('./template1-Dy91fk2w.mjs')),
    template2: defineAsyncComponent(() => import('./template2-BkKI3ojJ.mjs'))
  },
  "forget-login": {
    template1: defineAsyncComponent(() => import('./template1-DfR2KUGR.mjs')),
    template2: defineAsyncComponent(() => import('./template2-ClbE0ZDC.mjs'))
  },
  "server-admin": {
    template1: defineAsyncComponent(() => import('./template1-DUAeyvFV.mjs')),
    template2: defineAsyncComponent(() => import('./template2-CyPPOrYU.mjs'))
  },
  order: {
    template1: defineAsyncComponent(() => import('./template1-COOpY6Jk.mjs')),
    template2: defineAsyncComponent(() => import('./template2-BVcD3hU8.mjs'))
  },
  orderDetail: {
    template1: defineAsyncComponent(() => import('./template1-ygsFcjnr.mjs')),
    template2: defineAsyncComponent(() => import('./template2-MBdyAwoa.mjs'))
  },
  payment: {
    template1: defineAsyncComponent(() => import('./template1-MC0qejEy.mjs')),
    template2: defineAsyncComponent(() => import('./template2-BHVwJeZ1.mjs'))
  },
  money: {
    template1: defineAsyncComponent(() => import('./template1-CzZ5m5RA.mjs')),
    template2: defineAsyncComponent(() => import('./template2-CD_m2Vu_.mjs'))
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
//# sourceMappingURL=useDynamicComponent-XDbM-zWT.mjs.map
