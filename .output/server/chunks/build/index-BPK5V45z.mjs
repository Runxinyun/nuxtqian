import { defineComponent, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
import Banner from './banner-DWLKQ7oU.mjs';
import MyContainer from './my-container-4iQ2bIkd.mjs';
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
import './usePush-CgyVZNpp.mjs';
import './index-DzL7KFtA.mjs';
import './typescript-D6L75muK.mjs';
import './strings-By01yGM7.mjs';
import './event-BZTOGHfp.mjs';
import './index-CnYZkdz_.mjs';
import './vnode-ASOoNfKD.mjs';
import './el-empty-BMyTpKrh.mjs';
import './list-BYaTt2-5.mjs';
import './el-pagination-O7G2oQ_K.mjs';
import './el-select-CXfjs7l_.mjs';
import './index-CR_4ooXs.mjs';
import './index-OKUqUaE7.mjs';
import './castArray-Dfo_ADyP.mjs';
import './isEqual-Doakmqur.mjs';
import './_Uint8Array-9OQ_FCfF.mjs';
import './index-BiEK2N6p.mjs';
import './debounce-BfhlLB9G.mjs';
import './_baseIteratee-C7vAfVX4.mjs';
import './index-KDfpkI7s.mjs';
import './el-input-BDawRh-5.mjs';
import './index-DC2extKb.mjs';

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
//# sourceMappingURL=index-BPK5V45z.mjs.map
