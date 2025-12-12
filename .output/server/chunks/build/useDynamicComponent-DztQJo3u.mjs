import { ref, defineAsyncComponent, computed } from 'vue';
import { defineStore } from 'pinia';

const appStore = defineStore("app", () => {
  const template = ref("template1");
  return { template };
});
const componentMap = {
  index: {
    template1: defineAsyncComponent(() => import('./template1-C3m0PAjh.mjs')),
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
    template1: defineAsyncComponent(() => import('./template1-BG76xu-P.mjs')),
    template2: defineAsyncComponent(() => import('./template2-CGihejBA.mjs'))
  },
  console: {
    template1: defineAsyncComponent(() => import('./template1-Bk5uFlxz.mjs')),
    template2: defineAsyncComponent(() => import('./template2-C7nsE9lT.mjs'))
  },
  cloudConsole: {
    template1: defineAsyncComponent(() => import('./template1-B2YoOK1m.mjs')),
    template2: defineAsyncComponent(() => import('./template2-DHQup2UE.mjs'))
  },
  wxloginbackup: {
    template1: defineAsyncComponent(() => import('./template1-CQUT-TPt.mjs')),
    template2: defineAsyncComponent(() => import('./template2-BcTkM9yz.mjs'))
  },
  regist: {
    template1: defineAsyncComponent(() => import('./template1-vRwPS1F8.mjs')),
    template2: defineAsyncComponent(() => import('./template2-mwUdQyPI.mjs'))
  },
  cloud_server: {
    template1: defineAsyncComponent(() => import('./template1-CzVcpPl9.mjs')),
    template2: defineAsyncComponent(() => import('./template2-D_Y8n6K9.mjs'))
  },
  "cloud-server-buy": {
    template1: defineAsyncComponent(() => import('./template1-ErW1YSBv.mjs')),
    template2: defineAsyncComponent(() => import('./template2-BkKI3ojJ.mjs'))
  },
  "forget-login": {
    template1: defineAsyncComponent(() => import('./template1-B7A71WHC.mjs')),
    template2: defineAsyncComponent(() => import('./template2-ClbE0ZDC.mjs'))
  },
  "server-admin": {
    template1: defineAsyncComponent(() => import('./template1-CIic9kiF.mjs')),
    template2: defineAsyncComponent(() => import('./template2-CyPPOrYU.mjs'))
  },
  order: {
    template1: defineAsyncComponent(() => import('./template1-CFt3XQs8.mjs')),
    template2: defineAsyncComponent(() => import('./template2-BVcD3hU8.mjs'))
  },
  orderDetail: {
    template1: defineAsyncComponent(() => import('./template1-BKmKEJy7.mjs')),
    template2: defineAsyncComponent(() => import('./template2-MBdyAwoa.mjs'))
  },
  payment: {
    template1: defineAsyncComponent(() => import('./template1-B28znxUa.mjs')),
    template2: defineAsyncComponent(() => import('./template2-BHVwJeZ1.mjs'))
  },
  money: {
    template1: defineAsyncComponent(() => import('./template1-DLPzjrUN.mjs')),
    template2: defineAsyncComponent(() => import('./template2-CD_m2Vu_.mjs'))
  },
  safesetting: {
    template1: defineAsyncComponent(() => import('./template1-CEOS3ZwM.mjs')),
    template2: defineAsyncComponent(() => import('./template2-D5E8kpmC.mjs'))
  },
  verified: {
    template1: defineAsyncComponent(() => import('./template1-DKu-Pka0.mjs')),
    template2: defineAsyncComponent(() => import('./template2-B6Ai8lCT.mjs'))
  },
  personal: {
    template1: defineAsyncComponent(() => import('./template1-DKQ0OStb.mjs')),
    template2: defineAsyncComponent(() => import('./template2-DR9M6Vrv.mjs'))
  },
  enterprise: {
    template1: defineAsyncComponent(() => import('./template1-C5F7OzJp.mjs')),
    template2: defineAsyncComponent(() => import('./template2-9vBdPL-h.mjs'))
  },
  baseInfo: {
    template1: defineAsyncComponent(() => import('./template1-DNUZUTaH.mjs')),
    template2: defineAsyncComponent(() => import('./template2-1LLMo7PR.mjs'))
  },
  service: {
    template1: defineAsyncComponent(() => import('./template1-B93rLqei.mjs')),
    template2: defineAsyncComponent(() => import('./template2-CAqKIR8W.mjs'))
  },
  announcements: {
    template1: defineAsyncComponent(() => import('./template1-CtPgG2Ws.mjs')),
    template2: defineAsyncComponent(() => import('./template2-DUa1I_Fy.mjs'))
  },
  intro: {
    template1: defineAsyncComponent(() => import('./template1-DcE55-lW.mjs')),
    template2: defineAsyncComponent(() => import('./template2-CbfKSQdx.mjs'))
  },
  contact: {
    template1: defineAsyncComponent(() => import('./template1-NVEgARsi.mjs')),
    template2: defineAsyncComponent(() => import('./template2-DxSD8t6Y.mjs'))
  },
  links: {
    template1: defineAsyncComponent(() => import('./template1-CloFEhu3.mjs')),
    template2: defineAsyncComponent(() => import('./template2-Bp_-pc8X.mjs'))
  },
  web: {
    template1: defineAsyncComponent(() => import('./template1-CTKGsKrL.mjs')),
    template2: defineAsyncComponent(() => import('./template2-Nma80QfY.mjs'))
  },
  finance: {
    template1: defineAsyncComponent(() => import('./template1-ki3Xq84_.mjs')),
    template2: defineAsyncComponent(() => import('./template2-BsKIpF_a.mjs'))
  },
  ecommerce: {
    template1: defineAsyncComponent(() => import('./template1-B9M7ikJy.mjs')),
    template2: defineAsyncComponent(() => import('./template2-B85ybUaE.mjs'))
  },
  mobile: {
    template1: defineAsyncComponent(() => import('./template1-DPP-wKRl.mjs')),
    template2: defineAsyncComponent(() => import('./template2-fATUJoEj.mjs'))
  },
  gaming: {
    template1: defineAsyncComponent(() => import('./template1-D_4Yw3Rt.mjs')),
    template2: defineAsyncComponent(() => import('./template2-CKVSrHCp.mjs'))
  },
  newsDetail: {
    template1: defineAsyncComponent(() => import('./template1-CNw99BnV.mjs')),
    template2: defineAsyncComponent(() => import('./template2-QTNFo5SN.mjs'))
  },
  dedicatedCloudServer: {
    template1: defineAsyncComponent(() => import('./template1-DqmtA9NZ.mjs')),
    template2: defineAsyncComponent(() => import('./template2-pIzC6eqJ.mjs'))
  },
  "dedicatedCloudServer-buy": {
    template1: defineAsyncComponent(() => import('./template1-DVe5MWja.mjs')),
    template2: defineAsyncComponent(() => import('./template2-hEvHMf1V.mjs'))
  },
  transferPlus: {
    template1: defineAsyncComponent(() => import('./template1-ZxJkV4rG.mjs')),
    template2: defineAsyncComponent(() => import('./template2-CqSzjnNa.mjs'))
  },
  cps: {
    template1: defineAsyncComponent(() => import('./template1-CfGrEBVZ.mjs')),
    template2: defineAsyncComponent(() => import('./template2-Cj2l4qwG.mjs'))
  },
  agent: {
    template1: defineAsyncComponent(() => import('./template1-DvDRrlff.mjs')),
    template2: defineAsyncComponent(() => import('./template2-6VL57CK1.mjs'))
  },
  support: {
    template1: defineAsyncComponent(() => import('./template1-D0MZnzj9.mjs')),
    template2: defineAsyncComponent(() => import('./template2-BKQL8RG3.mjs'))
  },
  dedcloudServer: {
    template1: defineAsyncComponent(() => import('./template1-BWcUFcQi.mjs')),
    template2: defineAsyncComponent(() => import('./template2-BX3hBryq.mjs'))
  },
  "dedserver-admin": {
    template1: defineAsyncComponent(() => import('./template1-D-sRYxk0.mjs')),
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
//# sourceMappingURL=useDynamicComponent-DztQJo3u.mjs.map
