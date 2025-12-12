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
    const { component } = useDynamicPageComponent("forget-login");
    useHead({
      title: `${useSysBaseConfig("RUNXIN_SYS_NAME")}-\u5FD8\u8BB0\u5BC6\u7801`,
      meta: [
        {
          name: "description",
          content: `\u627E\u56DE${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u767B\u5F55\u5BC6\u7801\uFF0C\u652F\u6301\u901A\u8FC7\u90AE\u7BB1\u6216\u624B\u673A\u53F7\u9A8C\u8BC1\u5FEB\u901F\u91CD\u7F6E\u63A7\u5236\u53F0\u8D26\u53F7\u5BC6\u7801\uFF0C\u5B89\u5168\u7BA1\u7406\u60A8\u7684\u4E91\u670D\u52A1\u5668\u3001\u4E91\u4E3B\u673A\u4E0E\u8D26\u6237\u4FE1\u606F\u3002`
        },
        {
          name: "keywords",
          content: `${useSysBaseConfig("RUNXIN_SYS_NAME")}\u5FD8\u8BB0\u5BC6\u7801, ${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u5FD8\u8BB0\u5BC6\u7801, \u63A7\u5236\u53F0\u5BC6\u7801\u91CD\u7F6E, \u4E91\u670D\u52A1\u5668\u8D26\u53F7\u627E\u56DE, \u4E91\u4E3B\u673A\u5BC6\u7801\u91CD\u7F6E`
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/forget-login/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-BQRwiM9g.mjs.map
