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
  __name: "cloud-server",
  __ssrInlineRender: true,
  setup(__props) {
    const { component } = useDynamicPageComponent("cloud_server");
    useHead({
      title: `${useSysBaseConfig("RUNXIN_SYS_NAME")}-\u4E91\u670D\u52A1\u5668`,
      meta: [
        {
          name: "description",
          content: `${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u4E91\u670D\u52A1\u5668\uFF08\u4E91\u4E3B\u673A/\u5F39\u6027\u8BA1\u7B97\uFF09\u63D0\u4F9B\u9AD8\u6027\u80FD\u3001\u53EF\u5F39\u6027\u6269\u5C55\u7684\u8BA1\u7B97\u8D44\u6E90\uFF0C\u652F\u6301\u6309\u9700\u8D2D\u4E70\u4E0E\u5FEB\u901F\u90E8\u7F72\uFF0C\u9002\u7528\u4E8E\u7F51\u7AD9\u3001\u5E94\u7528\u3001\u6570\u636E\u5E93\u4E0E\u4F01\u4E1A\u4E1A\u52A1\u4E0A\u4E91\uFF0C\u4FBF\u6377\u7BA1\u7406\u60A8\u7684\u4E91\u670D\u52A1\u5668\u4E0E\u8D26\u6237\u4FE1\u606F\u3002`
        },
        {
          name: "keywords",
          content: `${useSysBaseConfig("RUNXIN_SYS_NAME")}\u4E91\u670D\u52A1\u5668, ${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u4E91\u4E3B\u673A, \u5F39\u6027\u4E91\u670D\u52A1\u5668\u8D2D\u4E70, \u4E91\u670D\u52A1\u5668\u79DF\u7528, ECS\u5B9E\u4F8B, \u9AD8\u6027\u80FD\u4E91\u8BA1\u7B97`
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/cloud-server.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=cloud-server-DV5RBpbq.mjs.map
