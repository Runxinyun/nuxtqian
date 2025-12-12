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
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const { component } = useDynamicPageComponent("login");
    useHead({
      title: `${useSysBaseConfig("RUNXIN_SYS_NAME")}-\u767B\u5F55\u8D26\u53F7`,
      meta: [
        {
          name: "description",
          content: `\u767B\u5F55${useSysBaseConfig("RUNXIN_SYS_NAME")}\u63A7\u5236\u53F0\uFF0C\u5B89\u5168\u7BA1\u7406\u60A8\u7684\u4E91\u670D\u52A1\u5668\u3001\u4E91\u4E3B\u673A\u4E0E\u8D26\u6237\u4FE1\u606F\u3002`
        },
        {
          name: "keywords",
          content: `${useSysBaseConfig("RUNXIN_SYS_NAME")}\u767B\u5F55, \u4E91\u670D\u52A1\u5668\u63A7\u5236\u53F0\u767B\u5F55, \u4E91\u4E3B\u673A\u7BA1\u7406\u5E73\u53F0`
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/login/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-CJMTMLI_.mjs.map
