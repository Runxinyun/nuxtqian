import { _ as __nuxt_component_0, a as __nuxt_component_1$1 } from './Footer-Dre7iuYs.mjs';
import { _ as __nuxt_component_1 } from './AppBanner-15pLRe7Z.mjs';
import { a as useHead, u as useSysBaseConfig, O as ElDivider } from './server.mjs';
import { defineComponent, unref, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrInterpolate, ssrRenderStyle } from 'vue/server-renderer';
import './client-only-Bwxzq3Sq.mjs';
import './index-DkhcRogv.mjs';
import './el-dropdown-item-D-RGbJVD.mjs';
import './castArray-Dfo_ADyP.mjs';
import './el-avatar-WjaMCZM7.mjs';
import 'vue-router';
import './usePush-D6aSaMm8.mjs';
import './index-BsbYCRQc.mjs';
import 'pinia';
import './useSM2Encrypt-Q0Lfle1K.mjs';
import 'sm-crypto';
import './useDevice-HKbB_D79.mjs';
import './index-w2xSNbOG.mjs';
import './index-BznHALL9.mjs';
import './typescript-D6L75muK.mjs';
import './vnode-DDXzNtWa.mjs';
import 'node:http';
import 'node:https';
import 'node:zlib';
import 'node:stream';
import 'node:buffer';
import 'node:util';
import 'node:url';
import 'node:net';
import 'node:fs';
import 'node:path';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import '../routes/api/index.mjs';
import '@iconify/utils';
import 'consola/core';
import 'devalue';
import '@unhead/ssr';
import 'unhead';
import '@unhead/shared';
import 'dayjs';
import 'dayjs/plugin/updateLocale.js';
import 'dayjs/plugin/relativeTime.js';
import 'dayjs/plugin/utc.js';
import '@iconify/utils/lib/css/icon';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "template1",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: `${useSysBaseConfig("RUNXIN_SYS_NAME")}-\u516C\u53F8\u7B80\u4ECB`,
      meta: [
        {
          name: "description",
          content: useSysBaseConfig("RUNXIN_SYS_DEFAULT_DESCRRIPTION")
        },
        {
          name: "keywords",
          content: useSysBaseConfig("RUNXIN_SYS_KEYWORDS")
        }
      ]
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Header = __nuxt_component_0;
      const _component_AppBanner = __nuxt_component_1;
      const _component_el_divider = ElDivider;
      const _component_Footer = __nuxt_component_1$1;
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_component_Header, null, null, _parent));
      _push(`<div class="body pt-[60px] xl:pt-[67.8px]">`);
      _push(ssrRenderComponent(_component_AppBanner, {
        title: "aboutx.companyProfile",
        des: "introx.companyValues"
      }, null, _parent));
      _push(`<div class="px-4 md:px-16 mb-24"><h1 class="text-xl mt-6 md:mt-24 mb-8 relative pl-8 before:content-[&#39;&#39;] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[5px] before:bg-blue-500 text-blue-500">${ssrInterpolate(_ctx.$t("aboutx.companyProfile"))}</h1><p class="text-sm leading-7 mt-8" style="${ssrRenderStyle({ "color": "var(--el-color-info)" })}">${ssrInterpolate(_ctx.$t("aboutx.companyDescription1", {
        sysName: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME"),
        companyName: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_COMPANY_NAME") || "\u6682\u65E0\u6570\u636E"
      }))} <br><br> ${ssrInterpolate(_ctx.$t("aboutx.companyDescription2", { companyName: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_COMPANY_NAME") || "\u6682\u65E0\u6570\u636E" }))} ${ssrInterpolate(_ctx.$t("aboutx.companyDescription3", { companyName: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_COMPANY_NAME") || "\u6682\u65E0\u6570\u636E" }))} ${ssrInterpolate(_ctx.$t("aboutx.companyDescription4", { companyName: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_COMPANY_NAME") || "\u6682\u65E0\u6570\u636E" }))} <br><br> ${ssrInterpolate(_ctx.$t("aboutx.companyDescription5", { companyName: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_COMPANY_NAME") || "\u6682\u65E0\u6570\u636E" }))}</p><h1 class="text-xl mt-6 md:mt-24 mb-8 relative pl-8 before:content-[&#39;&#39;] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[5px] before:bg-blue-500 text-blue-500">${ssrInterpolate(_ctx.$t("aboutx.legalStatement"))}</h1><p class="text-sm leading-7 mt-8" style="${ssrRenderStyle({ "color": "var(--el-color-info)" })}">${ssrInterpolate(_ctx.$t("aboutx.legalNotice1", {
        sysName: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME"),
        homeUrl: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_HOME_URL").slice(8)
      }))}<br><br> ${ssrInterpolate(_ctx.$t("aboutx.legalNotice2", { homeUrl: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_HOME_URL").slice(8) }))} ${ssrInterpolate(_ctx.$t("aboutx.legalNotice3", {
        homeUrl: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_HOME_URL").slice(8),
        companyName: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_COMPANY_NAME"),
        sysName: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME")
      }))} ${ssrInterpolate(_ctx.$t("aboutx.legalNotice4", { homeUrl: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_HOME_URL").slice(8) }))} ${ssrInterpolate(_ctx.$t("aboutx.legalNotice5", { sysName: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME") }))} ${ssrInterpolate(_ctx.$t("aboutx.legalNotice6", { sysName: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME") }))} ${ssrInterpolate(_ctx.$t("aboutx.legalNotice7", { sysName: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME") }))}</p>`);
      _push(ssrRenderComponent(_component_el_divider, { class: "!my-16" }, null, _parent));
      _push(`<h1 class="text-xl mb-8 relative pl-8 before:content-[&#39;&#39;] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[5px] before:bg-blue-500 text-blue-500">${ssrInterpolate(_ctx.$t("aboutx.intellectualProperty"))}</h1><p class="text-sm leading-7 mt-8" style="${ssrRenderStyle({ "color": "var(--el-color-info)" })}">${ssrInterpolate(_ctx.$t("aboutx.ipNotice1", {
        sysName: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME"),
        homeUrl: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_HOME_URL").slice(8)
      }))} ${ssrInterpolate(_ctx.$t("aboutx.ipNotice2", { homeUrl: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_HOME_URL").slice(8) }))} ${ssrInterpolate(_ctx.$t("aboutx.ipNotice3", { sysName: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME") }))} ${ssrInterpolate(_ctx.$t("aboutx.ipNotice4", { sysName: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME") }))} ${ssrInterpolate(_ctx.$t("aboutx.ipNotice5", { sysName: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME") }))}</p>`);
      _push(ssrRenderComponent(_component_el_divider, { class: "!my-16" }, null, _parent));
      _push(`<h1 class="text-xl mb-8 relative pl-8 before:content-[&#39;&#39;] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[5px] before:bg-blue-500 text-blue-500">${ssrInterpolate(_ctx.$t("aboutx.privacyPolicy"))}</h1><p class="text-sm leading-7 mt-8" style="${ssrRenderStyle({ "color": "var(--el-color-info)" })}">${ssrInterpolate(_ctx.$t("aboutx.privacyPolicyTitle", { sysName: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME") }))}<br> ${ssrInterpolate(_ctx.$t("aboutx.privacyPolicyIntro", {
        sysName: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME"),
        homeUrl: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_HOME_URL").slice(8)
      }))}<br><br><span class="text-blue-500 font-bold">1. ${ssrInterpolate(_ctx.$t("aboutx.scope"))}</span><br> ${ssrInterpolate(_ctx.$t("aboutx.scope1", { sysName: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME") }))}<br> ${ssrInterpolate(_ctx.$t("aboutx.scope2", { homeUrl: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_HOME_URL").slice(8) }))}<br> ${ssrInterpolate(_ctx.$t("aboutx.scope3", { sysName: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME") }))}<br> ${ssrInterpolate(_ctx.$t("aboutx.scopeExclusions"))}<br><br><span class="text-blue-500 font-bold">2. ${ssrInterpolate(_ctx.$t("aboutx.useOfInformation"))}</span><br> ${ssrInterpolate(_ctx.$t("aboutx.use1", { sysName: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME") }))}<br> ${ssrInterpolate(_ctx.$t("aboutx.use2", {
        homeUrl: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_HOME_URL").slice(8),
        sysName: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME")
      }))}<br> ${ssrInterpolate(_ctx.$t("aboutx.use3", { sysName: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME") }))}<br><br><span class="text-blue-500 font-bold">3. ${ssrInterpolate(_ctx.$t("aboutx.disclosureOfInformation"))}</span><br> ${ssrInterpolate(_ctx.$t("aboutx.disclosure"))}<br><br><span class="text-blue-500 font-bold">4. ${ssrInterpolate(_ctx.$t("aboutx.storageAndTransfer"))}</span><br> ${ssrInterpolate(_ctx.$t("aboutx.storage", { sysName: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME") }))}<br><br><span class="text-blue-500 font-bold">5. ${ssrInterpolate(_ctx.$t("aboutx.cookieUsage"))}</span><br> ${ssrInterpolate(_ctx.$t("aboutx.cookie1", {
        sysName: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME"),
        homeUrl: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_HOME_URL").slice(8)
      }))}<br> ${ssrInterpolate(_ctx.$t("aboutx.cookie2", { homeUrl: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_HOME_URL").slice(8) }))}<br> ${ssrInterpolate(_ctx.$t("aboutx.cookie3", { sysName: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME") }))}<br><br><span class="text-blue-500 font-bold">6. ${ssrInterpolate(_ctx.$t("aboutx.informationSecurity"))}</span><br> ${ssrInterpolate(_ctx.$t("aboutx.security1", { sysName: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME") }))}<br> ${ssrInterpolate(_ctx.$t("aboutx.security2", {
        homeUrl: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_HOME_URL").slice(8),
        sysName: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME")
      }))}<br><br><span class="text-blue-500 font-bold">7. ${ssrInterpolate(_ctx.$t("aboutx.minorNotice"))}</span><br> ${ssrInterpolate(_ctx.$t("aboutx.minor", {
        homeUrl: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_HOME_URL").slice(8),
        sysName: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME")
      }))}</p></div>`);
      _push(ssrRenderComponent(_component_Footer, null, null, _parent));
      _push(`</div><!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/about/intro-template/template1.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=template1-HPAH4jHr.mjs.map
