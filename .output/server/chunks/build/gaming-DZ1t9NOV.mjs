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
  __name: "gaming",
  __ssrInlineRender: true,
  setup(__props) {
    const { component } = useDynamicPageComponent("gaming");
    useHead({
      title: `${useSysBaseConfig("RUNXIN_SYS_NAME")}-\u6E38\u620F\u4E91\u89E3\u51B3\u65B9\u6848`,
      meta: [
        {
          name: "description",
          content: `${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u6E38\u620F\u4E91\u89E3\u51B3\u65B9\u6848\uFF08\u6E38\u620F\u4E0A\u4E91/\u6E38\u620F\u670D\u52A1\u5668\u90E8\u7F72/\u624B\u6E38\u4E91\u670D\u52A1\uFF09\u63D0\u4F9B\u4F4E\u5EF6\u8FDF\u3001\u9AD8\u5E76\u53D1\u4E0E\u5F39\u6027\u4F38\u7F29\u7684\u8BA1\u7B97\u8D44\u6E90\uFF0C\u652F\u6301\u5206\u533A\u5F00\u670D\u3001\u5168\u7403\u52A0\u901F\u3001\u5B89\u5168\u9632\u62A4\u4E0E\u7A33\u5B9A\u8FD0\u7EF4\uFF0C\u9002\u7528\u4E8E\u7AEF\u6E38\u3001\u624B\u6E38\u3001H5 \u4E0E\u8054\u673A\u6E38\u620F\uFF0C\u5E2E\u52A9\u6E38\u620F\u4E1A\u52A1\u5FEB\u901F\u4E0A\u7EBF\u4E0E\u5E73\u6ED1\u6269\u5BB9\u3002`
        },
        {
          name: "keywords",
          content: `${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u6E38\u620F\u4E91\u89E3\u51B3\u65B9\u6848, \u6E38\u620F\u4E0A\u4E91, \u6E38\u620F\u670D\u52A1\u5668\u90E8\u7F72, \u624B\u6E38\u4E91\u670D\u52A1, \u9AD8\u5E76\u53D1\u6E38\u620F\u4E91, \u4F4E\u5EF6\u8FDF\u6E38\u620F\u670D\u52A1\u5668`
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/solutions/gaming.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=gaming-DZ1t9NOV.mjs.map
