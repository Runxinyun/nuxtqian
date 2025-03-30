import { defineComponent, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import iHeader from './iHeader-w_g7g_sw.mjs';
import iMain from './iMain-Yayxz3Pd.mjs';
import './el-avatar-DqC4zQe8.mjs';
import './index-CPOvDPCB.mjs';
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
import './constants-Coy9eRa0.mjs';
import './icon-DSUce3XI.mjs';
import './el-popper-D6W-oS5g.mjs';
import './index-DvpH2c-v.mjs';
import './aria-DJRDfGoO.mjs';
import './el-link-BknoTfcl.mjs';
import './index-BeET5ddK.mjs';
import '@iconify/utils/lib/css/icon';
import './maintop-D43E1Ku5.mjs';
import './el-empty-B6G6ZxiM.mjs';
import './index-Dxxd-xz4.mjs';
import './el-button-CA37rQ6x.mjs';
import 'vue3-count-to';
import './index-DF1_1yGJ.mjs';
import './mainM-DwhB78sU.mjs';
import './mainB-DGqrNQ3B.mjs';
import './el-scrollbar-BPUhkpTf.mjs';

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
//# sourceMappingURL=template1-fKx07syD.mjs.map
