import { useSSRContext, defineComponent, mergeProps } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
import maintop from './maintop-D43E1Ku5.mjs';
import mainM from './mainM-DwhB78sU.mjs';
import mainB from './mainB-DGqrNQ3B.mjs';
import { _ as _export_sfc } from './server.mjs';
import './el-empty-B6G6ZxiM.mjs';
import './index-CPOvDPCB.mjs';
import './index-Dxxd-xz4.mjs';
import './el-button-CA37rQ6x.mjs';
import './constants-Coy9eRa0.mjs';
import './icon-DSUce3XI.mjs';
import './el-link-BknoTfcl.mjs';
import 'vue3-count-to';
import './index-DF1_1yGJ.mjs';
import './el-scrollbar-BPUhkpTf.mjs';
import './index-DvpH2c-v.mjs';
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

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "iMain",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "iMain" }, _attrs))} data-v-1aec4ac0>`);
      _push(ssrRenderComponent(maintop, null, null, _parent));
      _push(`<div class="serversafe" data-v-1aec4ac0>`);
      _push(ssrRenderComponent(mainM, null, null, _parent));
      _push(`</div><div class="serversafe" data-v-1aec4ac0>`);
      _push(ssrRenderComponent(mainB, null, null, _parent));
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/template/template1-modules/iMain.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const iMain = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-1aec4ac0"]]);

export { iMain as default };
//# sourceMappingURL=iMain-Yayxz3Pd.mjs.map
