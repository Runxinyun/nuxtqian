import { _ as __nuxt_component_0, a as __nuxt_component_1$1 } from './Footer-DygG5Mek.mjs';
import { _ as __nuxt_component_1 } from './AppBanner-B-GWFkvB.mjs';
import { a as useSysBaseConfig } from './server.mjs';
import { defineComponent, unref, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import { i as img } from './agent-banner-Cb9IKLAM.mjs';
import _sfc_main$1 from './MyContent-CtB4ojH2.mjs';
import './nuxt-link-BhX21Mxf.mjs';
import './index-CR_4ooXs.mjs';
import './el-dropdown-item-GUFTe4Qg.mjs';
import './castArray-Dfo_ADyP.mjs';
import './el-avatar-DqtYHqc9.mjs';
import 'vue-router';
import './usePush-CgyVZNpp.mjs';
import './index-hB_M3Q8p.mjs';
import 'pinia';
import './useSM2Encrypt-Q0Lfle1K.mjs';
import 'sm-crypto';
import './useDevice-CR9zaP3I.mjs';
import './index-BzKa0WWZ.mjs';
import './index-KDfpkI7s.mjs';
import './typescript-D6L75muK.mjs';
import './vnode-ASOoNfKD.mjs';
import './client-only-Bwxzq3Sq.mjs';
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
import './el-collapse-item-r_7gVFp2.mjs';
import './event-BZTOGHfp.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "template1",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Header = __nuxt_component_0;
      const _component_AppBanner = __nuxt_component_1;
      const _component_Footer = __nuxt_component_1$1;
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_component_Header, null, null, _parent));
      _push(`<div class="body pt-[60px] xl:pt-[67.8px]">`);
      _push(ssrRenderComponent(_component_AppBanner, {
        img: unref(img),
        btnText: "\u7ACB\u5373\u52A0\u5165",
        title: "\u9080\u597D\u53CB\u4E0A\u4E91\uFF0C\u8D6235%\u8FD4\u73B0\u5956\u52B1",
        des: `${("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))(
          "RUNXIN_SYS_NAME"
        )}\u4E2A\u4EBA\u7528\u6237\u53EF\u901A\u8FC7\u5B9E\u540D\u8BA4\u8BC1\u6210\u4E3A\u63A8\u5E7F\u5927\u4F7F\uFF0C\u5728\u793E\u4EA4\u5E73\u53F0\u6216\u4E2A\u4EBA\u7AD9\u70B9\u53D1\u5E03\u4E13\u5C5E\u63A8\u5E7F\u94FE\u63A5\u83B7\u5F97\u5173\u8054\u5BA2\u6237\uFF0C\u5173\u8054\u5BA2\u6237\u4E0B\u5355\u5373\u53EF\u83B7\u5F97\u8FD4\u73B0\u5956\u52B1\u3002`
      }, null, _parent));
      _push(`<div class="px-4 md:px-16 py-12 mb-24">`);
      _push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
      _push(`</div></div>`);
      _push(ssrRenderComponent(_component_Footer, null, null, _parent));
      _push(`<!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/partnerships/cps-template/template1.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=template1-CguRiGyT.mjs.map
