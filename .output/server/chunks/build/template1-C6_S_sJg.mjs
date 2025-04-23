import { _ as __nuxt_component_0, a as __nuxt_component_1 } from './Footer-Dy7bw9e-.mjs';
import { defineComponent, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import Banner from './banner-D2PRSdPJ.mjs';
import MyContent from './content-By8rqgHo.mjs';
import { u as useHead, aP as useSysBaseConfig } from './server.mjs';
import './el-divider-rqPm_q6D.mjs';
import './plugin-vue_export-helper-BqDg8bah.mjs';
import './index-PNCOgS_o.mjs';
import './index-BHfNRVO3.mjs';
import './index-dH96lBgG.mjs';
import './use-form-common-props-CC3LSvq9.mjs';
import './constants-BXBCHRH4.mjs';
import './icon-CuxPGMYe.mjs';
import './client-only-Bwxzq3Sq.mjs';
import './index-DWIXlG0p.mjs';
import '@iconify/utils/lib/css/icon';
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
import 'vue-router';
import 'dayjs';
import 'dayjs/plugin/updateLocale.js';
import 'dayjs/plugin/relativeTime.js';
import 'dayjs/plugin/utc.js';
import 'pinia';
import './nuxt-link-RI3yC8vX.mjs';
import './index-Czm_4dsy.mjs';
import './index-5xE9ffd3.mjs';
import './el-dropdown-item-C7TyXQEj.mjs';
import './el-popper-CQsfiySM.mjs';
import './aria-DJRDfGoO.mjs';
import './castArray-B4NqdzRs.mjs';
import './el-avatar-kQcNg1UF.mjs';
import './usePush-DCu1BBaX.mjs';
import './index-BjIRpHlI.mjs';
import 'sm-crypto';
import './useDevice-B8_3wjUn.mjs';
import './index-Ljao8dGX.mjs';
import './typescript-D6L75muK.mjs';
import './vnode-DLeWvgzf.mjs';
import './el-carousel-item-DQoONJrl.mjs';
import './index-R3fc4bA5.mjs';
import './event-BZTOGHfp.mjs';
import './debounce-C3sYCFTN.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "template1",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: useSysBaseConfig("RUNXIN_SYS_NAME"),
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
      _push(ssrRenderComponent(Banner, null, null, _parent));
      _push(ssrRenderComponent(MyContent, null, null, _parent));
      _push(ssrRenderComponent(_component_Footer, null, null, _parent));
      _push(`</div><!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index/template/template1.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=template1-C6_S_sJg.mjs.map
