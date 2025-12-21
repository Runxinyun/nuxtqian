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
  __name: "cps",
  __ssrInlineRender: true,
  setup(__props) {
    const { component } = useDynamicPageComponent("cps");
    useHead({
      title: `${useSysBaseConfig("RUNXIN_SYS_NAME")}-CPS\u63A8\u5E7F`,
      meta: [
        {
          name: "description",
          content: `${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}CPS\u63A8\u5E7F\uFF08\u63A8\u5E7F\u8FD4\u4F63/\u8054\u76DF\u8425\u9500/\u4EE3\u7406\u5408\u4F5C\uFF09\u4E3A\u5408\u4F5C\u4F19\u4F34\u63D0\u4F9B\u4E13\u5C5E\u63A8\u5E7F\u94FE\u63A5\u4E0E\u900F\u660E\u7684\u8FD4\u4F63\u7ED3\u7B97\u673A\u5236\uFF0C\u63A8\u5E7F\u4E91\u670D\u52A1\u5668\u3001\u88F8\u91D1\u5C5E\u670D\u52A1\u5668\u7B49\u4E91\u4EA7\u54C1\u5373\u53EF\u83B7\u5F97\u4F63\u91D1\u5956\u52B1\uFF0C\u652F\u6301\u6570\u636E\u5B9E\u65F6\u7EDF\u8BA1\u4E0E\u6536\u76CA\u63D0\u73B0\uFF0C\u8F7B\u677E\u5F00\u542F\u4E91\u4EA7\u54C1\u5206\u9500\u5408\u4F5C\u3002`
        },
        {
          name: "keywords",
          content: `${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}CPS\u63A8\u5E7F, \u63A8\u5E7F\u8FD4\u4F63, \u4E91\u4EA7\u54C1\u8054\u76DF\u8425\u9500, \u4EE3\u7406\u5408\u4F5C\u63A8\u5E7F, \u63A8\u5E7F\u94FE\u63A5\u8D5A\u4F63\u91D1, \u4E91\u670D\u52A1\u5668\u5206\u9500`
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/partnerships/cps.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=cps-DbDp1jEP.mjs.map
