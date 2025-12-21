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
  __name: "support",
  __ssrInlineRender: true,
  setup(__props) {
    const { component } = useDynamicPageComponent("support");
    useHead({
      title: `${useSysBaseConfig("RUNXIN_SYS_NAME")}-\u670D\u52A1\u4FDD\u969C`,
      meta: [
        {
          name: "description",
          content: `${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u670D\u52A1\u4FDD\u969C\uFF08SLA\u4FDD\u969C/\u6280\u672F\u652F\u6301/\u552E\u540E\u670D\u52A1\uFF09\u63D0\u4F9B7\xD724\u5C0F\u65F6\u5DE5\u5355\u4E0E\u5728\u7EBF\u652F\u6301\u3001\u8D44\u6E90\u53EF\u7528\u6027\u627F\u8BFA\u3001\u6545\u969C\u5FEB\u901F\u54CD\u5E94\u3001\u6570\u636E\u5907\u4EFD\u4E0E\u5B89\u5168\u9632\u62A4\u7B49\u5168\u6D41\u7A0B\u8FD0\u7EF4\u4FDD\u969C\uFF0C\u786E\u4FDD\u4E91\u670D\u52A1\u5668\u3001\u88F8\u91D1\u5C5E\u670D\u52A1\u5668\u53CA\u5404\u7C7B\u4E91\u670D\u52A1\u7A33\u5B9A\u53EF\u9760\u8FD0\u884C\u3002`
        },
        {
          name: "keywords",
          content: `${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u670D\u52A1\u4FDD\u969C, SLA\u53EF\u7528\u6027\u4FDD\u969C, \u4E91\u670D\u52A1\u6280\u672F\u652F\u6301, \u552E\u540E\u8FD0\u7EF4\u670D\u52A1, \u6545\u969C\u54CD\u5E94\u4FDD\u969C, \u6570\u636E\u5B89\u5168\u4E0E\u5907\u4EFD`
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/services/support.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=support-D9nIGCZ5.mjs.map
