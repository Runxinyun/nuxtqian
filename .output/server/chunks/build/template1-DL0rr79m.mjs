import { defineComponent, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import iHeader from './iHeader-HcbcU26E.mjs';
import iMain from './iMain-DV6h1h0j.mjs';
import './el-avatar-DgaHcy0i.mjs';
import './index-dSYMWh-4.mjs';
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
import './plugin-vue_export-helper-BqDg8bah.mjs';
import './icon-DoeDBwWE.mjs';
import './el-popper-UPN36dDp.mjs';
import './index-Bsw34X3V.mjs';
import './aria-DJRDfGoO.mjs';
import './constants-BXBCHRH4.mjs';
import './el-link-DaLcB1cf.mjs';
import './index-DWIXlG0p.mjs';
import '@iconify/utils/lib/css/icon';
import './maintop-DAYwAfl9.mjs';
import './el-empty-DtArhJFo.mjs';
import './index-DAGKwXun.mjs';
import './index-DoDd4e0d.mjs';
import './use-form-common-props-CxP3g5hW.mjs';
import 'vue3-count-to';
import './echarts-D42hUY1v.mjs';
import './index-DQ763byL.mjs';
import './index-DGORNb70.mjs';
import './mainM-Cp9lWGYu.mjs';
import './mainB-CnDgnFDS.mjs';
import './index-BfM4eD_2.mjs';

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
//# sourceMappingURL=template1-DL0rr79m.mjs.map
