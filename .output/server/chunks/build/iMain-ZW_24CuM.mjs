import { useSSRContext, defineComponent, mergeProps } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
import maintop from './maintop-CY-iWSnB.mjs';
import mainM from './mainM-Dio1_k3E.mjs';
import mainB from './mainB-id8l8rmf.mjs';
import { K as _export_sfc } from './server.mjs';
import './el-empty-WgmXh7No.mjs';
import 'vue3-count-to';
import './usePush-D6aSaMm8.mjs';
import 'vue-router';
import './echarts-BlRH56C6.mjs';
import './index-Bp0dWy3m.mjs';
import './index-BX8I2q4p.mjs';
import './index-DkhcRogv.mjs';
import './el-skeleton-item-BR-sps0Z.mjs';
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
import 'pinia';
import '@iconify/utils/lib/css/icon';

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
//# sourceMappingURL=iMain-ZW_24CuM.mjs.map
