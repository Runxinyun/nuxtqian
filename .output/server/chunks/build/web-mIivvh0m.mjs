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
  __name: "web",
  __ssrInlineRender: true,
  setup(__props) {
    const { component } = useDynamicPageComponent("web");
    useHead({
      title: `${useSysBaseConfig("RUNXIN_SYS_NAME")}-\u7F51\u7AD9\u89E3\u51B3\u65B9\u6848`,
      meta: [
        {
          name: "description",
          content: `${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u7F51\u7AD9\u89E3\u51B3\u65B9\u6848\uFF08\u5EFA\u7AD9\u65B9\u6848/\u7F51\u7AD9\u90E8\u7F72/\u7F51\u7AD9\u6258\u7BA1\uFF09\u63D0\u4F9B\u4ECE\u57DF\u540D\u4E0E\u5907\u6848\u3001\u4E91\u670D\u52A1\u5668\u9009\u578B\u3001\u73AF\u5883\u642D\u5EFA\u5230\u4E0A\u7EBF\u8FD0\u7EF4\u7684\u4E00\u7AD9\u5F0F\u652F\u6301\uFF0C\u9002\u7528\u4E8E\u4F01\u4E1A\u5B98\u7F51\u3001\u7535\u5546\u3001\u535A\u5BA2\u4E0E\u95E8\u6237\u7F51\u7AD9\uFF0C\u5FEB\u901F\u3001\u5B89\u5168\u3001\u7A33\u5B9A\u5730\u5B8C\u6210\u7F51\u7AD9\u4E0A\u4E91\u3002`
        },
        {
          name: "keywords",
          content: `${useSysBaseConfig("RUNXIN_SYS_NAME")}\u7F51\u7AD9\u89E3\u51B3\u65B9\u6848, ${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u5EFA\u7AD9\u65B9\u6848, \u7F51\u7AD9\u4E0A\u4E91\u90E8\u7F72, \u7F51\u7AD9\u6258\u7BA1\u670D\u52A1, \u4F01\u4E1A\u5B98\u7F51\u89E3\u51B3\u65B9\u6848, \u7535\u5546\u7F51\u7AD9\u90E8\u7F72`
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/solutions/web.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=web-mIivvh0m.mjs.map
