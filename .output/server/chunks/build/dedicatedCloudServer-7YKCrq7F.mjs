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
  __name: "dedicatedCloudServer",
  __ssrInlineRender: true,
  setup(__props) {
    const { component } = useDynamicPageComponent("dedicatedCloudServer");
    useHead({
      title: `${useSysBaseConfig("RUNXIN_SYS_NAME")}-\u88F8\u91D1\u5C5E\u670D\u52A1\u5668`,
      meta: [
        {
          name: "description",
          content: `${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u88F8\u91D1\u5C5E\u670D\u52A1\u5668\uFF08\u7269\u7406\u670D\u52A1\u5668/\u4E13\u5C5E\u670D\u52A1\u5668\uFF09\u63D0\u4F9B\u72EC\u4EAB\u786C\u4EF6\u8D44\u6E90\u4E0E\u63A5\u8FD1\u672C\u5730\u7684\u9AD8\u6027\u80FD\u8BA1\u7B97\uFF0C\u65E0\u865A\u62DF\u5316\u5F00\u9500\uFF0C\u652F\u6301\u5FEB\u901F\u4EA4\u4ED8\u4E0E\u5F39\u6027\u6269\u5C55\uFF0C\u9002\u7528\u4E8E\u9AD8\u5E76\u53D1\u4E1A\u52A1\u3001\u6838\u5FC3\u6570\u636E\u5E93\u3001\u5927\u6570\u636E\u4E0E\u9AD8IO\u573A\u666F\u4E0A\u4E91\u90E8\u7F72\u3002`
        },
        {
          name: "keywords",
          content: `${useSysBaseConfig("RUNXIN_SYS_NAME")}\u88F8\u91D1\u5C5E\u670D\u52A1\u5668, ${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u7269\u7406\u670D\u52A1\u5668, \u4E13\u5C5E\u670D\u52A1\u5668\u79DF\u7528, Bare Metal Server, \u9AD8\u6027\u80FD\u7269\u7406\u4E91, \u88F8\u91D1\u5C5E\u4E91\u670D\u52A1\u5668`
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/dedicatedCloudServer.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=dedicatedCloudServer-7YKCrq7F.mjs.map
