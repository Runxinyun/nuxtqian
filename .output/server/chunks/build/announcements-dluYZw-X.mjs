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
  __name: "announcements",
  __ssrInlineRender: true,
  setup(__props) {
    const { component } = useDynamicPageComponent("announcements");
    useHead({
      title: `${useSysBaseConfig("RUNXIN_SYS_NAME")}-\u65B0\u95FB\u516C\u544A`,
      meta: [
        {
          name: "description",
          content: `${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u65B0\u95FB\u516C\u544A\uFF08\u5B98\u65B9\u52A8\u6001/\u4EA7\u54C1\u66F4\u65B0/\u7EF4\u62A4\u901A\u77E5\uFF09\u53CA\u65F6\u53D1\u5E03\u4E91\u670D\u52A1\u5668\u3001\u88F8\u91D1\u5C5E\u670D\u52A1\u5668\u53CA\u5404\u7C7B\u4E91\u4EA7\u54C1\u7684\u6700\u65B0\u4E0A\u7EBF\u3001\u529F\u80FD\u8FED\u4EE3\u3001\u6D3B\u52A8\u4F18\u60E0\u4E0E\u8FD0\u7EF4\u7EF4\u62A4\u4FE1\u606F\uFF0C\u5E2E\u52A9\u60A8\u7B2C\u4E00\u65F6\u95F4\u4E86\u89E3\u5E73\u53F0\u52A8\u6001\u4E0E\u670D\u52A1\u53D8\u66F4\u3002`
        },
        {
          name: "keywords",
          content: `${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u65B0\u95FB\u516C\u544A, \u5B98\u65B9\u52A8\u6001, \u4EA7\u54C1\u66F4\u65B0\u516C\u544A, \u4E91\u670D\u52A1\u5668\u7EF4\u62A4\u901A\u77E5, \u5E73\u53F0\u6D3B\u52A8\u4F18\u60E0, \u670D\u52A1\u53D8\u66F4\u901A\u77E5`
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/services/announcements.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=announcements-dluYZw-X.mjs.map
