import { defineComponent, createVNode, resolveDynamicComponent, unref, useSSRContext } from 'vue';
import { ssrRenderVNode } from 'vue/server-renderer';
import { u as useDynamicPageComponent } from './useDynamicComponent-DztQJo3u.mjs';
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
  __name: "ecommerce",
  __ssrInlineRender: true,
  setup(__props) {
    const { component } = useDynamicPageComponent("ecommerce");
    useHead({
      title: `${useSysBaseConfig("RUNXIN_SYS_NAME")}-\u7535\u5546\u89E3\u51B3\u65B9\u6848`,
      meta: [
        {
          name: "description",
          content: `${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u7535\u5546\u89E3\u51B3\u65B9\u6848\uFF08\u7535\u5546\u4E0A\u4E91/\u5546\u57CE\u7CFB\u7EDF\u90E8\u7F72/\u7535\u5546\u5E73\u53F0\u4E91\u670D\u52A1\uFF09\u63D0\u4F9B\u9AD8\u5E76\u53D1\u5F39\u6027\u4F38\u7F29\u3001\u7A33\u5B9A\u6570\u636E\u5E93\u4E0E\u5BF9\u8C61\u5B58\u50A8\u3001\u5168\u7AD9\u52A0\u901F\u53CA\u5B89\u5168\u9632\u62A4\u80FD\u529B\uFF0C\u652F\u6301\u4FC3\u9500\u79D2\u6740\u3001\u8BA2\u5355\u4EA4\u6613\u4E0E\u652F\u4ED8\u94FE\u8DEF\u7A33\u5B9A\u8FD0\u884C\uFF0C\u9002\u7528\u4E8E B2C/B2B/\u8DE8\u5883\u7535\u5546\u4E0E\u65B0\u96F6\u552E\u4E1A\u52A1\u5FEB\u901F\u4E0A\u4E91\u3002`
        },
        {
          name: "keywords",
          content: `${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u7535\u5546\u89E3\u51B3\u65B9\u6848, \u7535\u5546\u4E0A\u4E91, \u5546\u57CE\u7CFB\u7EDF\u90E8\u7F72, \u7535\u5546\u5E73\u53F0\u4E91\u670D\u52A1, \u79D2\u6740\u9AD8\u5E76\u53D1\u4E91\u67B6\u6784, \u8DE8\u5883\u7535\u5546\u4E91\u670D\u52A1\u5668`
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/solutions/ecommerce.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=ecommerce-D8AACUjP.mjs.map
