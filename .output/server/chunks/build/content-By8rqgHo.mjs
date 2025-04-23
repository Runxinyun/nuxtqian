import __nuxt_component_1 from './index-DWIXlG0p.mjs';
import { E as ElCarousel, a as ElCarouselItem } from './el-carousel-item-DQoONJrl.mjs';
import { _ as _export_sfc, aP as useSysBaseConfig } from './server.mjs';
import { useSSRContext, defineComponent, mergeProps, unref, withCtx, createVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, ref } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrRenderComponent, ssrInterpolate, ssrRenderClass, ssrRenderAttr } from 'vue/server-renderer';
import { u as useDevice } from './useDevice-B8_3wjUn.mjs';
import '@iconify/utils/lib/css/icon';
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
import './index-BHfNRVO3.mjs';
import './plugin-vue_export-helper-BqDg8bah.mjs';
import './index-R3fc4bA5.mjs';
import './vnode-DLeWvgzf.mjs';
import './event-BZTOGHfp.mjs';
import './debounce-C3sYCFTN.mjs';

const _sfc_main$1 = {
  __name: "swiper",
  __ssrInlineRender: true,
  setup(__props) {
    const part4Data = [
      {
        t: "part4_item1_title",
        img: "https://www.shiwaiyun.net/web/shiwais1/assets/img/index/jinrong.jpg",
        text: "part4_item1_text"
      },
      {
        t: "part4_item2_title",
        img: "https://www.shiwaiyun.net/web/shiwais1/assets/img/index/ds.jpg",
        text: "part4_item2_text"
      },
      {
        t: "part4_item3_title",
        img: "https://tse3-mm.cn.bing.net/th/id/OIP-C.u61P7qFOxbHGt18Alpl7rwHaEP?w=288&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7",
        text: "part4_item3_text"
      },
      {
        t: "part4_item4_title",
        img: "https://www.shiwaiyun.net/web/shiwais1/assets/img/index/game.jpg",
        text: "part4_item4_text"
      },
      {
        t: "part4_item5_title",
        img: "https://www.shiwaiyun.net/web/shiwais1/assets/img/index/web.jpg",
        text: "part4_item5_text"
      }
    ];
    const activeIndex = ref(0);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_icon = __nuxt_component_1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "relative bg-gray-100 overflow-hidden" }, _attrs))} data-v-47a352db><div class="relative mt-7 w-full" data-v-47a352db><div class="relative h-[400px] md:h-[600px] perspective-1000 overflow-hidden rounded-lg" data-v-47a352db><img${ssrRenderAttr("src", part4Data[activeIndex.value].img)} class="${ssrRenderClass([{ "translate-x-0 rotate-0 scale-100 opacity-100": true }, "absolute inset-0 w-full h-full object-fill rounded-lg transition-all duration-1000 ease-in-out"])}"${ssrRenderAttr("alt", _ctx.$t(part4Data[activeIndex.value].t))} data-v-47a352db><div class="absolute inset-0 bg-black bg-opacity-40 rounded-lg z-10" data-v-47a352db></div><div class="absolute inset-0 flex flex-col justify-between p-6 md:p-8 text-white z-20" data-v-47a352db><div class="flex flex-wrap justify-center gap-3 md:gap-4" data-v-47a352db><!--[-->`);
      ssrRenderList(part4Data, (item, index) => {
        _push(`<button class="${ssrRenderClass([{
          "from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-md hover:scale-105 hover:shadow-lg": true,
          "ring-2 ring-yellow-400 scale-105": activeIndex.value === index,
          "from-blue-500 to-indigo-500": activeIndex.value !== index
        }, "relative px-4 py-2 text-white font-semibold text-xs md:text-sm rounded-lg bg-gradient-to-r transition-all duration-300"])}" data-v-47a352db><span class="relative z-10 flex items-center" data-v-47a352db>`);
        _push(ssrRenderComponent(_component_icon, {
          name: "mdi:star-four-points",
          class: "w-4 h-4 mr-1 md:mr-2 text-yellow-400"
        }, null, _parent));
        _push(` ${ssrInterpolate(_ctx.$t(item.t))}</span><div class="absolute inset-0 bg-gradient-to-br from-transparent to-blue-900 opacity-0 hover:opacity-50 transition-opacity duration-300 rounded-lg" data-v-47a352db></div></button>`);
      });
      _push(`<!--]--></div><div class="flex flex-col items-center gap-4 md:gap-6" data-v-47a352db><div class="relative" data-v-47a352db><h2 class="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent" data-v-47a352db>${ssrInterpolate(_ctx.$t(part4Data[activeIndex.value].t))}</h2><div class="h-1 w-32 md:w-48 mx-auto mt-2 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full" data-v-47a352db></div></div><div class="text-center text-sm md:text-base font-medium max-w-2xl" data-v-47a352db><p class="flex items-center justify-center gap-2" data-v-47a352db>`);
      _push(ssrRenderComponent(_component_icon, {
        name: "mdi:cloud",
        class: "w-5 h-5 text-blue-300"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t(part4Data[activeIndex.value].text))}</p></div></div><div class="flex justify-center gap-3 md:gap-4" data-v-47a352db><button class="px-4 py-2 text-white font-semibold text-xs md:text-sm rounded-lg bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 shadow-md transform transition-all duration-300 hover:scale-105 hover:shadow-lg" data-v-47a352db>`);
      _push(ssrRenderComponent(_component_icon, {
        name: "mdi:chat-outline",
        class: "w-4 h-4 mr-1 md:mr-2 text-white"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("homePage.online_consultation"))}</button><button class="px-4 py-2 text-white font-semibold text-xs md:text-sm rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-md transform transition-all duration-300 hover:scale-105 hover:shadow-lg" data-v-47a352db>`);
      _push(ssrRenderComponent(_component_icon, {
        name: "mdi:information-outline",
        class: "w-4 h-4 mr-1 md:mr-2 text-white"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t(part4Data[activeIndex.value].t))}${ssrInterpolate(_ctx.$t("homePage.details"))}</button></div></div></div></div></div>`);
    };
  }
};
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/swiper.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const MySwiper = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-47a352db"]]);
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "content",
  __ssrInlineRender: true,
  setup(__props) {
    useDevice();
    const part1Data = [
      {
        icon: "mdi:tag-heart",
        // 甄选优品，云上特惠
        title: "part1_item1_title"
      },
      {
        icon: "mdi:gift",
        // 注册尊享好礼
        title: "part1_item2_title"
      },
      {
        icon: "mdi:percent",
        // 2024年开年巨惠
        title: "part1_item3_title"
      },
      {
        icon: "mdi:headset",
        // 专业在线客服
        title: "part1_item4_title"
      }
    ];
    const serverCardsData = [
      {
        title: "part2_card1_title",
        descriptions: ["part2_card1_desc1", "part2_card1_desc2", "part2_card1_desc3"],
        highlight: "part2_card1_highlight"
      },
      {
        title: "part2_card2_title",
        descriptions: ["part2_card2_desc1", "part2_card2_desc2", "part2_card2_desc3"],
        highlight: "part2_card2_highlight"
      },
      {
        title: "part2_card3_title",
        descriptions: ["part2_card3_desc1", "part2_card3_desc2", "part2_card3_desc3"],
        highlight: "part2_card3_highlight"
      }
    ];
    const cloudMarketData = [
      {
        icon: "mdi:trademark",
        // 商标注册
        title: "part3_item1_title",
        description: "part3_item1_desc1\npart3_item1_desc2"
      },
      {
        icon: "mdi:server",
        // 服务器运维
        title: "part3_item2_title",
        description: "part3_item2_desc1\npart3_item2_desc2"
      },
      {
        icon: "mdi:database",
        // 数据处理
        title: "part3_item3_title",
        description: "part3_item3_desc1"
      },
      {
        icon: "mdi:web",
        // 企业官网搭建
        title: "part3_item4_title",
        description: "part3_item4_desc1\npart3_item4_desc2\npart3_item4_desc3"
      },
      {
        icon: "mdi:certificate",
        // 企业资质办理
        title: "part3_item5_title",
        description: "part3_item5_desc1\npart3_item5_desc2"
      },
      {
        icon: "mdi:phone",
        // 400电话办理
        title: "part3_item6_title",
        description: "part3_item6_desc1\npart3_item6_desc2"
      }
    ];
    const part4Data = [
      {
        t: "part4_item1_title",
        img: "https://www.shiwaiyun.net/web/shiwais1/assets/img/index/jinrong.jpg",
        text: "part4_item1_text"
      },
      {
        t: "part4_item2_title",
        img: "https://www.shiwaiyun.net/web/shiwais1/assets/img/index/ds.jpg",
        text: "part4_item2_text"
      },
      {
        t: "part4_item3_title",
        img: "https://tse3-mm.cn.bing.net/th/id/OIP-C.u61P7qFOxbHGt18Alpl7rwHaEP?w=288&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7",
        text: "part4_item3_text"
      },
      {
        t: "part4_item4_title",
        img: "https://www.shiwaiyun.net/web/shiwais1/assets/img/index/game.jpg",
        text: "part4_item4_text"
      },
      {
        t: "part4_item5_title",
        img: "https://www.shiwaiyun.net/web/shiwais1/assets/img/index/web.jpg",
        text: "part4_item5_text"
      }
    ];
    const infraData = [
      {
        icon: "mdi:shield-check",
        // ISO 27001信息安全管理体系认证
        title: "part5_item1_title"
      },
      {
        icon: "mdi:certificate",
        // 可信云服务认证
        title: "part5_item2_title"
      },
      {
        icon: "mdi:lock",
        // 网络安全等级保护
        title: "part5_item3_title"
      },
      {
        icon: "mdi:star",
        // CSA STAR认证
        title: "part5_item4_title"
      },
      {
        icon: "mdi:file-document",
        // SOC 2 Type II Report
        title: "part5_item5_title"
      },
      {
        icon: "mdi:credit-card",
        // PCIDSS
        title: "part5_item6_title"
      }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_icon = __nuxt_component_1;
      const _component_el_carousel = ElCarousel;
      const _component_el_carousel_item = ElCarouselItem;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "bg-gray-100 px-4 md:px-16 py-6 flex flex-col gap-y-8" }, _attrs))} data-v-f6dd589a><div class="grid grid-cols-2 md:grid-cols-4 gap-4" data-v-f6dd589a><!--[-->`);
      ssrRenderList(part1Data, (item) => {
        _push(`<div class="item bg-white p-2 md:p-4 rounded-lg flex items-center gap-2 hover:bg-gray-200 hover:scale-105 hover:shadow-md transition duration-300 cursor-pointer" data-v-f6dd589a>`);
        _push(ssrRenderComponent(_component_icon, {
          name: item.icon,
          class: "text-5xl text-blue-500 hover:text-blue-600 transition-colors"
        }, null, _parent));
        _push(`<span class="text-[14px] md:text-[16px] text-gray-800" data-v-f6dd589a>${ssrInterpolate(_ctx.$t(item.title))}</span></div>`);
      });
      _push(`<!--]--></div><div data-v-f6dd589a><h1 class="text-center text-[20px] md:text-2xl font-bold text-gray-800 flex flex-col gap-3" data-v-f6dd589a><div data-v-f6dd589a><span class="text-blue-600" data-v-f6dd589a>${ssrInterpolate(("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME"))}</span> ${ssrInterpolate(_ctx.$t("part2_title"))}</div><span class="text-[14px]" data-v-f6dd589a>${ssrInterpolate(_ctx.$t("part2_subtitle"))}</span></h1><div class="mt-7 grid grid-cols-1 md:grid-cols-3 gap-6" data-v-f6dd589a><!--[-->`);
      ssrRenderList(serverCardsData, (card, index) => {
        _push(`<div class="${ssrRenderClass([[
          { "from-blue-500 to-indigo-600 border-blue-300 ring-2 ring-blue-400/50 hover:ring-blue-300": index === 0 },
          {
            "from-purple-500 to-indigo-600 border-purple-300 ring-2 ring-purple-400/50 hover:ring-purple-300": index === 1
          },
          { "from-teal-500 to-cyan-600 border-teal-300 ring-2 ring-teal-400/50 hover:ring-teal-300": index === 2 }
        ], "bg-gradient-to-br p-6 rounded-lg border shadow-xl text-white animate-fade-in relative overflow-hidden hover:scale-105 hover:shadow-2xl transition duration-300 cursor-pointer"])}" data-v-f6dd589a>`);
        _push(ssrRenderComponent(_component_icon, {
          name: "mdi:circle",
          class: ["absolute top-2 left-2 text-opacity-75", [
            { "text-blue-300": index === 0 },
            { "text-purple-300": index === 1 },
            { "text-teal-300": index === 2 }
          ]]
        }, null, _parent));
        _push(`<h3 class="text-xl font-semibold mb-2 animate-pulse relative z-10" data-v-f6dd589a>${ssrInterpolate(_ctx.$t(card.title))}</h3><div class="space-y-2" data-v-f6dd589a><!--[-->`);
        ssrRenderList(card.descriptions, (desc, descIndex) => {
          _push(`<p class="text-sm mb-1 flex items-center gap-2" data-v-f6dd589a><span class="${ssrRenderClass([[
            { "bg-blue-200": index === 0 },
            { "bg-purple-200": index === 1 },
            { "bg-teal-200": index === 2 }
          ], "w-2 h-2 rounded-full"])}" data-v-f6dd589a></span> ${ssrInterpolate(_ctx.$t(desc))}</p>`);
        });
        _push(`<!--]--><p class="text-xs font-medium flex items-center gap-2 hover:text-opacity-80 transition" data-v-f6dd589a><span class="${ssrRenderClass([[
          { "bg-blue-100": index === 0 },
          { "bg-purple-100": index === 1 },
          { "bg-teal-100": index === 2 }
        ], "w-2 h-2 rounded-full"])}" data-v-f6dd589a></span> ${ssrInterpolate(_ctx.$t("highlight"))}: ${ssrInterpolate(_ctx.$t(card.highlight))}</p></div><div class="${ssrRenderClass([[{ "bg-blue-400": index === 0 }, { "bg-purple-400": index === 1 }, { "bg-teal-400": index === 2 }], "absolute -bottom-2 -right-2 w-20 h-20 bg-opacity-20 rounded-full blur-xl animate-pulse-slow"])}" data-v-f6dd589a></div></div>`);
      });
      _push(`<!--]--></div></div><div class="bg-gray-100 px-4 md:px-16 py-6" data-v-f6dd589a><h1 class="text-center text-[20px] md:text-2xl font-bold text-gray-800 flex flex-col gap-3" data-v-f6dd589a><div data-v-f6dd589a><span class="text-blue-600" data-v-f6dd589a>${ssrInterpolate(_ctx.$t("part3_title_highlight"))}</span> ${ssrInterpolate(_ctx.$t("part3_title"))}</div><span class="text-[14px]" data-v-f6dd589a>${ssrInterpolate(_ctx.$t("part3_subtitle"))}</span></h1><div class="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-v-f6dd589a><!--[-->`);
      ssrRenderList(cloudMarketData, (item, index) => {
        _push(`<div class="bg-white p-6 rounded-lg border shadow-md text-gray-800 animate-fade-in relative overflow-hidden hover:scale-105 hover:shadow-xl transition duration-300 cursor-pointer ring-2 ring-gray-200 hover:ring-gray-300" data-v-f6dd589a>`);
        _push(ssrRenderComponent(_component_icon, {
          name: item.icon,
          class: ["text-4xl mb-2", [
            { "text-blue-500": index % 3 === 0 },
            { "text-purple-500": index % 3 === 1 },
            { "text-teal-500": index % 3 === 2 }
          ]]
        }, null, _parent));
        _push(`<h3 class="text-lg font-semibold mb-2 animate-pulse" data-v-f6dd589a>${ssrInterpolate(_ctx.$t(item.title))}</h3><p class="text-sm mb-4 flex flex-col gap-1" data-v-f6dd589a><!--[-->`);
        ssrRenderList(item.description.split("\n"), (line, lineIndex) => {
          _push(`<span class="flex items-center gap-2" data-v-f6dd589a><span class="${ssrRenderClass([[
            { "bg-blue-200": index % 3 === 0 },
            { "bg-purple-200": index % 3 === 1 },
            { "bg-teal-200": index % 3 === 2 }
          ], "w-2 h-2 rounded-full"])}" data-v-f6dd589a></span> ${ssrInterpolate(_ctx.$t(line.trim()) || line.trim())}</span>`);
        });
        _push(`<!--]--></p><button class="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-2 rounded-lg hover:scale-105 transition duration-300" data-v-f6dd589a>${ssrInterpolate(_ctx.$t("online_consultation"))}</button><div class="absolute -bottom-2 -right-2 w-16 h-16 bg-gray-100/50 rounded-full blur-md animate-pulse-slow" data-v-f6dd589a></div></div>`);
      });
      _push(`<!--]--></div></div><div class="bg-gray-100 px-4 md:px-16 py-6" data-v-f6dd589a><h1 class="text-center text-[20px] md:text-2xl font-bold text-gray-800 flex flex-col gap-3" data-v-f6dd589a><div data-v-f6dd589a>${ssrInterpolate(_ctx.$t("part4_title"))}<span class="text-blue-600" data-v-f6dd589a>${ssrInterpolate(_ctx.$t("part4_title_highlight"))}</span></div><span class="text-[14px]" data-v-f6dd589a>${ssrInterpolate(_ctx.$t("homePage.business_solutions"))}</span></h1><div class="mt-7" data-v-f6dd589a>`);
      _push(ssrRenderComponent(MySwiper, { class: "!hidden md:!block" }, null, _parent));
      _push(ssrRenderComponent(_component_el_carousel, {
        class: "!block md:!hidden",
        interval: 5e3,
        height: "380px",
        "motion-blur": ""
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<!--[-->`);
            ssrRenderList(part4Data, (item, index) => {
              _push2(ssrRenderComponent(_component_el_carousel_item, {
                style: { "width": "100vw" },
                key: index
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<div class="flex flex-col items-center justify-center gap-4 relative z-[999]" data-v-f6dd589a${_scopeId2}><h1 class="absolute top-[110px] md:top-[280px] left-[20px] z-[99] text-white font-bold text-[17px]" data-v-f6dd589a${_scopeId2}>${ssrInterpolate(_ctx.$t(item.t))}</h1><img class="!w-[100vw] relative z-[-1]"${ssrRenderAttr("src", item.img)} data-v-f6dd589a${_scopeId2}><p class="!text-left w-[100vw] relative z[999] bg-gray-100 leading-8 tracking-wide !text-wrap" data-v-f6dd589a${_scopeId2}>${ssrInterpolate(_ctx.$t(item.text) || item.text)}</p></div>`);
                  } else {
                    return [
                      createVNode("div", { class: "flex flex-col items-center justify-center gap-4 relative z-[999]" }, [
                        createVNode("h1", { class: "absolute top-[110px] md:top-[280px] left-[20px] z-[99] text-white font-bold text-[17px]" }, toDisplayString(_ctx.$t(item.t)), 1),
                        createVNode("img", {
                          class: "!w-[100vw] relative z-[-1]",
                          src: item.img
                        }, null, 8, ["src"]),
                        createVNode("p", { class: "!text-left w-[100vw] relative z[999] bg-gray-100 leading-8 tracking-wide !text-wrap" }, toDisplayString(_ctx.$t(item.text) || item.text), 1)
                      ])
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            });
            _push2(`<!--]-->`);
          } else {
            return [
              (openBlock(), createBlock(Fragment, null, renderList(part4Data, (item, index) => {
                return createVNode(_component_el_carousel_item, {
                  style: { "width": "100vw" },
                  key: index
                }, {
                  default: withCtx(() => [
                    createVNode("div", { class: "flex flex-col items-center justify-center gap-4 relative z-[999]" }, [
                      createVNode("h1", { class: "absolute top-[110px] md:top-[280px] left-[20px] z-[99] text-white font-bold text-[17px]" }, toDisplayString(_ctx.$t(item.t)), 1),
                      createVNode("img", {
                        class: "!w-[100vw] relative z-[-1]",
                        src: item.img
                      }, null, 8, ["src"]),
                      createVNode("p", { class: "!text-left w-[100vw] relative z[999] bg-gray-100 leading-8 tracking-wide !text-wrap" }, toDisplayString(_ctx.$t(item.text) || item.text), 1)
                    ])
                  ]),
                  _: 2
                }, 1024);
              }), 64))
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div class="bg-gray-100 px-4 md:px-16 py-6" data-v-f6dd589a><h1 class="text-center text-[20px] md:text-2xl font-bold text-gray-800 flex flex-col gap-3" data-v-f6dd589a><div data-v-f6dd589a><span class="text-blue-600" data-v-f6dd589a>${ssrInterpolate(_ctx.$t("part5_title_highlight"))}</span>${ssrInterpolate(_ctx.$t("part5_title"))}</div><span class="text-[14px]" data-v-f6dd589a>${ssrInterpolate(_ctx.$t("part5_subtitle"))}</span></h1><div class="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-v-f6dd589a><!--[-->`);
      ssrRenderList(infraData, (item, index) => {
        _push(`<div class="bg-white p-6 rounded-lg border shadow-md text-gray-800 animate-fade-in relative overflow-hidden hover:scale-105 hover:shadow-xl transition duration-500 cursor-pointer ring-2 ring-gray-300 hover:ring-gray-400" data-v-f6dd589a>`);
        _push(ssrRenderComponent(_component_icon, {
          name: item.icon,
          class: ["text-4xl mb-2", [
            { "text-gray-500": index % 3 === 0 },
            { "text-gray-600": index % 3 === 1 },
            { "text-gray-700": index % 3 === 2 }
          ]]
        }, null, _parent));
        _push(`<h3 class="text-lg font-semibold mb-2" data-v-f6dd589a>${ssrInterpolate(_ctx.$t(item.title))}</h3><div class="absolute -bottom-2 -right-2 w-12 h-12 bg-gray-200/30 rounded-full blur-sm" data-v-f6dd589a></div></div>`);
      });
      _push(`<!--]--></div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index/template/template1-module/content.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const MyContent = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-f6dd589a"]]);

export { MyContent as default };
//# sourceMappingURL=content-By8rqgHo.mjs.map
