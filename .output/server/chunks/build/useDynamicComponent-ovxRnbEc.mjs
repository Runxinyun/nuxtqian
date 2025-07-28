import { ref, defineAsyncComponent, computed } from 'vue';
import { defineStore } from 'pinia';

const appStore = defineStore("app", () => {
  const template = ref("template1");
  return { template };
});
const componentMap = {
  index: {
    template1: defineAsyncComponent(() => import('./template1-M5t1DQqk.mjs')),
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
    template1: defineAsyncComponent(() => import('./template1-7bkOSmwS.mjs')),
    template2: defineAsyncComponent(() => import('./template2-CGihejBA.mjs'))
  },
  console: {
    template1: defineAsyncComponent(() => import('./template1-hYktKRu9.mjs')),
    template2: defineAsyncComponent(() => import('./template2-C7nsE9lT.mjs'))
  },
  cloudConsole: {
    template1: defineAsyncComponent(() => import('./template1-C3VAx1sS.mjs')),
    template2: defineAsyncComponent(() => import('./template2-DHQup2UE.mjs'))
  },
  wxloginbackup: {
    template1: defineAsyncComponent(() => import('./template1-BP8j_gP1.mjs')),
    template2: defineAsyncComponent(() => import('./template2-BcTkM9yz.mjs'))
  },
  regist: {
    template1: defineAsyncComponent(() => import('./template1-Bfe_UI8x.mjs')),
    template2: defineAsyncComponent(() => import('./template2-mwUdQyPI.mjs'))
  },
  cloud_server: {
    template1: defineAsyncComponent(() => import('./template1-BcT1Kij3.mjs')),
    template2: defineAsyncComponent(() => import('./template2-D_Y8n6K9.mjs'))
  },
  "cloud-server-buy": {
    template1: defineAsyncComponent(() => import('./template1-qqdO6xiX.mjs')),
    template2: defineAsyncComponent(() => import('./template2-BkKI3ojJ.mjs'))
  },
  "forget-login": {
    template1: defineAsyncComponent(() => import('./template1-ClL-UFMH.mjs')),
    template2: defineAsyncComponent(() => import('./template2-ClbE0ZDC.mjs'))
  },
  "server-admin": {
    template1: defineAsyncComponent(() => import('./template1-Djm7gVz6.mjs')),
    template2: defineAsyncComponent(() => import('./template2-CyPPOrYU.mjs'))
  },
  order: {
    template1: defineAsyncComponent(() => import('./template1-BoMfHqvB.mjs')),
    template2: defineAsyncComponent(() => import('./template2-BVcD3hU8.mjs'))
  },
  orderDetail: {
    template1: defineAsyncComponent(() => import('./template1-BNgY9zvE.mjs')),
    template2: defineAsyncComponent(() => import('./template2-MBdyAwoa.mjs'))
  },
  payment: {
    template1: defineAsyncComponent(() => import('./template1-C3IO4b6z.mjs')),
    template2: defineAsyncComponent(() => import('./template2-BHVwJeZ1.mjs'))
  },
  money: {
    template1: defineAsyncComponent(() => import('./template1-CRl1zfUy.mjs')),
    template2: defineAsyncComponent(() => import('./template2-CD_m2Vu_.mjs'))
  },
  safesetting: {
    template1: defineAsyncComponent(() => import('./template1-DDUaQdbs.mjs')),
    template2: defineAsyncComponent(() => import('./template2-D5E8kpmC.mjs'))
  },
  verified: {
    template1: defineAsyncComponent(() => import('./template1-BqNjm5lX.mjs')),
    template2: defineAsyncComponent(() => import('./template2-B6Ai8lCT.mjs'))
  },
  personal: {
    template1: defineAsyncComponent(() => import('./template1-CfTaPaoE.mjs')),
    template2: defineAsyncComponent(() => import('./template2-DR9M6Vrv.mjs'))
  },
  enterprise: {
    template1: defineAsyncComponent(() => import('./template1-CyBKPcFq.mjs')),
    template2: defineAsyncComponent(() => import('./template2-9vBdPL-h.mjs'))
  },
  baseInfo: {
    template1: defineAsyncComponent(() => import('./template1-Cs_1rPOo.mjs')),
    template2: defineAsyncComponent(() => import('./template2-1LLMo7PR.mjs'))
  },
  service: {
    template1: defineAsyncComponent(() => import('./template1-BqrzqieK.mjs')),
    template2: defineAsyncComponent(() => import('./template2-CAqKIR8W.mjs'))
  },
  announcements: {
    template1: defineAsyncComponent(() => import('./template1-CeXa-mj-.mjs')),
    template2: defineAsyncComponent(() => import('./template2-DUa1I_Fy.mjs'))
  },
  intro: {
    template1: defineAsyncComponent(() => import('./template1-CjQMIacN.mjs')),
    template2: defineAsyncComponent(() => import('./template2-CbfKSQdx.mjs'))
  },
  contact: {
    template1: defineAsyncComponent(() => import('./template1-CDzxmVlh.mjs')),
    template2: defineAsyncComponent(() => import('./template2-DxSD8t6Y.mjs'))
  },
  links: {
    template1: defineAsyncComponent(() => import('./template1-CkutLCQ7.mjs')),
    template2: defineAsyncComponent(() => import('./template2-Bp_-pc8X.mjs'))
  },
  web: {
    template1: defineAsyncComponent(() => import('./template1-D3JBu1ks.mjs')),
    template2: defineAsyncComponent(() => import('./template2-Nma80QfY.mjs'))
  },
  finance: {
    template1: defineAsyncComponent(() => import('./template1-D-jGgabB.mjs')),
    template2: defineAsyncComponent(() => import('./template2-BsKIpF_a.mjs'))
  },
  ecommerce: {
    template1: defineAsyncComponent(() => import('./template1-D9cErujf.mjs')),
    template2: defineAsyncComponent(() => import('./template2-B85ybUaE.mjs'))
  },
  mobile: {
    template1: defineAsyncComponent(() => import('./template1-bUjQU9_0.mjs')),
    template2: defineAsyncComponent(() => import('./template2-fATUJoEj.mjs'))
  },
  gaming: {
    template1: defineAsyncComponent(() => import('./template1-D5fTOQ88.mjs')),
    template2: defineAsyncComponent(() => import('./template2-CKVSrHCp.mjs'))
  },
  newsDetail: {
    template1: defineAsyncComponent(() => import('./template1-D68ew68A.mjs')),
    template2: defineAsyncComponent(() => import('./template2-QTNFo5SN.mjs'))
  },
  dedicatedCloudServer: {
    template1: defineAsyncComponent(() => import('./template1-Dv-K6DNu.mjs')),
    template2: defineAsyncComponent(() => import('./template2-pIzC6eqJ.mjs'))
  },
  "dedicatedCloudServer-buy": {
    template1: defineAsyncComponent(() => import('./template1-BefPsjl6.mjs')),
    template2: defineAsyncComponent(() => import('./template2-hEvHMf1V.mjs'))
  },
  transferPlus: {
    template1: defineAsyncComponent(() => import('./template1-DyK1H8Uq.mjs')),
    template2: defineAsyncComponent(() => import('./template2-CqSzjnNa.mjs'))
  },
  cps: {
    template1: defineAsyncComponent(() => import('./template1-DlqEJ263.mjs')),
    template2: defineAsyncComponent(() => import('./template2-Cj2l4qwG.mjs'))
  },
  agent: {
    template1: defineAsyncComponent(() => import('./template1-DzKCaqae.mjs')),
    template2: defineAsyncComponent(() => import('./template2-6VL57CK1.mjs'))
  },
  support: {
    template1: defineAsyncComponent(() => import('./template1-nBEabJrR.mjs')),
    template2: defineAsyncComponent(() => import('./template2-BKQL8RG3.mjs'))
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
//# sourceMappingURL=useDynamicComponent-ovxRnbEc.mjs.map
