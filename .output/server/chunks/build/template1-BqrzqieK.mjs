import { E as ElCard } from './el-card-81zYSk7P.mjs';
import { K as _export_sfc, b as useI18n, c as useRouter, _ as __nuxt_component_1 } from './server.mjs';
import { E as ElScrollbar } from './index-DkhcRogv.mjs';
import { useSSRContext, defineComponent, mergeProps, withCtx, createVNode, unref } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import serviceListTable from './service-list-table-CR7tUuVf.mjs';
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
import './el-input-P0VW8b29.mjs';
import './typescript-D6L75muK.mjs';
import './event-BZTOGHfp.mjs';
import './index-DCTrhFOz.mjs';
import './index-BiEK2N6p.mjs';
import './el-select-F_8TRCGe.mjs';
import './index-D9ANNrrG.mjs';
import './strings-DNtGygIW.mjs';
import './castArray-Dfo_ADyP.mjs';
import './isEqual-Chh7Ecs0.mjs';
import './_Uint8Array-C7FRi0l3.mjs';
import './debounce-B3ndU3Ve.mjs';
import './_baseIteratee-CYvBussD.mjs';
import './index-BznHALL9.mjs';
import './el-table-column-BDhzkfhJ.mjs';
import './_initCloneObject-VMQKJv05.mjs';
import './el-checkbox-COXGXPYE.mjs';
import './el-pagination-BG96-KAY.mjs';
import './el-loading-Bp6PaQIz.mjs';
import './msg-dialog-DZeorpqe.mjs';
import './vnode-DDXzNtWa.mjs';
import './el-progress-DFDlUVT_.mjs';
import './_baseClone-CkAo-7x7.mjs';
import './index-BX8I2q4p.mjs';
import './Workorder-BcUfsyJ9.mjs';
import './el-form-item-BL7sXyDO.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "template1",
  __ssrInlineRender: true,
  setup(__props) {
    useI18n();
    const router = useRouter();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_card = ElCard;
      const _component_Icon = __nuxt_component_1;
      const _component_el_scrollbar = ElScrollbar;
      _push(ssrRenderComponent(_component_el_card, mergeProps({
        shadow: "never",
        "body-class": "!p-2 md:!px-4 md:!py-1",
        class: "!bg-white !rounded-[8px] !border-0",
        style: { "height": "calc(100vh - 90px)" }
      }, _attrs), {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center gap-x-4" data-v-b3fbad9f${_scopeId}><button class="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 hover:bg-blue-100 transition-all duration-300" data-v-b3fbad9f${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "material-symbols:arrow-back",
              class: "w-6 h-6 text-gray-600 hover:text-blue-600 transition-colors duration-300"
            }, null, _parent2, _scopeId));
            _push2(`</button><span class="font-bold text-gray-800" data-v-b3fbad9f${_scopeId}>\u5DE5\u5355\u5217\u8868</span></div>`);
          } else {
            return [
              createVNode("div", { class: "flex items-center gap-x-4" }, [
                createVNode("button", {
                  class: "flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 hover:bg-blue-100 transition-all duration-300",
                  onClick: ($event) => unref(router).back()
                }, [
                  createVNode(_component_Icon, {
                    name: "material-symbols:arrow-back",
                    class: "w-6 h-6 text-gray-600 hover:text-blue-600 transition-colors duration-300"
                  })
                ], 8, ["onClick"]),
                createVNode("span", { class: "font-bold text-gray-800" }, "\u5DE5\u5355\u5217\u8868")
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_scrollbar, { class: "scrollbar p-3 pb-[10px]" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(serviceListTable, null, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(serviceListTable)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_el_scrollbar, { class: "scrollbar p-3 pb-[10px]" }, {
                default: withCtx(() => [
                  createVNode(serviceListTable)
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/service-template/template1.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const template1 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-b3fbad9f"]]);

export { template1 as default };
//# sourceMappingURL=template1-BqrzqieK.mjs.map
