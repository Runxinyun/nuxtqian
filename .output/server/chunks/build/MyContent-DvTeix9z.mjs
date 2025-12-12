import { a as useSysBaseConfig, D as ElButton } from './server.mjs';
import { defineComponent, ref, computed, withCtx, createTextVNode, toDisplayString, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrInterpolate, ssrRenderAttr, ssrRenderComponent } from 'vue/server-renderer';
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
  __name: "MyContent",
  __ssrInlineRender: true,
  setup(__props) {
    const sustainData = ref([
      {
        img: "https://www.shiwaiyun.net/web/shiwais1/assets/img/guarantee/group-1-1.png",
        title: "\u81EA\u52A9\u6587\u6863",
        text: "\u5168\u9762\u8D34\u5FC3\u7684\u4F7F\u7528\u6587\u6863 \u89E6\u624B\u53EF\u53CA\u7684\u4E91\u4EA7\u54C1\u4F7F\u7528\u6307\u5BFC\u670D\u52A1",
        btnText: "\u7ACB\u5373\u67E5\u770B"
      },
      {
        img: "	https://www.shiwaiyun.net/web/shiwais1/assets/img/guarantee/group-1-2.png",
        title: "\u6280\u672F\u5DE5\u5355",
        text: "7\xD724\u5C0F\u65F6\u670D\u52A1\u63D0\u4F9B\u4F7F\u7528\u6307\u5BFC\u3001\u6545\u969C\u6392\u67E5\u7B49\u6280\u672F\u652F\u6301",
        btnText: "\u7ACB\u5373\u63D0\u4EA4"
      },
      {
        img: "	https://www.shiwaiyun.net/web/shiwais1/assets/img/guarantee/group-1-3.png",
        title: "\u70ED\u7EBF\u7535\u8BDD",
        text: "\u4E3A\u60A8\u63D0\u4F9B\u4E13\u4E1A\u76841V1\u7CBE\u51C6\u3001\u9AD8\u6548\u7684\u552E\u540E\u670D\u52A1\u652F\u6301\u3002",
        btnText: ""
      },
      {
        img: "	https://www.shiwaiyun.net/web/shiwais1/assets/img/guarantee/group-1-4.png",
        title: "\u5728\u7EBF\u5BA2\u670D",
        text: "\u5DE5\u4F5C\u65E5 09\uFF1A00-18\uFF1A00\u8D44\u6DF1\u987E\u95EE\u4E3A\u60A8\u5B9A\u5236\u6700\u4F73\u89E3\u51B3\u65B9\u6848",
        btnText: "\u7ACB\u5373\u54A8\u8BE2"
      }
    ]);
    const steps = computed(() => {
      return [
        {
          title: "\u586B\u5199\u5907\u6848\u4FE1\u606F",
          img: "https://www.shiwaiyun.net/web/shiwais1/assets/img/guarantee/ApplyFiling.png"
        },
        {
          title: `${useSysBaseConfig("RUNXIN_SYS_NAME")}\u5BA1\u6838`,
          img: "https://www.shiwaiyun.net/web/shiwais1/assets/img/guarantee/FilingReview.png"
        },
        {
          title: "\u7701\u7BA1\u5C40\u5BA1\u6838",
          img: "https://www.shiwaiyun.net/web/shiwais1/assets/img/guarantee/FilingReview.png"
        },
        {
          title: "\u5907\u6848\u6210\u529F",
          img: "https://www.shiwaiyun.net/web/shiwais1/assets/img/guarantee/FilingSuccessfully.png"
        }
      ];
    });
    const steps2 = computed(() => {
      return [
        {
          title: "\u63D0\u4EA4\u5DE5\u5355",
          img: "https://www.shiwaiyun.net/web/shiwais1/assets/img/guarantee/ApplyFiling.png"
        },
        {
          title: "\u4EBA\u5DE5\u5BA1\u6838\u786E\u8BA4",
          img: "https://www.shiwaiyun.net/web/shiwais1/assets/img/guarantee/FilingReview.png"
        },
        {
          title: "\u751F\u6210\u9000\u8BA2\u8BA2\u5355",
          img: "https://www.shiwaiyun.net/web/shiwais1/assets/img/guarantee/FilingReview.png"
        },
        {
          title: "\u6536\u5230\u9000\u6B3E",
          img: "https://www.shiwaiyun.net/web/shiwais1/assets/img/guarantee/FilingSuccessfully.png"
        }
      ];
    });
    const steps3 = computed(() => {
      return [
        {
          title: "\u610F\u89C1\u5EFA\u8BAE",
          text: `\u60A8\u5728\u4F7F\u7528${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u7684\u4EA7\u54C1\u548C\u670D\u52A1\u65F6\uFF0C\u5982\u679C\u5BF9\u6211\u4EEC\u7684\u552E\u524D\u552E\u540E\u670D\u52A1\u3001\u4EA7\u54C1\u529F\u80FD\u64CD\u4F5C\u3001\u7CFB\u7EDF\u7A33\u5B9A\u6027\u7B49\u6709\u4EFB\u4F55\u5EFA\u8BAE\u6216\u4E0D\u6EE1\uFF0C\u8BF7\u968F\u65F6\u53CD\u9988\u7ED9\u6211\u4EEC\uFF0C\u6211\u4EEC\u5C06\u52AA\u529B\u4E3A\u60A8\u5E26\u6765\u66F4\u597D\u7684\u4F7F\u7528\u4F53\u9A8C\u3002`,
          btnText: "\u6211\u8981\u5EFA\u8BAE",
          img: "https://www.shiwaiyun.net/web/shiwais1/assets/img/guarantee/ApplyFiling.png"
        },
        {
          title: "\u670D\u52A1\u6295\u8BC9",
          text: `${useSysBaseConfig(
            "RUNXIN_SYS_NAME"
          )}\u6B22\u8FCE\u60A8\u5BF9\u6211\u4EEC\u7684\u4EA7\u54C1\u4E0E\u670D\u52A1\u8FDB\u884C\u76D1\u7763\uFF0C\u5982\u679C\u60A8\u53D1\u73B0\u4E16\u5916\u4E91\u8BA1\u7B97\u5458\u5DE5\u5B58\u5728\u4EFB\u4F55\u4E0D\u5408\u7406\u3001\u4E0D\u6B63\u5F53\u884C\u4E3A\uFF0C\u8BF7\u544A\u77E5\u6211\u4EEC\uFF0C\u6211\u4EEC\u5C06\u53CA\u65F6\u6838\u5B9E\u5E76\u5904\u7406\uFF0C\u786E\u4FDD\u516C\u5F00\u900F\u660E\u3001\u516C\u5E73\u516C\u6B63\u3002`,
          btnText: "\u6211\u8981\u6295\u8BC9",
          img: "https://www.shiwaiyun.net/web/shiwais1/assets/img/guarantee/ServiceComplaints.png"
        }
      ];
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_button = ElButton;
      _push(`<div${ssrRenderAttrs(_attrs)}><section class="text-center flex flex-col gap-3 mb-16 md:mb-36"><h1 class="text-3xl md:text-4xl font-bold">\u591A\u6E20\u9053\u4E0D\u95F4\u65AD\u670D\u52A1\u652F\u6491</h1><p class="text-base md:text-lg text-gray-600">\u6211\u4EEC\u81F4\u529B\u4E8E\u4E3A\u5BA2\u6237\u63D0\u4F9B\u7A33\u5B9A\u3001\u9AD8\u6548\u3001\u5B89\u5168\u7684\u4E91\u670D\u52A1\u4FDD\u969C\u4F53\u7CFB</p><div class="mt-4"><div class="sustain-box1 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6"><!--[-->`);
      ssrRenderList(sustainData.value, (item, index) => {
        _push(`<div class="flex flex-col items-center p-5 rounded-lg gap-3 bg-white shadow-[0_2px_5px_-1px_rgba(50,50,93,0.25),0_1px_3px_-1px_rgba(0,0,0,0.3)]"><div class="flex justify-center items-center"><p class="text-[23px]">${ssrInterpolate(item.title)}</p><img class="w-[80px] h-[80px] object-cover"${ssrRenderAttr("src", item.img)} alt=""></div><p class="text-sm">${ssrInterpolate(item.text)}</p>`);
        if (item.btnText) {
          _push(ssrRenderComponent(_component_el_button, {
            class: "max-w-[200px]",
            type: "primary",
            round: ""
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(item.btnText)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(item.btnText), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      });
      _push(`<!--]--></div></div></section><section class="text-center flex flex-col gap-6 mb-16 md:mb-36"><h1 class="text-3xl md:text-4xl font-bold">\u514D\u8D39\u5907\u6848</h1><p class="text-base md:text-lg text-gray-600"> \u5728\u4E2D\u534E\u4EBA\u6C11\u5171\u548C\u56FD\u5883\u5185\u63D0\u4F9B\u4E92\u8054\u7F51\u4FE1\u606F\u670D\u52A1\uFF0C\u5E94\u5F53\u4F9D\u6CD5\u5C65\u884C\u5907\u6848\u624B\u7EED\uFF0C${ssrInterpolate(("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME"))}\u53EF\u4E3A\u60A8\u514D\u8D39\u63D0\u4F9B\u5907\u6848\u670D\u52A1\u3002 </p><div class="grid grid-cols-2 md:grid-cols-4 gap-6 text-center"><!--[-->`);
      ssrRenderList(unref(steps), (step, index) => {
        _push(`<div class="flex flex-col items-center space-y-4"><img${ssrRenderAttr("src", step.img)} alt=""><h3 class="font-semibold text-base flex items-center justify-center gap-2"><span class="rounded-full w-6 h-6 border border-black">${ssrInterpolate(index + 1)}</span>${ssrInterpolate(step.title)}</h3></div>`);
      });
      _push(`<!--]--></div></section><section class="text-center flex flex-col gap-6 mb-16 md:mb-36"><h1 class="text-3xl md:text-4xl font-bold">\u65E0\u5FE7\u9000\u6B3E</h1><p class="text-base md:text-lg text-gray-600"> \u5982\u679C\u60A8\u8D2D\u4E70${ssrInterpolate(("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME"))}\u4EA7\u54C1\u540E\u6709\u4EFB\u4F55\u9000\u8BA2\u9700\u6C42\uFF0C\u60A8\u53EF\u4EE5\u968F\u65F6\u5728\u5B98\u7F51\u4EA7\u54C1\u4E2D\u5FC3\u63D0\u4EA4\u5DE5\u5355\u53D1\u8D77\u9000\u8BA2\u7533\u8BF7\u3002 </p><div class="grid grid-cols-2 md:grid-cols-4 gap-6 text-center"><!--[-->`);
      ssrRenderList(unref(steps2), (step, index) => {
        _push(`<div class="flex flex-col items-center space-y-4"><img${ssrRenderAttr("src", step.img)} alt=""><h3 class="font-semibold text-base flex items-center justify-center gap-2"><span class="rounded-full w-6 h-6 border border-black">${ssrInterpolate(index + 1)}</span>${ssrInterpolate(step.title)}</h3></div>`);
      });
      _push(`<!--]--></div></section><section class="text-center flex flex-col gap-6"><h1 class="text-3xl md:text-4xl font-bold">\u671F\u5F85\u60A8\u7684\u58F0\u97F3</h1><div class="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-40"><!--[-->`);
      ssrRenderList(unref(steps3), (item, index) => {
        _push(`<div class="relative flex flex-col justify-start items-start p-6 rounded-lg gap-3 bg-white shadow-[0_2px_5px_-1px_rgba(50,50,93,0.25),0_1px_3px_-1px_rgba(0,0,0,0.3)]"><h1 class="text-2xl">${ssrInterpolate(item.title)}</h1><p class="text-left text-sm">${ssrInterpolate(item.text)}</p>`);
        _push(ssrRenderComponent(_component_el_button, {
          round: "",
          class: "max-w-[200px]",
          type: "primary"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(item.btnText)}`);
            } else {
              return [
                createTextVNode(toDisplayString(item.btnText), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`<img class="absolute bottom-[2px] right-[5px] w-[80px] h-[80px]"${ssrRenderAttr("src", item.img)} alt=""></div>`);
      });
      _push(`<!--]--></div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/services/support-template/template1-modules/MyContent.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=MyContent-DvTeix9z.mjs.map
