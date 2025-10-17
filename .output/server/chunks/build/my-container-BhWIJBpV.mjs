import { K as _export_sfc, P as useApiFetch, _ as __nuxt_component_1 } from './server.mjs';
import { E as ElTabs, a as ElTabPane } from './index-CmGvW_DP.mjs';
import { E as ElEmpty } from './el-empty-WgmXh7No.mjs';
import { useSSRContext, defineComponent, ref, mergeProps, withCtx, openBlock, createBlock, createCommentVNode, Fragment, renderList } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
import _sfc_main$1 from './list-BqIit0oV.mjs';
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
import './typescript-D6L75muK.mjs';
import './strings-DNtGygIW.mjs';
import './event-BZTOGHfp.mjs';
import './index-BMGgNRX-.mjs';
import './vnode-DDXzNtWa.mjs';
import './el-pagination-BG96-KAY.mjs';
import './el-select-F_8TRCGe.mjs';
import './index-DkhcRogv.mjs';
import './index-D9ANNrrG.mjs';
import './castArray-Dfo_ADyP.mjs';
import './isEqual-Chh7Ecs0.mjs';
import './_Uint8Array-C7FRi0l3.mjs';
import './index-BiEK2N6p.mjs';
import './debounce-B3ndU3Ve.mjs';
import './_baseIteratee-CYvBussD.mjs';
import './index-BznHALL9.mjs';
import './el-input-P0VW8b29.mjs';
import './index-DCTrhFOz.mjs';
import './usePush-D6aSaMm8.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "my-container",
  __ssrInlineRender: true,
  setup(__props) {
    const categoryData = ref([]);
    const activeTab = ref("");
    const getCategory = async () => {
      const { data: res } = await useApiFetch("/member/news/newsTypeList");
      if (res.code === 200) {
        console.log(res, "KKK");
        if (res.data.length === 0)
          return;
        activeTab.value = res.data[0].id;
        categoryData.value = res.data.map((item) => {
          return {
            label: item.name,
            value: item.id
          };
        });
      }
    };
    getCategory();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_1;
      const _component_el_tabs = ElTabs;
      const _component_el_tab_pane = ElTabPane;
      const _component_el_empty = ElEmpty;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "bg-white min-h-screen py-8 px-4 sm:px-6 lg:px-8" }, _attrs))} data-v-801668aa><div class="max-w-7xl mx-auto" data-v-801668aa><div class="text-center mb-12" data-v-801668aa><h1 class="text-4xl font-bold text-gray-900 sm:text-5xl flex items-center justify-center gap-3" data-v-801668aa>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "mdi:bullhorn",
        class: "text-blue-600 w-10 h-10"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("officialAnnouncement"))}</h1><p class="mt-3 text-gray-600 text-lg" data-v-801668aa>${ssrInterpolate(_ctx.$t("latestSecurityServiceUpdates"))}</p></div>`);
      if (categoryData.value.length !== 0) {
        _push(ssrRenderComponent(_component_el_tabs, {
          lazy: true,
          modelValue: activeTab.value,
          "onUpdate:modelValue": ($event) => activeTab.value = $event,
          class: "announcement-tabs"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<!--[-->`);
              ssrRenderList(categoryData.value, (item, index) => {
                _push2(ssrRenderComponent(_component_el_tab_pane, {
                  key: item.value,
                  label: item.label,
                  name: item.value
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      if (activeTab.value === item.value) {
                        _push3(ssrRenderComponent(_sfc_main$1, {
                          newsId: item.value
                        }, null, _parent3, _scopeId2));
                      } else {
                        _push3(`<!---->`);
                      }
                    } else {
                      return [
                        activeTab.value === item.value ? (openBlock(), createBlock(_sfc_main$1, {
                          key: 0,
                          newsId: item.value
                        }, null, 8, ["newsId"])) : createCommentVNode("", true)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
              });
              _push2(`<!--]-->`);
            } else {
              return [
                (openBlock(true), createBlock(Fragment, null, renderList(categoryData.value, (item, index) => {
                  return openBlock(), createBlock(_component_el_tab_pane, {
                    key: item.value,
                    label: item.label,
                    name: item.value
                  }, {
                    default: withCtx(() => [
                      activeTab.value === item.value ? (openBlock(), createBlock(_sfc_main$1, {
                        key: 0,
                        newsId: item.value
                      }, null, 8, ["newsId"])) : createCommentVNode("", true)
                    ]),
                    _: 2
                  }, 1032, ["label", "name"]);
                }), 128))
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(ssrRenderComponent(_component_el_empty, { description: "\u6682\u65E0\u6570\u636E" }, null, _parent));
      }
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/services/announcements-template/template1-modules/my-container.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const MyContainer = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-801668aa"]]);

export { MyContainer as default };
//# sourceMappingURL=my-container-BhWIJBpV.mjs.map
