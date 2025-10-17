import { defineComponent, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import iHeader from './iHeader-x-eQ10g_.mjs';
import iMain from './iMain-ZW_24CuM.mjs';
import './el-avatar-WjaMCZM7.mjs';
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
import './usePush-D6aSaMm8.mjs';
import './maintop-CY-iWSnB.mjs';
import './el-empty-WgmXh7No.mjs';
import 'vue3-count-to';
import './echarts-BlRH56C6.mjs';
import './index-Bp0dWy3m.mjs';
import './index-BX8I2q4p.mjs';
import './mainM-Dio1_k3E.mjs';
import './mainB-id8l8rmf.mjs';
import './index-DkhcRogv.mjs';
import './el-skeleton-item-BR-sps0Z.mjs';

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
//# sourceMappingURL=template1-9q0FbUye.mjs.map
