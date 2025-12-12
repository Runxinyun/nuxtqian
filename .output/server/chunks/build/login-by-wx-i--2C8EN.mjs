import { v as vLoading } from './el-loading-DZ4KT6jH.mjs';
import { y as _export_sfc } from './server.mjs';
import { useSSRContext, defineComponent, ref, mergeProps, unref } from 'vue';
import { ssrRenderAttrs, ssrGetDirectiveProps } from 'vue/server-renderer';
import { useRouter } from 'vue-router';
import { g as useTimeout } from './index-BX8I2q4p.mjs';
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
  __name: "login-by-wx",
  __ssrInlineRender: true,
  setup(__props) {
    useRouter();
    const { ready } = useTimeout(2e3, { controls: true });
    ref();
    return (_ctx, _push, _parent, _attrs) => {
      const _directive_loading = vLoading;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "containerx w-full" }, _attrs, ssrGetDirectiveProps(_ctx, _directive_loading, !unref(ready))))} data-v-40796794><div id="wxLoginContainer" data-v-40796794></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/forget-login/template/template1-module/login-form-module/login-by-wx.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const loginByWx = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-40796794"]]);

export { loginByWx as default };
//# sourceMappingURL=login-by-wx-i--2C8EN.mjs.map
