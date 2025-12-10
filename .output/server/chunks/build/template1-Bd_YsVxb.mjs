import { b as buildAssetsURL } from '../routes/renderer.mjs';
import { _ as __nuxt_component_0, a as __nuxt_component_1$1 } from './Footer-D1j7De6H.mjs';
import { _ as __nuxt_component_1 } from './AppBanner-DvmR1X_R.mjs';
import { defineComponent, unref, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import _sfc_main$1 from './my-container-qyXp5wiz.mjs';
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
import './nuxt-link-BXBDk_Gw.mjs';
import './server.mjs';
import 'node:zlib';
import 'node:stream';
import 'node:buffer';
import 'node:util';
import 'node:net';
import 'vue-router';
import 'dayjs';
import 'dayjs/plugin/updateLocale.js';
import 'dayjs/plugin/relativeTime.js';
import 'dayjs/plugin/utc.js';
import 'pinia';
import '@iconify/utils/lib/css/icon';
import './index-C6zJH-Jw.mjs';
import './el-dropdown-item-CwKKJ10s.mjs';
import './castArray-Dfo_ADyP.mjs';
import './el-avatar-YMB9afXf.mjs';
import './usePush-D2ZoWtcI.mjs';
import './index-CqOv_8Nt.mjs';
import './useSM2Encrypt-Q0Lfle1K.mjs';
import 'sm-crypto';
import './useDevice-CR9zaP3I.mjs';
import './index-DeoBmJr0.mjs';
import './index-BIIfFMRH.mjs';
import './typescript-D6L75muK.mjs';
import './vnode-DMYT0Vja.mjs';
import './client-only-Bwxzq3Sq.mjs';
import './el-card-94GB1wDY.mjs';
import './web-deploy-DNpJ6BCH.mjs';

const img = "" + buildAssetsURL("ecomm_banner-794c5f35.D1hAjOHA.jpg");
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
        title: _ctx.$t("ecommerce.solution"),
        des: _ctx.$t("ecommerce.description")
      }, null, _parent));
      _push(`<div class="px-4 md:px-16 mb-24">`);
      _push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
      _push(`</div>`);
      _push(ssrRenderComponent(_component_Footer, null, null, _parent));
      _push(`</div><!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/solutions/ecommerce-template/template1.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=template1-Bd_YsVxb.mjs.map
