import { b as buildAssetsURL } from '../routes/renderer.mjs';
import { _ as __nuxt_component_0, a as __nuxt_component_1$1 } from './Footer-DygG5Mek.mjs';
import { _ as __nuxt_component_1 } from './AppBanner-B-GWFkvB.mjs';
import { a as useSysBaseConfig } from './server.mjs';
import { defineComponent, unref, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import _sfc_main$1 from './MyContent-DvTeix9z.mjs';
import 'vue-bundle-renderer/runtime';
import '../routes/api/index.mjs';
import 'node:http';
import 'node:https';
import 'node:fs';
import 'node:path';
import 'node:url';
import '@iconify/utils';
import 'consola/core';
import 'devalue';
import '@unhead/ssr';
import 'unhead';
import '@unhead/shared';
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
import 'node:zlib';
import 'node:stream';
import 'node:buffer';
import 'node:util';
import 'node:net';
import 'dayjs';
import 'dayjs/plugin/updateLocale.js';
import 'dayjs/plugin/relativeTime.js';
import 'dayjs/plugin/utc.js';
import '@iconify/utils/lib/css/icon';

const img = "" + buildAssetsURL("fuwu-background.Bb0O4vVn.jpg");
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
        title: "\u670D\u52A1\u4FDD\u969C",
        des: `${("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))(
          "RUNXIN_SYS_NAME"
        )}\u4E13\u4E1A\u7684\u670D\u52A1\u5DE5\u7A0B\u5E08\u56E2\u961F\u4E3A\u60A8\u63D0\u4F9B7x24h\u4E91\u7AEF\u62A4\u822A\u670D\u52A1\uFF0C\u82E5\u60A8\u5728\u4F7F\u7528${("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))(
          "RUNXIN_SYS_NAME"
        )}\u65F6\u9047\u5230\u95EE\u9898\uFF0C\u60A8\u53EF\u4EE5\u901A\u8FC7\u6280\u672F\u5DE5\u5355\u3001\u667A\u80FD\u5BA2\u670D\u3001\u81EA\u52A9\u6587\u6863\u3001\u70ED\u7EBF\u7535\u8BDD\u7B49\u6E20\u9053\u83B7\u5F97\u89E3\u51B3\u65B9\u6848\uFF0C\u8F7B\u677E\u4E0A\u4E91\u3002`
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/services/support-template/template1.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=template1-Cf_Jh60P.mjs.map
