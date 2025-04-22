import { ref, defineAsyncComponent, computed } from 'vue';
import { defineStore } from 'pinia';

const appStore = defineStore("app", () => {
  const template = ref("template1");
  return { template };
});
const componentMap = {
  index: {
    template1: defineAsyncComponent(() => import('./template1-5kvD39V_.mjs')),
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
    template1: defineAsyncComponent(() => import('./template1-BuIE5TV4.mjs')),
    template2: defineAsyncComponent(() => import('./template2-CGihejBA.mjs'))
  },
  console: {
    template1: defineAsyncComponent(() => import('./template1-DL0rr79m.mjs')),
    template2: defineAsyncComponent(() => import('./template2-C7nsE9lT.mjs'))
  },
  cloudConsole: {
    template1: defineAsyncComponent(() => import('./template1-D5dWq1JE.mjs')),
    template2: defineAsyncComponent(() => import('./template2-DHQup2UE.mjs'))
  },
  wxloginbackup: {
    template1: defineAsyncComponent(() => import('./template1-CAfBtWie.mjs')),
    template2: defineAsyncComponent(() => import('./template2-BcTkM9yz.mjs'))
  },
  regist: {
    template1: defineAsyncComponent(() => import('./template1-DPJZIOP0.mjs')),
    template2: defineAsyncComponent(() => import('./template2-mwUdQyPI.mjs'))
  },
  cloud_server: {
    template1: defineAsyncComponent(() => import('./template1-mrY-AZ3k.mjs')),
    template2: defineAsyncComponent(() => import('./template2-D_Y8n6K9.mjs'))
  },
  "cloud-server-buy": {
    template1: defineAsyncComponent(() => import('./template1-CjOWXZsk.mjs')),
    template2: defineAsyncComponent(() => import('./template2-BkKI3ojJ.mjs'))
  },
  "forget-login": {
    template1: defineAsyncComponent(() => import('./template1-CSlA2OAR.mjs')),
    template2: defineAsyncComponent(() => import('./template2-ClbE0ZDC.mjs'))
  },
  "server-admin": {
    template1: defineAsyncComponent(() => import('./template1-CBhhxnEU.mjs')),
    template2: defineAsyncComponent(() => import('./template2-CyPPOrYU.mjs'))
  },
  order: {
    template1: defineAsyncComponent(() => import('./template1-CMzjoB5L.mjs')),
    template2: defineAsyncComponent(() => import('./template2-BVcD3hU8.mjs'))
  },
  orderDetail: {
    template1: defineAsyncComponent(() => import('./template1-D3Qls8l4.mjs')),
    template2: defineAsyncComponent(() => import('./template2-MBdyAwoa.mjs'))
  },
  payment: {
    template1: defineAsyncComponent(() => import('./template1-DkMi45il.mjs')),
    template2: defineAsyncComponent(() => import('./template2-BHVwJeZ1.mjs'))
  },
  money: {
    template1: defineAsyncComponent(() => import('./template1-Br3IN_Zm.mjs')),
    template2: defineAsyncComponent(() => import('./template2-CD_m2Vu_.mjs'))
  },
  safesetting: {
    template1: defineAsyncComponent(() => import('./template1-tFJi8Zch.mjs')),
    template2: defineAsyncComponent(() => import('./template2-D5E8kpmC.mjs'))
  },
  verified: {
    template1: defineAsyncComponent(() => import('./template1-CgN10AiQ.mjs')),
    template2: defineAsyncComponent(() => import('./template2-B6Ai8lCT.mjs'))
  },
  personal: {
    template1: defineAsyncComponent(() => import('./template1-CDHRWSdd.mjs')),
    template2: defineAsyncComponent(() => import('./template2-DR9M6Vrv.mjs'))
  },
  enterprise: {
    template1: defineAsyncComponent(() => import('./template1-BZlFaHVa.mjs')),
    template2: defineAsyncComponent(() => import('./template2-9vBdPL-h.mjs'))
  },
  baseInfo: {
    template1: defineAsyncComponent(() => import('./template1-CVl37xof.mjs')),
    template2: defineAsyncComponent(() => import('./template2-1LLMo7PR.mjs'))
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
//# sourceMappingURL=useDynamicComponent-CQHaTpWw.mjs.map
