import { defineComponent, openBlock, createElementBlock, createElementVNode, unref, computed, normalizeClass, normalizeStyle, renderSlot, createVNode, toDisplayString, createCommentVNode, useSSRContext, ref, mergeProps, withCtx, createTextVNode } from 'vue';
import { i as useNamespace, a3 as useId, q as buildProps, a2 as useLocale, V as addUnit, I as withInstall, K as _export_sfc, k as _export_sfc$1, N as ElButton, az as ElLink } from './server.mjs';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent } from 'vue/server-renderer';
import { CountTo } from 'vue3-count-to';
import { u as useLocaleRouter } from './usePush-D6aSaMm8.mjs';
import { u as useEcharts } from './echarts-BlRH56C6.mjs';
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
import './index-Bp0dWy3m.mjs';
import './index-BX8I2q4p.mjs';

const __default__$1 = defineComponent({
  name: "ImgEmpty"
});
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  ...__default__$1,
  setup(__props) {
    const ns = useNamespace("empty");
    const id = useId();
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("svg", {
        viewBox: "0 0 79 86",
        version: "1.1",
        xmlns: "http://www.w3.org/2000/svg",
        "xmlns:xlink": "http://www.w3.org/1999/xlink"
      }, [
        createElementVNode("defs", null, [
          createElementVNode("linearGradient", {
            id: `linearGradient-1-${unref(id)}`,
            x1: "38.8503086%",
            y1: "0%",
            x2: "61.1496914%",
            y2: "100%"
          }, [
            createElementVNode("stop", {
              "stop-color": `var(${unref(ns).cssVarBlockName("fill-color-1")})`,
              offset: "0%"
            }, null, 8, ["stop-color"]),
            createElementVNode("stop", {
              "stop-color": `var(${unref(ns).cssVarBlockName("fill-color-4")})`,
              offset: "100%"
            }, null, 8, ["stop-color"])
          ], 8, ["id"]),
          createElementVNode("linearGradient", {
            id: `linearGradient-2-${unref(id)}`,
            x1: "0%",
            y1: "9.5%",
            x2: "100%",
            y2: "90.5%"
          }, [
            createElementVNode("stop", {
              "stop-color": `var(${unref(ns).cssVarBlockName("fill-color-1")})`,
              offset: "0%"
            }, null, 8, ["stop-color"]),
            createElementVNode("stop", {
              "stop-color": `var(${unref(ns).cssVarBlockName("fill-color-6")})`,
              offset: "100%"
            }, null, 8, ["stop-color"])
          ], 8, ["id"]),
          createElementVNode("rect", {
            id: `path-3-${unref(id)}`,
            x: "0",
            y: "0",
            width: "17",
            height: "36"
          }, null, 8, ["id"])
        ]),
        createElementVNode("g", {
          stroke: "none",
          "stroke-width": "1",
          fill: "none",
          "fill-rule": "evenodd"
        }, [
          createElementVNode("g", { transform: "translate(-1268.000000, -535.000000)" }, [
            createElementVNode("g", { transform: "translate(1268.000000, 535.000000)" }, [
              createElementVNode("path", {
                d: "M39.5,86 C61.3152476,86 79,83.9106622 79,81.3333333 C79,78.7560045 57.3152476,78 35.5,78 C13.6847524,78 0,78.7560045 0,81.3333333 C0,83.9106622 17.6847524,86 39.5,86 Z",
                fill: `var(${unref(ns).cssVarBlockName("fill-color-3")})`
              }, null, 8, ["fill"]),
              createElementVNode("polygon", {
                fill: `var(${unref(ns).cssVarBlockName("fill-color-7")})`,
                transform: "translate(27.500000, 51.500000) scale(1, -1) translate(-27.500000, -51.500000) ",
                points: "13 58 53 58 42 45 2 45"
              }, null, 8, ["fill"]),
              createElementVNode("g", { transform: "translate(34.500000, 31.500000) scale(-1, 1) rotate(-25.000000) translate(-34.500000, -31.500000) translate(7.000000, 10.000000)" }, [
                createElementVNode("polygon", {
                  fill: `var(${unref(ns).cssVarBlockName("fill-color-7")})`,
                  transform: "translate(11.500000, 5.000000) scale(1, -1) translate(-11.500000, -5.000000) ",
                  points: "2.84078316e-14 3 18 3 23 7 5 7"
                }, null, 8, ["fill"]),
                createElementVNode("polygon", {
                  fill: `var(${unref(ns).cssVarBlockName("fill-color-5")})`,
                  points: "-3.69149156e-15 7 38 7 38 43 -3.69149156e-15 43"
                }, null, 8, ["fill"]),
                createElementVNode("rect", {
                  fill: `url(#linearGradient-1-${unref(id)})`,
                  transform: "translate(46.500000, 25.000000) scale(-1, 1) translate(-46.500000, -25.000000) ",
                  x: "38",
                  y: "7",
                  width: "17",
                  height: "36"
                }, null, 8, ["fill"]),
                createElementVNode("polygon", {
                  fill: `var(${unref(ns).cssVarBlockName("fill-color-2")})`,
                  transform: "translate(39.500000, 3.500000) scale(-1, 1) translate(-39.500000, -3.500000) ",
                  points: "24 7 41 7 55 -3.63806207e-12 38 -3.63806207e-12"
                }, null, 8, ["fill"])
              ]),
              createElementVNode("rect", {
                fill: `url(#linearGradient-2-${unref(id)})`,
                x: "13",
                y: "45",
                width: "40",
                height: "36"
              }, null, 8, ["fill"]),
              createElementVNode("g", { transform: "translate(53.000000, 45.000000)" }, [
                createElementVNode("use", {
                  fill: `var(${unref(ns).cssVarBlockName("fill-color-8")})`,
                  transform: "translate(8.500000, 18.000000) scale(-1, 1) translate(-8.500000, -18.000000) ",
                  "xlink:href": `#path-3-${unref(id)}`
                }, null, 8, ["fill", "xlink:href"]),
                createElementVNode("polygon", {
                  fill: `var(${unref(ns).cssVarBlockName("fill-color-9")})`,
                  mask: `url(#mask-4-${unref(id)})`,
                  transform: "translate(12.000000, 9.000000) scale(-1, 1) translate(-12.000000, -9.000000) ",
                  points: "7 0 24 0 20 18 7 16.5"
                }, null, 8, ["fill", "mask"])
              ]),
              createElementVNode("polygon", {
                fill: `var(${unref(ns).cssVarBlockName("fill-color-2")})`,
                transform: "translate(66.000000, 51.500000) scale(-1, 1) translate(-66.000000, -51.500000) ",
                points: "62 45 79 45 70 58 53 58"
              }, null, 8, ["fill"])
            ])
          ])
        ])
      ]);
    };
  }
});
var ImgEmpty = /* @__PURE__ */ _export_sfc$1(_sfc_main$2, [["__file", "img-empty.vue"]]);
const emptyProps = buildProps({
  image: {
    type: String,
    default: ""
  },
  imageSize: Number,
  description: {
    type: String,
    default: ""
  }
});
const __default__ = defineComponent({
  name: "ElEmpty"
});
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  ...__default__,
  props: emptyProps,
  setup(__props) {
    const props = __props;
    const { t } = useLocale();
    const ns = useNamespace("empty");
    const emptyDescription = computed(() => props.description || t("el.table.emptyText"));
    const imageStyle = computed(() => ({
      width: addUnit(props.imageSize)
    }));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(unref(ns).b())
      }, [
        createElementVNode("div", {
          class: normalizeClass(unref(ns).e("image")),
          style: normalizeStyle(unref(imageStyle))
        }, [
          _ctx.image ? (openBlock(), createElementBlock("img", {
            key: 0,
            src: _ctx.image,
            ondragstart: "return false"
          }, null, 8, ["src"])) : renderSlot(_ctx.$slots, "image", { key: 1 }, () => [
            createVNode(ImgEmpty)
          ])
        ], 6),
        createElementVNode("div", {
          class: normalizeClass(unref(ns).e("description"))
        }, [
          _ctx.$slots.description ? renderSlot(_ctx.$slots, "description", { key: 0 }) : (openBlock(), createElementBlock("p", { key: 1 }, toDisplayString(unref(emptyDescription)), 1))
        ], 2),
        _ctx.$slots.default ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: normalizeClass(unref(ns).e("bottom"))
        }, [
          renderSlot(_ctx.$slots, "default")
        ], 2)) : createCommentVNode("v-if", true)
      ], 2);
    };
  }
});
var Empty = /* @__PURE__ */ _export_sfc$1(_sfc_main$1, [["__file", "empty.vue"]]);
const ElEmpty = withInstall(Empty);
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "maintop",
  __ssrInlineRender: true,
  setup(__props) {
    const { myPush } = useLocaleRouter();
    let balance = ref(0);
    const { domRef, updateOptions } = useEcharts(() => ({
      backgroundColor: "#fff",
      title: [
        {
          text: "\u672C\u6708\u6D88\u8D39",
          x: "24%",
          y: "60%",
          textAlign: "center",
          textStyle: {
            fontSize: 12,
            fontWeight: "100",
            color: "#fff",
            lineHeight: 16,
            textAlign: "center"
          }
        },
        {
          text: "\u672C\u6708\u6536\u5165",
          x: "74%",
          y: "60%",
          textAlign: "center",
          textStyle: {
            fontSize: 12,
            fontWeight: "100",
            color: "#fff",
            lineHeight: 16,
            textAlign: "center"
          }
        }
      ],
      series: [
        {
          type: "liquidFill",
          radius: "80%",
          center: ["25%", "45%"],
          color: [
            {
              type: "linear",
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                {
                  offset: 0,
                  color: "#446bf5"
                },
                {
                  offset: 1,
                  color: "#2ca3e2"
                }
              ],
              globalCoord: false
            }
          ],
          data: [],
          // data个数代表波浪数
          backgroundStyle: {
            borderWidth: 1,
            color: "RGBA(51, 66, 127, 0.7)"
          },
          label: {
            normal: {
              textStyle: {
                fontSize: 30,
                color: "#fff"
              }
            }
          },
          outline: {
            // show: false
            borderDistance: 0,
            itemStyle: {
              borderWidth: 2,
              borderColor: "#409EFF"
            }
          }
        },
        {
          //第二个球的填充
          type: "liquidFill",
          radius: "80%",
          center: ["75%", "45%"],
          color: [
            {
              type: "linear",
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                {
                  offset: 0,
                  color: "#2aa1e3"
                },
                {
                  offset: 1,
                  color: "#08bbc9"
                }
              ],
              globalCoord: false
            }
          ],
          data: [],
          // data个数代表波浪数
          backgroundStyle: {
            borderWidth: 1,
            color: "RGBA(51, 66, 127, 0.7)"
          },
          label: {
            normal: {
              textStyle: {
                fontSize: 30,
                color: "#fff"
              }
            }
          },
          outline: {
            // show: false
            borderDistance: 0,
            itemStyle: {
              borderWidth: 2,
              borderColor: "#409EFF"
            }
          }
        }
      ]
    }));
    async function mockData() {
      await new Promise((resolve) => {
        setTimeout(resolve, 1e3);
      });
      updateOptions((opts) => {
        opts.series[0].data = [0.45, 0.45];
        opts.series[1].data = [0.75, 0.75];
        return opts;
      });
    }
    async function init() {
      mockData();
    }
    init();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_empty = ElEmpty;
      const _component_el_button = ElButton;
      const _component_el_link = ElLink;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "main1 grid grid-cols-1 sm:grid-cols-2 gap-5" }, _attrs))} data-v-606dd2e8><div class="m1item" data-v-606dd2e8><div class="m1T" data-v-606dd2e8>${ssrInterpolate(_ctx.$t("console_index.accountOverview"))}</div><div class="m1M" data-v-606dd2e8><div class="m1M-l" data-v-606dd2e8><span class="st" data-v-606dd2e8>${ssrInterpolate(_ctx.$t("console_index.accountBalance"))}</span><span class="sb sb2" data-v-606dd2e8>`);
      _push(ssrRenderComponent(unref(CountTo), {
        startVal: 0,
        endVal: unref(balance),
        decimals: 2,
        duration: 5e3
      }, null, _parent));
      _push(`</span></div><div class="m1M-r" data-v-606dd2e8>`);
      _push(ssrRenderComponent(_component_el_empty, {
        class: "empty0",
        description: _ctx.$t("console_index.noData")
      }, null, _parent));
      _push(`</div></div><div class="m1B" data-v-606dd2e8>`);
      _push(ssrRenderComponent(_component_el_button, {
        onClick: ($event) => unref(myPush)("/console/payment"),
        class: "m1btn",
        type: "primary"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("console_index.recharge"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("console_index.recharge")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_el_link, {
        class: "link",
        type: "primary"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("console_index.invoiceRequest"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("console_index.invoiceRequest")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_el_link, {
        class: "link",
        type: "primary"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("console_index.contractRequest"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("console_index.contractRequest")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div class="m1item" data-v-606dd2e8><div class="m1T" data-v-606dd2e8>${ssrInterpolate(_ctx.$t("console_index.spendingTrend"))}</div><div class="m2B" data-v-606dd2e8></div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/template/template1-modules/main/maintop.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const maintop = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-606dd2e8"]]);

export { maintop as default };
//# sourceMappingURL=maintop-CnOjDlVL.mjs.map
