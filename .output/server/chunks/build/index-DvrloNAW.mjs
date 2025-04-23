import { defineStore } from 'pinia';
import changePwd from './resetPws-BkIYj8pb.mjs';
import reinstallServer from './reinstall-server-CY4mk_AJ.mjs';
import { E as ElCard } from './el-card-DzSmXEvp.mjs';
import { defineComponent, inject, computed, openBlock, createBlock, resolveDynamicComponent, normalizeClass, unref, normalizeStyle, withCtx, renderSlot, provide, createElementBlock, createCommentVNode, toRef, mergeProps, Fragment, renderList, createVNode, normalizeProps, useSSRContext, reactive, ref, watch, createTextVNode, toDisplayString, watchEffect, isRef, withDirectives, vShow, h } from 'vue';
import { f as buildProps, o as definePropType, i as useNamespace, H as isNumber, D as isObject_1, l as withInstall, C as withNoopInstall, aH as useI18n, _ as _export_sfc$1, aC as useApiFetch, m as useState, k as isUndefined } from './server.mjs';
import { t as picture_filled_default } from './index-BHfNRVO3.mjs';
import { _ as _export_sfc } from './plugin-vue_export-helper-BqDg8bah.mjs';
import { E as ElForm, a as ElFormItem } from './el-form-item-QT6sCr7_.mjs';
import { m as mutable } from './typescript-D6L75muK.mjs';
import { E as ElSelect, a as ElOption } from './el-select-BPQlIxTt.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderStyle } from 'vue/server-renderer';
import { useRouter, useRoute } from 'vue-router';
import __nuxt_component_1 from './index-DWIXlG0p.mjs';
import { E as ElTag } from './index-CC9P-XPQ.mjs';
import { E as ElInputNumber } from './el-input-number-BCoJU65e.mjs';
import { E as ElDivider } from './el-divider-rqPm_q6D.mjs';
import { b as useTimeout, u as useDateFormat, a as useDebounceFn } from './index-BLFCOvlJ.mjs';
import './el-alert-CTUTBHzw.mjs';
import './icon-CuxPGMYe.mjs';
import './el-input-BNDntKw0.mjs';
import './index-5xE9ffd3.mjs';
import './event-BZTOGHfp.mjs';
import './use-form-common-props-CC3LSvq9.mjs';
import './constants-BXBCHRH4.mjs';
import './index-DIc9CGeI.mjs';
import './index-PNCOgS_o.mjs';
import './index-dH96lBgG.mjs';
import './generatePassword-BWJR7zgd.mjs';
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
import 'dayjs';
import 'dayjs/plugin/updateLocale.js';
import 'dayjs/plugin/relativeTime.js';
import 'dayjs/plugin/utc.js';
import './castArray-B4NqdzRs.mjs';
import './_baseClone--WFQqzi1.mjs';
import './_Uint8Array-Dgs1Eo5m.mjs';
import './_initCloneObject-DE465wtn.mjs';
import './el-popper-CQsfiySM.mjs';
import './aria-DJRDfGoO.mjs';
import './index-Czm_4dsy.mjs';
import './strings-BM6rn5bN.mjs';
import './isEqual-CLX_Tx8i.mjs';
import './debounce-C3sYCFTN.mjs';
import './_baseIteratee-BGwjWxGZ.mjs';
import './index-Ljao8dGX.mjs';
import '@iconify/utils/lib/css/icon';

const colProps = buildProps({
  tag: {
    type: String,
    default: "div"
  },
  span: {
    type: Number,
    default: 24
  },
  offset: {
    type: Number,
    default: 0
  },
  pull: {
    type: Number,
    default: 0
  },
  push: {
    type: Number,
    default: 0
  },
  xs: {
    type: definePropType([Number, Object]),
    default: () => mutable({})
  },
  sm: {
    type: definePropType([Number, Object]),
    default: () => mutable({})
  },
  md: {
    type: definePropType([Number, Object]),
    default: () => mutable({})
  },
  lg: {
    type: definePropType([Number, Object]),
    default: () => mutable({})
  },
  xl: {
    type: definePropType([Number, Object]),
    default: () => mutable({})
  }
});
const rowContextKey = Symbol("rowContextKey");
const __default__$3 = defineComponent({
  name: "ElCol"
});
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  ...__default__$3,
  props: colProps,
  setup(__props) {
    const props = __props;
    const { gutter } = inject(rowContextKey, { gutter: computed(() => 0) });
    const ns = useNamespace("col");
    const style = computed(() => {
      const styles = {};
      if (gutter.value) {
        styles.paddingLeft = styles.paddingRight = `${gutter.value / 2}px`;
      }
      return styles;
    });
    const colKls = computed(() => {
      const classes = [];
      const pos = ["span", "offset", "pull", "push"];
      pos.forEach((prop) => {
        const size = props[prop];
        if (isNumber(size)) {
          if (prop === "span")
            classes.push(ns.b(`${props[prop]}`));
          else if (size > 0)
            classes.push(ns.b(`${prop}-${props[prop]}`));
        }
      });
      const sizes = ["xs", "sm", "md", "lg", "xl"];
      sizes.forEach((size) => {
        if (isNumber(props[size])) {
          classes.push(ns.b(`${size}-${props[size]}`));
        } else if (isObject_1(props[size])) {
          Object.entries(props[size]).forEach(([prop, sizeProp]) => {
            classes.push(prop !== "span" ? ns.b(`${size}-${prop}-${sizeProp}`) : ns.b(`${size}-${sizeProp}`));
          });
        }
      });
      if (gutter.value) {
        classes.push(ns.is("guttered"));
      }
      return [ns.b(), classes];
    });
    return (_ctx, _cache) => {
      return openBlock(), createBlock(resolveDynamicComponent(_ctx.tag), {
        class: normalizeClass(unref(colKls)),
        style: normalizeStyle(unref(style))
      }, {
        default: withCtx(() => [
          renderSlot(_ctx.$slots, "default")
        ]),
        _: 3
      }, 8, ["class", "style"]);
    };
  }
});
var Col = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["__file", "col.vue"]]);
const ElCol = withInstall(Col);
const RowJustify = [
  "start",
  "center",
  "end",
  "space-around",
  "space-between",
  "space-evenly"
];
const RowAlign = ["top", "middle", "bottom"];
const rowProps = buildProps({
  tag: {
    type: String,
    default: "div"
  },
  gutter: {
    type: Number,
    default: 0
  },
  justify: {
    type: String,
    values: RowJustify,
    default: "start"
  },
  align: {
    type: String,
    values: RowAlign
  }
});
const __default__$2 = defineComponent({
  name: "ElRow"
});
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  ...__default__$2,
  props: rowProps,
  setup(__props) {
    const props = __props;
    const ns = useNamespace("row");
    const gutter = computed(() => props.gutter);
    provide(rowContextKey, {
      gutter
    });
    const style = computed(() => {
      const styles = {};
      if (!props.gutter) {
        return styles;
      }
      styles.marginRight = styles.marginLeft = `-${props.gutter / 2}px`;
      return styles;
    });
    const rowKls = computed(() => [
      ns.b(),
      ns.is(`justify-${props.justify}`, props.justify !== "start"),
      ns.is(`align-${props.align}`, !!props.align)
    ]);
    return (_ctx, _cache) => {
      return openBlock(), createBlock(resolveDynamicComponent(_ctx.tag), {
        class: normalizeClass(unref(rowKls)),
        style: normalizeStyle(unref(style))
      }, {
        default: withCtx(() => [
          renderSlot(_ctx.$slots, "default")
        ]),
        _: 3
      }, 8, ["class", "style"]);
    };
  }
});
var Row = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["__file", "row.vue"]]);
const ElRow = withInstall(Row);
const skeletonProps = buildProps({
  animated: {
    type: Boolean,
    default: false
  },
  count: {
    type: Number,
    default: 1
  },
  rows: {
    type: Number,
    default: 3
  },
  loading: {
    type: Boolean,
    default: true
  },
  throttle: {
    type: definePropType([Number, Object])
  }
});
const skeletonItemProps = buildProps({
  variant: {
    type: String,
    values: [
      "circle",
      "rect",
      "h1",
      "h3",
      "text",
      "caption",
      "p",
      "image",
      "button"
    ],
    default: "text"
  }
});
const __default__$1 = defineComponent({
  name: "ElSkeletonItem"
});
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  ...__default__$1,
  props: skeletonItemProps,
  setup(__props) {
    const ns = useNamespace("skeleton");
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass([unref(ns).e("item"), unref(ns).e(_ctx.variant)])
      }, [
        _ctx.variant === "image" ? (openBlock(), createBlock(unref(picture_filled_default), { key: 0 })) : createCommentVNode("v-if", true)
      ], 2);
    };
  }
});
var SkeletonItem = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__file", "skeleton-item.vue"]]);
const useThrottleRender = (loading, throttle = 0) => {
  if (throttle === 0)
    return loading;
  const initVal = isObject_1(throttle) && Boolean(throttle.initVal);
  const throttled = ref(initVal);
  let timeoutHandle = null;
  const dispatchThrottling = (timer) => {
    if (isUndefined(timer)) {
      throttled.value = loading.value;
      return;
    }
    if (timeoutHandle) {
      clearTimeout(timeoutHandle);
    }
    timeoutHandle = setTimeout(() => {
      throttled.value = loading.value;
    }, timer);
  };
  const dispatcher = (type) => {
    if (type === "leading") {
      if (isNumber(throttle)) {
        dispatchThrottling(throttle);
      } else {
        dispatchThrottling(throttle.leading);
      }
    } else {
      if (isObject_1(throttle)) {
        dispatchThrottling(throttle.trailing);
      } else {
        throttled.value = false;
      }
    }
  };
  watch(() => loading.value, (val) => {
    dispatcher(val ? "leading" : "trailing");
  });
  return throttled;
};
const __default__ = defineComponent({
  name: "ElSkeleton"
});
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  ...__default__,
  props: skeletonProps,
  setup(__props, { expose }) {
    const props = __props;
    const ns = useNamespace("skeleton");
    const uiLoading = useThrottleRender(toRef(props, "loading"), props.throttle);
    expose({
      uiLoading
    });
    return (_ctx, _cache) => {
      return unref(uiLoading) ? (openBlock(), createElementBlock("div", mergeProps({
        key: 0,
        class: [unref(ns).b(), unref(ns).is("animated", _ctx.animated)]
      }, _ctx.$attrs), [
        (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.count, (i) => {
          return openBlock(), createElementBlock(Fragment, { key: i }, [
            unref(uiLoading) ? renderSlot(_ctx.$slots, "template", { key: i }, () => [
              createVNode(SkeletonItem, {
                class: normalizeClass(unref(ns).is("first")),
                variant: "p"
              }, null, 8, ["class"]),
              (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.rows, (item) => {
                return openBlock(), createBlock(SkeletonItem, {
                  key: item,
                  class: normalizeClass([
                    unref(ns).e("paragraph"),
                    unref(ns).is("last", item === _ctx.rows && _ctx.rows > 1)
                  ]),
                  variant: "p"
                }, null, 8, ["class"]);
              }), 128))
            ]) : createCommentVNode("v-if", true)
          ], 64);
        }), 128))
      ], 16)) : renderSlot(_ctx.$slots, "default", normalizeProps(mergeProps({ key: 1 }, _ctx.$attrs)));
    };
  }
});
var Skeleton = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__file", "skeleton.vue"]]);
const ElSkeleton = withInstall(Skeleton, {
  SkeletonItem
});
withNoopInstall(SkeletonItem);
function useAddMonthsToDate(initialDate, initialMonthsToAdd) {
  console.log(initialDate, initialMonthsToAdd, "initialDate, initialMonthsToAddinitialDate, initialMonthsToAdd");
  const date = ref(new Date(initialDate || /* @__PURE__ */ new Date()));
  const monthsToAdd = ref(initialMonthsToAdd || 0);
  const newDate = computed(() => {
    const baseDate = new Date(date.value);
    baseDate.setMonth(baseDate.getMonth() + Number(monthsToAdd.value));
    return baseDate;
  });
  const formattedDate = computed(() => {
    const year = newDate.value.getFullYear();
    const month = String(newDate.value.getMonth() + 1).padStart(2, "0");
    const day = String(newDate.value.getDate()).padStart(2, "0");
    const hours = String(newDate.value.getHours()).padStart(2, "0");
    const minutes = String(newDate.value.getMinutes()).padStart(2, "0");
    const seconds = String(newDate.value.getSeconds()).padStart(2, "0");
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  });
  return {
    date,
    monthsToAdd,
    newDate,
    formattedDate
  };
}
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "renewal-dialog",
  __ssrInlineRender: true,
  setup(__props, { expose: __expose }) {
    const { ready } = useTimeout(1e3, { controls: true });
    useRouter();
    const route = useRoute();
    const server = serverStore();
    const ruleFormRef = ref();
    const formData = reactive({
      optionV1: "1",
      option1: [],
      // 到期时间
      orderExpiresTime: "",
      orderOriginalPrice: 0,
      renewPrice: 0
    });
    const MyrenewalApiH = async (v = 1) => {
      var _a;
      const { data: res } = await useApiFetch("/member/calculate/renew", {
        method: "post",
        body: {
          orderNo: route.query.orderNo,
          months: formData.optionV1,
          payType: "2",
          serverId: route.query.id
        }
      });
      if (res.code === 200) {
        const { newDate } = useAddMonthsToDate(
          useDateFormat((_a = server.serverDetail) == null ? void 0 : _a.endTime, "YYYY-MM-DD HH:mm:ss"),
          Number(formData.optionV1)
        );
        formData.orderExpiresTime = useDateFormat(newDate.value, "YYYY-MM-DD HH:mm:ss");
        formData.orderOriginalPrice = res.data.orderOriginalPrice || 0;
        formData.renewPrice = res.data.orderPayPrice || 0;
      }
    };
    const changeH0 = (v) => {
      console.log(v);
      MyrenewalApiH(v);
    };
    const validator0 = (rule, value, callback) => {
      if (value === null || value === void 0) {
        callback(new Error("\u8BF7\u9009\u62E9CPU"));
      } else {
        callback();
      }
    };
    const rules = reactive({
      optionV1: [
        {
          required: true,
          validator: validator0,
          trigger: "change"
        }
      ]
    });
    __expose({
      ruleFormRef,
      formData,
      lineId: route.query.lineId,
      serverId: route.query.id
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_card = ElCard;
      const _component_el_skeleton = ElSkeleton;
      const _component_el_form = ElForm;
      const _component_el_row = ElRow;
      const _component_el_col = ElCol;
      const _component_el_form_item = ElFormItem;
      const _component_el_select = ElSelect;
      const _component_el_option = ElOption;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "dialog1 flex-col !max-w-[550px]" }, _attrs))} data-v-78486ab0>`);
      if (!unref(ready)) {
        _push(ssrRenderComponent(_component_el_card, {
          class: "!max-w-[550px]",
          shadow: "never"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_el_skeleton, {
                rows: 5,
                animated: ""
              }, null, _parent2, _scopeId));
            } else {
              return [
                createVNode(_component_el_skeleton, {
                  rows: 5,
                  animated: ""
                })
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(ssrRenderComponent(_component_el_card, {
          class: "!max-w-[550px]",
          shadow: "never"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_el_form, {
                ref_key: "ruleFormRef",
                ref: ruleFormRef,
                model: formData,
                rules,
                class: "!max-w-[550px]",
                "label-position": "left",
                "status-icon": ""
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(_component_el_row, { gutter: 40 }, {
                      default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(ssrRenderComponent(_component_el_col, { span: 24 }, {
                            default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                              if (_push5) {
                                _push5(ssrRenderComponent(_component_el_form_item, {
                                  label: "\u7EED\u8D39\u65F6\u957F\uFF1A",
                                  prop: "optionV1"
                                }, {
                                  default: withCtx((_5, _push6, _parent6, _scopeId5) => {
                                    if (_push6) {
                                      _push6(ssrRenderComponent(_component_el_select, {
                                        clearable: "",
                                        onChange: changeH0,
                                        modelValue: formData.optionV1,
                                        "onUpdate:modelValue": ($event) => formData.optionV1 = $event,
                                        placeholder: "\u8BF7\u9009\u62E9\u7EED\u8D39\u65F6\u957F"
                                      }, {
                                        default: withCtx((_6, _push7, _parent7, _scopeId6) => {
                                          if (_push7) {
                                            _push7(`<!--[-->`);
                                            ssrRenderList(formData.option1, (item, index) => {
                                              _push7(ssrRenderComponent(_component_el_option, {
                                                label: item.label,
                                                key: index,
                                                value: item.value
                                              }, null, _parent7, _scopeId6));
                                            });
                                            _push7(`<!--]-->`);
                                          } else {
                                            return [
                                              (openBlock(true), createBlock(Fragment, null, renderList(formData.option1, (item, index) => {
                                                return openBlock(), createBlock(_component_el_option, {
                                                  label: item.label,
                                                  key: index,
                                                  value: item.value
                                                }, null, 8, ["label", "value"]);
                                              }), 128))
                                            ];
                                          }
                                        }),
                                        _: 1
                                      }, _parent6, _scopeId5));
                                    } else {
                                      return [
                                        createVNode(_component_el_select, {
                                          clearable: "",
                                          onChange: changeH0,
                                          modelValue: formData.optionV1,
                                          "onUpdate:modelValue": ($event) => formData.optionV1 = $event,
                                          placeholder: "\u8BF7\u9009\u62E9\u7EED\u8D39\u65F6\u957F"
                                        }, {
                                          default: withCtx(() => [
                                            (openBlock(true), createBlock(Fragment, null, renderList(formData.option1, (item, index) => {
                                              return openBlock(), createBlock(_component_el_option, {
                                                label: item.label,
                                                key: index,
                                                value: item.value
                                              }, null, 8, ["label", "value"]);
                                            }), 128))
                                          ]),
                                          _: 1
                                        }, 8, ["modelValue", "onUpdate:modelValue"])
                                      ];
                                    }
                                  }),
                                  _: 1
                                }, _parent5, _scopeId4));
                              } else {
                                return [
                                  createVNode(_component_el_form_item, {
                                    label: "\u7EED\u8D39\u65F6\u957F\uFF1A",
                                    prop: "optionV1"
                                  }, {
                                    default: withCtx(() => [
                                      createVNode(_component_el_select, {
                                        clearable: "",
                                        onChange: changeH0,
                                        modelValue: formData.optionV1,
                                        "onUpdate:modelValue": ($event) => formData.optionV1 = $event,
                                        placeholder: "\u8BF7\u9009\u62E9\u7EED\u8D39\u65F6\u957F"
                                      }, {
                                        default: withCtx(() => [
                                          (openBlock(true), createBlock(Fragment, null, renderList(formData.option1, (item, index) => {
                                            return openBlock(), createBlock(_component_el_option, {
                                              label: item.label,
                                              key: index,
                                              value: item.value
                                            }, null, 8, ["label", "value"]);
                                          }), 128))
                                        ]),
                                        _: 1
                                      }, 8, ["modelValue", "onUpdate:modelValue"])
                                    ]),
                                    _: 1
                                  })
                                ];
                              }
                            }),
                            _: 1
                          }, _parent4, _scopeId3));
                          _push4(ssrRenderComponent(_component_el_col, { span: 24 }, {
                            default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                              if (_push5) {
                                _push5(ssrRenderComponent(_component_el_form_item, { label: "IP\u5730\u5740\uFF1A" }, {
                                  default: withCtx((_5, _push6, _parent6, _scopeId5) => {
                                    var _a, _b;
                                    if (_push6) {
                                      _push6(`${ssrInterpolate(((_a = unref(server).serverDetail) == null ? void 0 : _a.publicIp) || "\u6682\u65E0\u6570\u636E")}`);
                                    } else {
                                      return [
                                        createTextVNode(toDisplayString(((_b = unref(server).serverDetail) == null ? void 0 : _b.publicIp) || "\u6682\u65E0\u6570\u636E"), 1)
                                      ];
                                    }
                                  }),
                                  _: 1
                                }, _parent5, _scopeId4));
                              } else {
                                return [
                                  createVNode(_component_el_form_item, { label: "IP\u5730\u5740\uFF1A" }, {
                                    default: withCtx(() => {
                                      var _a;
                                      return [
                                        createTextVNode(toDisplayString(((_a = unref(server).serverDetail) == null ? void 0 : _a.publicIp) || "\u6682\u65E0\u6570\u636E"), 1)
                                      ];
                                    }),
                                    _: 1
                                  })
                                ];
                              }
                            }),
                            _: 1
                          }, _parent4, _scopeId3));
                          _push4(ssrRenderComponent(_component_el_col, { span: 24 }, {
                            default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                              if (_push5) {
                                _push5(ssrRenderComponent(_component_el_form_item, { label: "\u5230\u671F\u65F6\u95F4\uFF1A" }, {
                                  default: withCtx((_5, _push6, _parent6, _scopeId5) => {
                                    var _a, _b;
                                    if (_push6) {
                                      _push6(`<p class="text-black font-medium mb-3" data-v-78486ab0${_scopeId5}>${ssrInterpolate(unref(useDateFormat)((_a = unref(server).serverDetail) == null ? void 0 : _a.endTime, "YYYY-MM-DD HH:mm:ss"))}</p>`);
                                    } else {
                                      return [
                                        createVNode("p", { class: "text-black font-medium mb-3" }, toDisplayString(unref(useDateFormat)((_b = unref(server).serverDetail) == null ? void 0 : _b.endTime, "YYYY-MM-DD HH:mm:ss")), 1)
                                      ];
                                    }
                                  }),
                                  _: 1
                                }, _parent5, _scopeId4));
                              } else {
                                return [
                                  createVNode(_component_el_form_item, { label: "\u5230\u671F\u65F6\u95F4\uFF1A" }, {
                                    default: withCtx(() => {
                                      var _a;
                                      return [
                                        createVNode("p", { class: "text-black font-medium mb-3" }, toDisplayString(unref(useDateFormat)((_a = unref(server).serverDetail) == null ? void 0 : _a.endTime, "YYYY-MM-DD HH:mm:ss")), 1)
                                      ];
                                    }),
                                    _: 1
                                  })
                                ];
                              }
                            }),
                            _: 1
                          }, _parent4, _scopeId3));
                          _push4(ssrRenderComponent(_component_el_col, { span: 24 }, {
                            default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                              if (_push5) {
                                _push5(ssrRenderComponent(_component_el_form_item, { label: "\u7EED\u8D39\u540E\u5230\u671F\u65F6\u95F4\uFF1A" }, {
                                  default: withCtx((_5, _push6, _parent6, _scopeId5) => {
                                    if (_push6) {
                                      _push6(`<p class="text-black font-medium mb-3" data-v-78486ab0${_scopeId5}>${ssrInterpolate(formData.orderExpiresTime)}</p>`);
                                    } else {
                                      return [
                                        createVNode("p", { class: "text-black font-medium mb-3" }, toDisplayString(formData.orderExpiresTime), 1)
                                      ];
                                    }
                                  }),
                                  _: 1
                                }, _parent5, _scopeId4));
                              } else {
                                return [
                                  createVNode(_component_el_form_item, { label: "\u7EED\u8D39\u540E\u5230\u671F\u65F6\u95F4\uFF1A" }, {
                                    default: withCtx(() => [
                                      createVNode("p", { class: "text-black font-medium mb-3" }, toDisplayString(formData.orderExpiresTime), 1)
                                    ]),
                                    _: 1
                                  })
                                ];
                              }
                            }),
                            _: 1
                          }, _parent4, _scopeId3));
                          _push4(ssrRenderComponent(_component_el_col, { span: 24 }, {
                            default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                              if (_push5) {
                                _push5(ssrRenderComponent(_component_el_form_item, { label: "\u539F\u4EF7\uFF1A" }, {
                                  default: withCtx((_5, _push6, _parent6, _scopeId5) => {
                                    if (_push6) {
                                      _push6(`<p class="text-gray-500 line-through mb-3" data-v-78486ab0${_scopeId5}>${ssrInterpolate(formData.orderOriginalPrice)}\u5143</p>`);
                                    } else {
                                      return [
                                        createVNode("p", { class: "text-gray-500 line-through mb-3" }, toDisplayString(formData.orderOriginalPrice) + "\u5143", 1)
                                      ];
                                    }
                                  }),
                                  _: 1
                                }, _parent5, _scopeId4));
                              } else {
                                return [
                                  createVNode(_component_el_form_item, { label: "\u539F\u4EF7\uFF1A" }, {
                                    default: withCtx(() => [
                                      createVNode("p", { class: "text-gray-500 line-through mb-3" }, toDisplayString(formData.orderOriginalPrice) + "\u5143", 1)
                                    ]),
                                    _: 1
                                  })
                                ];
                              }
                            }),
                            _: 1
                          }, _parent4, _scopeId3));
                          _push4(ssrRenderComponent(_component_el_col, { span: 24 }, {
                            default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                              if (_push5) {
                                _push5(ssrRenderComponent(_component_el_form_item, { label: "\u8D39\u7528\uFF1A" }, {
                                  default: withCtx((_5, _push6, _parent6, _scopeId5) => {
                                    if (_push6) {
                                      _push6(`<p class="text-xl text-red-600 font-bold" data-v-78486ab0${_scopeId5}>${ssrInterpolate(formData.renewPrice)}\u5143</p>`);
                                    } else {
                                      return [
                                        createVNode("p", { class: "text-xl text-red-600 font-bold" }, toDisplayString(formData.renewPrice) + "\u5143", 1)
                                      ];
                                    }
                                  }),
                                  _: 1
                                }, _parent5, _scopeId4));
                              } else {
                                return [
                                  createVNode(_component_el_form_item, { label: "\u8D39\u7528\uFF1A" }, {
                                    default: withCtx(() => [
                                      createVNode("p", { class: "text-xl text-red-600 font-bold" }, toDisplayString(formData.renewPrice) + "\u5143", 1)
                                    ]),
                                    _: 1
                                  })
                                ];
                              }
                            }),
                            _: 1
                          }, _parent4, _scopeId3));
                        } else {
                          return [
                            createVNode(_component_el_col, { span: 24 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "\u7EED\u8D39\u65F6\u957F\uFF1A",
                                  prop: "optionV1"
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_el_select, {
                                      clearable: "",
                                      onChange: changeH0,
                                      modelValue: formData.optionV1,
                                      "onUpdate:modelValue": ($event) => formData.optionV1 = $event,
                                      placeholder: "\u8BF7\u9009\u62E9\u7EED\u8D39\u65F6\u957F"
                                    }, {
                                      default: withCtx(() => [
                                        (openBlock(true), createBlock(Fragment, null, renderList(formData.option1, (item, index) => {
                                          return openBlock(), createBlock(_component_el_option, {
                                            label: item.label,
                                            key: index,
                                            value: item.value
                                          }, null, 8, ["label", "value"]);
                                        }), 128))
                                      ]),
                                      _: 1
                                    }, 8, ["modelValue", "onUpdate:modelValue"])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 24 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, { label: "IP\u5730\u5740\uFF1A" }, {
                                  default: withCtx(() => {
                                    var _a;
                                    return [
                                      createTextVNode(toDisplayString(((_a = unref(server).serverDetail) == null ? void 0 : _a.publicIp) || "\u6682\u65E0\u6570\u636E"), 1)
                                    ];
                                  }),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 24 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, { label: "\u5230\u671F\u65F6\u95F4\uFF1A" }, {
                                  default: withCtx(() => {
                                    var _a;
                                    return [
                                      createVNode("p", { class: "text-black font-medium mb-3" }, toDisplayString(unref(useDateFormat)((_a = unref(server).serverDetail) == null ? void 0 : _a.endTime, "YYYY-MM-DD HH:mm:ss")), 1)
                                    ];
                                  }),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 24 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, { label: "\u7EED\u8D39\u540E\u5230\u671F\u65F6\u95F4\uFF1A" }, {
                                  default: withCtx(() => [
                                    createVNode("p", { class: "text-black font-medium mb-3" }, toDisplayString(formData.orderExpiresTime), 1)
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 24 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, { label: "\u539F\u4EF7\uFF1A" }, {
                                  default: withCtx(() => [
                                    createVNode("p", { class: "text-gray-500 line-through mb-3" }, toDisplayString(formData.orderOriginalPrice) + "\u5143", 1)
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 24 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, { label: "\u8D39\u7528\uFF1A" }, {
                                  default: withCtx(() => [
                                    createVNode("p", { class: "text-xl text-red-600 font-bold" }, toDisplayString(formData.renewPrice) + "\u5143", 1)
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })
                          ];
                        }
                      }),
                      _: 1
                    }, _parent3, _scopeId2));
                  } else {
                    return [
                      createVNode(_component_el_row, { gutter: 40 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_col, { span: 24 }, {
                            default: withCtx(() => [
                              createVNode(_component_el_form_item, {
                                label: "\u7EED\u8D39\u65F6\u957F\uFF1A",
                                prop: "optionV1"
                              }, {
                                default: withCtx(() => [
                                  createVNode(_component_el_select, {
                                    clearable: "",
                                    onChange: changeH0,
                                    modelValue: formData.optionV1,
                                    "onUpdate:modelValue": ($event) => formData.optionV1 = $event,
                                    placeholder: "\u8BF7\u9009\u62E9\u7EED\u8D39\u65F6\u957F"
                                  }, {
                                    default: withCtx(() => [
                                      (openBlock(true), createBlock(Fragment, null, renderList(formData.option1, (item, index) => {
                                        return openBlock(), createBlock(_component_el_option, {
                                          label: item.label,
                                          key: index,
                                          value: item.value
                                        }, null, 8, ["label", "value"]);
                                      }), 128))
                                    ]),
                                    _: 1
                                  }, 8, ["modelValue", "onUpdate:modelValue"])
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_col, { span: 24 }, {
                            default: withCtx(() => [
                              createVNode(_component_el_form_item, { label: "IP\u5730\u5740\uFF1A" }, {
                                default: withCtx(() => {
                                  var _a;
                                  return [
                                    createTextVNode(toDisplayString(((_a = unref(server).serverDetail) == null ? void 0 : _a.publicIp) || "\u6682\u65E0\u6570\u636E"), 1)
                                  ];
                                }),
                                _: 1
                              })
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_col, { span: 24 }, {
                            default: withCtx(() => [
                              createVNode(_component_el_form_item, { label: "\u5230\u671F\u65F6\u95F4\uFF1A" }, {
                                default: withCtx(() => {
                                  var _a;
                                  return [
                                    createVNode("p", { class: "text-black font-medium mb-3" }, toDisplayString(unref(useDateFormat)((_a = unref(server).serverDetail) == null ? void 0 : _a.endTime, "YYYY-MM-DD HH:mm:ss")), 1)
                                  ];
                                }),
                                _: 1
                              })
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_col, { span: 24 }, {
                            default: withCtx(() => [
                              createVNode(_component_el_form_item, { label: "\u7EED\u8D39\u540E\u5230\u671F\u65F6\u95F4\uFF1A" }, {
                                default: withCtx(() => [
                                  createVNode("p", { class: "text-black font-medium mb-3" }, toDisplayString(formData.orderExpiresTime), 1)
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_col, { span: 24 }, {
                            default: withCtx(() => [
                              createVNode(_component_el_form_item, { label: "\u539F\u4EF7\uFF1A" }, {
                                default: withCtx(() => [
                                  createVNode("p", { class: "text-gray-500 line-through mb-3" }, toDisplayString(formData.orderOriginalPrice) + "\u5143", 1)
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_col, { span: 24 }, {
                            default: withCtx(() => [
                              createVNode(_component_el_form_item, { label: "\u8D39\u7528\uFF1A" }, {
                                default: withCtx(() => [
                                  createVNode("p", { class: "text-xl text-red-600 font-bold" }, toDisplayString(formData.renewPrice) + "\u5143", 1)
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              return [
                createVNode(_component_el_form, {
                  ref_key: "ruleFormRef",
                  ref: ruleFormRef,
                  model: formData,
                  rules,
                  class: "!max-w-[550px]",
                  "label-position": "left",
                  "status-icon": ""
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_row, { gutter: 40 }, {
                      default: withCtx(() => [
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "\u7EED\u8D39\u65F6\u957F\uFF1A",
                              prop: "optionV1"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_el_select, {
                                  clearable: "",
                                  onChange: changeH0,
                                  modelValue: formData.optionV1,
                                  "onUpdate:modelValue": ($event) => formData.optionV1 = $event,
                                  placeholder: "\u8BF7\u9009\u62E9\u7EED\u8D39\u65F6\u957F"
                                }, {
                                  default: withCtx(() => [
                                    (openBlock(true), createBlock(Fragment, null, renderList(formData.option1, (item, index) => {
                                      return openBlock(), createBlock(_component_el_option, {
                                        label: item.label,
                                        key: index,
                                        value: item.value
                                      }, null, 8, ["label", "value"]);
                                    }), 128))
                                  ]),
                                  _: 1
                                }, 8, ["modelValue", "onUpdate:modelValue"])
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, { label: "IP\u5730\u5740\uFF1A" }, {
                              default: withCtx(() => {
                                var _a;
                                return [
                                  createTextVNode(toDisplayString(((_a = unref(server).serverDetail) == null ? void 0 : _a.publicIp) || "\u6682\u65E0\u6570\u636E"), 1)
                                ];
                              }),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, { label: "\u5230\u671F\u65F6\u95F4\uFF1A" }, {
                              default: withCtx(() => {
                                var _a;
                                return [
                                  createVNode("p", { class: "text-black font-medium mb-3" }, toDisplayString(unref(useDateFormat)((_a = unref(server).serverDetail) == null ? void 0 : _a.endTime, "YYYY-MM-DD HH:mm:ss")), 1)
                                ];
                              }),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, { label: "\u7EED\u8D39\u540E\u5230\u671F\u65F6\u95F4\uFF1A" }, {
                              default: withCtx(() => [
                                createVNode("p", { class: "text-black font-medium mb-3" }, toDisplayString(formData.orderExpiresTime), 1)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, { label: "\u539F\u4EF7\uFF1A" }, {
                              default: withCtx(() => [
                                createVNode("p", { class: "text-gray-500 line-through mb-3" }, toDisplayString(formData.orderOriginalPrice) + "\u5143", 1)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, { label: "\u8D39\u7528\uFF1A" }, {
                              default: withCtx(() => [
                                createVNode("p", { class: "text-xl text-red-600 font-bold" }, toDisplayString(formData.renewPrice) + "\u5143", 1)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["model", "rules"])
              ];
            }
          }),
          _: 1
        }, _parent));
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const renewalDialog = /* @__PURE__ */ _export_sfc$1(_sfc_main$1, [["__scopeId", "data-v-78486ab0"]]);
const renewalDialog$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: renewalDialog
}, Symbol.toStringTag, { value: "Module" }));
const upCpuStore = defineStore("upCpu", () => {
  const ruleForm = reactive({
    // 当前CPU核数是：
    optionV1: null,
    option1: [],
    // 当前内存配置是：
    optionV2: null,
    option2: [],
    optionV3: null,
    optionV4: null,
    optionV5: null,
    originalPrice: 0,
    reducePrice: 0,
    defenseSize: [],
    hardDiskStep: 0,
    radiosV1: "0",
    bandwidthMinSize: 0,
    bandwidthMaxSize: 0,
    hardDiskMinSize: 0,
    hardDiskMaxSize: 0,
    radios1: [
      {
        value: "0",
        label: "\u4E0D\u6263\u9664"
      },
      {
        value: "1",
        label: "\u81EA\u52A8\u8BA1\u7B97"
      },
      {
        value: "2",
        label: "\u5176\u4ED6\u91D1\u989D"
      }
    ],
    optionObj: {
      optionV1: null,
      optionV2: null,
      option1: [],
      option2: []
    }
  });
  function deduplicateArrayByKey(data, key) {
    const seen = /* @__PURE__ */ new Set();
    return data.filter((item) => {
      const value = item[key];
      if (seen.has(value)) {
        return false;
      }
      seen.add(value);
      return true;
    });
  }
  const getLineDetail = async (id, cpu, ram, bandwidth, hardDisks, defense) => {
    const { data: res } = await useApiFetch(`/member/line/detail?id=${id}`);
    console.log(res, "YYYYYYYY\u672A\u5B9A\u4E49");
    if (res.code === 200) {
      if (res.data.serverLineSkuList.length !== 0) {
        const deduplicatedData = deduplicateArrayByKey(res.data.serverLineSkuList, "cpu");
        console.log(deduplicatedData);
        ruleForm.optionV1 = Number(cpu);
        ruleForm.optionV2 = Number(ram);
        ruleForm.bandwidthMinSize = res.data.bandwidthMinSize;
        ruleForm.bandwidthMaxSize = res.data.bandwidthMaxSize;
        console.log(
          res.data.bandwidthMaxSize,
          "res.data.bandwidthMaxSizeres.data.bandwidthMaxSizeres.data.bandwidthMaxSize"
        );
        ruleForm.hardDiskMinSize = res.data.hardDiskMinSize;
        ruleForm.hardDiskMaxSize = res.data.hardDiskMaxSize;
        ruleForm.hardDiskStep = res.data.hardDiskStep;
        ruleForm.defenseSize = res.data.defenseSize.split(",").map((item) => {
          return {
            value: Number(item),
            label: `${item}G`
          };
        });
        ruleForm.option1 = deduplicatedData.map((item) => {
          return {
            value: item.cpu,
            label: `${item.cpu}\u6838`,
            disabled: Number(cpu) > item.cpu ? true : false
          };
        });
        console.log(ruleForm.option1, ruleForm.optionV1, "ruleForm.option1ruleForm.option1ruleForm.option1");
        ruleForm.optionV4 = Number(bandwidth);
        ruleForm.optionV3 = Number(hardDisks);
        ruleForm.optionV5 = Number(defense);
      }
    }
  };
  const upCpuH = async (data) => {
    const res = await useApiFetch("/member/order/upgrade/cpu-ram", { method: "post", body: data });
    return res;
  };
  const upbandwidthH = async (data) => {
    const res = await useApiFetch("/member/order/upgrade/bandwidth", { method: "post", body: data });
    return res;
  };
  const uphardDisksH = async (data) => {
    const res = await useApiFetch("/member/order/upgrade/harddisk", { method: "post", body: data });
    return res;
  };
  const updefenseH = async (data) => {
    const res = await useApiFetch("/member/order/upgrade/harddisk", { method: "post", body: data });
    return res;
  };
  const cpuClickH = async (data) => {
    ruleForm.optionV2 = null;
    const { data: res } = await useApiFetch("/member/line/sku/cpu", {
      params: {
        lineId: data.lineId,
        // 线路id
        cpu: data.cpu
        // cpu
      }
    });
    if (res.code === 200) {
      console.log(Number(data.cpu), ruleForm.optionV1, "MMMMMMMMMMMMMMM");
      if (Number(data.routeCpu) === ruleForm.optionV1) {
        ruleForm.option2 = res.data.map((item) => {
          return {
            value: item.ram,
            label: `${item.ram}G`,
            disabled: Number(data.ram) >= item.ram ? true : false
          };
        });
      } else {
        ruleForm.option2 = res.data.map((item) => {
          return {
            value: item.ram,
            label: `${item.ram}G`,
            disabled: false
          };
        });
      }
    }
  };
  const computedCpuPriceH = async (data) => {
    const { data: res } = await useApiFetch("/member/calculate/upgrade/cpu-ram", { method: "post", body: data });
    console.log(res, ":::::::::");
    if (res.code === 200) {
      console.log(res.data.orderPayPrice, "\u8BA1\u7B97\u5347\u7EA7\u540E\u7684cpu\u4EF7\u683C");
      ruleForm.reducePrice = res.data.orderPayPrice || 0;
      console.log(ruleForm.reducePrice, "AAAAAAAAAAAAAAAAAAAAAAAa");
    }
  };
  const computedbandwidthPriceH = async (data) => {
    const { data: res } = await useApiFetch("/member/calculate/upgrade/bandwidth", { method: "post", body: data });
    console.log(res, "\u8BA1\u7B97\u5347\u7EA7\u540E\u7684cpu\u4EF7\u683C");
    if (res.code === 200) {
      ruleForm.reducePrice = res.data.orderPayPrice || 0;
      console.log(ruleForm.reducePrice, "MMMMMMMMMMMMMMMMMMMMMMMMMMMMMM", res);
    }
  };
  const computedhardDisksPriceH = async (data) => {
    const { data: res } = await useApiFetch("/member/calculate/upgrade/harddisk", { method: "post", body: data });
    console.log(res, "\u8BA1\u7B97\u5347\u7EA7\u540E\u7684cpu\u4EF7\u683C");
    if (res.code === 200) {
      ruleForm.reducePrice = res.data.orderPayPrice || 0;
    }
  };
  const computeddefensesPriceH = async (data) => {
    const { data: res } = await useApiFetch("/member/calculate/upgrade/defense", { method: "post", body: data });
    console.log(res, "\u8BA1\u7B97\u5347\u7EA7\u540E\u7684cpu\u4EF7\u683C");
    if (res.code === 200) {
      ruleForm.reducePrice = res.data.orderPayPrice || 0;
    }
  };
  return {
    ruleForm,
    getLineDetail,
    cpuClickH,
    computedCpuPriceH,
    computedbandwidthPriceH,
    computedhardDisksPriceH,
    computeddefensesPriceH,
    upCpuH,
    upbandwidthH,
    uphardDisksH,
    updefenseH
  };
});
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "updateCof-dialog",
  __ssrInlineRender: true,
  setup(__props, { expose: __expose }) {
    const { ready } = useTimeout(1e3, { controls: true });
    const upCpu = upCpuStore();
    useRouter();
    const route = useRoute();
    const userInfo = computed(() => useState("userInfo").value);
    const server = serverStore();
    let isLastStep = ref(false);
    watchEffect(async () => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
      if (isLastStep.value) {
        await upCpu.getLineDetail(
          route.query.lineId,
          (_a = server.serverDetail) == null ? void 0 : _a.cpu,
          (_b = server.serverDetail) == null ? void 0 : _b.ram,
          (_c = server.serverDetail) == null ? void 0 : _c.bandwidth,
          (_d = server.serverDetail) == null ? void 0 : _d.hardDisks,
          (_e = server.serverDetail) == null ? void 0 : _e.defense
        );
        await upCpu.cpuClickH({
          cpu: (_f = server.serverDetail) == null ? void 0 : _f.cpu,
          lineId: route.query.lineId,
          ram: (_g = server.serverDetail) == null ? void 0 : _g.ram,
          routeCpu: (_h = server.serverDetail) == null ? void 0 : _h.cpu
        });
        upCpu.ruleForm.optionV1 = (_i = server.serverDetail) == null ? void 0 : _i.cpu;
        upCpu.ruleForm.optionV2 = (_j = server.serverDetail) == null ? void 0 : _j.ram;
      }
    });
    let flag = ref(0);
    const upgradeOptions = [
      {
        value: 1,
        title: "\u914D\u7F6E\u5347\u7EA7",
        content: "\u652F\u6301 CPU \u548C\u5185\u5B58\u914D\u7F6E\u5347\u7EA7\uFF0C\u8BA9\u4E91\u670D\u52A1\u5668\u66F4\u9AD8\u6548\u3002",
        action: "\u7ACB\u5373\u914D\u7F6E\u5347\u7EA7",
        icon: "mdi:cpu-64-bit"
        // 配置升级图标
      },
      {
        value: 2,
        title: "\u5E26\u5BBD\u5347\u7EA7",
        content: "\u5347\u7EA7\u4E91\u670D\u52A1\u5668\u5E26\u5BBD\uFF0C\u6EE1\u8DB3\u66F4\u9AD8\u7F51\u7EDC\u9700\u6C42\u3002",
        action: "\u7ACB\u5373\u5E26\u5BBD\u5347\u7EA7",
        icon: "mdi:network"
        // 带宽升级图标
      },
      {
        value: 3,
        title: "\u786C\u76D8\u5347\u7EA7",
        content: "\u6269\u5C55\u4E91\u670D\u52A1\u5668\u78C1\u76D8\u5BB9\u91CF\uFF0C\u6EE1\u8DB3\u66F4\u591A\u5B58\u50A8\u9700\u6C42\u3002",
        action: "\u7ACB\u5373\u78C1\u76D8\u5347\u7EA7",
        icon: "mdi:harddisk"
        // 磁盘升级图标
      },
      {
        value: 4,
        title: "\u9632\u5FA1\u5347\u7EA7",
        content: "\u63D0\u5347\u4E91\u670D\u52A1\u5668\u7684\u5B89\u5168\u6027\uFF0C\u6DFB\u52A0\u9AD8\u7EA7\u9632\u706B\u5899\u9632\u5FA1\u3002",
        action: "\u7ACB\u5373\u9632\u5FA1\u5347\u7EA7",
        icon: "mdi:shield-lock"
        // 防御升级图标
      }
    ];
    const formSize = ref("default");
    const ruleFormRef = ref();
    const changeH0 = async (v) => {
      var _a, _b;
      console.log(v);
      await upCpu.cpuClickH({
        cpu: v,
        lineId: route.query.lineId,
        ram: (_a = server.serverDetail) == null ? void 0 : _a.ram,
        routeCpu: (_b = server.serverDetail) == null ? void 0 : _b.cpu
      });
      reCount();
    };
    const changeH1 = () => {
      reCount();
    };
    const validator0 = (rule, value, callback) => {
      if (value === null || value === void 0) {
        callback(new Error("\u8BF7\u9009\u62E9CPU"));
      } else {
        callback();
      }
    };
    const validator1 = (rule, value, callback) => {
      if (value === null || value === void 0) {
        callback(new Error("\u8BF7\u9009\u62E9\u5185\u5B58"));
      } else {
        callback();
      }
    };
    const validator2 = (rule, value, callback) => {
      if (value === null) {
        callback(new Error("\u8BF7\u8F93\u5165CPU\u78C1\u76D8"));
      } else {
        callback();
      }
    };
    const validator3 = (rule, value, callback) => {
      if (value === null) {
        callback(new Error("\u8BF7\u8F93\u5165\u5E26\u5BBD"));
      } else {
        callback();
      }
    };
    const validator4 = (rule, value, callback) => {
      if (value === null) {
        callback(new Error("\u8BF7\u8F93\u5165\u9632\u5FA1"));
      } else {
        callback();
      }
    };
    const validator5 = (rule, value, callback) => {
      if (value === null) {
        callback(new Error("\u8BF7\u8F93\u5165\u81EA\u5B9A\u4E49\u4EF7\u683C"));
      } else {
        callback();
      }
    };
    const rules = reactive({
      optionV1: [
        {
          required: true,
          validator: validator0,
          trigger: "change"
        }
      ],
      optionV2: [
        {
          required: true,
          validator: validator1,
          trigger: "change"
        }
      ],
      optionV3: [
        {
          required: true,
          trigger: "change",
          validator: validator2
        }
      ],
      optionV4: [
        {
          required: true,
          trigger: "change",
          validator: validator3
        }
      ],
      optionV5: [
        {
          required: true,
          trigger: "change",
          validator: validator4
        }
      ],
      reducePrice: [
        {
          required: true,
          trigger: "change",
          validator: validator5
        }
      ]
    });
    let loading = ref(false);
    const debouncedFn = useDebounceFn(async () => {
      console.log("\u6570\u636E\u53D8\u5316\u4E86");
      if (isLastStep.value) {
        const isPass = await ruleFormRef.value.validate((valid, fields) => {
          new Promise((resolve, reject) => {
            if (valid) {
              resolve(true);
            } else {
              resolve(false);
            }
          });
        });
        if (isPass) {
          if (flag.value === 0) {
            console.log("DDDDDDDDDDDDDDDDDDD");
            await upCpu.computedCpuPriceH({
              serverId: route.query.id,
              lineId: route.query.lineId,
              cpu: upCpu.ruleForm.optionV1,
              ram: upCpu.ruleForm.optionV2
            });
            loading.value = false;
          } else if (flag.value === 1) {
            await upCpu.computedbandwidthPriceH({
              serverId: route.query.id,
              bandwidth: Number(upCpu.ruleForm.optionV4)
            });
            console.log("\u5E26\u5BBD\u5347\u7EA7\u8BA1\u7B97\u4EF7\u683C");
            loading.value = false;
          } else if (flag.value === 2) {
            await upCpu.computedhardDisksPriceH({
              serverId: route.query.id,
              harddisks: Number(upCpu.ruleForm.optionV3)
            });
            loading.value = false;
          } else if (flag.value === 3) {
            await upCpu.computeddefensesPriceH({
              serverId: route.query.id,
              defense: Number(upCpu.ruleForm.optionV5)
            });
            loading.value = false;
          }
        }
      }
    }, 1500);
    const reCount = async () => {
      loading.value = true;
      await debouncedFn();
    };
    const handlerConfirm = async () => {
      if (flag.value === 0) {
        const res = await upCpu.upCpuH({
          serverId: route.query.id,
          lineId: route.query.lineId,
          cpu: upCpu.ruleForm.optionV1,
          ram: upCpu.ruleForm.optionV2
        });
        return res;
      } else if (flag.value === 1) {
        const res = await upCpu.upbandwidthH({
          bandwidth: upCpu.ruleForm.optionV4,
          serverId: route.query.id
        });
        console.log("\u5E26\u5BBD\u5347\u7EA7\u8BA1\u7B97\u4EF7\u683C");
        return res;
      } else if (flag.value === 2) {
        console.log("\u78C1\u76D8\u5347\u7EA7\u8BA1\u7B97\u4EF7\u683C");
        const res = await upCpu.uphardDisksH({
          harddisks: upCpu.ruleForm.optionV3,
          serverId: route.query.id
        });
        return res;
      } else if (flag.value === 3) {
        console.log("\u9632\u5FA1\u5347\u7EA7\u8BA1\u7B97\u4EF7\u683C");
        const res = await upCpu.updefenseH({
          defense: upCpu.ruleForm.optionV5,
          serverId: route.query.id
        });
        return res;
      }
    };
    __expose({
      ruleFormRef,
      ruleForm: upCpu.ruleForm,
      handlerConfirm,
      lineId: route.query.lineId,
      serverId: route.query.id,
      isLastStep
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_card = ElCard;
      const _component_el_skeleton = ElSkeleton;
      const _component_Icon = __nuxt_component_1;
      const _component_el_form = ElForm;
      const _component_el_row = ElRow;
      const _component_el_col = ElCol;
      const _component_el_form_item = ElFormItem;
      const _component_el_select = ElSelect;
      const _component_el_option = ElOption;
      const _component_el_tag = ElTag;
      const _component_el_input_number = ElInputNumber;
      const _component_el_divider = ElDivider;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "dialog1 flex-col" }, _attrs))} data-v-a4ea1e8c>`);
      if (!unref(ready)) {
        _push(ssrRenderComponent(_component_el_card, { shadow: "never" }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_el_skeleton, {
                rows: 5,
                animated: ""
              }, null, _parent2, _scopeId));
            } else {
              return [
                createVNode(_component_el_skeleton, {
                  rows: 5,
                  animated: ""
                })
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(ssrRenderComponent(_component_el_card, { shadow: "never" }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              if (!unref(isLastStep)) {
                _push2(`<div class="grid grid-cols-2 gap-3" data-v-a4ea1e8c${_scopeId}><!--[-->`);
                ssrRenderList(upgradeOptions, (item, index) => {
                  _push2(ssrRenderComponent(_component_el_card, {
                    shadow: "never",
                    key: index,
                    onClick: ($event) => isRef(flag) ? flag.value = index : flag = index,
                    class: unref(flag) === index ? "isactive" : ""
                  }, {
                    header: withCtx((_2, _push3, _parent3, _scopeId2) => {
                      if (_push3) {
                        _push3(`<div class="card-header flex items-center gap-3" data-v-a4ea1e8c${_scopeId2}><span data-v-a4ea1e8c${_scopeId2}>`);
                        _push3(ssrRenderComponent(_component_Icon, {
                          name: item.icon,
                          class: "text-[22px]"
                        }, null, _parent3, _scopeId2));
                        _push3(`</span><span class="text-[18px] font-[600]" data-v-a4ea1e8c${_scopeId2}>${ssrInterpolate(item.title)}</span></div>`);
                      } else {
                        return [
                          createVNode("div", { class: "card-header flex items-center gap-3" }, [
                            createVNode("span", null, [
                              createVNode(_component_Icon, {
                                name: item.icon,
                                class: "text-[22px]"
                              }, null, 8, ["name"])
                            ]),
                            createVNode("span", { class: "text-[18px] font-[600]" }, toDisplayString(item.title), 1)
                          ])
                        ];
                      }
                    }),
                    footer: withCtx((_2, _push3, _parent3, _scopeId2) => {
                      if (_push3) {
                        _push3(`${ssrInterpolate(item.action)}`);
                      } else {
                        return [
                          createTextVNode(toDisplayString(item.action), 1)
                        ];
                      }
                    }),
                    default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                      if (_push3) {
                        _push3(` ${ssrInterpolate(item.content)} `);
                      } else {
                        return [
                          createTextVNode(" " + toDisplayString(item.content) + " ", 1)
                        ];
                      }
                    }),
                    _: 2
                  }, _parent2, _scopeId));
                });
                _push2(`<!--]--></div>`);
              } else {
                _push2(ssrRenderComponent(_component_el_form, {
                  ref_key: "ruleFormRef",
                  ref: ruleFormRef,
                  model: unref(upCpu).ruleForm,
                  rules,
                  class: "demo-upCpu.ruleForm",
                  size: formSize.value,
                  "label-position": "left",
                  "status-icon": ""
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      if (unref(flag) === 0) {
                        _push3(ssrRenderComponent(_component_el_row, { gutter: 40 }, {
                          default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                            if (_push4) {
                              _push4(ssrRenderComponent(_component_el_col, { span: 24 }, {
                                default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                                  var _a, _b;
                                  if (_push5) {
                                    _push5(ssrRenderComponent(_component_el_form_item, {
                                      label: `\u5F53\u524DCPU\u6838\u6570\u662F\uFF1A${(_a = unref(server).serverDetail) == null ? void 0 : _a.cpu}\u6838`,
                                      prop: "optionV1"
                                    }, {
                                      default: withCtx((_5, _push6, _parent6, _scopeId5) => {
                                        if (_push6) {
                                          _push6(ssrRenderComponent(_component_el_select, {
                                            clearable: "",
                                            onChange: changeH0,
                                            modelValue: unref(upCpu).ruleForm.optionV1,
                                            "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.optionV1 = $event,
                                            placeholder: "\u8BF7\u9009\u62E9CPU"
                                          }, {
                                            default: withCtx((_6, _push7, _parent7, _scopeId6) => {
                                              if (_push7) {
                                                _push7(`<!--[-->`);
                                                ssrRenderList(unref(upCpu).ruleForm.option1, (item, index) => {
                                                  _push7(ssrRenderComponent(_component_el_option, {
                                                    label: item.label,
                                                    key: index,
                                                    value: item.value,
                                                    disabled: item.disabled
                                                  }, {
                                                    default: withCtx((_7, _push8, _parent8, _scopeId7) => {
                                                      if (_push8) {
                                                        if (!item.disabled) {
                                                          _push8(`<div class="flex items-center" data-v-a4ea1e8c${_scopeId7}>${ssrInterpolate(item.label)}</div>`);
                                                        } else {
                                                          _push8(`<div class="flex items-center gap-x-3" data-v-a4ea1e8c${_scopeId7}><span data-v-a4ea1e8c${_scopeId7}>${ssrInterpolate(item.label)}</span>`);
                                                          _push8(ssrRenderComponent(_component_el_tag, {
                                                            type: "warning",
                                                            size: "small"
                                                          }, {
                                                            default: withCtx((_8, _push9, _parent9, _scopeId8) => {
                                                              if (_push9) {
                                                                _push9(`\u4E0D\u80FD\u9009\u62E9\u6BD4\u73B0\u5728\u5C0F\u7684\u914D\u7F6E`);
                                                              } else {
                                                                return [
                                                                  createTextVNode("\u4E0D\u80FD\u9009\u62E9\u6BD4\u73B0\u5728\u5C0F\u7684\u914D\u7F6E")
                                                                ];
                                                              }
                                                            }),
                                                            _: 2
                                                          }, _parent8, _scopeId7));
                                                          _push8(`</div>`);
                                                        }
                                                      } else {
                                                        return [
                                                          !item.disabled ? (openBlock(), createBlock("div", {
                                                            key: 0,
                                                            class: "flex items-center"
                                                          }, toDisplayString(item.label), 1)) : (openBlock(), createBlock("div", {
                                                            key: 1,
                                                            class: "flex items-center gap-x-3"
                                                          }, [
                                                            createVNode("span", null, toDisplayString(item.label), 1),
                                                            createVNode(_component_el_tag, {
                                                              type: "warning",
                                                              size: "small"
                                                            }, {
                                                              default: withCtx(() => [
                                                                createTextVNode("\u4E0D\u80FD\u9009\u62E9\u6BD4\u73B0\u5728\u5C0F\u7684\u914D\u7F6E")
                                                              ]),
                                                              _: 1
                                                            })
                                                          ]))
                                                        ];
                                                      }
                                                    }),
                                                    _: 2
                                                  }, _parent7, _scopeId6));
                                                });
                                                _push7(`<!--]-->`);
                                              } else {
                                                return [
                                                  (openBlock(true), createBlock(Fragment, null, renderList(unref(upCpu).ruleForm.option1, (item, index) => {
                                                    return openBlock(), createBlock(_component_el_option, {
                                                      label: item.label,
                                                      key: index,
                                                      value: item.value,
                                                      disabled: item.disabled
                                                    }, {
                                                      default: withCtx(() => [
                                                        !item.disabled ? (openBlock(), createBlock("div", {
                                                          key: 0,
                                                          class: "flex items-center"
                                                        }, toDisplayString(item.label), 1)) : (openBlock(), createBlock("div", {
                                                          key: 1,
                                                          class: "flex items-center gap-x-3"
                                                        }, [
                                                          createVNode("span", null, toDisplayString(item.label), 1),
                                                          createVNode(_component_el_tag, {
                                                            type: "warning",
                                                            size: "small"
                                                          }, {
                                                            default: withCtx(() => [
                                                              createTextVNode("\u4E0D\u80FD\u9009\u62E9\u6BD4\u73B0\u5728\u5C0F\u7684\u914D\u7F6E")
                                                            ]),
                                                            _: 1
                                                          })
                                                        ]))
                                                      ]),
                                                      _: 2
                                                    }, 1032, ["label", "value", "disabled"]);
                                                  }), 128))
                                                ];
                                              }
                                            }),
                                            _: 1
                                          }, _parent6, _scopeId5));
                                        } else {
                                          return [
                                            createVNode(_component_el_select, {
                                              clearable: "",
                                              onChange: changeH0,
                                              modelValue: unref(upCpu).ruleForm.optionV1,
                                              "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.optionV1 = $event,
                                              placeholder: "\u8BF7\u9009\u62E9CPU"
                                            }, {
                                              default: withCtx(() => [
                                                (openBlock(true), createBlock(Fragment, null, renderList(unref(upCpu).ruleForm.option1, (item, index) => {
                                                  return openBlock(), createBlock(_component_el_option, {
                                                    label: item.label,
                                                    key: index,
                                                    value: item.value,
                                                    disabled: item.disabled
                                                  }, {
                                                    default: withCtx(() => [
                                                      !item.disabled ? (openBlock(), createBlock("div", {
                                                        key: 0,
                                                        class: "flex items-center"
                                                      }, toDisplayString(item.label), 1)) : (openBlock(), createBlock("div", {
                                                        key: 1,
                                                        class: "flex items-center gap-x-3"
                                                      }, [
                                                        createVNode("span", null, toDisplayString(item.label), 1),
                                                        createVNode(_component_el_tag, {
                                                          type: "warning",
                                                          size: "small"
                                                        }, {
                                                          default: withCtx(() => [
                                                            createTextVNode("\u4E0D\u80FD\u9009\u62E9\u6BD4\u73B0\u5728\u5C0F\u7684\u914D\u7F6E")
                                                          ]),
                                                          _: 1
                                                        })
                                                      ]))
                                                    ]),
                                                    _: 2
                                                  }, 1032, ["label", "value", "disabled"]);
                                                }), 128))
                                              ]),
                                              _: 1
                                            }, 8, ["modelValue", "onUpdate:modelValue"])
                                          ];
                                        }
                                      }),
                                      _: 1
                                    }, _parent5, _scopeId4));
                                  } else {
                                    return [
                                      createVNode(_component_el_form_item, {
                                        label: `\u5F53\u524DCPU\u6838\u6570\u662F\uFF1A${(_b = unref(server).serverDetail) == null ? void 0 : _b.cpu}\u6838`,
                                        prop: "optionV1"
                                      }, {
                                        default: withCtx(() => [
                                          createVNode(_component_el_select, {
                                            clearable: "",
                                            onChange: changeH0,
                                            modelValue: unref(upCpu).ruleForm.optionV1,
                                            "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.optionV1 = $event,
                                            placeholder: "\u8BF7\u9009\u62E9CPU"
                                          }, {
                                            default: withCtx(() => [
                                              (openBlock(true), createBlock(Fragment, null, renderList(unref(upCpu).ruleForm.option1, (item, index) => {
                                                return openBlock(), createBlock(_component_el_option, {
                                                  label: item.label,
                                                  key: index,
                                                  value: item.value,
                                                  disabled: item.disabled
                                                }, {
                                                  default: withCtx(() => [
                                                    !item.disabled ? (openBlock(), createBlock("div", {
                                                      key: 0,
                                                      class: "flex items-center"
                                                    }, toDisplayString(item.label), 1)) : (openBlock(), createBlock("div", {
                                                      key: 1,
                                                      class: "flex items-center gap-x-3"
                                                    }, [
                                                      createVNode("span", null, toDisplayString(item.label), 1),
                                                      createVNode(_component_el_tag, {
                                                        type: "warning",
                                                        size: "small"
                                                      }, {
                                                        default: withCtx(() => [
                                                          createTextVNode("\u4E0D\u80FD\u9009\u62E9\u6BD4\u73B0\u5728\u5C0F\u7684\u914D\u7F6E")
                                                        ]),
                                                        _: 1
                                                      })
                                                    ]))
                                                  ]),
                                                  _: 2
                                                }, 1032, ["label", "value", "disabled"]);
                                              }), 128))
                                            ]),
                                            _: 1
                                          }, 8, ["modelValue", "onUpdate:modelValue"])
                                        ]),
                                        _: 1
                                      }, 8, ["label"])
                                    ];
                                  }
                                }),
                                _: 1
                              }, _parent4, _scopeId3));
                              _push4(ssrRenderComponent(_component_el_col, { span: 24 }, {
                                default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                                  var _a, _b;
                                  if (_push5) {
                                    _push5(ssrRenderComponent(_component_el_form_item, {
                                      label: `\u5F53\u524D\u5185\u5B58\u914D\u7F6E\u662F\uFF1A${((_a = unref(server).serverDetail) == null ? void 0 : _a.ram) || 0}G`,
                                      prop: "optionV2"
                                    }, {
                                      default: withCtx((_5, _push6, _parent6, _scopeId5) => {
                                        if (_push6) {
                                          _push6(ssrRenderComponent(_component_el_select, {
                                            clearable: "",
                                            onChange: changeH1,
                                            modelValue: unref(upCpu).ruleForm.optionV2,
                                            "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.optionV2 = $event,
                                            placeholder: "\u8BF7\u9009\u62E9\u5185\u5B58"
                                          }, {
                                            default: withCtx((_6, _push7, _parent7, _scopeId6) => {
                                              if (_push7) {
                                                _push7(`<!--[-->`);
                                                ssrRenderList(unref(upCpu).ruleForm.option2, (item, index) => {
                                                  _push7(ssrRenderComponent(_component_el_option, {
                                                    label: item.label,
                                                    key: index,
                                                    value: item.value,
                                                    disabled: item.disabled
                                                  }, {
                                                    default: withCtx((_7, _push8, _parent8, _scopeId7) => {
                                                      if (_push8) {
                                                        if (!item.disabled) {
                                                          _push8(`<div class="flex items-center" data-v-a4ea1e8c${_scopeId7}>${ssrInterpolate(item.label)}</div>`);
                                                        } else {
                                                          _push8(`<div class="flex items-center gap-x-3" data-v-a4ea1e8c${_scopeId7}><span data-v-a4ea1e8c${_scopeId7}>${ssrInterpolate(item.label)}</span>`);
                                                          _push8(ssrRenderComponent(_component_el_tag, {
                                                            type: "warning",
                                                            size: "small"
                                                          }, {
                                                            default: withCtx((_8, _push9, _parent9, _scopeId8) => {
                                                              if (_push9) {
                                                                _push9(`\u4E0D\u80FD\u9009\u62E9\u6BD4\u73B0\u5728\u5C0F\u7684\u914D\u7F6E`);
                                                              } else {
                                                                return [
                                                                  createTextVNode("\u4E0D\u80FD\u9009\u62E9\u6BD4\u73B0\u5728\u5C0F\u7684\u914D\u7F6E")
                                                                ];
                                                              }
                                                            }),
                                                            _: 2
                                                          }, _parent8, _scopeId7));
                                                          _push8(`</div>`);
                                                        }
                                                      } else {
                                                        return [
                                                          !item.disabled ? (openBlock(), createBlock("div", {
                                                            key: 0,
                                                            class: "flex items-center"
                                                          }, toDisplayString(item.label), 1)) : (openBlock(), createBlock("div", {
                                                            key: 1,
                                                            class: "flex items-center gap-x-3"
                                                          }, [
                                                            createVNode("span", null, toDisplayString(item.label), 1),
                                                            createVNode(_component_el_tag, {
                                                              type: "warning",
                                                              size: "small"
                                                            }, {
                                                              default: withCtx(() => [
                                                                createTextVNode("\u4E0D\u80FD\u9009\u62E9\u6BD4\u73B0\u5728\u5C0F\u7684\u914D\u7F6E")
                                                              ]),
                                                              _: 1
                                                            })
                                                          ]))
                                                        ];
                                                      }
                                                    }),
                                                    _: 2
                                                  }, _parent7, _scopeId6));
                                                });
                                                _push7(`<!--]-->`);
                                              } else {
                                                return [
                                                  (openBlock(true), createBlock(Fragment, null, renderList(unref(upCpu).ruleForm.option2, (item, index) => {
                                                    return openBlock(), createBlock(_component_el_option, {
                                                      label: item.label,
                                                      key: index,
                                                      value: item.value,
                                                      disabled: item.disabled
                                                    }, {
                                                      default: withCtx(() => [
                                                        !item.disabled ? (openBlock(), createBlock("div", {
                                                          key: 0,
                                                          class: "flex items-center"
                                                        }, toDisplayString(item.label), 1)) : (openBlock(), createBlock("div", {
                                                          key: 1,
                                                          class: "flex items-center gap-x-3"
                                                        }, [
                                                          createVNode("span", null, toDisplayString(item.label), 1),
                                                          createVNode(_component_el_tag, {
                                                            type: "warning",
                                                            size: "small"
                                                          }, {
                                                            default: withCtx(() => [
                                                              createTextVNode("\u4E0D\u80FD\u9009\u62E9\u6BD4\u73B0\u5728\u5C0F\u7684\u914D\u7F6E")
                                                            ]),
                                                            _: 1
                                                          })
                                                        ]))
                                                      ]),
                                                      _: 2
                                                    }, 1032, ["label", "value", "disabled"]);
                                                  }), 128))
                                                ];
                                              }
                                            }),
                                            _: 1
                                          }, _parent6, _scopeId5));
                                        } else {
                                          return [
                                            createVNode(_component_el_select, {
                                              clearable: "",
                                              onChange: changeH1,
                                              modelValue: unref(upCpu).ruleForm.optionV2,
                                              "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.optionV2 = $event,
                                              placeholder: "\u8BF7\u9009\u62E9\u5185\u5B58"
                                            }, {
                                              default: withCtx(() => [
                                                (openBlock(true), createBlock(Fragment, null, renderList(unref(upCpu).ruleForm.option2, (item, index) => {
                                                  return openBlock(), createBlock(_component_el_option, {
                                                    label: item.label,
                                                    key: index,
                                                    value: item.value,
                                                    disabled: item.disabled
                                                  }, {
                                                    default: withCtx(() => [
                                                      !item.disabled ? (openBlock(), createBlock("div", {
                                                        key: 0,
                                                        class: "flex items-center"
                                                      }, toDisplayString(item.label), 1)) : (openBlock(), createBlock("div", {
                                                        key: 1,
                                                        class: "flex items-center gap-x-3"
                                                      }, [
                                                        createVNode("span", null, toDisplayString(item.label), 1),
                                                        createVNode(_component_el_tag, {
                                                          type: "warning",
                                                          size: "small"
                                                        }, {
                                                          default: withCtx(() => [
                                                            createTextVNode("\u4E0D\u80FD\u9009\u62E9\u6BD4\u73B0\u5728\u5C0F\u7684\u914D\u7F6E")
                                                          ]),
                                                          _: 1
                                                        })
                                                      ]))
                                                    ]),
                                                    _: 2
                                                  }, 1032, ["label", "value", "disabled"]);
                                                }), 128))
                                              ]),
                                              _: 1
                                            }, 8, ["modelValue", "onUpdate:modelValue"])
                                          ];
                                        }
                                      }),
                                      _: 1
                                    }, _parent5, _scopeId4));
                                  } else {
                                    return [
                                      createVNode(_component_el_form_item, {
                                        label: `\u5F53\u524D\u5185\u5B58\u914D\u7F6E\u662F\uFF1A${((_b = unref(server).serverDetail) == null ? void 0 : _b.ram) || 0}G`,
                                        prop: "optionV2"
                                      }, {
                                        default: withCtx(() => [
                                          createVNode(_component_el_select, {
                                            clearable: "",
                                            onChange: changeH1,
                                            modelValue: unref(upCpu).ruleForm.optionV2,
                                            "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.optionV2 = $event,
                                            placeholder: "\u8BF7\u9009\u62E9\u5185\u5B58"
                                          }, {
                                            default: withCtx(() => [
                                              (openBlock(true), createBlock(Fragment, null, renderList(unref(upCpu).ruleForm.option2, (item, index) => {
                                                return openBlock(), createBlock(_component_el_option, {
                                                  label: item.label,
                                                  key: index,
                                                  value: item.value,
                                                  disabled: item.disabled
                                                }, {
                                                  default: withCtx(() => [
                                                    !item.disabled ? (openBlock(), createBlock("div", {
                                                      key: 0,
                                                      class: "flex items-center"
                                                    }, toDisplayString(item.label), 1)) : (openBlock(), createBlock("div", {
                                                      key: 1,
                                                      class: "flex items-center gap-x-3"
                                                    }, [
                                                      createVNode("span", null, toDisplayString(item.label), 1),
                                                      createVNode(_component_el_tag, {
                                                        type: "warning",
                                                        size: "small"
                                                      }, {
                                                        default: withCtx(() => [
                                                          createTextVNode("\u4E0D\u80FD\u9009\u62E9\u6BD4\u73B0\u5728\u5C0F\u7684\u914D\u7F6E")
                                                        ]),
                                                        _: 1
                                                      })
                                                    ]))
                                                  ]),
                                                  _: 2
                                                }, 1032, ["label", "value", "disabled"]);
                                              }), 128))
                                            ]),
                                            _: 1
                                          }, 8, ["modelValue", "onUpdate:modelValue"])
                                        ]),
                                        _: 1
                                      }, 8, ["label"])
                                    ];
                                  }
                                }),
                                _: 1
                              }, _parent4, _scopeId3));
                            } else {
                              return [
                                createVNode(_component_el_col, { span: 24 }, {
                                  default: withCtx(() => {
                                    var _a;
                                    return [
                                      createVNode(_component_el_form_item, {
                                        label: `\u5F53\u524DCPU\u6838\u6570\u662F\uFF1A${(_a = unref(server).serverDetail) == null ? void 0 : _a.cpu}\u6838`,
                                        prop: "optionV1"
                                      }, {
                                        default: withCtx(() => [
                                          createVNode(_component_el_select, {
                                            clearable: "",
                                            onChange: changeH0,
                                            modelValue: unref(upCpu).ruleForm.optionV1,
                                            "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.optionV1 = $event,
                                            placeholder: "\u8BF7\u9009\u62E9CPU"
                                          }, {
                                            default: withCtx(() => [
                                              (openBlock(true), createBlock(Fragment, null, renderList(unref(upCpu).ruleForm.option1, (item, index) => {
                                                return openBlock(), createBlock(_component_el_option, {
                                                  label: item.label,
                                                  key: index,
                                                  value: item.value,
                                                  disabled: item.disabled
                                                }, {
                                                  default: withCtx(() => [
                                                    !item.disabled ? (openBlock(), createBlock("div", {
                                                      key: 0,
                                                      class: "flex items-center"
                                                    }, toDisplayString(item.label), 1)) : (openBlock(), createBlock("div", {
                                                      key: 1,
                                                      class: "flex items-center gap-x-3"
                                                    }, [
                                                      createVNode("span", null, toDisplayString(item.label), 1),
                                                      createVNode(_component_el_tag, {
                                                        type: "warning",
                                                        size: "small"
                                                      }, {
                                                        default: withCtx(() => [
                                                          createTextVNode("\u4E0D\u80FD\u9009\u62E9\u6BD4\u73B0\u5728\u5C0F\u7684\u914D\u7F6E")
                                                        ]),
                                                        _: 1
                                                      })
                                                    ]))
                                                  ]),
                                                  _: 2
                                                }, 1032, ["label", "value", "disabled"]);
                                              }), 128))
                                            ]),
                                            _: 1
                                          }, 8, ["modelValue", "onUpdate:modelValue"])
                                        ]),
                                        _: 1
                                      }, 8, ["label"])
                                    ];
                                  }),
                                  _: 1
                                }),
                                createVNode(_component_el_col, { span: 24 }, {
                                  default: withCtx(() => {
                                    var _a;
                                    return [
                                      createVNode(_component_el_form_item, {
                                        label: `\u5F53\u524D\u5185\u5B58\u914D\u7F6E\u662F\uFF1A${((_a = unref(server).serverDetail) == null ? void 0 : _a.ram) || 0}G`,
                                        prop: "optionV2"
                                      }, {
                                        default: withCtx(() => [
                                          createVNode(_component_el_select, {
                                            clearable: "",
                                            onChange: changeH1,
                                            modelValue: unref(upCpu).ruleForm.optionV2,
                                            "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.optionV2 = $event,
                                            placeholder: "\u8BF7\u9009\u62E9\u5185\u5B58"
                                          }, {
                                            default: withCtx(() => [
                                              (openBlock(true), createBlock(Fragment, null, renderList(unref(upCpu).ruleForm.option2, (item, index) => {
                                                return openBlock(), createBlock(_component_el_option, {
                                                  label: item.label,
                                                  key: index,
                                                  value: item.value,
                                                  disabled: item.disabled
                                                }, {
                                                  default: withCtx(() => [
                                                    !item.disabled ? (openBlock(), createBlock("div", {
                                                      key: 0,
                                                      class: "flex items-center"
                                                    }, toDisplayString(item.label), 1)) : (openBlock(), createBlock("div", {
                                                      key: 1,
                                                      class: "flex items-center gap-x-3"
                                                    }, [
                                                      createVNode("span", null, toDisplayString(item.label), 1),
                                                      createVNode(_component_el_tag, {
                                                        type: "warning",
                                                        size: "small"
                                                      }, {
                                                        default: withCtx(() => [
                                                          createTextVNode("\u4E0D\u80FD\u9009\u62E9\u6BD4\u73B0\u5728\u5C0F\u7684\u914D\u7F6E")
                                                        ]),
                                                        _: 1
                                                      })
                                                    ]))
                                                  ]),
                                                  _: 2
                                                }, 1032, ["label", "value", "disabled"]);
                                              }), 128))
                                            ]),
                                            _: 1
                                          }, 8, ["modelValue", "onUpdate:modelValue"])
                                        ]),
                                        _: 1
                                      }, 8, ["label"])
                                    ];
                                  }),
                                  _: 1
                                })
                              ];
                            }
                          }),
                          _: 1
                        }, _parent3, _scopeId2));
                      } else if (unref(flag) === 1) {
                        _push3(ssrRenderComponent(_component_el_row, { gutter: 40 }, {
                          default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                            if (_push4) {
                              _push4(ssrRenderComponent(_component_el_col, { span: 24 }, {
                                default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                                  var _a, _b;
                                  if (_push5) {
                                    _push5(ssrRenderComponent(_component_el_form_item, {
                                      label: `\u5F53\u524D\u5E26\u5BBD\u662F\uFF1A${((_a = unref(server).serverDetail) == null ? void 0 : _a.bandwidth) || 0}M`,
                                      prop: "optionV4"
                                    }, {
                                      default: withCtx((_5, _push6, _parent6, _scopeId5) => {
                                        var _a2, _b2;
                                        if (_push6) {
                                          _push6(ssrRenderComponent(_component_el_input_number, {
                                            style: { "width": "100%" },
                                            modelValue: unref(upCpu).ruleForm.optionV4,
                                            "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.optionV4 = $event,
                                            min: (_a2 = unref(server).serverDetail) == null ? void 0 : _a2.bandwidth,
                                            max: unref(upCpu).ruleForm.bandwidthMaxSize,
                                            placeholder: "\u8BF7\u8F93\u5165\u5E26\u5BBD",
                                            onChange: reCount
                                          }, null, _parent6, _scopeId5));
                                          _push6(`<div class="flex items-center text-gray-500 space-x-2" data-v-a4ea1e8c${_scopeId5}><span data-v-a4ea1e8c${_scopeId5}> \u6700\u5927\u53EF\u5347\u7EA7\u5230 <span data-v-a4ea1e8c${_scopeId5}>${ssrInterpolate(unref(upCpu).ruleForm.bandwidthMaxSize)}M</span></span></div>`);
                                        } else {
                                          return [
                                            createVNode(_component_el_input_number, {
                                              style: { "width": "100%" },
                                              modelValue: unref(upCpu).ruleForm.optionV4,
                                              "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.optionV4 = $event,
                                              min: (_b2 = unref(server).serverDetail) == null ? void 0 : _b2.bandwidth,
                                              max: unref(upCpu).ruleForm.bandwidthMaxSize,
                                              placeholder: "\u8BF7\u8F93\u5165\u5E26\u5BBD",
                                              onChange: reCount
                                            }, null, 8, ["modelValue", "onUpdate:modelValue", "min", "max"]),
                                            createVNode("div", { class: "flex items-center text-gray-500 space-x-2" }, [
                                              createVNode("span", null, [
                                                createTextVNode(" \u6700\u5927\u53EF\u5347\u7EA7\u5230 "),
                                                createVNode("span", null, toDisplayString(unref(upCpu).ruleForm.bandwidthMaxSize) + "M", 1)
                                              ])
                                            ])
                                          ];
                                        }
                                      }),
                                      _: 1
                                    }, _parent5, _scopeId4));
                                  } else {
                                    return [
                                      createVNode(_component_el_form_item, {
                                        label: `\u5F53\u524D\u5E26\u5BBD\u662F\uFF1A${((_b = unref(server).serverDetail) == null ? void 0 : _b.bandwidth) || 0}M`,
                                        prop: "optionV4"
                                      }, {
                                        default: withCtx(() => {
                                          var _a2;
                                          return [
                                            createVNode(_component_el_input_number, {
                                              style: { "width": "100%" },
                                              modelValue: unref(upCpu).ruleForm.optionV4,
                                              "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.optionV4 = $event,
                                              min: (_a2 = unref(server).serverDetail) == null ? void 0 : _a2.bandwidth,
                                              max: unref(upCpu).ruleForm.bandwidthMaxSize,
                                              placeholder: "\u8BF7\u8F93\u5165\u5E26\u5BBD",
                                              onChange: reCount
                                            }, null, 8, ["modelValue", "onUpdate:modelValue", "min", "max"]),
                                            createVNode("div", { class: "flex items-center text-gray-500 space-x-2" }, [
                                              createVNode("span", null, [
                                                createTextVNode(" \u6700\u5927\u53EF\u5347\u7EA7\u5230 "),
                                                createVNode("span", null, toDisplayString(unref(upCpu).ruleForm.bandwidthMaxSize) + "M", 1)
                                              ])
                                            ])
                                          ];
                                        }),
                                        _: 1
                                      }, 8, ["label"])
                                    ];
                                  }
                                }),
                                _: 1
                              }, _parent4, _scopeId3));
                            } else {
                              return [
                                createVNode(_component_el_col, { span: 24 }, {
                                  default: withCtx(() => {
                                    var _a;
                                    return [
                                      createVNode(_component_el_form_item, {
                                        label: `\u5F53\u524D\u5E26\u5BBD\u662F\uFF1A${((_a = unref(server).serverDetail) == null ? void 0 : _a.bandwidth) || 0}M`,
                                        prop: "optionV4"
                                      }, {
                                        default: withCtx(() => {
                                          var _a2;
                                          return [
                                            createVNode(_component_el_input_number, {
                                              style: { "width": "100%" },
                                              modelValue: unref(upCpu).ruleForm.optionV4,
                                              "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.optionV4 = $event,
                                              min: (_a2 = unref(server).serverDetail) == null ? void 0 : _a2.bandwidth,
                                              max: unref(upCpu).ruleForm.bandwidthMaxSize,
                                              placeholder: "\u8BF7\u8F93\u5165\u5E26\u5BBD",
                                              onChange: reCount
                                            }, null, 8, ["modelValue", "onUpdate:modelValue", "min", "max"]),
                                            createVNode("div", { class: "flex items-center text-gray-500 space-x-2" }, [
                                              createVNode("span", null, [
                                                createTextVNode(" \u6700\u5927\u53EF\u5347\u7EA7\u5230 "),
                                                createVNode("span", null, toDisplayString(unref(upCpu).ruleForm.bandwidthMaxSize) + "M", 1)
                                              ])
                                            ])
                                          ];
                                        }),
                                        _: 1
                                      }, 8, ["label"])
                                    ];
                                  }),
                                  _: 1
                                })
                              ];
                            }
                          }),
                          _: 1
                        }, _parent3, _scopeId2));
                      } else if (unref(flag) === 2) {
                        _push3(ssrRenderComponent(_component_el_row, { gutter: 40 }, {
                          default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                            if (_push4) {
                              _push4(ssrRenderComponent(_component_el_col, { span: 24 }, {
                                default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                                  var _a, _b;
                                  if (_push5) {
                                    _push5(ssrRenderComponent(_component_el_form_item, {
                                      label: `\u5F53\u524D\u786C\u76D8\u662F\uFF1A${((_a = unref(server).serverDetail) == null ? void 0 : _a.hardDisks) || 0}GB`,
                                      prop: "optionV3"
                                    }, {
                                      default: withCtx((_5, _push6, _parent6, _scopeId5) => {
                                        var _a2, _b2;
                                        if (_push6) {
                                          _push6(ssrRenderComponent(_component_el_input_number, {
                                            style: { "width": "100%" },
                                            modelValue: unref(upCpu).ruleForm.optionV3,
                                            "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.optionV3 = $event,
                                            min: (_a2 = unref(server).serverDetail) == null ? void 0 : _a2.hardDisks,
                                            max: unref(upCpu).ruleForm.hardDiskMaxSize,
                                            placeholder: "\u8BF7\u8F93\u5165\u786C\u76D8",
                                            step: unref(upCpu).ruleForm.hardDiskStep,
                                            "step-strictly": "",
                                            onChange: reCount
                                          }, null, _parent6, _scopeId5));
                                          _push6(`<div class="flex items-center text-gray-500 space-x-2" data-v-a4ea1e8c${_scopeId5}><span data-v-a4ea1e8c${_scopeId5}> \u6700\u5927\u53EF\u5347\u7EA7\u5230 <span data-v-a4ea1e8c${_scopeId5}>${ssrInterpolate(unref(upCpu).ruleForm.hardDiskMaxSize)}GB</span></span></div>`);
                                        } else {
                                          return [
                                            createVNode(_component_el_input_number, {
                                              style: { "width": "100%" },
                                              modelValue: unref(upCpu).ruleForm.optionV3,
                                              "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.optionV3 = $event,
                                              min: (_b2 = unref(server).serverDetail) == null ? void 0 : _b2.hardDisks,
                                              max: unref(upCpu).ruleForm.hardDiskMaxSize,
                                              placeholder: "\u8BF7\u8F93\u5165\u786C\u76D8",
                                              step: unref(upCpu).ruleForm.hardDiskStep,
                                              "step-strictly": "",
                                              onChange: reCount
                                            }, null, 8, ["modelValue", "onUpdate:modelValue", "min", "max", "step"]),
                                            createVNode("div", { class: "flex items-center text-gray-500 space-x-2" }, [
                                              createVNode("span", null, [
                                                createTextVNode(" \u6700\u5927\u53EF\u5347\u7EA7\u5230 "),
                                                createVNode("span", null, toDisplayString(unref(upCpu).ruleForm.hardDiskMaxSize) + "GB", 1)
                                              ])
                                            ])
                                          ];
                                        }
                                      }),
                                      _: 1
                                    }, _parent5, _scopeId4));
                                  } else {
                                    return [
                                      createVNode(_component_el_form_item, {
                                        label: `\u5F53\u524D\u786C\u76D8\u662F\uFF1A${((_b = unref(server).serverDetail) == null ? void 0 : _b.hardDisks) || 0}GB`,
                                        prop: "optionV3"
                                      }, {
                                        default: withCtx(() => {
                                          var _a2;
                                          return [
                                            createVNode(_component_el_input_number, {
                                              style: { "width": "100%" },
                                              modelValue: unref(upCpu).ruleForm.optionV3,
                                              "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.optionV3 = $event,
                                              min: (_a2 = unref(server).serverDetail) == null ? void 0 : _a2.hardDisks,
                                              max: unref(upCpu).ruleForm.hardDiskMaxSize,
                                              placeholder: "\u8BF7\u8F93\u5165\u786C\u76D8",
                                              step: unref(upCpu).ruleForm.hardDiskStep,
                                              "step-strictly": "",
                                              onChange: reCount
                                            }, null, 8, ["modelValue", "onUpdate:modelValue", "min", "max", "step"]),
                                            createVNode("div", { class: "flex items-center text-gray-500 space-x-2" }, [
                                              createVNode("span", null, [
                                                createTextVNode(" \u6700\u5927\u53EF\u5347\u7EA7\u5230 "),
                                                createVNode("span", null, toDisplayString(unref(upCpu).ruleForm.hardDiskMaxSize) + "GB", 1)
                                              ])
                                            ])
                                          ];
                                        }),
                                        _: 1
                                      }, 8, ["label"])
                                    ];
                                  }
                                }),
                                _: 1
                              }, _parent4, _scopeId3));
                            } else {
                              return [
                                createVNode(_component_el_col, { span: 24 }, {
                                  default: withCtx(() => {
                                    var _a;
                                    return [
                                      createVNode(_component_el_form_item, {
                                        label: `\u5F53\u524D\u786C\u76D8\u662F\uFF1A${((_a = unref(server).serverDetail) == null ? void 0 : _a.hardDisks) || 0}GB`,
                                        prop: "optionV3"
                                      }, {
                                        default: withCtx(() => {
                                          var _a2;
                                          return [
                                            createVNode(_component_el_input_number, {
                                              style: { "width": "100%" },
                                              modelValue: unref(upCpu).ruleForm.optionV3,
                                              "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.optionV3 = $event,
                                              min: (_a2 = unref(server).serverDetail) == null ? void 0 : _a2.hardDisks,
                                              max: unref(upCpu).ruleForm.hardDiskMaxSize,
                                              placeholder: "\u8BF7\u8F93\u5165\u786C\u76D8",
                                              step: unref(upCpu).ruleForm.hardDiskStep,
                                              "step-strictly": "",
                                              onChange: reCount
                                            }, null, 8, ["modelValue", "onUpdate:modelValue", "min", "max", "step"]),
                                            createVNode("div", { class: "flex items-center text-gray-500 space-x-2" }, [
                                              createVNode("span", null, [
                                                createTextVNode(" \u6700\u5927\u53EF\u5347\u7EA7\u5230 "),
                                                createVNode("span", null, toDisplayString(unref(upCpu).ruleForm.hardDiskMaxSize) + "GB", 1)
                                              ])
                                            ])
                                          ];
                                        }),
                                        _: 1
                                      }, 8, ["label"])
                                    ];
                                  }),
                                  _: 1
                                })
                              ];
                            }
                          }),
                          _: 1
                        }, _parent3, _scopeId2));
                      } else if (unref(flag) === 3) {
                        _push3(ssrRenderComponent(_component_el_row, { gutter: 40 }, {
                          default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                            if (_push4) {
                              _push4(ssrRenderComponent(_component_el_col, { span: 24 }, {
                                default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                                  var _a, _b;
                                  if (_push5) {
                                    _push5(ssrRenderComponent(_component_el_form_item, {
                                      label: `\u5F53\u524D\u9632\u5FA1\u9009\u9879\u662F\uFF1A${((_a = unref(server).serverDetail) == null ? void 0 : _a.defense) || 0}G`,
                                      prop: "optionV5"
                                    }, {
                                      default: withCtx((_5, _push6, _parent6, _scopeId5) => {
                                        if (_push6) {
                                          _push6(ssrRenderComponent(_component_el_select, {
                                            onChange: reCount,
                                            style: { "width": "100%" },
                                            modelValue: unref(upCpu).ruleForm.optionV5,
                                            "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.optionV5 = $event,
                                            placeholder: "\u8BF7\u9009\u62E9\u9632\u5FA1"
                                          }, {
                                            default: withCtx((_6, _push7, _parent7, _scopeId6) => {
                                              if (_push7) {
                                                _push7(`<!--[-->`);
                                                ssrRenderList(unref(upCpu).ruleForm.defenseSize, (item) => {
                                                  _push7(ssrRenderComponent(_component_el_option, {
                                                    key: item.value,
                                                    label: item.label,
                                                    value: item.value
                                                  }, null, _parent7, _scopeId6));
                                                });
                                                _push7(`<!--]-->`);
                                              } else {
                                                return [
                                                  (openBlock(true), createBlock(Fragment, null, renderList(unref(upCpu).ruleForm.defenseSize, (item) => {
                                                    return openBlock(), createBlock(_component_el_option, {
                                                      key: item.value,
                                                      label: item.label,
                                                      value: item.value
                                                    }, null, 8, ["label", "value"]);
                                                  }), 128))
                                                ];
                                              }
                                            }),
                                            _: 1
                                          }, _parent6, _scopeId5));
                                        } else {
                                          return [
                                            createVNode(_component_el_select, {
                                              onChange: reCount,
                                              style: { "width": "100%" },
                                              modelValue: unref(upCpu).ruleForm.optionV5,
                                              "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.optionV5 = $event,
                                              placeholder: "\u8BF7\u9009\u62E9\u9632\u5FA1"
                                            }, {
                                              default: withCtx(() => [
                                                (openBlock(true), createBlock(Fragment, null, renderList(unref(upCpu).ruleForm.defenseSize, (item) => {
                                                  return openBlock(), createBlock(_component_el_option, {
                                                    key: item.value,
                                                    label: item.label,
                                                    value: item.value
                                                  }, null, 8, ["label", "value"]);
                                                }), 128))
                                              ]),
                                              _: 1
                                            }, 8, ["modelValue", "onUpdate:modelValue"])
                                          ];
                                        }
                                      }),
                                      _: 1
                                    }, _parent5, _scopeId4));
                                  } else {
                                    return [
                                      createVNode(_component_el_form_item, {
                                        label: `\u5F53\u524D\u9632\u5FA1\u9009\u9879\u662F\uFF1A${((_b = unref(server).serverDetail) == null ? void 0 : _b.defense) || 0}G`,
                                        prop: "optionV5"
                                      }, {
                                        default: withCtx(() => [
                                          createVNode(_component_el_select, {
                                            onChange: reCount,
                                            style: { "width": "100%" },
                                            modelValue: unref(upCpu).ruleForm.optionV5,
                                            "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.optionV5 = $event,
                                            placeholder: "\u8BF7\u9009\u62E9\u9632\u5FA1"
                                          }, {
                                            default: withCtx(() => [
                                              (openBlock(true), createBlock(Fragment, null, renderList(unref(upCpu).ruleForm.defenseSize, (item) => {
                                                return openBlock(), createBlock(_component_el_option, {
                                                  key: item.value,
                                                  label: item.label,
                                                  value: item.value
                                                }, null, 8, ["label", "value"]);
                                              }), 128))
                                            ]),
                                            _: 1
                                          }, 8, ["modelValue", "onUpdate:modelValue"])
                                        ]),
                                        _: 1
                                      }, 8, ["label"])
                                    ];
                                  }
                                }),
                                _: 1
                              }, _parent4, _scopeId3));
                            } else {
                              return [
                                createVNode(_component_el_col, { span: 24 }, {
                                  default: withCtx(() => {
                                    var _a;
                                    return [
                                      createVNode(_component_el_form_item, {
                                        label: `\u5F53\u524D\u9632\u5FA1\u9009\u9879\u662F\uFF1A${((_a = unref(server).serverDetail) == null ? void 0 : _a.defense) || 0}G`,
                                        prop: "optionV5"
                                      }, {
                                        default: withCtx(() => [
                                          createVNode(_component_el_select, {
                                            onChange: reCount,
                                            style: { "width": "100%" },
                                            modelValue: unref(upCpu).ruleForm.optionV5,
                                            "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.optionV5 = $event,
                                            placeholder: "\u8BF7\u9009\u62E9\u9632\u5FA1"
                                          }, {
                                            default: withCtx(() => [
                                              (openBlock(true), createBlock(Fragment, null, renderList(unref(upCpu).ruleForm.defenseSize, (item) => {
                                                return openBlock(), createBlock(_component_el_option, {
                                                  key: item.value,
                                                  label: item.label,
                                                  value: item.value
                                                }, null, 8, ["label", "value"]);
                                              }), 128))
                                            ]),
                                            _: 1
                                          }, 8, ["modelValue", "onUpdate:modelValue"])
                                        ]),
                                        _: 1
                                      }, 8, ["label"])
                                    ];
                                  }),
                                  _: 1
                                })
                              ];
                            }
                          }),
                          _: 1
                        }, _parent3, _scopeId2));
                      } else {
                        _push3(`<!---->`);
                      }
                      _push3(ssrRenderComponent(_component_el_divider, null, null, _parent3, _scopeId2));
                      _push3(ssrRenderComponent(_component_el_row, null, {
                        default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                          if (_push4) {
                            _push4(ssrRenderComponent(_component_el_col, { span: 8 }, {
                              default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                                if (_push5) {
                                  _push5(ssrRenderComponent(_component_el_form_item, { label: "\u4F1A\u5458ID:" }, {
                                    default: withCtx((_5, _push6, _parent6, _scopeId5) => {
                                      var _a, _b;
                                      if (_push6) {
                                        _push6(`${ssrInterpolate((_a = userInfo.value) == null ? void 0 : _a.id)}`);
                                      } else {
                                        return [
                                          createTextVNode(toDisplayString((_b = userInfo.value) == null ? void 0 : _b.id), 1)
                                        ];
                                      }
                                    }),
                                    _: 1
                                  }, _parent5, _scopeId4));
                                } else {
                                  return [
                                    createVNode(_component_el_form_item, { label: "\u4F1A\u5458ID:" }, {
                                      default: withCtx(() => {
                                        var _a;
                                        return [
                                          createTextVNode(toDisplayString((_a = userInfo.value) == null ? void 0 : _a.id), 1)
                                        ];
                                      }),
                                      _: 1
                                    })
                                  ];
                                }
                              }),
                              _: 1
                            }, _parent4, _scopeId3));
                            _push4(ssrRenderComponent(_component_el_col, { span: 16 }, {
                              default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                                if (_push5) {
                                  _push5(ssrRenderComponent(_component_el_form_item, {
                                    label: "\u6263\u9664\u91D1\u989D:",
                                    prop: "reducePrice"
                                  }, {
                                    default: withCtx((_5, _push6, _parent6, _scopeId5) => {
                                      if (_push6) {
                                        _push6(`<div data-v-a4ea1e8c${_scopeId5}><span style="${ssrRenderStyle([
                                          { "color": "#ff0000" },
                                          !unref(loading) ? null : { display: "none" }
                                        ])}" class="text-3xl" data-v-a4ea1e8c${_scopeId5}>${ssrInterpolate(unref(upCpu).ruleForm.reducePrice.toFixed(2))} <span class="text-base" data-v-a4ea1e8c${_scopeId5}>\u5143</span></span><div class="rsc text-base !md:text-[26px] flex items-center flex-center" style="${ssrRenderStyle(unref(loading) ? null : { display: "none" })}" data-v-a4ea1e8c${_scopeId5}> \u8D39\u7528\u8BA1\u7B97\u4E2D <div class="loader" data-v-a4ea1e8c${_scopeId5}></div></div></div>`);
                                      } else {
                                        return [
                                          createVNode("div", null, [
                                            withDirectives(createVNode("span", {
                                              style: { "color": "#ff0000" },
                                              class: "text-3xl"
                                            }, [
                                              createTextVNode(toDisplayString(unref(upCpu).ruleForm.reducePrice.toFixed(2)) + " ", 1),
                                              createVNode("span", { class: "text-base" }, "\u5143")
                                            ], 512), [
                                              [vShow, !unref(loading)]
                                            ]),
                                            withDirectives(createVNode("div", { class: "rsc text-base !md:text-[26px] flex items-center flex-center" }, [
                                              createTextVNode(" \u8D39\u7528\u8BA1\u7B97\u4E2D "),
                                              createVNode("div", { class: "loader" })
                                            ], 512), [
                                              [vShow, unref(loading)]
                                            ])
                                          ])
                                        ];
                                      }
                                    }),
                                    _: 1
                                  }, _parent5, _scopeId4));
                                } else {
                                  return [
                                    createVNode(_component_el_form_item, {
                                      label: "\u6263\u9664\u91D1\u989D:",
                                      prop: "reducePrice"
                                    }, {
                                      default: withCtx(() => [
                                        createVNode("div", null, [
                                          withDirectives(createVNode("span", {
                                            style: { "color": "#ff0000" },
                                            class: "text-3xl"
                                          }, [
                                            createTextVNode(toDisplayString(unref(upCpu).ruleForm.reducePrice.toFixed(2)) + " ", 1),
                                            createVNode("span", { class: "text-base" }, "\u5143")
                                          ], 512), [
                                            [vShow, !unref(loading)]
                                          ]),
                                          withDirectives(createVNode("div", { class: "rsc text-base !md:text-[26px] flex items-center flex-center" }, [
                                            createTextVNode(" \u8D39\u7528\u8BA1\u7B97\u4E2D "),
                                            createVNode("div", { class: "loader" })
                                          ], 512), [
                                            [vShow, unref(loading)]
                                          ])
                                        ])
                                      ]),
                                      _: 1
                                    })
                                  ];
                                }
                              }),
                              _: 1
                            }, _parent4, _scopeId3));
                          } else {
                            return [
                              createVNode(_component_el_col, { span: 8 }, {
                                default: withCtx(() => [
                                  createVNode(_component_el_form_item, { label: "\u4F1A\u5458ID:" }, {
                                    default: withCtx(() => {
                                      var _a;
                                      return [
                                        createTextVNode(toDisplayString((_a = userInfo.value) == null ? void 0 : _a.id), 1)
                                      ];
                                    }),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_col, { span: 16 }, {
                                default: withCtx(() => [
                                  createVNode(_component_el_form_item, {
                                    label: "\u6263\u9664\u91D1\u989D:",
                                    prop: "reducePrice"
                                  }, {
                                    default: withCtx(() => [
                                      createVNode("div", null, [
                                        withDirectives(createVNode("span", {
                                          style: { "color": "#ff0000" },
                                          class: "text-3xl"
                                        }, [
                                          createTextVNode(toDisplayString(unref(upCpu).ruleForm.reducePrice.toFixed(2)) + " ", 1),
                                          createVNode("span", { class: "text-base" }, "\u5143")
                                        ], 512), [
                                          [vShow, !unref(loading)]
                                        ]),
                                        withDirectives(createVNode("div", { class: "rsc text-base !md:text-[26px] flex items-center flex-center" }, [
                                          createTextVNode(" \u8D39\u7528\u8BA1\u7B97\u4E2D "),
                                          createVNode("div", { class: "loader" })
                                        ], 512), [
                                          [vShow, unref(loading)]
                                        ])
                                      ])
                                    ]),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              })
                            ];
                          }
                        }),
                        _: 1
                      }, _parent3, _scopeId2));
                    } else {
                      return [
                        unref(flag) === 0 ? (openBlock(), createBlock(_component_el_row, {
                          key: 0,
                          gutter: 40
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_col, { span: 24 }, {
                              default: withCtx(() => {
                                var _a;
                                return [
                                  createVNode(_component_el_form_item, {
                                    label: `\u5F53\u524DCPU\u6838\u6570\u662F\uFF1A${(_a = unref(server).serverDetail) == null ? void 0 : _a.cpu}\u6838`,
                                    prop: "optionV1"
                                  }, {
                                    default: withCtx(() => [
                                      createVNode(_component_el_select, {
                                        clearable: "",
                                        onChange: changeH0,
                                        modelValue: unref(upCpu).ruleForm.optionV1,
                                        "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.optionV1 = $event,
                                        placeholder: "\u8BF7\u9009\u62E9CPU"
                                      }, {
                                        default: withCtx(() => [
                                          (openBlock(true), createBlock(Fragment, null, renderList(unref(upCpu).ruleForm.option1, (item, index) => {
                                            return openBlock(), createBlock(_component_el_option, {
                                              label: item.label,
                                              key: index,
                                              value: item.value,
                                              disabled: item.disabled
                                            }, {
                                              default: withCtx(() => [
                                                !item.disabled ? (openBlock(), createBlock("div", {
                                                  key: 0,
                                                  class: "flex items-center"
                                                }, toDisplayString(item.label), 1)) : (openBlock(), createBlock("div", {
                                                  key: 1,
                                                  class: "flex items-center gap-x-3"
                                                }, [
                                                  createVNode("span", null, toDisplayString(item.label), 1),
                                                  createVNode(_component_el_tag, {
                                                    type: "warning",
                                                    size: "small"
                                                  }, {
                                                    default: withCtx(() => [
                                                      createTextVNode("\u4E0D\u80FD\u9009\u62E9\u6BD4\u73B0\u5728\u5C0F\u7684\u914D\u7F6E")
                                                    ]),
                                                    _: 1
                                                  })
                                                ]))
                                              ]),
                                              _: 2
                                            }, 1032, ["label", "value", "disabled"]);
                                          }), 128))
                                        ]),
                                        _: 1
                                      }, 8, ["modelValue", "onUpdate:modelValue"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"])
                                ];
                              }),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 24 }, {
                              default: withCtx(() => {
                                var _a;
                                return [
                                  createVNode(_component_el_form_item, {
                                    label: `\u5F53\u524D\u5185\u5B58\u914D\u7F6E\u662F\uFF1A${((_a = unref(server).serverDetail) == null ? void 0 : _a.ram) || 0}G`,
                                    prop: "optionV2"
                                  }, {
                                    default: withCtx(() => [
                                      createVNode(_component_el_select, {
                                        clearable: "",
                                        onChange: changeH1,
                                        modelValue: unref(upCpu).ruleForm.optionV2,
                                        "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.optionV2 = $event,
                                        placeholder: "\u8BF7\u9009\u62E9\u5185\u5B58"
                                      }, {
                                        default: withCtx(() => [
                                          (openBlock(true), createBlock(Fragment, null, renderList(unref(upCpu).ruleForm.option2, (item, index) => {
                                            return openBlock(), createBlock(_component_el_option, {
                                              label: item.label,
                                              key: index,
                                              value: item.value,
                                              disabled: item.disabled
                                            }, {
                                              default: withCtx(() => [
                                                !item.disabled ? (openBlock(), createBlock("div", {
                                                  key: 0,
                                                  class: "flex items-center"
                                                }, toDisplayString(item.label), 1)) : (openBlock(), createBlock("div", {
                                                  key: 1,
                                                  class: "flex items-center gap-x-3"
                                                }, [
                                                  createVNode("span", null, toDisplayString(item.label), 1),
                                                  createVNode(_component_el_tag, {
                                                    type: "warning",
                                                    size: "small"
                                                  }, {
                                                    default: withCtx(() => [
                                                      createTextVNode("\u4E0D\u80FD\u9009\u62E9\u6BD4\u73B0\u5728\u5C0F\u7684\u914D\u7F6E")
                                                    ]),
                                                    _: 1
                                                  })
                                                ]))
                                              ]),
                                              _: 2
                                            }, 1032, ["label", "value", "disabled"]);
                                          }), 128))
                                        ]),
                                        _: 1
                                      }, 8, ["modelValue", "onUpdate:modelValue"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"])
                                ];
                              }),
                              _: 1
                            })
                          ]),
                          _: 1
                        })) : unref(flag) === 1 ? (openBlock(), createBlock(_component_el_row, {
                          key: 1,
                          gutter: 40
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_col, { span: 24 }, {
                              default: withCtx(() => {
                                var _a;
                                return [
                                  createVNode(_component_el_form_item, {
                                    label: `\u5F53\u524D\u5E26\u5BBD\u662F\uFF1A${((_a = unref(server).serverDetail) == null ? void 0 : _a.bandwidth) || 0}M`,
                                    prop: "optionV4"
                                  }, {
                                    default: withCtx(() => {
                                      var _a2;
                                      return [
                                        createVNode(_component_el_input_number, {
                                          style: { "width": "100%" },
                                          modelValue: unref(upCpu).ruleForm.optionV4,
                                          "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.optionV4 = $event,
                                          min: (_a2 = unref(server).serverDetail) == null ? void 0 : _a2.bandwidth,
                                          max: unref(upCpu).ruleForm.bandwidthMaxSize,
                                          placeholder: "\u8BF7\u8F93\u5165\u5E26\u5BBD",
                                          onChange: reCount
                                        }, null, 8, ["modelValue", "onUpdate:modelValue", "min", "max"]),
                                        createVNode("div", { class: "flex items-center text-gray-500 space-x-2" }, [
                                          createVNode("span", null, [
                                            createTextVNode(" \u6700\u5927\u53EF\u5347\u7EA7\u5230 "),
                                            createVNode("span", null, toDisplayString(unref(upCpu).ruleForm.bandwidthMaxSize) + "M", 1)
                                          ])
                                        ])
                                      ];
                                    }),
                                    _: 1
                                  }, 8, ["label"])
                                ];
                              }),
                              _: 1
                            })
                          ]),
                          _: 1
                        })) : unref(flag) === 2 ? (openBlock(), createBlock(_component_el_row, {
                          key: 2,
                          gutter: 40
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_col, { span: 24 }, {
                              default: withCtx(() => {
                                var _a;
                                return [
                                  createVNode(_component_el_form_item, {
                                    label: `\u5F53\u524D\u786C\u76D8\u662F\uFF1A${((_a = unref(server).serverDetail) == null ? void 0 : _a.hardDisks) || 0}GB`,
                                    prop: "optionV3"
                                  }, {
                                    default: withCtx(() => {
                                      var _a2;
                                      return [
                                        createVNode(_component_el_input_number, {
                                          style: { "width": "100%" },
                                          modelValue: unref(upCpu).ruleForm.optionV3,
                                          "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.optionV3 = $event,
                                          min: (_a2 = unref(server).serverDetail) == null ? void 0 : _a2.hardDisks,
                                          max: unref(upCpu).ruleForm.hardDiskMaxSize,
                                          placeholder: "\u8BF7\u8F93\u5165\u786C\u76D8",
                                          step: unref(upCpu).ruleForm.hardDiskStep,
                                          "step-strictly": "",
                                          onChange: reCount
                                        }, null, 8, ["modelValue", "onUpdate:modelValue", "min", "max", "step"]),
                                        createVNode("div", { class: "flex items-center text-gray-500 space-x-2" }, [
                                          createVNode("span", null, [
                                            createTextVNode(" \u6700\u5927\u53EF\u5347\u7EA7\u5230 "),
                                            createVNode("span", null, toDisplayString(unref(upCpu).ruleForm.hardDiskMaxSize) + "GB", 1)
                                          ])
                                        ])
                                      ];
                                    }),
                                    _: 1
                                  }, 8, ["label"])
                                ];
                              }),
                              _: 1
                            })
                          ]),
                          _: 1
                        })) : unref(flag) === 3 ? (openBlock(), createBlock(_component_el_row, {
                          key: 3,
                          gutter: 40
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_col, { span: 24 }, {
                              default: withCtx(() => {
                                var _a;
                                return [
                                  createVNode(_component_el_form_item, {
                                    label: `\u5F53\u524D\u9632\u5FA1\u9009\u9879\u662F\uFF1A${((_a = unref(server).serverDetail) == null ? void 0 : _a.defense) || 0}G`,
                                    prop: "optionV5"
                                  }, {
                                    default: withCtx(() => [
                                      createVNode(_component_el_select, {
                                        onChange: reCount,
                                        style: { "width": "100%" },
                                        modelValue: unref(upCpu).ruleForm.optionV5,
                                        "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.optionV5 = $event,
                                        placeholder: "\u8BF7\u9009\u62E9\u9632\u5FA1"
                                      }, {
                                        default: withCtx(() => [
                                          (openBlock(true), createBlock(Fragment, null, renderList(unref(upCpu).ruleForm.defenseSize, (item) => {
                                            return openBlock(), createBlock(_component_el_option, {
                                              key: item.value,
                                              label: item.label,
                                              value: item.value
                                            }, null, 8, ["label", "value"]);
                                          }), 128))
                                        ]),
                                        _: 1
                                      }, 8, ["modelValue", "onUpdate:modelValue"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"])
                                ];
                              }),
                              _: 1
                            })
                          ]),
                          _: 1
                        })) : createCommentVNode("", true),
                        createVNode(_component_el_divider),
                        createVNode(_component_el_row, null, {
                          default: withCtx(() => [
                            createVNode(_component_el_col, { span: 8 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, { label: "\u4F1A\u5458ID:" }, {
                                  default: withCtx(() => {
                                    var _a;
                                    return [
                                      createTextVNode(toDisplayString((_a = userInfo.value) == null ? void 0 : _a.id), 1)
                                    ];
                                  }),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 16 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "\u6263\u9664\u91D1\u989D:",
                                  prop: "reducePrice"
                                }, {
                                  default: withCtx(() => [
                                    createVNode("div", null, [
                                      withDirectives(createVNode("span", {
                                        style: { "color": "#ff0000" },
                                        class: "text-3xl"
                                      }, [
                                        createTextVNode(toDisplayString(unref(upCpu).ruleForm.reducePrice.toFixed(2)) + " ", 1),
                                        createVNode("span", { class: "text-base" }, "\u5143")
                                      ], 512), [
                                        [vShow, !unref(loading)]
                                      ]),
                                      withDirectives(createVNode("div", { class: "rsc text-base !md:text-[26px] flex items-center flex-center" }, [
                                        createTextVNode(" \u8D39\u7528\u8BA1\u7B97\u4E2D "),
                                        createVNode("div", { class: "loader" })
                                      ], 512), [
                                        [vShow, unref(loading)]
                                      ])
                                    ])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        })
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
              }
            } else {
              return [
                !unref(isLastStep) ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "grid grid-cols-2 gap-3"
                }, [
                  (openBlock(), createBlock(Fragment, null, renderList(upgradeOptions, (item, index) => {
                    return createVNode(_component_el_card, {
                      shadow: "never",
                      key: index,
                      onClick: ($event) => isRef(flag) ? flag.value = index : flag = index,
                      class: unref(flag) === index ? "isactive" : ""
                    }, {
                      header: withCtx(() => [
                        createVNode("div", { class: "card-header flex items-center gap-3" }, [
                          createVNode("span", null, [
                            createVNode(_component_Icon, {
                              name: item.icon,
                              class: "text-[22px]"
                            }, null, 8, ["name"])
                          ]),
                          createVNode("span", { class: "text-[18px] font-[600]" }, toDisplayString(item.title), 1)
                        ])
                      ]),
                      footer: withCtx(() => [
                        createTextVNode(toDisplayString(item.action), 1)
                      ]),
                      default: withCtx(() => [
                        createTextVNode(" " + toDisplayString(item.content) + " ", 1)
                      ]),
                      _: 2
                    }, 1032, ["onClick", "class"]);
                  }), 64))
                ])) : (openBlock(), createBlock(_component_el_form, {
                  key: 1,
                  ref_key: "ruleFormRef",
                  ref: ruleFormRef,
                  model: unref(upCpu).ruleForm,
                  rules,
                  class: "demo-upCpu.ruleForm",
                  size: formSize.value,
                  "label-position": "left",
                  "status-icon": ""
                }, {
                  default: withCtx(() => [
                    unref(flag) === 0 ? (openBlock(), createBlock(_component_el_row, {
                      key: 0,
                      gutter: 40
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => {
                            var _a;
                            return [
                              createVNode(_component_el_form_item, {
                                label: `\u5F53\u524DCPU\u6838\u6570\u662F\uFF1A${(_a = unref(server).serverDetail) == null ? void 0 : _a.cpu}\u6838`,
                                prop: "optionV1"
                              }, {
                                default: withCtx(() => [
                                  createVNode(_component_el_select, {
                                    clearable: "",
                                    onChange: changeH0,
                                    modelValue: unref(upCpu).ruleForm.optionV1,
                                    "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.optionV1 = $event,
                                    placeholder: "\u8BF7\u9009\u62E9CPU"
                                  }, {
                                    default: withCtx(() => [
                                      (openBlock(true), createBlock(Fragment, null, renderList(unref(upCpu).ruleForm.option1, (item, index) => {
                                        return openBlock(), createBlock(_component_el_option, {
                                          label: item.label,
                                          key: index,
                                          value: item.value,
                                          disabled: item.disabled
                                        }, {
                                          default: withCtx(() => [
                                            !item.disabled ? (openBlock(), createBlock("div", {
                                              key: 0,
                                              class: "flex items-center"
                                            }, toDisplayString(item.label), 1)) : (openBlock(), createBlock("div", {
                                              key: 1,
                                              class: "flex items-center gap-x-3"
                                            }, [
                                              createVNode("span", null, toDisplayString(item.label), 1),
                                              createVNode(_component_el_tag, {
                                                type: "warning",
                                                size: "small"
                                              }, {
                                                default: withCtx(() => [
                                                  createTextVNode("\u4E0D\u80FD\u9009\u62E9\u6BD4\u73B0\u5728\u5C0F\u7684\u914D\u7F6E")
                                                ]),
                                                _: 1
                                              })
                                            ]))
                                          ]),
                                          _: 2
                                        }, 1032, ["label", "value", "disabled"]);
                                      }), 128))
                                    ]),
                                    _: 1
                                  }, 8, ["modelValue", "onUpdate:modelValue"])
                                ]),
                                _: 1
                              }, 8, ["label"])
                            ];
                          }),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => {
                            var _a;
                            return [
                              createVNode(_component_el_form_item, {
                                label: `\u5F53\u524D\u5185\u5B58\u914D\u7F6E\u662F\uFF1A${((_a = unref(server).serverDetail) == null ? void 0 : _a.ram) || 0}G`,
                                prop: "optionV2"
                              }, {
                                default: withCtx(() => [
                                  createVNode(_component_el_select, {
                                    clearable: "",
                                    onChange: changeH1,
                                    modelValue: unref(upCpu).ruleForm.optionV2,
                                    "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.optionV2 = $event,
                                    placeholder: "\u8BF7\u9009\u62E9\u5185\u5B58"
                                  }, {
                                    default: withCtx(() => [
                                      (openBlock(true), createBlock(Fragment, null, renderList(unref(upCpu).ruleForm.option2, (item, index) => {
                                        return openBlock(), createBlock(_component_el_option, {
                                          label: item.label,
                                          key: index,
                                          value: item.value,
                                          disabled: item.disabled
                                        }, {
                                          default: withCtx(() => [
                                            !item.disabled ? (openBlock(), createBlock("div", {
                                              key: 0,
                                              class: "flex items-center"
                                            }, toDisplayString(item.label), 1)) : (openBlock(), createBlock("div", {
                                              key: 1,
                                              class: "flex items-center gap-x-3"
                                            }, [
                                              createVNode("span", null, toDisplayString(item.label), 1),
                                              createVNode(_component_el_tag, {
                                                type: "warning",
                                                size: "small"
                                              }, {
                                                default: withCtx(() => [
                                                  createTextVNode("\u4E0D\u80FD\u9009\u62E9\u6BD4\u73B0\u5728\u5C0F\u7684\u914D\u7F6E")
                                                ]),
                                                _: 1
                                              })
                                            ]))
                                          ]),
                                          _: 2
                                        }, 1032, ["label", "value", "disabled"]);
                                      }), 128))
                                    ]),
                                    _: 1
                                  }, 8, ["modelValue", "onUpdate:modelValue"])
                                ]),
                                _: 1
                              }, 8, ["label"])
                            ];
                          }),
                          _: 1
                        })
                      ]),
                      _: 1
                    })) : unref(flag) === 1 ? (openBlock(), createBlock(_component_el_row, {
                      key: 1,
                      gutter: 40
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => {
                            var _a;
                            return [
                              createVNode(_component_el_form_item, {
                                label: `\u5F53\u524D\u5E26\u5BBD\u662F\uFF1A${((_a = unref(server).serverDetail) == null ? void 0 : _a.bandwidth) || 0}M`,
                                prop: "optionV4"
                              }, {
                                default: withCtx(() => {
                                  var _a2;
                                  return [
                                    createVNode(_component_el_input_number, {
                                      style: { "width": "100%" },
                                      modelValue: unref(upCpu).ruleForm.optionV4,
                                      "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.optionV4 = $event,
                                      min: (_a2 = unref(server).serverDetail) == null ? void 0 : _a2.bandwidth,
                                      max: unref(upCpu).ruleForm.bandwidthMaxSize,
                                      placeholder: "\u8BF7\u8F93\u5165\u5E26\u5BBD",
                                      onChange: reCount
                                    }, null, 8, ["modelValue", "onUpdate:modelValue", "min", "max"]),
                                    createVNode("div", { class: "flex items-center text-gray-500 space-x-2" }, [
                                      createVNode("span", null, [
                                        createTextVNode(" \u6700\u5927\u53EF\u5347\u7EA7\u5230 "),
                                        createVNode("span", null, toDisplayString(unref(upCpu).ruleForm.bandwidthMaxSize) + "M", 1)
                                      ])
                                    ])
                                  ];
                                }),
                                _: 1
                              }, 8, ["label"])
                            ];
                          }),
                          _: 1
                        })
                      ]),
                      _: 1
                    })) : unref(flag) === 2 ? (openBlock(), createBlock(_component_el_row, {
                      key: 2,
                      gutter: 40
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => {
                            var _a;
                            return [
                              createVNode(_component_el_form_item, {
                                label: `\u5F53\u524D\u786C\u76D8\u662F\uFF1A${((_a = unref(server).serverDetail) == null ? void 0 : _a.hardDisks) || 0}GB`,
                                prop: "optionV3"
                              }, {
                                default: withCtx(() => {
                                  var _a2;
                                  return [
                                    createVNode(_component_el_input_number, {
                                      style: { "width": "100%" },
                                      modelValue: unref(upCpu).ruleForm.optionV3,
                                      "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.optionV3 = $event,
                                      min: (_a2 = unref(server).serverDetail) == null ? void 0 : _a2.hardDisks,
                                      max: unref(upCpu).ruleForm.hardDiskMaxSize,
                                      placeholder: "\u8BF7\u8F93\u5165\u786C\u76D8",
                                      step: unref(upCpu).ruleForm.hardDiskStep,
                                      "step-strictly": "",
                                      onChange: reCount
                                    }, null, 8, ["modelValue", "onUpdate:modelValue", "min", "max", "step"]),
                                    createVNode("div", { class: "flex items-center text-gray-500 space-x-2" }, [
                                      createVNode("span", null, [
                                        createTextVNode(" \u6700\u5927\u53EF\u5347\u7EA7\u5230 "),
                                        createVNode("span", null, toDisplayString(unref(upCpu).ruleForm.hardDiskMaxSize) + "GB", 1)
                                      ])
                                    ])
                                  ];
                                }),
                                _: 1
                              }, 8, ["label"])
                            ];
                          }),
                          _: 1
                        })
                      ]),
                      _: 1
                    })) : unref(flag) === 3 ? (openBlock(), createBlock(_component_el_row, {
                      key: 3,
                      gutter: 40
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => {
                            var _a;
                            return [
                              createVNode(_component_el_form_item, {
                                label: `\u5F53\u524D\u9632\u5FA1\u9009\u9879\u662F\uFF1A${((_a = unref(server).serverDetail) == null ? void 0 : _a.defense) || 0}G`,
                                prop: "optionV5"
                              }, {
                                default: withCtx(() => [
                                  createVNode(_component_el_select, {
                                    onChange: reCount,
                                    style: { "width": "100%" },
                                    modelValue: unref(upCpu).ruleForm.optionV5,
                                    "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.optionV5 = $event,
                                    placeholder: "\u8BF7\u9009\u62E9\u9632\u5FA1"
                                  }, {
                                    default: withCtx(() => [
                                      (openBlock(true), createBlock(Fragment, null, renderList(unref(upCpu).ruleForm.defenseSize, (item) => {
                                        return openBlock(), createBlock(_component_el_option, {
                                          key: item.value,
                                          label: item.label,
                                          value: item.value
                                        }, null, 8, ["label", "value"]);
                                      }), 128))
                                    ]),
                                    _: 1
                                  }, 8, ["modelValue", "onUpdate:modelValue"])
                                ]),
                                _: 1
                              }, 8, ["label"])
                            ];
                          }),
                          _: 1
                        })
                      ]),
                      _: 1
                    })) : createCommentVNode("", true),
                    createVNode(_component_el_divider),
                    createVNode(_component_el_row, null, {
                      default: withCtx(() => [
                        createVNode(_component_el_col, { span: 8 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, { label: "\u4F1A\u5458ID:" }, {
                              default: withCtx(() => {
                                var _a;
                                return [
                                  createTextVNode(toDisplayString((_a = userInfo.value) == null ? void 0 : _a.id), 1)
                                ];
                              }),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 16 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "\u6263\u9664\u91D1\u989D:",
                              prop: "reducePrice"
                            }, {
                              default: withCtx(() => [
                                createVNode("div", null, [
                                  withDirectives(createVNode("span", {
                                    style: { "color": "#ff0000" },
                                    class: "text-3xl"
                                  }, [
                                    createTextVNode(toDisplayString(unref(upCpu).ruleForm.reducePrice.toFixed(2)) + " ", 1),
                                    createVNode("span", { class: "text-base" }, "\u5143")
                                  ], 512), [
                                    [vShow, !unref(loading)]
                                  ]),
                                  withDirectives(createVNode("div", { class: "rsc text-base !md:text-[26px] flex items-center flex-center" }, [
                                    createTextVNode(" \u8D39\u7528\u8BA1\u7B97\u4E2D "),
                                    createVNode("div", { class: "loader" })
                                  ], 512), [
                                    [vShow, unref(loading)]
                                  ])
                                ])
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["model", "rules", "size"]))
              ];
            }
          }),
          _: 1
        }, _parent));
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const updateCofDialog = /* @__PURE__ */ _export_sfc$1(_sfc_main, [["__scopeId", "data-v-a4ea1e8c"]]);
const updateCofDialog$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: updateCofDialog
}, Symbol.toStringTag, { value: "Module" }));
function useExternalLink() {
  const isLinkOpened = ref(false);
  const openExternalLink = (url, target = "_blank") => {
    const newWindow = (void 0).open(url, target);
    if (newWindow) {
      isLinkOpened.value = true;
    } else {
      console.error("\u65E0\u6CD5\u6253\u5F00\u94FE\u63A5\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u662F\u5426\u963B\u6B62\u5F39\u51FA\u7A97\u53E3\u3002");
      isLinkOpened.value = false;
    }
  };
  return {
    openExternalLink,
    isLinkOpened: isLinkOpened.value
  };
}
const serverStore = defineStore("server", () => {
  let serverDetail = ref(null);
  let cKey = ref(0);
  useI18n();
  const getServerDetail = async (id) => {
    const { data: res } = await useApiFetch("/member/cloud/server/detail", { params: { id } });
    if (res.code === 200) {
      console.log(res, "\u4E91\u670D\u52A1\u5668\u8BE6\u60C5");
      serverDetail.value = res.data;
    }
  };
  const startServerH = async (id) => {
    const { data: res } = await useApiFetch("/member/cloud/server/start", { method: "post", body: { id } });
    if (res.code === 200) {
      getServerDetail(id);
      (void 0).$message.success(res.msg);
    }
  };
  const stopServerH = async (id) => {
    const { data: res } = await useApiFetch("/member/cloud/server/stop", { method: "post", body: { id } });
    if (res.code === 200) {
      getServerDetail(id);
      (void 0).$message.success(res.msg);
    }
  };
  const restartServerH = async (id) => {
    const { data: res } = await await useApiFetch("/member/cloud/server/restart", { method: "post", body: { id } });
    if (res.code === 200) {
      console.log(res, "///");
      (void 0).$message.success(res.msg);
      getServerDetail(id);
    }
  };
  const powerOffServerH = async (id) => {
    const { data: res } = await await useApiFetch("/member/cloud/server/power", { method: "post", body: { id } });
    if (res.code === 200) {
      console.log(res, "///");
      (void 0).$message.success(res.msg);
      getServerDetail(id);
    }
  };
  const getVncH = async (id) => {
    const { data: res } = await await useApiFetch("/member/cloud/server/vnc", { method: "post", body: { id } });
    if (res.code === 200) {
      const { openExternalLink } = useExternalLink();
      openExternalLink(res.data.url);
    }
  };
  const syncServerStatusH = async (id) => {
    const { data: res } = await useApiFetch("/member/cloud/server/sync", { method: "post", body: { id } });
    if (res.code === 200) {
      (void 0).$message.success(res.msg);
      getServerDetail(id);
    }
  };
  const resetPasswordH = async (id) => {
    let systemDialogRef = ref(null);
    (void 0).$messagebox({
      title: "\u91CD\u8BBE\u5BC6\u7801",
      message: h(changePwd, {
        ref: systemDialogRef.value
      }),
      confirmButtonText: "\u4E0B\u4E00\u6B65",
      cancelButtonText: "\u53D6\u6D88",
      showCancelButton: true,
      customClass: "systemDialog0",
      beforeClose: async (action, instance, done) => {
        if (action === "confirm") {
          if (instance.message.component.exposed.isLastStep0.value) {
            console.log(instance.message.component.exposed);
            instance.message.component.exposed.ruleFormRef.value.validate(async (valid, fields) => {
              if (valid) {
                instance.confirmButtonLoading = true;
                instance.confirmButtonText = "Loading...";
                const { data: res } = await useApiFetch("/member/cloud/server/updatePassword", {
                  method: "post",
                  body: {
                    id,
                    osPassword: instance.message.component.exposed.ruleForm.inputValue1
                  }
                });
                if (res.code === 200) {
                  (void 0).$message.success(res.msg);
                  getServerDetail(id);
                }
                instance.confirmButtonLoading = false;
                done();
                instance.message.component.exposed.isLastStep0.value = false;
                getServerDetail(id);
              } else {
                (void 0).$message.error("\u683C\u5F0F\u4E0D\u5408\u6CD5\uFF0C\u8BF7\u68C0\u67E5");
              }
            });
          } else {
            instance.message.component.exposed.isLastStep0.value = true;
            instance.confirmButtonText = "\u786E\u8BA4\u91CD\u8BBE\u5BC6\u7801";
          }
        } else {
          done();
          instance.message.component.exposed.isLastStep0.value = false;
        }
      }
    });
  };
  const reinstallSystemH = async (id, appContext) => {
    let systemDialogRef = ref(null);
    (void 0).$messagebox(
      {
        title: "\u91CD\u88C5\u7CFB\u7EDF",
        message: h(reinstallServer, {
          ref: systemDialogRef.value
        }),
        confirmButtonText: "\u4E0B\u4E00\u6B65",
        cancelButtonText: "\u53D6\u6D88",
        showCancelButton: true,
        customClass: "systemDialog0",
        beforeClose: async (action, instance, done) => {
          if (action === "confirm") {
            if (instance.message.component.exposed.isLastStep.value) {
              console.log(instance.message.component.exposed.ruleForm);
              instance.message.component.exposed.ruleFormRef.value.validate(async (valid, fields) => {
                var _a;
                if (valid) {
                  instance.confirmButtonLoading = true;
                  instance.confirmButtonText = "Loading...";
                  const { data: res } = await useApiFetch("/member/cloud/server/reinstall", {
                    method: "post",
                    body: {
                      id,
                      hostName: (_a = serverDetail.value) == null ? void 0 : _a.hostName,
                      osClassId: instance.message.component.exposed.ruleForm.optionObj.optionV1,
                      osVersionId: instance.message.component.exposed.ruleForm.optionObj.optionV2,
                      osName: instance.message.component.exposed.ruleForm.optionObj.option2.filter(
                        (item) => item.value === instance.message.component.exposed.ruleForm.optionObj.optionV2
                      )[0].osName,
                      osPassword: instance.message.component.exposed.ruleForm.inputValue
                    }
                  });
                  if (res.code === 200) {
                    (void 0).$message.success("\u91CD\u88C5\u7CFB\u7EDF\u6210\u529F");
                    getServerDetail(id);
                    instance.confirmButtonLoading = false;
                    done();
                    instance.message.component.exposed.isLastStep.value = false;
                    instance.confirmButtonText = "\u786E\u8BA4\u91CD\u88C5\u7CFB\u7EDF";
                  } else {
                    instance.confirmButtonLoading = false;
                    instance.confirmButtonText = "\u786E\u8BA4\u91CD\u88C5\u7CFB\u7EDF";
                  }
                } else {
                  (void 0).$message.error("\u683C\u5F0F\u4E0D\u5408\u6CD5\uFF0C\u8BF7\u68C0\u67E5");
                }
              });
            } else {
              instance.message.component.exposed.isLastStep.value = true;
              instance.confirmButtonText = "\u786E\u8BA4\u91CD\u88C5\u7CFB\u7EDF";
            }
          } else {
            done();
            instance.message.component.exposed.isLastStep.value = false;
          }
        }
      },
      appContext
    );
  };
  const renewServerH = async (id, appContext) => {
    (void 0).$messagebox(
      {
        title: "\u4E91\u670D\u52A1\u5668\u7EED\u8D39",
        message: h(renewalDialog),
        confirmButtonText: "\u786E\u8BA4\u7EED\u8D39",
        cancelButtonText: "\u53D6\u6D88",
        showCancelButton: true,
        beforeClose: async (action, instance, done) => {
          if (action === "confirm") {
            instance.message.component.exposed.ruleFormRef.value.validate(async (valid, fields) => {
              if (valid) {
                instance.confirmButtonLoading = true;
                instance.confirmButtonText = "Loading...";
                const { data: res } = await useApiFetch("/member/order/renew", {
                  method: "post",
                  body: {
                    months: instance.message.component.exposed.formData.optionV1,
                    payType: "2",
                    serverId: instance.message.component.exposed.serverId
                  }
                });
                console.log(res, "res22222");
                if (res.code === 200) {
                  done();
                  (void 0).$message.success("\u8BF7\u53CA\u65F6\u652F\u4ED8\uFF01");
                }
              } else {
                (void 0).$message.error("\u683C\u5F0F\u4E0D\u5408\u6CD5\uFF0C\u8BF7\u68C0\u67E5");
              }
            });
          } else {
            done();
          }
        }
      },
      appContext
    );
  };
  const upgradeServerH = async (id, appContext) => {
    (void 0).$messagebox(
      {
        title: "\u8BF7\u9009\u62E9\u5347\u7EA7\u9009\u9879",
        message: h(updateCofDialog),
        confirmButtonText: "\u4E0B\u4E00\u6B65",
        cancelButtonText: "\u53D6\u6D88",
        showCancelButton: true,
        beforeClose: async (action, instance, done) => {
          if (action === "confirm") {
            if (instance.message.component.exposed.isLastStep.value) {
              console.log(instance.message.component.exposed.ruleForm);
              instance.message.component.exposed.ruleFormRef.value.validate(async (valid, fields) => {
                if (valid) {
                  instance.confirmButtonLoading = true;
                  instance.confirmButtonText = "Loading...";
                  const { data: res } = await instance.message.component.exposed.handlerConfirm();
                  if (res.code === 200) {
                    console.log(res, "<<<<<");
                    done();
                    (void 0).$message.success("\u8BF7\u53CA\u65F6\u652F\u4ED8\uFF01");
                  }
                  instance.confirmButtonLoading = false;
                  done();
                  instance.message.component.exposed.isLastStep.value = false;
                } else {
                  (void 0).$message.error("\u683C\u5F0F\u4E0D\u5408\u6CD5\uFF0C\u8BF7\u68C0\u67E5");
                }
              });
            } else {
              upCpuStore().ruleForm.reducePrice = 0;
              instance.message.component.exposed.isLastStep.value = true;
              instance.confirmButtonText = "\u786E\u8BA4\u5347\u7EA7";
              instance.cancelButtonText = "\u4E0A\u4E00\u6B65";
            }
          } else {
            if (instance.message.component.exposed.isLastStep.value) {
              instance.message.component.exposed.isLastStep.value = false;
              instance.confirmButtonText = "\u4E0B\u4E00\u6B65";
              instance.cancelButtonText = "\u53D6\u6D88";
            } else {
              done();
              instance.message.component.exposed.isLastStep.value = false;
            }
          }
        }
      },
      appContext
    );
  };
  const btnClick = async (str, id, appContext) => {
    console.log(str, id);
    let t2 = "";
    let positiveHandle;
    const specialCases = /* @__PURE__ */ new Set([
      "\u60A8\u786E\u5B9A\u8981\u6267\u884C \u91CD\u88C5\u7CFB\u7EDF \u64CD\u4F5C\u5417\uFF1F",
      "\u5F00\u53D1\u4E2D...",
      "\u60A8\u786E\u5B9A\u8981\u6267\u884C \u5347\u7EA7 \u64CD\u4F5C\u5417\uFF1F",
      "\u60A8\u786E\u5B9A\u8981\u6267\u884C \u91CD\u8BBE\u5BC6\u7801 \u64CD\u4F5C\u5417\uFF1F",
      "\u60A8\u786E\u5B9A\u8981\u6267\u884C \u7EED\u8D39 \u64CD\u4F5C\u5417\uFF1F"
    ]);
    switch (str) {
      case "\u5F00\u673A":
        t2 = "\u60A8\u786E\u5B9A\u8981\u6267\u884C \u5F00\u673A \u64CD\u4F5C\u5417\uFF1F";
        positiveHandle = async () => {
          await startServerH(id);
        };
        break;
      case "\u5173\u673A":
        t2 = "\u60A8\u786E\u5B9A\u8981\u6267\u884C \u5173\u673A \u64CD\u4F5C\u5417\uFF1F";
        positiveHandle = async () => {
          await stopServerH(id);
        };
        break;
      case "\u91CD\u542F":
        t2 = "\u60A8\u786E\u5B9A\u8981\u6267\u884C \u91CD\u542F \u64CD\u4F5C\u5417\uFF1F";
        positiveHandle = async () => {
          await restartServerH(id);
        };
        break;
      case "\u91CD\u8BBE\u5BC6\u7801":
        await resetPasswordH(id);
        break;
      case "VNC\u8FDE\u63A5":
        t2 = "\u60A8\u786E\u5B9A\u8981\u6267\u884C VNC\u8FDE\u63A5 \u64CD\u4F5C\u5417\uFF1F";
        positiveHandle = async () => {
          await getVncH(id);
        };
        break;
      case "\u91CD\u88C5\u7CFB\u7EDF":
        t2 = "\u60A8\u786E\u5B9A\u8981\u6267\u884C \u91CD\u88C5\u7CFB\u7EDF \u64CD\u4F5C\u5417\uFF1F";
        console.log("\u60A8\u786E\u5B9A\u8981\u6267\u884C \u91CD\u88C5\u7CFB\u7EDF \u64CD\u4F5C\u5417\uFF1F");
        await reinstallSystemH(id, appContext);
        break;
      case "\u65AD\u5F00\u7535\u6E90":
        t2 = "\u60A8\u786E\u5B9A\u8981\u6267\u884C \u65AD\u5F00\u7535\u6E90 \u64CD\u4F5C\u5417\uFF1F";
        positiveHandle = async () => {
          await powerOffServerH(id);
        };
        break;
      case "\u540C\u6B65":
        t2 = "\u60A8\u786E\u5B9A\u8981\u6267\u884C \u540C\u6B65 \u64CD\u4F5C\u5417\uFF1F";
        positiveHandle = async () => {
          await syncServerStatusH(id);
        };
        break;
      case "\u7EED\u8D39":
        t2 = "\u60A8\u786E\u5B9A\u8981\u6267\u884C \u7EED\u8D39 \u64CD\u4F5C\u5417\uFF1F";
        console.log("\u60A8\u786E\u5B9A\u8981\u6267\u884C \u7EED\u8D39 \u64CD\u4F5C\u5417\uFF1F");
        await renewServerH(id, appContext);
        break;
      case "\u5347\u7EA7":
        t2 = "\u60A8\u786E\u5B9A\u8981\u6267\u884C \u5347\u7EA7 \u64CD\u4F5C\u5417\uFF1F";
        console.log("\u60A8\u786E\u5B9A\u8981\u6267\u884C \u5347\u7EA7 \u64CD\u4F5C\u5417\uFF1F");
        await upgradeServerH(id, appContext);
        break;
      default:
        t2 = "\u5F00\u53D1\u4E2D...";
        (void 0).$message.warning("\u6B64\u529F\u80FD\u8FD8\u5728\u5F00\u53D1\u4E2D");
        break;
    }
    if (t2 && !specialCases.has(t2)) {
      return new Promise((resolve, reject) => {
        (void 0).$messagebox.confirm(t2, "\u63D0\u793A", {
          confirmButtonText: "\u786E\u8BA4",
          cancelButtonText: "\u53D6\u6D88",
          type: "warning",
          customClass: "systemDialog1",
          beforeClose: async (action, instance, done) => {
            if (action === "confirm") {
              instance.confirmButtonLoading = true;
              instance.confirmButtonText = "Loading...";
              try {
                await positiveHandle();
                instance.confirmButtonLoading = false;
                done();
                resolve(true);
              } catch (error) {
                instance.confirmButtonLoading = false;
                reject(error);
              }
            } else {
              done();
              resolve(false);
            }
          }
        });
      });
    }
  };
  return { getServerDetail, serverDetail, btnClick, cKey };
});

export { renewalDialog$1 as r, serverStore as s, updateCofDialog$1 as u };
//# sourceMappingURL=index-DvrloNAW.mjs.map
