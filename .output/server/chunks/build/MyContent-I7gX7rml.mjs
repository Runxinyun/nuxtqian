import { b as buildAssetsURL } from '../routes/renderer.mjs';
import { a as useSysBaseConfig, _ as __nuxt_component_1, N as ElButton } from './server.mjs';
import { E as ElCollapse, a as ElCollapseItem } from './el-collapse-item-YlSHElm5.mjs';
import { computed, mergeProps, unref, withCtx, createTextVNode, createVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrRenderComponent, ssrInterpolate, ssrRenderAttr } from 'vue/server-renderer';
import 'vue-bundle-renderer/runtime';
import '../routes/api/index.mjs';
import 'node:http';
import 'node:https';
import 'node:fs';
import 'node:path';
import 'node:url';
import '@iconify/utils';
import 'consola/core';
import 'devalue';
import '@unhead/ssr';
import 'unhead';
import '@unhead/shared';
import 'node:zlib';
import 'node:stream';
import 'node:buffer';
import 'node:util';
import 'node:net';
import 'vue-router';
import 'dayjs';
import 'dayjs/plugin/updateLocale.js';
import 'dayjs/plugin/relativeTime.js';
import 'dayjs/plugin/utc.js';
import 'pinia';
import '@iconify/utils/lib/css/icon';
import './typescript-D6L75muK.mjs';
import './event-BZTOGHfp.mjs';
import './castArray-Dfo_ADyP.mjs';
import './index-w2xSNbOG.mjs';

const _imports_0 = "" + buildAssetsURL("PromotionalBackground.F5k9AhmN.png");
const _sfc_main = {
  __name: "MyContent",
  __ssrInlineRender: true,
  setup(__props) {
    const advantages = computed(() => {
      return [
        {
          icon: "mdi:cash-multiple",
          title: "\u9AD8\u8F6C\u5316\u7387",
          desc: `${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u62E5\u6709\u591A\u6837\u5316\u7684\u4E91\u670D\u52A1\u4EA7\u54C1\u5E76\u5177\u5907\u8D85\u9AD8\u6027\u4EF7\u6BD4\uFF0C\u5145\u5206\u6EE1\u8DB3\u4E0D\u540C\u7528\u6237\u7684\u7B97\u529B\u9700\u6C42\uFF0C\u4E3A\u60A8\u5E26\u6765\u8D85\u9AD8\u8F6C\u5316\u7387\u4E0E\u4E0B\u5355\u7387\u3002`
        },
        {
          icon: "mdi:account-group",
          title: "\u8FD4\u5229\u8303\u56F4\u5E7F",
          desc: "\u4E0D\u8BBA\u65B0\u7528\u6237\u9996\u8D2D\u8FD8\u662F\u8001\u7528\u6237\u7EED\u8D39\uFF0C\u65E0\u8BBA\u6B63\u5E38\u8D2D\u4E70\u8FD8\u662F\u4F7F\u7528\u4EE3\u91D1\u5238\u4F18\u60E0\uFF0C\u53EA\u8981\u901A\u8FC7\u60A8\u7684\u63A8\u5E7F\u94FE\u63A5\u4E0B\u5355\u5747\u53EF\u83B7\u5F97\u8FD4\u73B0\u5956\u52B1\u3002"
        },
        {
          icon: "mdi:chart-line",
          title: "\u63D0\u73B0\u9650\u5236\u5C11",
          desc: "\u4E0D\u8BBA\u65B0\u7528\u6237\u9996\u8D2D\u8FD8\u662F\u8001\u7528\u6237\u7EED\u8D39\uFF0C\u65E0\u8BBA\u6B63\u5E38\u8D2D\u4E70\u8FD8\u662F\u4F7F\u7528\u4EE3\u91D1\u5238\u4F18\u60E0\uFF0C\u53EA\u8981\u901A\u8FC7\u60A8\u7684\u63A8\u5E7F\u94FE\u63A5\u4E0B\u5355\u5747\u53EF\u83B7\u5F97\u8FD4\u73B0\u5956\u52B1\u3002"
        },
        {
          icon: "mdi:hand-coin",
          title: "\u5E73\u53F0\u6276\u6301",
          desc: `${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u5C06\u4E3A\u60A8\u63D0\u4F9B\u4E30\u5BCC\u7684\u63A8\u5E7F\u6E20\u9053\u4E0E\u63A8\u5E7F\u7D20\u6750\uFF0C\u52A9\u529B\u60A8\u5FEB\u901F\u5C06\u79C1\u57DF\u6D41\u91CF\u8F6C\u5316\u4E3A\u5173\u8054\u5BA2\u6237\u3002`
        }
      ];
    });
    const steps = computed(() => {
      return [
        {
          title: "\u5206\u4EAB\u94FE\u63A5",
          desc: `\u6CE8\u518C${useSysBaseConfig("RUNXIN_SYS_NAME")}\u8D26\u53F7\u5E76\u5B8C\u6210\u4E2A\u4EBA\u5B9E\u540D\u8BA4\u8BC1`,
          btnText: "\u7ACB\u5373\u52A0\u5165"
        },
        {
          title: "\u7533\u8BF7\u52A0\u5165",
          desc: "\u590D\u5236\u63A8\u5E7F\u94FE\u63A5\uFF0C\u5E76\u5C06\u94FE\u63A5\u5206\u4EAB\u7ED9\u76EE\u6807\u7FA4\u4F53",
          btnText: "\u83B7\u53D6\u94FE\u63A5"
        },
        {
          title: "\u5BA2\u6237\u4E0B\u5355",
          desc: `\u5BA2\u6237\u901A\u8FC7\u63A8\u5E7F\u94FE\u63A5\u767B\u5F55${useSysBaseConfig("RUNXIN_SYS_NAME")}\uFF0C\u5E76\u4E0B\u5355\u652F\u4ED8`,
          btnText: "\u67E5\u770B\u5BA2\u6237"
        },
        {
          title: "\u9886\u53D6\u5956\u52B1",
          desc: "\u7CFB\u7EDF\u6839\u636E\u5173\u8054\u5BA2\u6237\u8BA2\u5355\u81EA\u52A8\u8FD4\u73B0",
          btnText: "\u67E5\u770B\u5956\u52B1"
        }
      ];
    });
    const faqs = computed(() => {
      return [
        {
          question: "\u5982\u4F55\u53C2\u4E0E\u63A8\u5E7F\u5956\u52B1\uFF1F",
          answer: `\u60A8\u53EA\u9700\u6CE8\u518C${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u8D26\u53F7\uFF0C\u5B8C\u6210\u5B9E\u540D\u8BA4\u8BC1\u540E\u7533\u8BF7\u6210\u4E3A\u63A8\u5E7F\u5408\u4F19\u4EBA\uFF0C\u5373\u53EF\u83B7\u53D6\u4E13\u5C5E\u63A8\u5E7F\u94FE\u63A5\uFF0C\u901A\u8FC7\u5206\u4EAB\u94FE\u63A5\u5E26\u6765\u4E0B\u5355\uFF0C\u5373\u53EF\u4EAB\u53D7\u8FD4\u73B0\u5956\u52B1\u3002`
        },
        {
          question: "\u4F01\u4E1A\u7528\u6237\u53EF\u4EE5\u53C2\u4E0E\u63A8\u5E7F\u5956\u52B1\u5417\uFF1F",
          answer: "\u5F53\u7136\u53EF\u4EE5\uFF0C\u65E0\u8BBA\u662F\u4E2A\u4EBA\u7528\u6237\u8FD8\u662F\u4F01\u4E1A\u7528\u6237\u5747\u53EF\u7533\u8BF7\u53C2\u4E0E\u63A8\u5E7F\u8BA1\u5212\uFF0C\u6211\u4EEC\u4E5F\u4E3A\u4F01\u4E1A\u7528\u6237\u63D0\u4F9B\u5B9A\u5236\u5316\u7684\u63A8\u5E7F\u652F\u6301\u65B9\u6848\u3002"
        },
        {
          question: "\u54EA\u4E9B\u4EA7\u54C1\u53EF\u4EE5\u83B7\u5F97\u63A8\u5E7F\u5956\u52B1\uFF1F",
          answer: `\u76EE\u524D${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u63D0\u4F9B\u7684\u4E91\u670D\u52A1\u5668\u3001GPU \u7B97\u529B\u3001\u88F8\u91D1\u5C5E\u670D\u52A1\u5668\u3001CDN \u7B49\u4E3B\u6D41\u4EA7\u54C1\u5747\u652F\u6301\u63A8\u5E7F\u5956\u52B1\uFF0C\u5177\u4F53\u4EA7\u54C1\u8303\u56F4\u8BF7\u4EE5\u63A8\u5E7F\u540E\u53F0\u516C\u793A\u4E3A\u51C6\u3002`
        },
        {
          question: "\u8FD4\u73B0\u6BD4\u4F8B\u662F\u591A\u5C11\uFF1F",
          answer: "\u8FD4\u73B0\u6BD4\u4F8B\u6700\u9AD8\u53EF\u8FBE\u8BA2\u5355\u91D1\u989D\u7684 35%\uFF0C\u5177\u4F53\u6BD4\u4F8B\u4F1A\u6839\u636E\u4EA7\u54C1\u7C7B\u522B\u548C\u8BA2\u5355\u7C7B\u578B\u6709\u6240\u6D6E\u52A8\uFF0C\u8BE6\u60C5\u53EF\u53C2\u8003\u63A8\u5E7F\u653F\u7B56\u8BF4\u660E\u3002"
        },
        {
          question: "\u63A8\u5E7F\u5956\u52B1\u600E\u4E48\u8BA1\u7B97\uFF1F",
          answer: "\u6BCF\u5F53\u6709\u7528\u6237\u901A\u8FC7\u60A8\u7684\u63A8\u5E7F\u94FE\u63A5\u4E0B\u5355\u6210\u529F\u5E76\u5B8C\u6210\u652F\u4ED8\uFF0C\u7CFB\u7EDF\u4F1A\u81EA\u52A8\u8BB0\u5F55\u8BE5\u8BA2\u5355\uFF0C\u5E76\u6309\u63A8\u5E7F\u653F\u7B56\u8BA1\u7B97\u76F8\u5E94\u8FD4\u73B0\u91D1\u989D\uFF0C\u60A8\u53EF\u5B9E\u65F6\u67E5\u770B\u6570\u636E\u3002"
        },
        {
          question: "\u63A8\u5E7F\u5956\u52B1\u9700\u591A\u4E45\u751F\u6548\u53EF\u63D0\u53D6\uFF1F",
          answer: "\u901A\u5E38\u5728\u5BA2\u6237\u8BA2\u5355\u652F\u4ED8\u5B8C\u6210\u540E\u7684 1~2 \u4E2A\u5DE5\u4F5C\u65E5\u5185\u5B8C\u6210\u786E\u8BA4\uFF0C\u786E\u8BA4\u65E0\u9000\u6B3E\u540E\u5373\u53EF\u8FDB\u5165\u53EF\u63D0\u53D6\u72B6\u6001\uFF0C\u652F\u6301\u652F\u4ED8\u5B9D\u6216\u94F6\u884C\u5361\u63D0\u73B0\u3002"
        }
      ];
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_icon = __nuxt_component_1;
      const _component_el_button = ElButton;
      const _component_el_collapse = ElCollapse;
      const _component_el_collapse_item = ElCollapseItem;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "bg-white text-gray-800 space-y-16" }, _attrs))}><section><h2 class="text-xl md:text-4xl font-semibold text-center mb-10">\u63A8\u5E7F\u4F18\u52BF</h2><div class="flex gap-5 flex-col xl:flex-row"><div class="grid grid-cols-1 md:grid-cols-2 gap-6 flex-[5]"><!--[-->`);
      ssrRenderList(unref(advantages), (adv, idx) => {
        _push(`<div class="bg-gray-50 border border-gray-200 rounded-lg p-6 hover:shadow-lg transition"><div class="text-primary text-4xl mb-4">`);
        _push(ssrRenderComponent(_component_icon, {
          name: adv.icon
        }, null, _parent));
        _push(`</div><h3 class="text-lg font-bold mb-2">${ssrInterpolate(adv.title)}</h3><p class="text-sm text-gray-600">${ssrInterpolate(adv.desc)}</p></div>`);
      });
      _push(`<!--]--></div><div class="relative flex-[1.5] rounded-lg overflow-hidden max-h-[500px]"><img class="w-full h-full object-cover"${ssrRenderAttr("src", _imports_0)} alt="\u8D6235%\u8FD4\u73B0\u5956\u52B1"><div class="absolute inset-0 flex flex-col justify-center items-center text-white text-center px-6"><h3 class="text-2xl font-bold mb-2">\u8D6235%\u8FD4\u73B0\u5956\u52B1</h3>`);
      _push(ssrRenderComponent(_component_el_button, {
        size: "large",
        round: "",
        type: "warning"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`\u63D0\u73B0`);
          } else {
            return [
              createTextVNode("\u63D0\u73B0")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div></section><section><h2 class="text-xl md:text-4xl font-semibold text-center mb-10">\u63A8\u5E7F\u6D41\u7A0B</h2><div class="grid grid-cols-2 md:grid-cols-4 gap-6 text-center"><!--[-->`);
      ssrRenderList(unref(steps), (step, index) => {
        _push(`<div class="flex flex-col items-center space-y-4"><div class="w-16 h-16 flex items-center justify-center bg-primary text-white rounded-full text-2xl">${ssrInterpolate(index + 1)}</div><h3 class="font-semibold text-base">${ssrInterpolate(step.title)}</h3><p class="text-sm text-gray-600">${ssrInterpolate(step.desc)}</p><button class="bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-3 rounded-lg shadow-md transition">${ssrInterpolate(step.btnText)}</button></div>`);
      });
      _push(`<!--]--></div></section><section><h2 class="text-xl md:text-4xl font-semibold text-center mb-10">\u5E38\u89C1\u95EE\u9898</h2>`);
      _push(ssrRenderComponent(_component_el_collapse, {
        accordion: "",
        class: "px-4"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<!--[-->`);
            ssrRenderList(unref(faqs), (item, index) => {
              _push2(ssrRenderComponent(_component_el_collapse_item, {
                key: index,
                title: item.question,
                class: "text-gray-700"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<div class="text-sm leading-7 text-gray-600"${_scopeId2}>${ssrInterpolate(item.answer)}</div>`);
                  } else {
                    return [
                      createVNode("div", { class: "text-sm leading-7 text-gray-600" }, toDisplayString(item.answer), 1)
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            });
            _push2(`<!--]-->`);
          } else {
            return [
              (openBlock(true), createBlock(Fragment, null, renderList(unref(faqs), (item, index) => {
                return openBlock(), createBlock(_component_el_collapse_item, {
                  key: index,
                  title: item.question,
                  class: "text-gray-700"
                }, {
                  default: withCtx(() => [
                    createVNode("div", { class: "text-sm leading-7 text-gray-600" }, toDisplayString(item.answer), 1)
                  ]),
                  _: 2
                }, 1032, ["title"]);
              }), 128))
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</section></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/partnerships/cps-template/template1-modules/MyContent.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=MyContent-I7gX7rml.mjs.map
