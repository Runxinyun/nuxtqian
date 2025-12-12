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
  __name: "dedicatedCloudServer-buy",
  __ssrInlineRender: true,
  setup(__props) {
    const { component } = useDynamicPageComponent("dedicatedCloudServer-buy");
    useHead({
      title: `${useSysBaseConfig("RUNXIN_SYS_NAME")}-\u88F8\u91D1\u5C5E\u670D\u52A1\u5668\u8D2D\u4E70`,
      meta: [
        {
          name: "description",
          content: `\u5728${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u9009\u8D2D\u88F8\u91D1\u5C5E\u670D\u52A1\u5668\uFF08\u7269\u7406\u670D\u52A1\u5668/Bare Metal/\u4E13\u5C5E\u670D\u52A1\u5668\uFF09\uFF0C\u652F\u6301\u81EA\u5B9A\u4E49CPU\u3001\u5185\u5B58\u3001\u786C\u76D8\u3001\u5E26\u5BBD\u4E0E\u5730\u57DF\uFF0C\u5B9E\u65F6\u67E5\u770B\u914D\u7F6E\u4EF7\u683C\u5E76\u4E00\u952E\u4E0B\u5355\u5F00\u901A\uFF0C\u72EC\u4EAB\u786C\u4EF6\u8D44\u6E90\uFF0C\u6EE1\u8DB3\u9AD8\u6027\u80FD\u4E0E\u9AD8\u7A33\u5B9A\u4E1A\u52A1\u4E0A\u4E91\u9700\u6C42\u3002`
        },
        {
          name: "keywords",
          content: `${useSysBaseConfig("RUNXIN_SYS_NAME")}\u88F8\u91D1\u5C5E\u670D\u52A1\u5668\u8D2D\u4E70, ${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u7269\u7406\u670D\u52A1\u5668\u4E0B\u5355, Bare Metal Server\u8D2D\u4E70, \u4E13\u5C5E\u670D\u52A1\u5668\u79DF\u7528, \u88F8\u91D1\u5C5E\u670D\u52A1\u5668\u4EF7\u683C, \u88F8\u91D1\u5C5E\u914D\u7F6E\u5F00\u901A`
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/dedicatedCloudServer-buy.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=dedicatedCloudServer-buy-AVrTVqrT.mjs.map
