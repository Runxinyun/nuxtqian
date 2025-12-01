import { ref, defineAsyncComponent, computed } from 'vue';
import { defineStore } from 'pinia';

const appStore = defineStore("app", () => {
  const template = ref("template1");
  return { template };
});
const componentMap = {
  index: {
    template1: defineAsyncComponent(() => import('./template1-xzO_DoaR.mjs')),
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
    template1: defineAsyncComponent(() => import('./template1-DeQv-CXl.mjs')),
    template2: defineAsyncComponent(() => import('./template2-CGihejBA.mjs'))
  },
  console: {
    template1: defineAsyncComponent(() => import('./template1-DObNu1Ij.mjs')),
    template2: defineAsyncComponent(() => import('./template2-C7nsE9lT.mjs'))
  },
  cloudConsole: {
    template1: defineAsyncComponent(() => import('./template1-BOXOTzjN.mjs')),
    template2: defineAsyncComponent(() => import('./template2-DHQup2UE.mjs'))
  },
  wxloginbackup: {
    template1: defineAsyncComponent(() => import('./template1-D9Rp1ZVi.mjs')),
    template2: defineAsyncComponent(() => import('./template2-BcTkM9yz.mjs'))
  },
  regist: {
    template1: defineAsyncComponent(() => import('./template1-Dlo_pHzn.mjs')),
    template2: defineAsyncComponent(() => import('./template2-mwUdQyPI.mjs'))
  },
  cloud_server: {
    template1: defineAsyncComponent(() => import('./template1-CXMZWVGy.mjs')),
    template2: defineAsyncComponent(() => import('./template2-D_Y8n6K9.mjs'))
  },
  "cloud-server-buy": {
    template1: defineAsyncComponent(() => import('./template1-Dse9hQDW.mjs')),
    template2: defineAsyncComponent(() => import('./template2-BkKI3ojJ.mjs'))
  },
  "forget-login": {
    template1: defineAsyncComponent(() => import('./template1-CsYWDNnn.mjs')),
    template2: defineAsyncComponent(() => import('./template2-ClbE0ZDC.mjs'))
  },
  "server-admin": {
    template1: defineAsyncComponent(() => import('./template1-B8sC282G.mjs')),
    template2: defineAsyncComponent(() => import('./template2-CyPPOrYU.mjs'))
  },
  order: {
    template1: defineAsyncComponent(() => import('./template1-1RBZR9KU.mjs')),
    template2: defineAsyncComponent(() => import('./template2-BVcD3hU8.mjs'))
  },
  orderDetail: {
    template1: defineAsyncComponent(() => import('./template1-BTiaq-YO.mjs')),
    template2: defineAsyncComponent(() => import('./template2-MBdyAwoa.mjs'))
  },
  payment: {
    template1: defineAsyncComponent(() => import('./template1-Ddx3dEcK.mjs')),
    template2: defineAsyncComponent(() => import('./template2-BHVwJeZ1.mjs'))
  },
  money: {
    template1: defineAsyncComponent(() => import('./template1-BZiUBVFc.mjs')),
    template2: defineAsyncComponent(() => import('./template2-CD_m2Vu_.mjs'))
  },
  safesetting: {
    template1: defineAsyncComponent(() => import('./template1-rX1A_cUf.mjs')),
    template2: defineAsyncComponent(() => import('./template2-D5E8kpmC.mjs'))
  },
  verified: {
    template1: defineAsyncComponent(() => import('./template1-CwWy0hS_.mjs')),
    template2: defineAsyncComponent(() => import('./template2-B6Ai8lCT.mjs'))
  },
  personal: {
    template1: defineAsyncComponent(() => import('./template1-D4hROUza.mjs')),
    template2: defineAsyncComponent(() => import('./template2-DR9M6Vrv.mjs'))
  },
  enterprise: {
    template1: defineAsyncComponent(() => import('./template1-qJVVz09d.mjs')),
    template2: defineAsyncComponent(() => import('./template2-9vBdPL-h.mjs'))
  },
  baseInfo: {
    template1: defineAsyncComponent(() => import('./template1-Cs_1rPOo.mjs')),
    template2: defineAsyncComponent(() => import('./template2-1LLMo7PR.mjs'))
  },
  service: {
    template1: defineAsyncComponent(() => import('./template1-B3jbYxjJ.mjs')),
    template2: defineAsyncComponent(() => import('./template2-CAqKIR8W.mjs'))
  },
  announcements: {
    template1: defineAsyncComponent(() => import('./template1-DY0hjZ3f.mjs')),
    template2: defineAsyncComponent(() => import('./template2-DUa1I_Fy.mjs'))
  },
  intro: {
    template1: defineAsyncComponent(() => import('./template1-CRTih4rF.mjs')),
    template2: defineAsyncComponent(() => import('./template2-CbfKSQdx.mjs'))
  },
  contact: {
    template1: defineAsyncComponent(() => import('./template1-D_fe5D6v.mjs')),
    template2: defineAsyncComponent(() => import('./template2-DxSD8t6Y.mjs'))
  },
  links: {
    template1: defineAsyncComponent(() => import('./template1-CAIcWUbn.mjs')),
    template2: defineAsyncComponent(() => import('./template2-Bp_-pc8X.mjs'))
  },
  web: {
    template1: defineAsyncComponent(() => import('./template1-2y02AzQu.mjs')),
    template2: defineAsyncComponent(() => import('./template2-Nma80QfY.mjs'))
  },
  finance: {
    template1: defineAsyncComponent(() => import('./template1-D_LYc_cE.mjs')),
    template2: defineAsyncComponent(() => import('./template2-BsKIpF_a.mjs'))
  },
  ecommerce: {
    template1: defineAsyncComponent(() => import('./template1-gB74rzVJ.mjs')),
    template2: defineAsyncComponent(() => import('./template2-B85ybUaE.mjs'))
  },
  mobile: {
    template1: defineAsyncComponent(() => import('./template1-DshoD28T.mjs')),
    template2: defineAsyncComponent(() => import('./template2-fATUJoEj.mjs'))
  },
  gaming: {
    template1: defineAsyncComponent(() => import('./template1-eY-F-0jb.mjs')),
    template2: defineAsyncComponent(() => import('./template2-CKVSrHCp.mjs'))
  },
  newsDetail: {
    template1: defineAsyncComponent(() => import('./template1--DHSHeTP.mjs')),
    template2: defineAsyncComponent(() => import('./template2-QTNFo5SN.mjs'))
  },
  dedicatedCloudServer: {
    template1: defineAsyncComponent(() => import('./template1-CH56xsLE.mjs')),
    template2: defineAsyncComponent(() => import('./template2-pIzC6eqJ.mjs'))
  },
  "dedicatedCloudServer-buy": {
    template1: defineAsyncComponent(() => import('./template1-DMlRkr3i.mjs')),
    template2: defineAsyncComponent(() => import('./template2-hEvHMf1V.mjs'))
  },
  transferPlus: {
    template1: defineAsyncComponent(() => import('./template1-BXD-Vl0h.mjs')),
    template2: defineAsyncComponent(() => import('./template2-CqSzjnNa.mjs'))
  },
  cps: {
    template1: defineAsyncComponent(() => import('./template1-DqyT14Y_.mjs')),
    template2: defineAsyncComponent(() => import('./template2-Cj2l4qwG.mjs'))
  },
  agent: {
    template1: defineAsyncComponent(() => import('./template1-CHFuEGwk.mjs')),
    template2: defineAsyncComponent(() => import('./template2-6VL57CK1.mjs'))
  },
  support: {
    template1: defineAsyncComponent(() => import('./template1-DaJxJFap.mjs')),
    template2: defineAsyncComponent(() => import('./template2-BKQL8RG3.mjs'))
  },
  dedcloudServer: {
    template1: defineAsyncComponent(() => import('./template1-jcauf8De.mjs')),
    template2: defineAsyncComponent(() => import('./template2-BX3hBryq.mjs'))
  },
  "dedserver-admin": {
    template1: defineAsyncComponent(() => import('./template1-CM7_Gvea.mjs')),
    template2: defineAsyncComponent(() => import('./template2-hVUimy4h.mjs'))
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
//# sourceMappingURL=useDynamicComponent-Bhx13F7C.mjs.map
