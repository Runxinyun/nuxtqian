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
  __name: "links",
  __ssrInlineRender: true,
  setup(__props) {
    const { component } = useDynamicPageComponent("links");
    useHead({
      title: `${useSysBaseConfig("RUNXIN_SYS_NAME")}-\u53CB\u60C5\u94FE\u63A5`,
      meta: [
        {
          name: "description",
          content: `${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u53CB\u60C5\u94FE\u63A5\u9875\u9762\u6C47\u96C6\u4E91\u8BA1\u7B97\u3001IDC\u3001\u5F00\u53D1\u8005\u793E\u533A\u4E0E\u5408\u4F5C\u4F19\u4F34\u7F51\u7AD9\u8D44\u6E90\uFF0C\u65B9\u4FBF\u60A8\u5FEB\u901F\u8BBF\u95EE\u76F8\u5173\u670D\u52A1\u4E0E\u6280\u672F\u6587\u6863\uFF0C\u5171\u540C\u4FC3\u8FDB\u4E91\u751F\u6001\u5408\u4F5C\u4E0E\u4EA4\u6D41\u3002`
        },
        {
          name: "keywords",
          content: `${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u53CB\u60C5\u94FE\u63A5, \u5408\u4F5C\u4F19\u4F34\u94FE\u63A5, \u4E91\u8BA1\u7B97\u8D44\u6E90\u5BFC\u822A, \u5F00\u53D1\u8005\u793E\u533A\u94FE\u63A5, IDC\u5408\u4F5C\u94FE\u63A5`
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/about/links.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=links-DJRhxWto.mjs.map
