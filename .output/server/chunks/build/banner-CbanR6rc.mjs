import { E as ElCarousel, a as ElCarouselItem } from './el-carousel-item-CW4BnjBQ.mjs';
import { E as ElButton } from './index-DAGKwXun.mjs';
import { _ as _export_sfc } from './server.mjs';
import { useSSRContext, defineComponent, computed, ref, mergeProps, withCtx, createVNode, toDisplayString, openBlock, createBlock, Fragment, renderList } from 'vue';
import { ssrRenderComponent, ssrRenderList, ssrRenderAttr, ssrRenderClass, ssrInterpolate } from 'vue/server-renderer';
import { u as useDevice } from './useDevice-B8_3wjUn.mjs';
import './index-dSYMWh-4.mjs';
import './plugin-vue_export-helper-BqDg8bah.mjs';
import './index-Dr0vz02L.mjs';
import './vnode-CQLkv0aZ.mjs';
import './event-BZTOGHfp.mjs';
import './debounce-D9AigEKf.mjs';
import './index-DoDd4e0d.mjs';
import './use-form-common-props-CxP3g5hW.mjs';
import './constants-BXBCHRH4.mjs';
import './icon-DoeDBwWE.mjs';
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

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "banner",
  __ssrInlineRender: true,
  setup(__props) {
    const { isMobile } = useDevice();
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
      const _component_ElButton = ElButton;
      _push(ssrRenderComponent(_component_el_carousel, mergeProps({
        interval: 5e3,
        "indicator-position": "",
        height: "71vh",
        onChange: onCarouselChange
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<!--[-->`);
            ssrRenderList(imgs.value, (item, index) => {
              _push2(ssrRenderComponent(_component_el_carousel_item, { key: index }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<div class="w-full h-full relative" data-v-edd8b5a8${_scopeId2}><img${ssrRenderAttr("src", item.img)} alt="" class="w-full h-full object-cover" data-v-edd8b5a8${_scopeId2}><div class="justify-center items-center min-w-[280px] flex flex-col gap-y-3 xl:gap-y-6 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 xl:left-[100px] xl:translate-x-0 xl:pl-8" data-v-edd8b5a8${_scopeId2}><h1 class="${ssrRenderClass([{ "animate-emerge-up": activeIndex.value === index, "opacity-0": activeIndex.value !== index }, "xl:text-5xl text-4xl font-bold text-center leading-14 transition-all duration-500"])}" data-v-edd8b5a8${_scopeId2}>${ssrInterpolate(_ctx.$t(item.h1))}</h1><h2 class="${ssrRenderClass([{ "animate-emerge-up": activeIndex.value === index, "opacity-0": activeIndex.value !== index }, "xl:text-xl text-center text-[#000] transition-all duration-500 delay-100"])}" data-v-edd8b5a8${_scopeId2}>${ssrInterpolate(_ctx.$t(item.h2))}</h2>`);
                    _push3(ssrRenderComponent(_component_ElButton, {
                      class: ["w-[140px] xl:w-[180px] xl:min-h-[40px] min-h-[35px] transition-all duration-500 delay-200", { "animate-emerge-up": activeIndex.value === index, "opacity-0": activeIndex.value !== index }],
                      type: "primary"
                    }, {
                      default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`<span class="xl:text-xl" data-v-edd8b5a8${_scopeId3}>${ssrInterpolate(_ctx.$t(item.h3))}</span>`);
                        } else {
                          return [
                            createVNode("span", { class: "xl:text-xl" }, toDisplayString(_ctx.$t(item.h3)), 1)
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
                          src: item.img,
                          alt: "",
                          class: "w-full h-full object-cover"
                        }, null, 8, ["src"]),
                        createVNode("div", { class: "justify-center items-center min-w-[280px] flex flex-col gap-y-3 xl:gap-y-6 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 xl:left-[100px] xl:translate-x-0 xl:pl-8" }, [
                          createVNode("h1", {
                            class: ["xl:text-5xl text-4xl font-bold text-center leading-14 transition-all duration-500", { "animate-emerge-up": activeIndex.value === index, "opacity-0": activeIndex.value !== index }]
                          }, toDisplayString(_ctx.$t(item.h1)), 3),
                          createVNode("h2", {
                            class: ["xl:text-xl text-center text-[#000] transition-all duration-500 delay-100", { "animate-emerge-up": activeIndex.value === index, "opacity-0": activeIndex.value !== index }]
                          }, toDisplayString(_ctx.$t(item.h2)), 3),
                          createVNode(_component_ElButton, {
                            class: ["w-[140px] xl:w-[180px] xl:min-h-[40px] min-h-[35px] transition-all duration-500 delay-200", { "animate-emerge-up": activeIndex.value === index, "opacity-0": activeIndex.value !== index }],
                            type: "primary"
                          }, {
                            default: withCtx(() => [
                              createVNode("span", { class: "xl:text-xl" }, toDisplayString(_ctx.$t(item.h3)), 1)
                            ]),
                            _: 2
                          }, 1032, ["class"])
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
                        src: item.img,
                        alt: "",
                        class: "w-full h-full object-cover"
                      }, null, 8, ["src"]),
                      createVNode("div", { class: "justify-center items-center min-w-[280px] flex flex-col gap-y-3 xl:gap-y-6 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 xl:left-[100px] xl:translate-x-0 xl:pl-8" }, [
                        createVNode("h1", {
                          class: ["xl:text-5xl text-4xl font-bold text-center leading-14 transition-all duration-500", { "animate-emerge-up": activeIndex.value === index, "opacity-0": activeIndex.value !== index }]
                        }, toDisplayString(_ctx.$t(item.h1)), 3),
                        createVNode("h2", {
                          class: ["xl:text-xl text-center text-[#000] transition-all duration-500 delay-100", { "animate-emerge-up": activeIndex.value === index, "opacity-0": activeIndex.value !== index }]
                        }, toDisplayString(_ctx.$t(item.h2)), 3),
                        createVNode(_component_ElButton, {
                          class: ["w-[140px] xl:w-[180px] xl:min-h-[40px] min-h-[35px] transition-all duration-500 delay-200", { "animate-emerge-up": activeIndex.value === index, "opacity-0": activeIndex.value !== index }],
                          type: "primary"
                        }, {
                          default: withCtx(() => [
                            createVNode("span", { class: "xl:text-xl" }, toDisplayString(_ctx.$t(item.h3)), 1)
                          ]),
                          _: 2
                        }, 1032, ["class"])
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
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index/template/template1-module/banner.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Banner = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-edd8b5a8"]]);

export { Banner as default };
//# sourceMappingURL=banner-CbanR6rc.mjs.map
