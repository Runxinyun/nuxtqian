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
  __name: "agent",
  __ssrInlineRender: true,
  setup(__props) {
    const { component } = useDynamicPageComponent("agent");
    useHead({
      title: `${useSysBaseConfig("RUNXIN_SYS_NAME")}-\u4EE3\u7406\u5408\u4F5C`,
      meta: [
        {
          name: "description",
          content: `${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u4EE3\u7406\u5408\u4F5C\uFF08\u6E20\u9053\u5408\u4F5C/\u7ECF\u9500\u5546\u62DB\u52DF/\u5408\u4F5C\u4F19\u4F34\u8BA1\u5212\uFF09\u9762\u5411\u4F01\u4E1A\u4E0E\u4E2A\u4EBA\u5F00\u653E\u4E91\u4EA7\u54C1\u4EE3\u7406\u4E0E\u5206\u9500\u6743\u76CA\uFF0C\u63D0\u4F9B\u4E13\u5C5E\u6298\u6263\u3001\u63A8\u5E7F\u652F\u6301\u3001\u6280\u672F\u57F9\u8BAD\u4E0E\u552E\u524D\u552E\u540E\u534F\u540C\uFF0C\u52A9\u529B\u5408\u4F5C\u4F19\u4F34\u5171\u540C\u62D3\u5C55\u4E91\u670D\u52A1\u5668\u3001\u88F8\u91D1\u5C5E\u670D\u52A1\u5668\u7B49\u4E1A\u52A1\u5E02\u573A\u3002`
        },
        {
          name: "keywords",
          content: `${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u4EE3\u7406\u5408\u4F5C, \u4E91\u4EA7\u54C1\u6E20\u9053\u5408\u4F5C, \u7ECF\u9500\u5546\u62DB\u52DF, \u5408\u4F5C\u4F19\u4F34\u8BA1\u5212, \u4E91\u670D\u52A1\u5668\u4EE3\u7406, \u88F8\u91D1\u5C5E\u670D\u52A1\u5668\u4EE3\u7406`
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/partnerships/agent.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=agent-u0EWJRkx.mjs.map
