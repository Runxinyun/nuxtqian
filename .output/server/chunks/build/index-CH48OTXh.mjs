import { defineComponent, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
import Banner from './banner-DEbsm1Vd.mjs';
import MyContainer from './my-container-CgWaiChs.mjs';
import './server.mjs';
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
import '@iconify/utils/lib/css/icon';
import './usePush-D2ZoWtcI.mjs';
import './index-DrlxQmB2.mjs';
import './typescript-D6L75muK.mjs';
import './strings-DNtGygIW.mjs';
import './event-BZTOGHfp.mjs';
import './index-B-Ztyeim.mjs';
import './vnode-DMYT0Vja.mjs';
import './el-empty-C63gR9aM.mjs';
import './list-DMaXychT.mjs';
import './el-pagination-Ca6Fhfem.mjs';
import './el-select-DOniwxXs.mjs';
import './index-C6zJH-Jw.mjs';
import './index-CGPBKP_C.mjs';
import './castArray-Dfo_ADyP.mjs';
import './isEqual-Chh7Ecs0.mjs';
import './_Uint8Array-C7FRi0l3.mjs';
import './index-BiEK2N6p.mjs';
import './debounce-B3ndU3Ve.mjs';
import './_baseIteratee-CYvBussD.mjs';
import './index-BIIfFMRH.mjs';
import './el-input-BhZ6fvEk.mjs';
import './index-DCTrhFOz.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(Banner, null, null, _parent));
      _push(ssrRenderComponent(MyContainer, null, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/services/announcements-template/template1-modules/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-CH48OTXh.mjs.map
