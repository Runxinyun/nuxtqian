import { _ as __nuxt_component_0, a as __nuxt_component_1$1 } from './Footer-Bh12UXgK.mjs';
import { _ as __nuxt_component_1 } from './AppBanner-B-GWFkvB.mjs';
import { a as useSysBaseConfig } from './server.mjs';
import { defineComponent, unref, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import { i as img } from './agent-banner-Cb9IKLAM.mjs';
import _sfc_main$1 from './MyContent-Dw3ox3Uw.mjs';
import './nuxt-link-BhX21Mxf.mjs';
import './index-CR_4ooXs.mjs';
import './el-dropdown-item-GUFTe4Qg.mjs';
import './castArray-Dfo_ADyP.mjs';
import './el-avatar-DqtYHqc9.mjs';
import 'vue-router';
import './usePush-CgyVZNpp.mjs';
import './index-BIh7mZmZ.mjs';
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
        btnText: "\u7ACB\u5373\u5408\u4F5C",
        title: "\u4EE3\u7406\u5408\u4F5C",
        des: `\u6210\u4E3A${("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME")}\u4EE3\u7406\u5408\u4F5C\u4F19\u4F34\uFF0C\u4EAB\u53D7${("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))(
          "RUNXIN_SYS_NAME"
        )}\u4E30\u5BCC\u7684\u4EA7\u54C1\u8D44\u6E90\u3001\u4E13\u4E1A\u7684\u6280\u672F\u652F\u6491\u3001\u9AD8\u6548\u7684\u552E\u540E\u670D\u52A1\uFF0C\u5171\u540C\u4E3A\u5E7F\u5927\u5BA2\u6237\u63D0\u4F9B\u4E91\u4EA7\u54C1\u54A8\u8BE2\u3001\u4E91\u65B9\u6848\u5B9A\u5236\u3001\u4E91\u8FD0\u7EF4\u7B49\u4E91\u4E1A\u52A1\u670D\u52A1\u3002%\u5230\u8FBE\u7387\uFF0C\u5FEB\u901F\u53D1\u9001\u77ED\u4FE1\u9A8C\u8BC1\u7801\u3001\u670D\u52A1\u901A\u77E5\u3001\u8425\u9500\u4FE1\u606F\u3002`
      }, null, _parent));
      _push(`<div class="px-4 md:px-16 mb-24 py-12">`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/partnerships/agent-template/template1.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=template1-DvDRrlff.mjs.map
