import { useSSRContext, defineComponent, mergeProps } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
import maintop from './maintop-4I3QDXEA.mjs';
import mainM from './mainM-Cn6D7KjA.mjs';
import mainB from './mainB-YvfGFMwG.mjs';
import { _ as _export_sfc } from './server.mjs';
import './el-empty-Cu62GLto.mjs';
import './plugin-vue_export-helper-BqDg8bah.mjs';
import './index-BHfNRVO3.mjs';
import './index-PNCOgS_o.mjs';
import './index-dH96lBgG.mjs';
import './use-form-common-props-CC3LSvq9.mjs';
import './constants-BXBCHRH4.mjs';
import './icon-CuxPGMYe.mjs';
import './el-link-BDESPKGu.mjs';
import 'vue3-count-to';
import './echarts-C1U7oX8X.mjs';
import './index-CoPf0aiV.mjs';
import './index-BLFCOvlJ.mjs';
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
import './index-Czm_4dsy.mjs';
import './index-5xE9ffd3.mjs';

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
//# sourceMappingURL=iMain-Bus5vFUc.mjs.map
