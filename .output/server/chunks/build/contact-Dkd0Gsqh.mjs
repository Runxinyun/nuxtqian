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
  __name: "contact",
  __ssrInlineRender: true,
  setup(__props) {
    const { component } = useDynamicPageComponent("contact");
    useHead({
      title: `${useSysBaseConfig("RUNXIN_SYS_NAME")}-\u8054\u7CFB\u6211\u4EEC`,
      meta: [
        {
          name: "description",
          content: `\u8054\u7CFB${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u5B98\u65B9\u56E2\u961F\uFF0C\u83B7\u53D6\u4E91\u670D\u52A1\u5668\u3001\u88F8\u91D1\u5C5E\u670D\u52A1\u5668\u53CA\u89E3\u51B3\u65B9\u6848\u7684\u552E\u524D\u54A8\u8BE2\u3001\u4EF7\u683C\u62A5\u4EF7\u3001\u6280\u672F\u652F\u6301\u4E0E\u4EE3\u7406\u5408\u4F5C\u670D\u52A1\u3002\u63D0\u4F9B\u5728\u7EBF\u5DE5\u5355\u3001\u90AE\u4EF6\u4E0E\u7535\u8BDD\u7B49\u591A\u79CD\u8054\u7CFB\u65B9\u5F0F\uFF0C\u5FEB\u901F\u54CD\u5E94\u60A8\u7684\u4E1A\u52A1\u9700\u6C42\u3002`
        },
        {
          name: "keywords",
          content: `${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u8054\u7CFB\u6211\u4EEC, \u552E\u524D\u54A8\u8BE2, \u6280\u672F\u652F\u6301\u8054\u7CFB, \u4E91\u670D\u52A1\u5668\u54A8\u8BE2, \u88F8\u91D1\u5C5E\u670D\u52A1\u5668\u54A8\u8BE2, \u4EE3\u7406\u5408\u4F5C\u8054\u7CFB`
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/about/contact.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=contact-Dkd0Gsqh.mjs.map
