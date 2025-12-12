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
  __name: "finance",
  __ssrInlineRender: true,
  setup(__props) {
    const { component } = useDynamicPageComponent("finance");
    useHead({
      title: `${useSysBaseConfig("RUNXIN_SYS_NAME")}-\u91D1\u878D\u89E3\u51B3\u65B9\u6848`,
      meta: [
        {
          name: "description",
          content: `${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u91D1\u878D\u89E3\u51B3\u65B9\u6848\uFF08\u91D1\u878D\u4E0A\u4E91/\u94F6\u884C\u4E91\u67B6\u6784/\u8BC1\u5238\u4FDD\u9669\u4E91\u670D\u52A1\uFF09\u63D0\u4F9B\u9AD8\u53EF\u7528\u8BA1\u7B97\u3001\u4E13\u5C5E\u7F51\u7EDC\u9694\u79BB\u3001\u6570\u636E\u52A0\u5BC6\u4E0E\u5408\u89C4\u5BA1\u8BA1\u80FD\u529B\uFF0C\u652F\u6301\u6838\u5FC3\u4EA4\u6613\u7CFB\u7EDF\u3001\u98CE\u63A7\u3001\u884C\u60C5\u4E0E\u5927\u6570\u636E\u5E73\u53F0\u7A33\u5B9A\u8FD0\u884C\uFF0C\u6EE1\u8DB3\u4F4E\u5EF6\u8FDF\u3001\u9AD8\u5B89\u5168\u4E0E\u76D1\u7BA1\u5408\u89C4\u7684\u91D1\u878D\u4E1A\u52A1\u4E0A\u4E91\u9700\u6C42\u3002`
        },
        {
          name: "keywords",
          content: `${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u91D1\u878D\u89E3\u51B3\u65B9\u6848, \u91D1\u878D\u4E0A\u4E91, \u94F6\u884C\u4E91\u67B6\u6784, \u8BC1\u5238\u4E91\u670D\u52A1, \u4FDD\u9669\u4E91\u5E73\u53F0, \u91D1\u878D\u884C\u4E1A\u4E91\u8BA1\u7B97`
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/solutions/finance.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=finance-rPIcjiFc.mjs.map
