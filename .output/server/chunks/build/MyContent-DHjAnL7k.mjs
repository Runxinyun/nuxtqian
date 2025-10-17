import { b as buildAssetsURL } from '../routes/renderer.mjs';
import { u as useSysBaseConfig, _ as __nuxt_component_1 } from './server.mjs';
import { E as ElCollapse, a as ElCollapseItem } from './el-collapse-item-YlSHElm5.mjs';
import { computed, mergeProps, unref, withCtx, createVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrRenderStyle } from 'vue/server-renderer';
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

const _imports_0 = "" + buildAssetsURL("advantage-bg.BFCx5uDM.png");
const _imports_1 = "" + buildAssetsURL("dnawoihdaio.Bb_DzRDU.png");
const _sfc_main = {
  __name: "MyContent",
  __ssrInlineRender: true,
  setup(__props) {
    const advantages = computed(() => {
      return [
        {
          icon: "mdi:cash-multiple",
          title: "\u4E30\u5BCC\u7684\u4EA7\u54C1\u8D44\u6E90",
          desc: `${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u62E5\u6709\u4E00\u5957\u4E13\u4E1A\u7684\u4E91\u4EA7\u54C1\u670D\u52A1\u4F53\u7CFB\uFF0C\u878D\u5408\u5F00\u653E\u7684\u6570\u5B57\u5316\u8FDE\u63A5\u80FD\u529B\uFF0C\u4E0E\u5408\u4F5C\u4F19\u4F34\u4E92\u8054\u5171\u8D62\uFF0C\u5171\u5EFA\u4E91\u4E0A\u65B0\u672A\u6765\u3002`
        },
        {
          icon: "mdi:account-group",
          title: "\u4E13\u4E1A\u7684\u6280\u672F\u652F\u6491",
          desc: `${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u62E5\u6709\u8D44\u6DF1\u7684\u5F00\u53D1\u56E2\u961F\u4E0E\u4E13\u4E1A\u7684\u552E\u524D\u552E\u540E\u6280\u672F\u652F\u6491\u56E2\u961F\uFF0C\u4E3A\u60A8\u5B9A\u5236\u6280\u672F \u4E0E\u8FD0\u8425\u57F9\u8BAD\u8BFE\u7A0B\uFF0C\u5168\u9762\u63D0\u5347\u5408\u4F5C\u4F19\u4F34\u5E02\u573A\u62D3\u5C55\u80FD\u529B\u3002`
        },
        {
          icon: "mdi:chart-line",
          title: "\u9AD8\u989D\u7684\u4E13\u5C5E\u4F18\u60E0",
          desc: `\u65E0\u63D0\u73B0\u95E8\u69DB\uFF0C\u652F\u6301\u591A\u79CD\u63D0\u73B0\u65B9\u5F0F\uFF0C7x24h\u968F\u65F6\u53EF\u63D0\u53D6\u8D26\u6237\u5956\u52B1\u91D1\uFF0C\u5145\u5206\u5C0A\u91CD\u60A8\u7684\u6BCF\u4E00\u4EFD\u63A8\u5E7F\u6210\u679C\u3002`
        },
        {
          icon: "mdi:hand-coin",
          title: "\u9AD8\u6548\u7684\u552E\u540E\u670D\u52A1",
          desc: `${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u4E3A\u4EE3\u7406\u4F19\u4F34\u63D0\u4F9B1V1\u6E20\u9053\u652F\u6491\u4EE5\u53CA7x24h\u4E13\u4E1A\u552E\u540E\u652F\u6301\uFF0C\u5E76\u63D0\u4F9BAPI\u63A5\u53E3\u4E0EWHMCS\u6A21\u5757\uFF0C\u65B9\u4FBF\u4EE3\u7406\u4F19\u4F34\u5BF9\u63A5\u7CFB\u7EDF\u3002`
        }
      ];
    });
    const steps = computed(() => {
      return [
        {
          title: "\u6CE8\u518C\u8D26\u53F7",
          desc: `\u6CE8\u518C${useSysBaseConfig("RUNXIN_SYS_NAME")}\u8D26\u53F7\u5E76\u5B8C\u6210\u4E2A\u4EBA\u5B9E\u540D\u8BA4\u8BC1`,
          btnText: "\u7ACB\u5373\u52A0\u5165"
        },
        {
          title: "\u63D0\u4EA4\u7533\u8BF7",
          desc: "\u5982\u5B9E\u586B\u5199\u4EE3\u7406\u7533\u8BF7\u8D44\u6599\uFF0C\u5E76\u63D0\u4EA4\u5BA1\u6838",
          btnText: "\u7ACB\u5373\u7533\u8BF7"
        },
        {
          title: "\u8D44\u8D28\u5BA1\u6838",
          desc: "\u901A\u8FC7\u8D44\u8D28\u5BA1\u6838\uFF0C\u5E76\u7B7E\u7F72\u4EE3\u7406\u5408\u4F5C\u534F\u8BAE",
          btnText: "\u67E5\u770B\u8FDB\u5EA6"
        },
        {
          title: "\u5F00\u59CB\u8425\u4E1A",
          desc: "\u63A5\u5165\u4E1A\u52A1\u5E73\u53F0\u5E76\u5F00\u59CB\u8425\u4E1A",
          btnText: "\u4E1A\u52A1\u5E73\u53F0"
        }
      ];
    });
    const faqs = computed(() => {
      return [
        {
          question: "\u5982\u4F55\u8FDB\u884C\u4EE3\u7406\u5408\u4F5C\uFF1F",
          answer: `\u2460\u6CE8\u518C${useSysBaseConfig("RUNXIN_SYS_NAME")}\u8D26\u53F7\uFF0C\u5E76\u5B8C\u6210\u5B9E\u540D\u8BA4\u8BC1\uFF1B
\u2461\u5728\u4EE3\u7406\u5408\u4F5C\u9875\u9762\u70B9\u51FB\u201C\u7ACB\u5373\u7533\u8BF7\u201D\u63D0\u4EA4\u7533\u8BF7\u8D44\u6599\uFF1B
\u2462\u901A\u8FC7\u8D44\u8D28\u5BA1\u6838\u540E\uFF0C\u4E0E${useSysBaseConfig("RUNXIN_SYS_NAME")}\u7B7E\u7F72\u5408\u4F5C\u534F\u8BAE\uFF1B
\u2463\u83B7\u5F97\u4E91\u4EA7\u54C1\u5E76\u5F00\u59CB\u8425\u4E1A\u3002`
        },
        {
          question: "\u4EE3\u7406\u8D44\u8D28\u6709\u4EC0\u4E48\u8981\u6C42\uFF1F",
          answer: `\u2460\u5177\u5907\u6B63\u89C4\u4F01\u4E1A\u8D44\u8D28\uFF1B
\u2461\u5177\u5907\u4E13\u804C\u670D\u52A1\u56E2\u961F\uFF0C\u81F3\u5C11\u62E5\u67091\u540D\u9500\u552E\u4EBA\u5458\u30011\u540D\u552E\u524D\u652F\u6491\u4EBA\u5458\uFF1B
\u2462\u8BA4\u53EF${useSysBaseConfig("RUNXIN_SYS_NAME")}\u4EA7\u54C1\u5E76\u613F\u610F\u5408\u4F5C\u3002`
        },
        {
          question: "\u54EA\u4E9B\u4EA7\u54C1\u53EF\u4EE3\u7406\uFF1F",
          answer: "\u4E91\u670D\u52A1\u5668\u3001\u7269\u7406\u88F8\u673A\u3001\u670D\u52A1\u5668\u6258\u7BA1\u3001\u673A\u67DC\u79DF\u7528\u5168\u7CFB\u5217\u4EA7\u54C1\u5747\u53EF\u4EE3\u7406\u3002"
        },
        {
          question: "\u4EE3\u7406\u5408\u4F5C\u53EF\u4F18\u60E0\u591A\u5C11\uFF1F",
          answer: "5-7\u6298\u4F18\u60E0\u3002\u6211\u4EEC\u5C06\u6839\u636E\u4EE3\u7406\u4F19\u4F34\u7684\u91C7\u8D2D\u91CF\u548C\u6E20\u9053\u80FD\u529B\u7ED9\u4E88\u4E0D\u540C\u6298\u6263\u3002"
        }
      ];
    });
    const supportList = [
      {
        title: "\u57F9\u8BAD\u652F\u6301",
        items: ["\u5168\u9762\u7684\u7EBF\u4E0A\u89C6\u9891\u57F9\u8BAD\u8D44\u6599", "\u9762\u5BF9\u9762\u9500\u552E/\u6280\u672F\u57F9\u8BAD\u8BFE\u7A0B", "\u9AD8\u7AEF\u5BA2\u6237\u5B9A\u5236\u5316\u57F9\u8BAD"]
      },
      {
        title: "\u5E02\u573A\u652F\u6301",
        items: ["\u5E02\u573A\u63A8\u5E7F\u6D3B\u52A8", "\u8054\u5408\u54C1\u724C\u5BA3\u4F20\u4E0E\u63A8\u5E7F", "\u5B98\u7F51\u5C55\u793A\u4E0E\u5BA3\u4F20"]
      },
      {
        title: "\u9500\u552E\u652F\u6301",
        items: ["\u91CD\u70B9\u4EA7\u54C1\u4F7F\u7528\u652F\u6301", "\u8425\u9500\u6848\u4F8B\u652F\u6301", "\u4E13\u9879\u9500\u552E\u6FC0\u52B1"]
      },
      {
        title: "\u6280\u672F\u652F\u6301",
        items: ["\u5F00\u53D1\u5DE5\u5177\u5305", "\u4EA7\u54C1API\u63A5\u53E3", "\u5B9A\u5236\u5316\u9879\u76EE\u6280\u672F\u652F\u6491"]
      }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_icon = __nuxt_component_1;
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
      _push(`<!--]--></div><div class="relative flex-[1.5] rounded-lg overflow-hidden max-h-[500px]"><img class="w-full h-full object-cover"${ssrRenderAttr("src", _imports_0)} alt="\u7A33\u5B9A\u6536\u76CA"><div class="absolute inset-0 flex flex-col justify-center items-center text-primary-500 text-center px-6"><h3 class="text-2xl font-bold mb-2">\u52A0\u5165\u6211\u4EEC\uFF0C\u8F7B\u677E\u8D62\u53D6\u7A33\u5B9A\u6536\u76CA</h3><p class="text-sm max-w-md">\u6211\u4EEC\u63D0\u4F9B\u5168\u65B9\u4F4D\u652F\u6301\uFF0C\u5206\u4EAB\u6210\u529F\u3001\u5B9E\u73B0\u68A6\u60F3\u3001\u5171\u8D62\u672A\u6765\uFF01</p></div></div></div></section><section class=""><h2 class="text-xl md:text-4xl font-semibold text-center mb-10 text-gray-800">\u4EE3\u7406\u652F\u6301</h2><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"><!--[-->`);
      ssrRenderList(supportList, (group, index) => {
        _push(`<div class="bg-white rounded-xl shadow-md p-6 flex flex-col gap-3 hover:shadow-lg transition"><h3 class="text-lg font-bold text-primary">${ssrInterpolate(group.title)}</h3><ul class="list-disc pl-4 text-sm text-gray-700 space-y-1"><!--[-->`);
        ssrRenderList(group.items, (item, i) => {
          _push(`<li>${ssrInterpolate(item)}</li>`);
        });
        _push(`<!--]--></ul></div>`);
      });
      _push(`<!--]--></div></section><section class="hidden md:block"><h2 class="text-xl md:text-4xl font-semibold text-center mb-10">\u52A0\u5165\u6761\u4EF6</h2><div class="relative h-[200px] md:h-[500px] flex justify-end"><img class="w-[100%] h-full absolute top-0 left-0"${ssrRenderAttr("src", _imports_1)} alt=""><div class="w-[100%] md:w-[50%] flex flex-col gap-5 md:gap-24 py-8 text-black"><h1 style="${ssrRenderStyle({ "background-image": "url('https://www.shiwaiyun.net/web/shiwais1/assets/img/agent/JoinConditions01.png')", "background-repeat": "no-repeat", "background-size": "100% 100%" })}" class="flex-1 object-cover flex items-center justify-center"> \u516C\u53F8\u89C4\u6A21 <br> \u516C\u53F8\u6210\u7ACB\u65F6\u95F4\u6EE11\u5E74\uFF0C\u6CE8\u518C\u8D44\u91D1100\u4E07\u5143\u53CA\u4EE5\u4E0A </h1><h1 style="${ssrRenderStyle({ "background-image": "url('https://www.shiwaiyun.net/web/shiwais1/assets/img/agent/JoinConditions02.png')", "background-repeat": "no-repeat", "background-size": "100% 100%" })}" class="flex-1 object-cover flex items-center justify-start px-6"> \u4EBA\u5458\u89C4\u6A21 <br> \u516C\u53F8\u4EBA\u54585\u4EBA\u4EE5\u4E0A\uFF0C\u81F3\u5C11\u62E5\u67091\u540D\u9500\u552E\u4EBA\u5458\u30011\u540D\u552E\u524D\u652F\u6491\u4EBA\u5458 </h1><h1 style="${ssrRenderStyle({ "background-image": "url('https://www.shiwaiyun.net/web/shiwais1/assets/img/agent/JoinConditions03.png')", "background-repeat": "no-repeat", "background-size": "100% 100%" })}" class="flex-1 object-cover flex items-center justify-center"> \u670D\u52A1\u80FD\u529B <br> \u62E5\u6709\u6210\u719F\u7684\u5BA2\u6237\u8FD0\u8425\u4F53\u7CFB\u548C\u552E\u540E\u670D\u52A1\u4F53\u7CFB </h1></div></div></section><section class="bg-white block md:hidden"><h2 class="text-xl md:text-4xl font-semibold text-center mb-10">\u52A0\u5165\u6761\u4EF6</h2><div class="grid grid-cols-1 md:grid-cols-3 gap-6"><div class="relative bg-gradient-to-br from-blue-100 to-blue-50 rounded-xl p-6 text-gray-800 shadow-md"><h3 class="text-lg font-bold mb-2">\u516C\u53F8\u89C4\u6A21</h3><p class="text-sm text-gray-700 leading-relaxed">\u516C\u53F8\u6210\u7ACB\u65F6\u95F4\u6EE1 1 \u5E74\uFF0C\u6CE8\u518C\u8D44\u91D1 100 \u4E07\u5143\u53CA\u4EE5\u4E0A\u3002</p></div><div class="relative bg-gradient-to-br from-purple-100 to-purple-50 rounded-xl p-6 text-gray-800 shadow-md"><h3 class="text-lg font-bold mb-2">\u4EBA\u5458\u89C4\u6A21</h3><p class="text-sm text-gray-700 leading-relaxed"> \u516C\u53F8\u4EBA\u5458 5 \u4EBA\u4EE5\u4E0A\uFF0C\u81F3\u5C11\u62E5\u6709 1 \u540D\u9500\u552E\u4EBA\u5458\u30011 \u540D\u552E\u524D\u652F\u6491\u4EBA\u5458\u3002 </p></div><div class="relative bg-gradient-to-br from-teal-100 to-teal-50 rounded-xl p-6 text-gray-800 shadow-md"><h3 class="text-lg font-bold mb-2">\u670D\u52A1\u80FD\u529B</h3><p class="text-sm text-gray-700 leading-relaxed">\u62E5\u6709\u6210\u719F\u7684\u5BA2\u6237\u8FD0\u8425\u4F53\u7CFB\u548C\u552E\u540E\u670D\u52A1\u4F53\u7CFB\u3002</p></div></div></section><section><h2 class="text-xl md:text-4xl font-semibold text-center mb-10">\u63A8\u5E7F\u6D41\u7A0B</h2><div class="grid grid-cols-2 md:grid-cols-4 gap-6 text-center"><!--[-->`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/partnerships/agent-template/template1-modules/MyContent.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=MyContent-DHjAnL7k.mjs.map
