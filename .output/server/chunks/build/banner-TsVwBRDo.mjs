import { b as buildAssetsURL } from '../routes/renderer.mjs';
import { E as ElCarousel, a as ElCarouselItem } from './el-carousel-item-Bkagq8QD.mjs';
import { _ as __nuxt_component_1 } from './nuxt-link-BhX21Mxf.mjs';
import { y as _export_sfc, x as useLocalePath, D as ElButton } from './server.mjs';
import { useSSRContext, defineComponent, computed, ref, mergeProps, withCtx, createVNode, resolveDynamicComponent, createTextVNode, toDisplayString, unref, openBlock, createBlock, Fragment, renderList } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderAttr, ssrRenderVNode, ssrInterpolate } from 'vue/server-renderer';
import { u as useDevice } from './useDevice-CR9zaP3I.mjs';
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
import './index-CnYZkdz_.mjs';
import './vnode-ASOoNfKD.mjs';
import './event-BZTOGHfp.mjs';
import './throttle-rmw_V3BF.mjs';
import './debounce-BfhlLB9G.mjs';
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

const _imports_0 = "" + buildAssetsURL("bannerx.fCPpng-e.jpeg");
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "banner",
  __ssrInlineRender: true,
  setup(__props) {
    const { isMobile } = useDevice();
    const localePath = useLocalePath();
    const imgs = computed(() => {
      if (isMobile) {
        return [
          {
            img: "https://www.shiwaiyun.net/upload/4e7a7a7e7803df9276ec9bc2135549601726825207.jpeg",
            h1: "carousel_1_h1",
            h2: "carousel_1_h2",
            h3: "carousel_1_h3"
          },
          {
            img: "https://www.shiwaiyun.net/upload/4e7a7a7e7803df9276ec9bc2135549601726825207.jpeg",
            h1: "carousel_2_h1",
            h2: "carousel_2_h2",
            h3: "carousel_2_h3"
          },
          {
            img: "https://www.shiwaiyun.net/upload/4e7a7a7e7803df9276ec9bc2135549601726825207.jpeg",
            h1: "carousel_1_h1",
            h2: "carousel_1_h2",
            h3: "carousel_1_h3"
          }
        ];
      } else {
        return [
          {
            img: "https://www.shiwaiyun.net/upload/a6acd57dda8ad2f395d5599f9fa3c18f1726824909.jpeg",
            h1: "carousel_1_h1",
            h2: "carousel_1_h2",
            h3: "carousel_1_h3"
          },
          {
            img: "https://www.shiwaiyun.net/upload/a6acd57dda8ad2f395d5599f9fa3c18f1726824909.jpeg",
            h1: "carousel_2_h1",
            h2: "carousel_2_h2",
            h3: "carousel_2_h3"
          },
          {
            img: "https://www.shiwaiyun.net/upload/a6acd57dda8ad2f395d5599f9fa3c18f1726824909.jpeg",
            h1: "carousel_1_h1",
            h2: "carousel_1_h2",
            h3: "carousel_1_h3"
          }
        ];
      }
    });
    const activeIndex = ref(0);
    const onCarouselChange = (index) => {
      activeIndex.value = index;
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_carousel = ElCarousel;
      const _component_el_carousel_item = ElCarouselItem;
      const _component_NuxtLink = __nuxt_component_1;
      const _component_ElButton = ElButton;
      _push(`<section${ssrRenderAttrs(mergeProps({ "aria-label": "\u9996\u9875\u4E3B\u6A2A\u5E45\u8F6E\u64AD" }, _attrs))} data-v-74d46b5f>`);
      _push(ssrRenderComponent(_component_el_carousel, {
        interval: 5e4,
        "indicator-position": "",
        height: "71vh",
        onChange: onCarouselChange,
        style: { "width": "100%" }
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<!--[-->`);
            ssrRenderList(imgs.value, (item, index) => {
              _push2(ssrRenderComponent(_component_el_carousel_item, { key: index }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<div class="w-full h-full relative" data-v-74d46b5f${_scopeId2}><img${ssrRenderAttr("src", _imports_0)}${ssrRenderAttr("alt", `${_ctx.$t(item.h1)} - ${_ctx.$t(item.h2)}`)} class="w-full h-full object-cover" decoding="async"${ssrRenderAttr("loading", index === 0 ? "eager" : "lazy")}${ssrRenderAttr("fetchpriority", index === 0 ? "high" : "auto")} data-v-74d46b5f${_scopeId2}><div class="justify-center items-center min-w-[280px] flex flex-col gap-y-3 xl:gap-y-6 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 xl:left-[100px] xl:translate-x-0 xl:pl-8" data-v-74d46b5f${_scopeId2}>`);
                    ssrRenderVNode(_push3, createVNode(resolveDynamicComponent(index === 0 ? "h1" : "h2"), { class: "xl:text-5xl text-4xl font-bold text-center leading-14 transition-all duration-500" }, {
                      default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`${ssrInterpolate(_ctx.$t(item.h1))}`);
                        } else {
                          return [
                            createTextVNode(toDisplayString(_ctx.$t(item.h1)), 1)
                          ];
                        }
                      }),
                      _: 2
                    }), _parent3, _scopeId2);
                    ssrRenderVNode(_push3, createVNode(resolveDynamicComponent(index === 0 ? "h2" : "p"), { class: "xl:text-xl text-center text-[#000] transition-all duration-500 delay-100" }, {
                      default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`${ssrInterpolate(_ctx.$t(item.h2))}`);
                        } else {
                          return [
                            createTextVNode(toDisplayString(_ctx.$t(item.h2)), 1)
                          ];
                        }
                      }),
                      _: 2
                    }), _parent3, _scopeId2);
                    _push3(ssrRenderComponent(_component_NuxtLink, {
                      to: unref(localePath)("/products/cloud-server-buy"),
                      class: "w-[140px] xl:w-[180px] xl:min-h-[40px] min-h-[35px] transition-all duration-500 delay-200 inline-block"
                    }, {
                      default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(ssrRenderComponent(_component_ElButton, {
                            type: "primary",
                            class: "w-full h-full"
                          }, {
                            default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                              if (_push5) {
                                _push5(`<span class="xl:text-xl" data-v-74d46b5f${_scopeId4}>${ssrInterpolate(_ctx.$t(item.h3))}</span>`);
                              } else {
                                return [
                                  createVNode("span", { class: "xl:text-xl" }, toDisplayString(_ctx.$t(item.h3)), 1)
                                ];
                              }
                            }),
                            _: 2
                          }, _parent4, _scopeId3));
                        } else {
                          return [
                            createVNode(_component_ElButton, {
                              type: "primary",
                              class: "w-full h-full"
                            }, {
                              default: withCtx(() => [
                                createVNode("span", { class: "xl:text-xl" }, toDisplayString(_ctx.$t(item.h3)), 1)
                              ]),
                              _: 2
                            }, 1024)
                          ];
                        }
                      }),
                      _: 2
                    }, _parent3, _scopeId2));
                    _push3(`</div></div>`);
                  } else {
                    return [
                      createVNode("div", { class: "w-full h-full relative" }, [
                        createVNode("img", {
                          src: _imports_0,
                          alt: `${_ctx.$t(item.h1)} - ${_ctx.$t(item.h2)}`,
                          class: "w-full h-full object-cover",
                          decoding: "async",
                          loading: index === 0 ? "eager" : "lazy",
                          fetchpriority: index === 0 ? "high" : "auto"
                        }, null, 8, ["alt", "loading", "fetchpriority"]),
                        createVNode("div", { class: "justify-center items-center min-w-[280px] flex flex-col gap-y-3 xl:gap-y-6 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 xl:left-[100px] xl:translate-x-0 xl:pl-8" }, [
                          (openBlock(), createBlock(resolveDynamicComponent(index === 0 ? "h1" : "h2"), { class: "xl:text-5xl text-4xl font-bold text-center leading-14 transition-all duration-500" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t(item.h1)), 1)
                            ]),
                            _: 2
                          }, 1024)),
                          (openBlock(), createBlock(resolveDynamicComponent(index === 0 ? "h2" : "p"), { class: "xl:text-xl text-center text-[#000] transition-all duration-500 delay-100" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t(item.h2)), 1)
                            ]),
                            _: 2
                          }, 1024)),
                          createVNode(_component_NuxtLink, {
                            to: unref(localePath)("/products/cloud-server-buy"),
                            class: "w-[140px] xl:w-[180px] xl:min-h-[40px] min-h-[35px] transition-all duration-500 delay-200 inline-block"
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_ElButton, {
                                type: "primary",
                                class: "w-full h-full"
                              }, {
                                default: withCtx(() => [
                                  createVNode("span", { class: "xl:text-xl" }, toDisplayString(_ctx.$t(item.h3)), 1)
                                ]),
                                _: 2
                              }, 1024)
                            ]),
                            _: 2
                          }, 1032, ["to"])
                        ])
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
              (openBlock(true), createBlock(Fragment, null, renderList(imgs.value, (item, index) => {
                return openBlock(), createBlock(_component_el_carousel_item, { key: index }, {
                  default: withCtx(() => [
                    createVNode("div", { class: "w-full h-full relative" }, [
                      createVNode("img", {
                        src: _imports_0,
                        alt: `${_ctx.$t(item.h1)} - ${_ctx.$t(item.h2)}`,
                        class: "w-full h-full object-cover",
                        decoding: "async",
                        loading: index === 0 ? "eager" : "lazy",
                        fetchpriority: index === 0 ? "high" : "auto"
                      }, null, 8, ["alt", "loading", "fetchpriority"]),
                      createVNode("div", { class: "justify-center items-center min-w-[280px] flex flex-col gap-y-3 xl:gap-y-6 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 xl:left-[100px] xl:translate-x-0 xl:pl-8" }, [
                        (openBlock(), createBlock(resolveDynamicComponent(index === 0 ? "h1" : "h2"), { class: "xl:text-5xl text-4xl font-bold text-center leading-14 transition-all duration-500" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(_ctx.$t(item.h1)), 1)
                          ]),
                          _: 2
                        }, 1024)),
                        (openBlock(), createBlock(resolveDynamicComponent(index === 0 ? "h2" : "p"), { class: "xl:text-xl text-center text-[#000] transition-all duration-500 delay-100" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(_ctx.$t(item.h2)), 1)
                          ]),
                          _: 2
                        }, 1024)),
                        createVNode(_component_NuxtLink, {
                          to: unref(localePath)("/products/cloud-server-buy"),
                          class: "w-[140px] xl:w-[180px] xl:min-h-[40px] min-h-[35px] transition-all duration-500 delay-200 inline-block"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_ElButton, {
                              type: "primary",
                              class: "w-full h-full"
                            }, {
                              default: withCtx(() => [
                                createVNode("span", { class: "xl:text-xl" }, toDisplayString(_ctx.$t(item.h3)), 1)
                              ]),
                              _: 2
                            }, 1024)
                          ]),
                          _: 2
                        }, 1032, ["to"])
                      ])
                    ])
                  ]),
                  _: 2
                }, 1024);
              }), 128))
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</section>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index/template/template1-module/banner.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Banner = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-74d46b5f"]]);

export { Banner as default };
//# sourceMappingURL=banner-TsVwBRDo.mjs.map
