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
  __name: "cloud-server-buy",
  __ssrInlineRender: true,
  setup(__props) {
    const { component } = useDynamicPageComponent("cloud-server-buy");
    useHead({
      title: `${useSysBaseConfig("RUNXIN_SYS_NAME")}-\u4E91\u670D\u52A1\u5668\u8D2D\u4E70`,
      meta: [
        {
          name: "description",
          content: `\u5728${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u9009\u8D2D\u4E91\u670D\u52A1\u5668\uFF08\u4E91\u4E3B\u673A/ECS/\u5F39\u6027\u4E91\uFF09\uFF0C\u652F\u6301\u81EA\u5B9A\u4E49CPU\u3001\u5185\u5B58\u3001\u5E26\u5BBD\u3001\u955C\u50CF\u4E0E\u5730\u57DF\uFF0C\u5B9E\u65F6\u67E5\u770B\u4EF7\u683C\u5E76\u4E00\u952E\u4E0B\u5355\u5F00\u901A\uFF0C\u5FEB\u901F\u90E8\u7F72\u60A8\u7684\u4E1A\u52A1\u4E0A\u4E91\u3002`
        },
        {
          name: "keywords",
          content: `${useSysBaseConfig("RUNXIN_SYS_NAME")}\u4E91\u670D\u52A1\u5668\u8D2D\u4E70, ${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u4E91\u4E3B\u673A\u4E0B\u5355, \u5F39\u6027\u4E91\u670D\u52A1\u5668\u4EF7\u683C, ECS\u8D2D\u4E70, \u4E91\u670D\u52A1\u5668\u914D\u7F6E\u8D2D\u4E70, \u4E91\u8BA1\u7B97\u5B9E\u4F8B\u5F00\u901A`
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/cloud-server-buy.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=cloud-server-buy-BC6FPuUA.mjs.map
