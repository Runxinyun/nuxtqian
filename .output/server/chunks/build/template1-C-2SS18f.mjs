import { defineComponent, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import iHeader from './iHeader-D4zmY0RX.mjs';
import iMain from './iMain-Bn6JKhyd.mjs';
import './el-avatar-YMB9afXf.mjs';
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
import './maintop-DvCHK0Jb.mjs';
import './el-empty-C63gR9aM.mjs';
import 'vue3-count-to';
import './echarts-BlRH56C6.mjs';
import './index-Bp0dWy3m.mjs';
import './index-BX8I2q4p.mjs';
import './mainM-DQnteoa8.mjs';
import './mainB-CiYUQr4q.mjs';
import './index-C6zJH-Jw.mjs';
import './el-skeleton-item-Kle7dqbB.mjs';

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
//# sourceMappingURL=template1-C-2SS18f.mjs.map
