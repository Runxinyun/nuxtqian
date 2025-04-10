import { _ as __nuxt_component_0, a as __nuxt_component_1 } from './Footer-Dvb0pASt.mjs';
import { defineComponent, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import CloudIntroduce from './cloud-introduce--Vh5UsgM.mjs';
import { u as useHead, g as useSysBaseConfig } from './server.mjs';
import './el-divider-KpC7bP0U.mjs';
import './index-BEQKTLr5.mjs';
import './el-button-D368w8tk.mjs';
import './index-Dh-ENxBc.mjs';
import './constants-BgotWPAz.mjs';
import './icon-DVYYh2t3.mjs';
import './client-only-Bwxzq3Sq.mjs';
import './index-DbREshwJ.mjs';
import '@iconify/utils/lib/css/icon';
import './nuxt-link-RI3yC8vX.mjs';
import './index-DlSEpzR8.mjs';
import './index-vIiNySm-.mjs';
import './el-dropdown-item-DzXPioin.mjs';
import './el-popper-Qgx5i8Ue.mjs';
import './aria-DJRDfGoO.mjs';
import './castArray-BzmI-lz-.mjs';
import './el-avatar-Q8DDZY9D.mjs';
import 'vue-router';
import './usePush-BINA761h.mjs';
import './index-D40nx6ma.mjs';
import 'pinia';
import 'sm-crypto';
import './useDevice-B8_3wjUn.mjs';
import './index-C8Wvlr75.mjs';
import './typescript-D6L75muK.mjs';
import './vnode-Dhm5HfhL.mjs';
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
import 'node:module';
import 'devalue';
import '@unhead/ssr';
import 'unhead';
import '@unhead/shared';
import 'dayjs';
import 'dayjs/plugin/updateLocale.js';
import 'dayjs/plugin/relativeTime.js';
import 'dayjs/plugin/utc.js';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "template1",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: `${useSysBaseConfig("RUNXIN_SYS_NAME")}-\u4E91\u670D\u52A1\u5668`,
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
      const _component_Footer = __nuxt_component_1;
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_component_Header, null, null, _parent));
      _push(`<div class="body pt-[60px] xl:pt-[67.8px]">`);
      _push(ssrRenderComponent(CloudIntroduce, null, null, _parent));
      _push(ssrRenderComponent(_component_Footer, null, null, _parent));
      _push(`</div><!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/cloud/template/template1.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=template1-Dqnp0MM_.mjs.map
