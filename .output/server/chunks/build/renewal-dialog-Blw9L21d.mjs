import { E as ElCard } from './el-card-81zYSk7P.mjs';
import { E as ElSkeleton } from './el-skeleton-item-BR-sps0Z.mjs';
import { E as ElForm, a as ElFormItem } from './el-form-item-BL7sXyDO.mjs';
import { s as serverStore, E as ElRow, a as ElCol, c as useAddMonthsToDate } from './index-BL-v2jS6.mjs';
import { E as ElSelect, a as ElOption } from './el-select-F_8TRCGe.mjs';
import { K as _export_sfc, P as useApiFetch } from './server.mjs';
import { useSSRContext, defineComponent, ref, reactive, mergeProps, unref, withCtx, createVNode, openBlock, createBlock, Fragment, renderList, createTextVNode, toDisplayString } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import { useRouter, useRoute } from 'vue-router';
import { g as useTimeout, a as useDateFormat } from './index-BX8I2q4p.mjs';
import './castArray-Dfo_ADyP.mjs';
import './_baseClone-CkAo-7x7.mjs';
import './_Uint8Array-C7FRi0l3.mjs';
import './_initCloneObject-VMQKJv05.mjs';
import 'pinia';
import './resetPws-BJa3CQ6O.mjs';
import './el-alert-tuGJPufR.mjs';
import './el-input-P0VW8b29.mjs';
import './typescript-D6L75muK.mjs';
import './event-BZTOGHfp.mjs';
import './index-DCTrhFOz.mjs';
import './index-BiEK2N6p.mjs';
import './generatePassword-BUC7CnQp.mjs';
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
import '@iconify/utils/lib/css/icon';
import './reinstall-server-Do1gX7Io.mjs';
import './index-DkhcRogv.mjs';
import './index-D9ANNrrG.mjs';
import './strings-DNtGygIW.mjs';
import './isEqual-Chh7Ecs0.mjs';
import './debounce-B3ndU3Ve.mjs';
import './_baseIteratee-CYvBussD.mjs';
import './index-BznHALL9.mjs';
import './el-input-number-CrYp_QVz.mjs';
import './transferDialog-Dp1Ql8r9.mjs';
import './usePush-D6aSaMm8.mjs';
import './useSM2Encrypt-Q0Lfle1K.mjs';
import 'sm-crypto';

const _sfc_main = /* @__PURE__ */ defineComponent({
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
      var _a, _b;
      const { data: res } = await useApiFetch("/member/calculate/renew", {
        method: "post",
        body: {
          orderNo: route.query.orderNo,
          duration: formData.optionV1,
          serverId: route.query.id
        }
      });
      if (res.code === 200) {
        console.log((_a = server.serverDetail) == null ? void 0 : _a.endTime, Number(formData.optionV1), "OOOOOOOO");
        const { newDate } = useAddMonthsToDate((_b = server.serverDetail) == null ? void 0 : _b.endTime, Number(formData.optionV1));
        formData.orderExpiresTime = useDateFormat(newDate.value, "YYYY-MM-DD HH:mm:ss");
        formData.orderOriginalPrice = res.data.totalPrice || 0;
        formData.renewPrice = res.data.payPrice || 0;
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
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "dialog1 flex-col !max-w-[550px]" }, _attrs))} data-v-41d440c5>`);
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
                                      _push6(`<p class="text-black font-medium mb-3" data-v-41d440c5${_scopeId5}>${ssrInterpolate(unref(useDateFormat)((_a = unref(server).serverDetail) == null ? void 0 : _a.endTime, "YYYY-MM-DD HH:mm:ss"))}</p>`);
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
                                      _push6(`<p class="text-black font-medium mb-3" data-v-41d440c5${_scopeId5}>${ssrInterpolate(formData.orderExpiresTime)}</p>`);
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
                                      _push6(`<p class="text-gray-500 line-through mb-3" data-v-41d440c5${_scopeId5}>${ssrInterpolate(formData.orderOriginalPrice)}\u5143</p>`);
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
                                      _push6(`<p class="text-xl text-red-600 font-bold" data-v-41d440c5${_scopeId5}>${ssrInterpolate(formData.renewPrice)}\u5143</p>`);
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
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const renewalDialog = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-41d440c5"]]);

export { renewalDialog as default };
//# sourceMappingURL=renewal-dialog-Blw9L21d.mjs.map
