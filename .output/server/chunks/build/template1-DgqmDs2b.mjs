import { defineComponent, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import iHeader from './iHeader-C32gKhdv.mjs';
import iMain from './iMain-DuNtLMNJ.mjs';
import './el-avatar-Q8DDZY9D.mjs';
import './index-BEQKTLr5.mjs';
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
import 'node:module';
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
import './icon-DVYYh2t3.mjs';
import './el-popper-Qgx5i8Ue.mjs';
import './index-vIiNySm-.mjs';
import './aria-DJRDfGoO.mjs';
import './constants-BgotWPAz.mjs';
import './el-link-BvmlCnmK.mjs';
import './index-DbREshwJ.mjs';
import '@iconify/utils/lib/css/icon';
import './maintop-CEaoKUg-.mjs';
import './el-empty-Dzw-X935.mjs';
import './el-button-D368w8tk.mjs';
import './index-Dh-ENxBc.mjs';
import 'vue3-count-to';
import './index-Cl6NRUpA.mjs';
import './index-B1RbHcJD.mjs';
import './mainM-Cf31E_Mp.mjs';
import './mainB-wqhkax1w.mjs';
import './index-DlSEpzR8.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "template1",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(iHeader, null, null, _parent));
      _push(ssrRenderComponent(iMain, null, null, _parent));
      _push(`<!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/template/template1.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=template1-DgqmDs2b.mjs.map
