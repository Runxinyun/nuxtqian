import { defineComponent, createVNode, resolveDynamicComponent, unref, useSSRContext } from 'vue';
import { ssrRenderVNode } from 'vue/server-renderer';
import { u as useDynamicPageComponent } from './useDynamicComponent-DHu09X9T.mjs';
import { al as useHead, a as useSysBaseConfig } from './server.mjs';
import 'pinia';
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
import '@iconify/utils/lib/css/icon';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "mobile",
  __ssrInlineRender: true,
  setup(__props) {
    const { component } = useDynamicPageComponent("mobile");
    useHead({
      title: `${useSysBaseConfig("RUNXIN_SYS_NAME")}-\u79FB\u52A8\u4E91\u89E3\u51B3\u65B9\u6848`,
      meta: [
        {
          name: "description",
          content: `${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u79FB\u52A8\u4E91\u89E3\u51B3\u65B9\u6848\uFF08\u79FB\u52A8\u5E94\u7528\u4E0A\u4E91/APP\u4E91\u90E8\u7F72/\u79FB\u52A8\u7AEF\u4E91\u670D\u52A1\uFF09\u4E3A iOS/Android \u5E94\u7528\u63D0\u4F9B\u9AD8\u53EF\u7528\u8BA1\u7B97\u3001\u5F39\u6027\u4F38\u7F29\u3001\u5168\u7403\u52A0\u901F\u4E0E\u5B89\u5168\u9632\u62A4\u80FD\u529B\uFF0C\u652F\u6301\u540E\u7AEF\u5FEB\u901F\u90E8\u7F72\u3001\u6570\u636E\u7A33\u5B9A\u5B58\u50A8\u4E0E\u6301\u7EED\u8FD0\u7EF4\uFF0C\u52A9\u529B\u79FB\u52A8\u4E1A\u52A1\u9AD8\u6027\u80FD\u3001\u4F4E\u6210\u672C\u4E0A\u4E91\u3002`
        },
        {
          name: "keywords",
          content: `${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u79FB\u52A8\u4E91\u89E3\u51B3\u65B9\u6848, \u79FB\u52A8\u5E94\u7528\u4E0A\u4E91, APP\u4E91\u90E8\u7F72, \u79FB\u52A8\u7AEF\u4E91\u670D\u52A1, iOS/Android\u540E\u7AEF\u90E8\u7F72, \u79FB\u52A8\u4E1A\u52A1\u4E91\u67B6\u6784`
        }
      ]
    });
    return (_ctx, _push, _parent, _attrs) => {
      ssrRenderVNode(_push, createVNode(resolveDynamicComponent(unref(component)), _attrs, null), _parent);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/solutions/mobile.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=mobile-Cw8KsjAI.mjs.map
