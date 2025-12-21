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
  __name: "intro",
  __ssrInlineRender: true,
  setup(__props) {
    const { component } = useDynamicPageComponent("intro");
    useHead({
      title: `${useSysBaseConfig("RUNXIN_SYS_NAME")}-\u516C\u53F8\u7B80\u4ECB`,
      meta: [
        {
          name: "description",
          content: `${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u516C\u53F8\u7B80\u4ECB\uFF08\u5173\u4E8E\u6211\u4EEC/\u54C1\u724C\u4ECB\u7ECD/\u4F01\u4E1A\u4FE1\u606F\uFF09\u4ECB\u7ECD\u5E73\u53F0\u7684\u53D1\u5C55\u5386\u7A0B\u3001\u6280\u672F\u5B9E\u529B\u4E0E\u670D\u52A1\u7406\u5FF5\uFF0C\u81F4\u529B\u4E8E\u4E3A\u4F01\u4E1A\u4E0E\u5F00\u53D1\u8005\u63D0\u4F9B\u7A33\u5B9A\u53EF\u9760\u7684\u4E91\u670D\u52A1\u5668\u3001\u88F8\u91D1\u5C5E\u670D\u52A1\u5668\u53CA\u884C\u4E1A\u89E3\u51B3\u65B9\u6848\uFF0C\u52A9\u529B\u4E1A\u52A1\u9AD8\u6548\u3001\u5B89\u5168\u4E0A\u4E91\u3002`
        },
        {
          name: "keywords",
          content: `${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u516C\u53F8\u7B80\u4ECB, \u5173\u4E8E\u6211\u4EEC, \u54C1\u724C\u4ECB\u7ECD, \u4F01\u4E1A\u4FE1\u606F, \u4E91\u670D\u52A1\u63D0\u4F9B\u5546, \u4E91\u670D\u52A1\u5668\u5E73\u53F0`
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/about/intro.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=intro-eULetFmX.mjs.map
