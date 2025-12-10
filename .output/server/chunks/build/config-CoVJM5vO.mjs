import { useSSRContext, defineComponent, ref, mergeProps } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrInterpolate, ssrRenderClass } from 'vue/server-renderer';
import { y as _export_sfc } from './server.mjs';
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
import 'pinia';
import '@iconify/utils/lib/css/icon';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "config",
  __ssrInlineRender: true,
  setup(__props) {
    const selectGroups = ref([
      {
        label: "\u72EC\u7ACBIP",
        key: "region",
        options: [
          { name: `${88}\u4E2A`, active: true },
          { name: `${88}\u4E2A`, active: false }
        ]
      },
      {
        label: "\u9632\u5FA1\u5CF0\u503C",
        key: "line",
        options: [
          { name: `${88}G`, active: true },
          { name: `${88}G`, active: false }
        ]
      },
      {
        label: "\u5E26\u5BBD",
        key: "auto",
        options: [
          { name: "\u652F\u6301", active: true },
          { name: "\u4E0D\u652F\u6301", active: false }
        ]
      }
    ]);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "region-select p-6 bg-white rounded-xl shadow-sm w-full" }, _attrs))} data-v-75a4f00e><h2 class="section-title text-2xl font-bold text-[#1e293b] mb-6 animate-fade-in-up" data-v-75a4f00e>\u9009\u62E9\u89C4\u683C</h2><!--[-->`);
      ssrRenderList(selectGroups.value, (group, groupIndex) => {
        _push(`<div class="select-group mb-6" data-v-75a4f00e><div class="select-options flex flex-col md:flex-row gap-4" data-v-75a4f00e><div class="option-label min-w-[70px] text-sm text-[#64748b] pt-4" data-v-75a4f00e>${ssrInterpolate(group.label)}\uFF1A</div><div class="option-items grid grid-cols-2 md:grid-cols-6 gap-3 w-full" data-v-75a4f00e><!--[-->`);
        ssrRenderList(group.options, (item, index) => {
          _push(`<div class="${ssrRenderClass([
            item.active ? "isactive" : "",
            "select-item flex-1 p-4 rounded-lg border border-[#e2e8f0]/80 bg-gradient-to-br from-white to-[#f8fafc] shadow-sm cursor-pointer transition-all",
            "hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0066ff]/10"
          ])}" data-v-75a4f00e><div class="item-content flex items-center gap-3" data-v-75a4f00e><div class="item-main flex items-center gap-3 flex-1" data-v-75a4f00e><div class="item-info flex flex-col gap-1" data-v-75a4f00e><span class="item-name text-sm font-medium text-[#1e293b]" data-v-75a4f00e>${ssrInterpolate(item.name)}</span></div></div></div></div>`);
        });
        _push(`<!--]--></div></div></div>`);
      });
      _push(`<!--]--></section>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/dedicatedCloudServer-buy-template/template1-modules/config.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const config = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-75a4f00e"]]);

export { config as default };
//# sourceMappingURL=config-CoVJM5vO.mjs.map
