import { defineStore } from 'pinia';
import changePwd from './resetPws-9iZbWSET.mjs';
import reinstallServer from './reinstall-server-DLHUGBQ1.mjs';
import renewalDialog from './renewal-dialog-lGWjwh_l.mjs';
import { E as ElCard } from './el-card-81zYSk7P.mjs';
import { b as useI18n, P as useApiFetch, K as _export_sfc, L as useState, N as ElButton, _ as __nuxt_component_1 } from './server.mjs';
import { a as ElFormItem, E as ElForm } from './el-form-item-BL7sXyDO.mjs';
import { reactive, useSSRContext, ref, defineComponent, mergeProps, withCtx, unref, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, computed, watchEffect, isRef, withDirectives, vShow, createCommentVNode, h } from 'vue';
import { ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderAttrs, ssrRenderStyle } from 'vue/server-renderer';
import { E as ElRow, a as ElCol, u as useExternalLink } from './index-D1I6WsGo.mjs';
import { E as ElInputNumber } from './el-input-number-CrYp_QVz.mjs';
import _sfc_main$4 from './transferDialog-ftCFv-KC.mjs';
import { u as upCpuStore$1 } from './cpu-DNRIZfk1.mjs';
import { u as useLocaleRouter } from './usePush-D6aSaMm8.mjs';
import { u as useSM2Encrypt } from './useSM2Encrypt-Q0Lfle1K.mjs';
import { E as ElSlider } from './el-slider-CyliZBRz.mjs';
import { E as ElSelect, a as ElOption } from './el-select-F_8TRCGe.mjs';
import { useRoute } from 'vue-router';
import { e as useDebounceFn } from './index-BX8I2q4p.mjs';
import './el-alert-tuGJPufR.mjs';
import './el-input-P0VW8b29.mjs';
import './typescript-D6L75muK.mjs';
import './event-BZTOGHfp.mjs';
import './index-DCTrhFOz.mjs';
import './index-BiEK2N6p.mjs';
import './generatePassword-BUC7CnQp.mjs';
import './el-skeleton-item-BR-sps0Z.mjs';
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
import './castArray-Dfo_ADyP.mjs';
import './_baseClone-CkAo-7x7.mjs';
import './_Uint8Array-C7FRi0l3.mjs';
import './_initCloneObject-VMQKJv05.mjs';
import './resetPws-BJa3CQ6O.mjs';
import './reinstall-server-Do1gX7Io.mjs';
import './index-DkhcRogv.mjs';
import './index-D9ANNrrG.mjs';
import './strings-DNtGygIW.mjs';
import './isEqual-Chh7Ecs0.mjs';
import './debounce-B3ndU3Ve.mjs';
import './_baseIteratee-CYvBussD.mjs';
import './index-BznHALL9.mjs';
import './transferDialog-COhnhrYB.mjs';
import 'sm-crypto';

const upCpuStore = defineStore("dedupCpu", () => {
  const server = serverStore();
  const ruleForm = reactive({
    detail: null,
    originalPrice: 0,
    reducePrice: 0,
    defenseMaxSize: [
      {
        value: "0",
        label: 0
      }
    ],
    bandwidth: null,
    bandwidthMinSize: 0,
    bandwidthMaxSize: 0,
    ipFreeSize: 0,
    ipMinSize: 0,
    ipMaxSize: 1,
    defense: null
    // ip
  });
  const getLineDetail = async (id) => {
    var _a, _b, _c, _d, _e, _f;
    const { data: res } = await useApiFetch(`/member/independent/machine/detail?id=${id}`);
    console.log(id, "\u67E5\u8BE2\u673A\u578B\u8BE6\u60C5");
    if (res.code === 200) {
      console.log("\u67E5\u8BE2\u673A\u578B\u8BE6\u60C5", res.data);
      ruleForm.detail = res.data;
      if (res.data) {
        if (res.data.defenseMaxSize) {
          ruleForm.defenseMaxSize = res.data.defenseMaxSize.split(",").map((item) => {
            console.log(item, "KKK");
            return {
              value: item,
              label: item + "G"
            };
          });
        }
        ruleForm.ipMinSize = ((_a = res.data) == null ? void 0 : _a.ipMinSize) || 0;
        ruleForm.ipMaxSize = ((_b = res.data) == null ? void 0 : _b.ipMaxSize) || 1;
        ruleForm.bandwidth = ((_c = server.serverDetail) == null ? void 0 : _c.bandwidth) || 0;
        ruleForm.defense = ((_d = server.serverDetail) == null ? void 0 : _d.defense) || 0;
        ruleForm.ipFreeSize = ((_e = server.serverDetail) == null ? void 0 : _e.ipSize) || 0;
        ruleForm.bandwidthMaxSize = ((_f = res.data) == null ? void 0 : _f.bandwidthMaxSize) || 0;
      }
    }
  };
  const upbandwidthH = async (data) => {
    const res = await useApiFetch("/member/independent/order/upgrade/bandwidth", { method: "post", body: data });
    return res;
  };
  const uphardDisksH = async (data) => {
    const res = await useApiFetch("/member/independent/order/upgrade/ip", { method: "post", body: data });
    return res;
  };
  const updefenseH = async (data) => {
    const res = await useApiFetch("/member/independent/order/upgrade/defense", { method: "post", body: data });
    return res;
  };
  const computedbandwidthPriceH = async (data) => {
    const { data: res } = await useApiFetch("/member/independent/calculate/upgrade/bandwidth", {
      method: "post",
      body: data
    });
    if (res.code === 200) {
      ruleForm.reducePrice = res.data.payPrice || 0;
    } else {
      ruleForm.reducePrice = 0;
    }
  };
  const computedhardDisksPriceH = async (data) => {
    const { data: res } = await useApiFetch("/member/independent/calculate/upgrade/ip", { method: "post", body: data });
    if (res.code === 200) {
      ruleForm.reducePrice = res.data.payPrice || 0;
    } else {
      ruleForm.reducePrice = 0;
    }
  };
  const computeddefensesPriceH = async (data) => {
    const { data: res } = await useApiFetch("/member/independent/calculate/upgrade/defense", {
      method: "post",
      body: data
    });
    if (res.code === 200) {
      ruleForm.reducePrice = res.data.payPrice || 0;
    } else {
      ruleForm.reducePrice = 0;
    }
  };
  return {
    ruleForm,
    getLineDetail,
    computedbandwidthPriceH,
    computedhardDisksPriceH,
    computeddefensesPriceH,
    upbandwidthH,
    uphardDisksH,
    updefenseH
  };
});
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "BandwidthUpgradePanel",
  __ssrInlineRender: true,
  props: ["reCount"],
  setup(__props) {
    const server = serverStore();
    const upCpu = upCpuStore();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_row = ElRow;
      const _component_el_col = ElCol;
      const _component_el_form_item = ElFormItem;
      const _component_el_input_number = ElInputNumber;
      _push(ssrRenderComponent(_component_el_row, mergeProps({ gutter: 40 }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_col, { span: 24 }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                var _a, _b;
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_form_item, {
                    label: `\u5F53\u524D\u5E26\u5BBD\u662F\uFF1A${((_a = unref(server).serverDetail) == null ? void 0 : _a.bandwidth) || 0}M`,
                    prop: "optionV4"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      var _a2, _b2, _c, _d;
                      if (_push4) {
                        _push4(ssrRenderComponent(_component_el_input_number, {
                          style: { "width": "100%" },
                          modelValue: unref(upCpu).ruleForm.bandwidth,
                          "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.bandwidth = $event,
                          min: (_a2 = unref(upCpu).ruleForm.detail) == null ? void 0 : _a2.bandwidthMinSize,
                          max: (_b2 = unref(upCpu).ruleForm.detail) == null ? void 0 : _b2.bandwidthMaxSize,
                          placeholder: "\u8BF7\u8F93\u5165\u5E26\u5BBD",
                          onChange: __props.reCount
                        }, null, _parent4, _scopeId3));
                        _push4(`<div class="flex items-center text-gray-500 space-x-2"${_scopeId3}><span class="text-xs my-2"${_scopeId3}> \u6700\u5927\u53EF\u5347\u7EA7\u5230 <span${_scopeId3}>${ssrInterpolate(unref(upCpu).ruleForm.bandwidthMaxSize)}M</span></span></div>`);
                      } else {
                        return [
                          createVNode(_component_el_input_number, {
                            style: { "width": "100%" },
                            modelValue: unref(upCpu).ruleForm.bandwidth,
                            "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.bandwidth = $event,
                            min: (_c = unref(upCpu).ruleForm.detail) == null ? void 0 : _c.bandwidthMinSize,
                            max: (_d = unref(upCpu).ruleForm.detail) == null ? void 0 : _d.bandwidthMaxSize,
                            placeholder: "\u8BF7\u8F93\u5165\u5E26\u5BBD",
                            onChange: __props.reCount
                          }, null, 8, ["modelValue", "onUpdate:modelValue", "min", "max", "onChange"]),
                          createVNode("div", { class: "flex items-center text-gray-500 space-x-2" }, [
                            createVNode("span", { class: "text-xs my-2" }, [
                              createTextVNode(" \u6700\u5927\u53EF\u5347\u7EA7\u5230 "),
                              createVNode("span", null, toDisplayString(unref(upCpu).ruleForm.bandwidthMaxSize) + "M", 1)
                            ])
                          ])
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_form_item, {
                      label: `\u5F53\u524D\u5E26\u5BBD\u662F\uFF1A${((_b = unref(server).serverDetail) == null ? void 0 : _b.bandwidth) || 0}M`,
                      prop: "optionV4"
                    }, {
                      default: withCtx(() => {
                        var _a2, _b2;
                        return [
                          createVNode(_component_el_input_number, {
                            style: { "width": "100%" },
                            modelValue: unref(upCpu).ruleForm.bandwidth,
                            "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.bandwidth = $event,
                            min: (_a2 = unref(upCpu).ruleForm.detail) == null ? void 0 : _a2.bandwidthMinSize,
                            max: (_b2 = unref(upCpu).ruleForm.detail) == null ? void 0 : _b2.bandwidthMaxSize,
                            placeholder: "\u8BF7\u8F93\u5165\u5E26\u5BBD",
                            onChange: __props.reCount
                          }, null, 8, ["modelValue", "onUpdate:modelValue", "min", "max", "onChange"]),
                          createVNode("div", { class: "flex items-center text-gray-500 space-x-2" }, [
                            createVNode("span", { class: "text-xs my-2" }, [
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
            }, _parent2, _scopeId));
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
                        var _a2, _b;
                        return [
                          createVNode(_component_el_input_number, {
                            style: { "width": "100%" },
                            modelValue: unref(upCpu).ruleForm.bandwidth,
                            "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.bandwidth = $event,
                            min: (_a2 = unref(upCpu).ruleForm.detail) == null ? void 0 : _a2.bandwidthMinSize,
                            max: (_b = unref(upCpu).ruleForm.detail) == null ? void 0 : _b.bandwidthMaxSize,
                            placeholder: "\u8BF7\u8F93\u5165\u5E26\u5BBD",
                            onChange: __props.reCount
                          }, null, 8, ["modelValue", "onUpdate:modelValue", "min", "max", "onChange"]),
                          createVNode("div", { class: "flex items-center text-gray-500 space-x-2" }, [
                            createVNode("span", { class: "text-xs my-2" }, [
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
      }, _parent));
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const BandwidthUpgradePanel = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _sfc_main$3
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "addIpUpgradePanel",
  __ssrInlineRender: true,
  props: ["reCount"],
  setup(__props) {
    const server = serverStore();
    const upCpu = upCpuStore();
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_el_form_item = ElFormItem;
      const _component_el_slider = ElSlider;
      const _component_el_button = ElButton;
      _push(ssrRenderComponent(_component_el_form_item, mergeProps({
        label: `\u5F53\u524DIP\u6570\u91CF\uFF1A${((_a = unref(server).serverDetail) == null ? void 0 : _a.ipSize) || 0}\u4E2A`,
        prop: "ipFreeSize"
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex flex-col gap-3 w-full mb-3" data-v-301935bb${_scopeId}>`);
            _push2(ssrRenderComponent(_component_el_slider, {
              modelValue: unref(upCpu).ruleForm.ipFreeSize,
              "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.ipFreeSize = $event,
              min: unref(upCpu).ruleForm.ipMinSize,
              max: unref(upCpu).ruleForm.ipMaxSize,
              "show-input": "",
              onChange: __props.reCount
            }, null, _parent2, _scopeId));
            _push2(`<p class="bg-[#f8fafc] text-[#1e293b] text-sm" data-v-301935bb${_scopeId}> \u6700\u5C0F\u53EF\u9009\u62E9\uFF1A `);
            _push2(ssrRenderComponent(_component_el_button, {
              type: "primary",
              text: "",
              size: "small"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(upCpu).ruleForm.ipMinSize)}\u4E2A`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(upCpu).ruleForm.ipMinSize) + "\u4E2A", 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(` \u6700\u5927\u53EF\u9009\u62E9 `);
            _push2(ssrRenderComponent(_component_el_button, {
              type: "primary",
              text: "",
              size: "small"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(upCpu).ruleForm.ipMaxSize || 0)}\u4E2A`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(upCpu).ruleForm.ipMaxSize || 0) + "\u4E2A", 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</p></div>`);
          } else {
            return [
              createVNode("div", { class: "flex flex-col gap-3 w-full mb-3" }, [
                createVNode(_component_el_slider, {
                  modelValue: unref(upCpu).ruleForm.ipFreeSize,
                  "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.ipFreeSize = $event,
                  min: unref(upCpu).ruleForm.ipMinSize,
                  max: unref(upCpu).ruleForm.ipMaxSize,
                  "show-input": "",
                  onChange: __props.reCount
                }, null, 8, ["modelValue", "onUpdate:modelValue", "min", "max", "onChange"]),
                createVNode("p", { class: "bg-[#f8fafc] text-[#1e293b] text-sm" }, [
                  createTextVNode(" \u6700\u5C0F\u53EF\u9009\u62E9\uFF1A "),
                  createVNode(_component_el_button, {
                    type: "primary",
                    text: "",
                    size: "small"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(upCpu).ruleForm.ipMinSize) + "\u4E2A", 1)
                    ]),
                    _: 1
                  }),
                  createTextVNode(" \u6700\u5927\u53EF\u9009\u62E9 "),
                  createVNode(_component_el_button, {
                    type: "primary",
                    text: "",
                    size: "small"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(upCpu).ruleForm.ipMaxSize || 0) + "\u4E2A", 1)
                    ]),
                    _: 1
                  })
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/addIpUpgradePanel.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const DiskUpgradePanel = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-301935bb"]]);
const addIpUpgradePanel = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: DiskUpgradePanel
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "DefenseUpgradePanel",
  __ssrInlineRender: true,
  props: ["reCount"],
  setup(__props) {
    const server = serverStore();
    const upCpu = upCpuStore();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_row = ElRow;
      const _component_el_col = ElCol;
      const _component_el_form_item = ElFormItem;
      const _component_el_select = ElSelect;
      const _component_el_option = ElOption;
      _push(ssrRenderComponent(_component_el_row, mergeProps({ gutter: 40 }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_col, { span: 24 }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                var _a, _b;
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_form_item, {
                    label: `\u5F53\u524D\u9632\u5FA1\u9009\u9879\u662F\uFF1A${((_a = unref(server).serverDetail) == null ? void 0 : _a.defense) || 0}G`,
                    prop: "defense"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_component_el_select, {
                          onChange: __props.reCount,
                          style: { "width": "100%" },
                          modelValue: unref(upCpu).ruleForm.defense,
                          "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.defense = $event,
                          placeholder: "\u8BF7\u9009\u62E9\u9632\u5FA1"
                        }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`<!--[-->`);
                              ssrRenderList(unref(upCpu).ruleForm.defenseMaxSize, (item) => {
                                _push5(ssrRenderComponent(_component_el_option, {
                                  key: item.value,
                                  label: item.label,
                                  value: item.value
                                }, null, _parent5, _scopeId4));
                              });
                              _push5(`<!--]-->`);
                            } else {
                              return [
                                (openBlock(true), createBlock(Fragment, null, renderList(unref(upCpu).ruleForm.defenseMaxSize, (item) => {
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
                        }, _parent4, _scopeId3));
                      } else {
                        return [
                          createVNode(_component_el_select, {
                            onChange: __props.reCount,
                            style: { "width": "100%" },
                            modelValue: unref(upCpu).ruleForm.defense,
                            "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.defense = $event,
                            placeholder: "\u8BF7\u9009\u62E9\u9632\u5FA1"
                          }, {
                            default: withCtx(() => [
                              (openBlock(true), createBlock(Fragment, null, renderList(unref(upCpu).ruleForm.defenseMaxSize, (item) => {
                                return openBlock(), createBlock(_component_el_option, {
                                  key: item.value,
                                  label: item.label,
                                  value: item.value
                                }, null, 8, ["label", "value"]);
                              }), 128))
                            ]),
                            _: 1
                          }, 8, ["onChange", "modelValue", "onUpdate:modelValue"])
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_form_item, {
                      label: `\u5F53\u524D\u9632\u5FA1\u9009\u9879\u662F\uFF1A${((_b = unref(server).serverDetail) == null ? void 0 : _b.defense) || 0}G`,
                      prop: "defense"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_select, {
                          onChange: __props.reCount,
                          style: { "width": "100%" },
                          modelValue: unref(upCpu).ruleForm.defense,
                          "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.defense = $event,
                          placeholder: "\u8BF7\u9009\u62E9\u9632\u5FA1"
                        }, {
                          default: withCtx(() => [
                            (openBlock(true), createBlock(Fragment, null, renderList(unref(upCpu).ruleForm.defenseMaxSize, (item) => {
                              return openBlock(), createBlock(_component_el_option, {
                                key: item.value,
                                label: item.label,
                                value: item.value
                              }, null, 8, ["label", "value"]);
                            }), 128))
                          ]),
                          _: 1
                        }, 8, ["onChange", "modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 1
                    }, 8, ["label"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_el_col, { span: 24 }, {
                default: withCtx(() => {
                  var _a;
                  return [
                    createVNode(_component_el_form_item, {
                      label: `\u5F53\u524D\u9632\u5FA1\u9009\u9879\u662F\uFF1A${((_a = unref(server).serverDetail) == null ? void 0 : _a.defense) || 0}G`,
                      prop: "defense"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_select, {
                          onChange: __props.reCount,
                          style: { "width": "100%" },
                          modelValue: unref(upCpu).ruleForm.defense,
                          "onUpdate:modelValue": ($event) => unref(upCpu).ruleForm.defense = $event,
                          placeholder: "\u8BF7\u9009\u62E9\u9632\u5FA1"
                        }, {
                          default: withCtx(() => [
                            (openBlock(true), createBlock(Fragment, null, renderList(unref(upCpu).ruleForm.defenseMaxSize, (item) => {
                              return openBlock(), createBlock(_component_el_option, {
                                key: item.value,
                                label: item.label,
                                value: item.value
                              }, null, 8, ["label", "value"]);
                            }), 128))
                          ]),
                          _: 1
                        }, 8, ["onChange", "modelValue", "onUpdate:modelValue"])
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
      }, _parent));
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const DefenseUpgradePanel = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _sfc_main$1
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "updateCof-dialog",
  __ssrInlineRender: true,
  setup(__props, { expose: __expose }) {
    const upCpu = upCpuStore();
    const route = useRoute();
    const userInfo = computed(() => useState("userInfo").value);
    const server = serverStore();
    const formSize = ref("default");
    const ruleFormRef = ref();
    let isLastStep = ref(false);
    watchEffect(async () => {
      var _a;
      if (isLastStep.value) {
        await upCpu.getLineDetail((_a = server.serverDetail) == null ? void 0 : _a.machineId);
      }
    });
    let flag = ref(0);
    const upgradeOptions = [
      {
        value: 1,
        title: "\u5E26\u5BBD\u5347\u7EA7",
        content: "\u5347\u7EA7\u4E91\u670D\u52A1\u5668\u5E26\u5BBD\uFF0C\u6EE1\u8DB3\u66F4\u9AD8\u7F51\u7EDC\u9700\u6C42\u3002",
        action: "\u7ACB\u5373\u5E26\u5BBD\u5347\u7EA7",
        icon: "mdi:network"
        // 带宽升级图标
      },
      {
        value: 2,
        title: "\u589E\u52A0IP",
        content: "\u4E3A\u88F8\u91D1\u5C5E\u670D\u52A1\u5668\u589E\u52A0\u516C\u7F51IP\uFF0C\u63D0\u5347\u7F51\u7EDC\u63A5\u5165\u4E0E\u4E1A\u52A1\u6269\u5C55\u80FD\u529B\u3002",
        action: "\u7ACB\u5373\u589E\u52A0IP",
        icon: "mdi:lan"
        // 增加IP相关图标
      },
      {
        value: 3,
        title: "\u9632\u5FA1\u5347\u7EA7",
        content: "\u63D0\u5347\u4E91\u670D\u52A1\u5668\u7684\u5B89\u5168\u6027\uFF0C\u6DFB\u52A0\u9AD8\u7EA7\u9632\u706B\u5899\u9632\u5FA1\u3002",
        action: "\u7ACB\u5373\u9632\u5FA1\u5347\u7EA7",
        icon: "mdi:shield-lock"
        // 防御升级图标
      }
    ];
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
      bandwidth: [
        {
          required: true,
          trigger: "change",
          validator: validator3
        }
      ],
      defense: [
        {
          required: true,
          trigger: "change",
          validator: validator4
        }
      ],
      ipFreeSize: [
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
            await upCpu.computedbandwidthPriceH({
              serverId: route.query.id,
              bandwidth: Number(upCpu.ruleForm.bandwidth)
            });
            console.log("\u5E26\u5BBD\u5347\u7EA7\u8BA1\u7B97\u4EF7\u683C");
          } else if (flag.value === 1) {
            await upCpu.computedhardDisksPriceH({
              ipSize: upCpu.ruleForm.ipFreeSize,
              serverId: route.query.id
            });
          } else if (flag.value === 2) {
            await upCpu.computeddefensesPriceH({
              serverId: route.query.id,
              defense: Number(upCpu.ruleForm.defense)
            });
          }
          loading.value = false;
        }
      }
    }, 1500);
    const reCount = async () => {
      console.log(888);
      loading.value = true;
      await debouncedFn();
    };
    const handlerConfirm = async () => {
      if (flag.value === 0) {
        const res = await upCpu.upbandwidthH({
          bandwidth: upCpu.ruleForm.bandwidth,
          serverId: route.query.id
        });
        console.log("\u5E26\u5BBD\u5347\u7EA7\u8BA1\u7B97\u4EF7\u683C", res);
        return res;
      } else if (flag.value === 1) {
        console.log("\u589E\u52A0IP\u8BA1\u7B97\u4EF7\u683C");
        const res = await upCpu.uphardDisksH({
          ipSize: upCpu.ruleForm.ipFreeSize,
          serverId: route.query.id
        });
        return res;
      } else if (flag.value === 2) {
        console.log("\u9632\u5FA1\u5347\u7EA7\u8BA1\u7B97\u4EF7\u683C");
        const res = await upCpu.updefenseH({
          defense: upCpu.ruleForm.defense,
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
      const _component_Icon = __nuxt_component_1;
      const _component_el_form = ElForm;
      const _component_el_form_item = ElFormItem;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "dialog1 flex-col w-[300px] sm:w-[440px] md:w-[600px]" }, _attrs))} data-v-b5a749de>`);
      _push(ssrRenderComponent(_component_el_card, { shadow: "never" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (!unref(isLastStep)) {
              _push2(`<div class="grid grid-cols-1 md:grid-cols-2 gap-3" data-v-b5a749de${_scopeId}><!--[-->`);
              ssrRenderList(upgradeOptions, (item, index) => {
                _push2(ssrRenderComponent(_component_el_card, {
                  shadow: "never",
                  key: index,
                  onClick: ($event) => isRef(flag) ? flag.value = index : flag = index,
                  class: unref(flag) === index ? "isactive" : ""
                }, {
                  header: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`<div class="card-header flex items-center gap-3" data-v-b5a749de${_scopeId2}><span data-v-b5a749de${_scopeId2}>`);
                      _push3(ssrRenderComponent(_component_Icon, {
                        name: item.icon,
                        class: "text-[22px]"
                      }, null, _parent3, _scopeId2));
                      _push3(`</span><span class="text-[18px] font-[600]" data-v-b5a749de${_scopeId2}>${ssrInterpolate(item.title)}</span></div>`);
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
                "label-position": "top",
                "status-icon": ""
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    if (unref(flag) === 0) {
                      _push3(ssrRenderComponent(_sfc_main$3, { reCount }, null, _parent3, _scopeId2));
                    } else if (unref(flag) === 1) {
                      _push3(ssrRenderComponent(DiskUpgradePanel, { reCount }, null, _parent3, _scopeId2));
                    } else if (unref(flag) === 2) {
                      _push3(ssrRenderComponent(_sfc_main$1, { reCount }, null, _parent3, _scopeId2));
                    } else {
                      _push3(`<!---->`);
                    }
                    _push3(`<div class="flex flex-col md:flex-row md:items-center md:justify-between" data-v-b5a749de${_scopeId2}>`);
                    _push3(ssrRenderComponent(_component_el_form_item, null, {
                      default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                        var _a, _b;
                        if (_push4) {
                          _push4(`<div class="flex items-center gap-1" data-v-b5a749de${_scopeId3}><span data-v-b5a749de${_scopeId3}>\u4F1A\u5458ID:</span><span data-v-b5a749de${_scopeId3}>${ssrInterpolate((_a = userInfo.value) == null ? void 0 : _a.id)}</span></div>`);
                        } else {
                          return [
                            createVNode("div", { class: "flex items-center gap-1" }, [
                              createVNode("span", null, "\u4F1A\u5458ID:"),
                              createVNode("span", null, toDisplayString((_b = userInfo.value) == null ? void 0 : _b.id), 1)
                            ])
                          ];
                        }
                      }),
                      _: 1
                    }, _parent3, _scopeId2));
                    _push3(ssrRenderComponent(_component_el_form_item, { prop: "reducePrice" }, {
                      default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`<div class="flex items-center gap-1 w-full" data-v-b5a749de${_scopeId3}><span data-v-b5a749de${_scopeId3}> \u6263\u9664\u91D1\u989D:</span><div data-v-b5a749de${_scopeId3}><span class="text-2xl text-error-500" style="${ssrRenderStyle(!unref(loading) ? null : { display: "none" })}" data-v-b5a749de${_scopeId3}>${ssrInterpolate(unref(upCpu).ruleForm.reducePrice.toFixed(2))} <span class="text-base" data-v-b5a749de${_scopeId3}>\u5143</span></span><div class="rsc text-base !md:text-[26px] flex items-center flex-center" style="${ssrRenderStyle(unref(loading) ? null : { display: "none" })}" data-v-b5a749de${_scopeId3}> \u8D39\u7528\u8BA1\u7B97\u4E2D <div class="loader" data-v-b5a749de${_scopeId3}></div></div></div></div>`);
                        } else {
                          return [
                            createVNode("div", { class: "flex items-center gap-1 w-full" }, [
                              createVNode("span", null, " \u6263\u9664\u91D1\u989D:"),
                              createVNode("div", null, [
                                withDirectives(createVNode("span", { class: "text-2xl text-error-500" }, [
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
                            ])
                          ];
                        }
                      }),
                      _: 1
                    }, _parent3, _scopeId2));
                    _push3(`</div>`);
                  } else {
                    return [
                      unref(flag) === 0 ? (openBlock(), createBlock(_sfc_main$3, {
                        key: 0,
                        reCount
                      })) : unref(flag) === 1 ? (openBlock(), createBlock(DiskUpgradePanel, {
                        key: 1,
                        reCount
                      })) : unref(flag) === 2 ? (openBlock(), createBlock(_sfc_main$1, {
                        key: 2,
                        reCount
                      })) : createCommentVNode("", true),
                      createVNode("div", { class: "flex flex-col md:flex-row md:items-center md:justify-between" }, [
                        createVNode(_component_el_form_item, null, {
                          default: withCtx(() => {
                            var _a;
                            return [
                              createVNode("div", { class: "flex items-center gap-1" }, [
                                createVNode("span", null, "\u4F1A\u5458ID:"),
                                createVNode("span", null, toDisplayString((_a = userInfo.value) == null ? void 0 : _a.id), 1)
                              ])
                            ];
                          }),
                          _: 1
                        }),
                        createVNode(_component_el_form_item, { prop: "reducePrice" }, {
                          default: withCtx(() => [
                            createVNode("div", { class: "flex items-center gap-1 w-full" }, [
                              createVNode("span", null, " \u6263\u9664\u91D1\u989D:"),
                              createVNode("div", null, [
                                withDirectives(createVNode("span", { class: "text-2xl text-error-500" }, [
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
                            ])
                          ]),
                          _: 1
                        })
                      ])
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
                class: "grid grid-cols-1 md:grid-cols-2 gap-3"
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
                "label-position": "top",
                "status-icon": ""
              }, {
                default: withCtx(() => [
                  unref(flag) === 0 ? (openBlock(), createBlock(_sfc_main$3, {
                    key: 0,
                    reCount
                  })) : unref(flag) === 1 ? (openBlock(), createBlock(DiskUpgradePanel, {
                    key: 1,
                    reCount
                  })) : unref(flag) === 2 ? (openBlock(), createBlock(_sfc_main$1, {
                    key: 2,
                    reCount
                  })) : createCommentVNode("", true),
                  createVNode("div", { class: "flex flex-col md:flex-row md:items-center md:justify-between" }, [
                    createVNode(_component_el_form_item, null, {
                      default: withCtx(() => {
                        var _a;
                        return [
                          createVNode("div", { class: "flex items-center gap-1" }, [
                            createVNode("span", null, "\u4F1A\u5458ID:"),
                            createVNode("span", null, toDisplayString((_a = userInfo.value) == null ? void 0 : _a.id), 1)
                          ])
                        ];
                      }),
                      _: 1
                    }),
                    createVNode(_component_el_form_item, { prop: "reducePrice" }, {
                      default: withCtx(() => [
                        createVNode("div", { class: "flex items-center gap-1 w-full" }, [
                          createVNode("span", null, " \u6263\u9664\u91D1\u989D:"),
                          createVNode("div", null, [
                            withDirectives(createVNode("span", { class: "text-2xl text-error-500" }, [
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
                        ])
                      ]),
                      _: 1
                    })
                  ])
                ]),
                _: 1
              }, 8, ["model", "rules", "size"]))
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const updateCofDialog = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-b5a749de"]]);
const updateCofDialog$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: updateCofDialog
}, Symbol.toStringTag, { value: "Module" }));
const serverStore = defineStore("dedserver", () => {
  const { myPush } = useLocaleRouter();
  let serverDetail = ref(null);
  let cKey = ref(0);
  useI18n();
  const getServerDetail = async (id) => {
    const { data: res } = await useApiFetch("/member/independent/detail", { params: { id } });
    if (res.code === 200) {
      serverDetail.value = res.data;
      console.log(serverDetail.value, "HHHHHHHHHHH");
    }
  };
  const startServerH = async (id) => {
    const { data: res } = await useApiFetch("/member/independent/start", { method: "post", body: { id } });
    if (res.code === 200) {
      getServerDetail(id);
      (void 0).$message.success(res.msg);
    }
  };
  const stopServerH = async (id) => {
    const { data: res } = await useApiFetch("/member/independent/stop", { method: "post", body: { id } });
    if (res.code === 200) {
      getServerDetail(id);
      (void 0).$message.success(res.msg);
    }
  };
  const restartServerH = async (id) => {
    const { data: res } = await await useApiFetch("/member/independent/restart", { method: "post", body: { id } });
    if (res.code === 200) {
      (void 0).$message.success(res.msg);
      getServerDetail(id);
    }
  };
  const powerOffServerH = async (id) => {
    const { data: res } = await await useApiFetch("/member/independent/power", { method: "post", body: { id } });
    if (res.code === 200) {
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
            instance.message.component.exposed.ruleFormRef.value.validate(async (valid, fields) => {
              if (valid) {
                instance.confirmButtonLoading = true;
                instance.confirmButtonText = "Loading...";
                const { data: res } = await useApiFetch("/member/independent/updatePassword", {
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
              instance.message.component.exposed.ruleFormRef.value.validate(async (valid, fields) => {
                var _a;
                if (valid) {
                  instance.confirmButtonLoading = true;
                  instance.confirmButtonText = "Loading...";
                  const { data: res } = await useApiFetch("/member/independent/reinstall", {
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
        title: "\u72EC\u7ACB\u670D\u52A1\u5668\u7EED\u8D39",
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
                const { data: res } = await useApiFetch("/member/independent/order/renew", {
                  method: "post",
                  body: {
                    duration: instance.message.component.exposed.formData.optionV1,
                    payType: "2",
                    serverId: instance.message.component.exposed.serverId
                  }
                });
                if (res.code === 200) {
                  done();
                  (void 0).$message.success("\u8BF7\u53CA\u65F6\u652F\u4ED8\uFF01");
                  myPush(`/console/orderDetail?id=${res.data.orderNo}`);
                } else {
                  instance.confirmButtonLoading = false;
                  instance.confirmButtonText = "\u786E\u8BA4\u7EED\u8D39";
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
              instance.message.component.exposed.ruleFormRef.value.validate(async (valid, fields) => {
                if (valid) {
                  instance.confirmButtonLoading = true;
                  instance.confirmButtonText = "Loading...";
                  const { data: res } = await instance.message.component.exposed.handlerConfirm();
                  if (res.code === 200) {
                    done();
                    (void 0).$message.success("\u8BF7\u53CA\u65F6\u652F\u4ED8\uFF01");
                    console.log(res, "\u8BF7\u53CA\u65F6\u652F\u4ED8\uFF01");
                    myPush(`/console/orderDetail?id=${res.data.orderNo}`);
                  }
                  instance.confirmButtonLoading = false;
                  done();
                  instance.message.component.exposed.isLastStep.value = false;
                } else {
                  (void 0).$message.error("\u683C\u5F0F\u4E0D\u5408\u6CD5\uFF0C\u8BF7\u68C0\u67E5");
                }
              });
            } else {
              upCpuStore$1().ruleForm.reducePrice = 0;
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
  const plusTransferH = async (id, appContext) => {
    (void 0).$messagebox(
      {
        title: "\u60A8\u786E\u5B9A\u8981\u6267\u884C Plus\u8FC7\u6237 \u64CD\u4F5C\u5417\uFF1F",
        message: h(_sfc_main$4),
        confirmButtonText: "\u786E\u8BA4",
        cancelButtonText: "\u53D6\u6D88",
        showCancelButton: true,
        beforeClose: async (action, instance, done) => {
          if (action === "confirm") {
            instance.message.component.exposed.ruleFormRef.value.validate(async (valid, fields) => {
              var _a;
              if (valid) {
                instance.confirmButtonLoading = true;
                instance.confirmButtonText = "Loading...";
                const { encryptMessage } = useSM2Encrypt();
                console.log(serverDetail.value, "KKKKK");
                const { data: res } = await useApiFetch("/member/independent/plus", {
                  method: "post",
                  body: {
                    hostName: (_a = serverDetail.value) == null ? void 0 : _a.serverName,
                    targetMemberNo: instance.message.component.exposed.form.memberId,
                    payAmount: instance.message.component.exposed.form.amount,
                    memberPassword: encryptMessage(instance.message.component.exposed.form.pwd),
                    productType: 2
                  }
                });
                if (res.code === 200) {
                  (void 0).$message.success(res.msg);
                  done();
                } else {
                  instance.confirmButtonLoading = false;
                  instance.confirmButtonText = "\u786E\u8BA4";
                  return false;
                }
              } else {
                (void 0).$message.error("\u683C\u5F0F\u4E0D\u5408\u6CD5\uFF0C\u8BF7\u68C0\u67E5");
              }
            });
          } else {
            done();
            instance.message.component.exposed.isLastStep.value = false;
          }
        }
      },
      appContext
    );
  };
  const btnClick = async (str, id, appContext) => {
    let t2 = "";
    let positiveHandle;
    const specialCases = /* @__PURE__ */ new Set([
      "\u60A8\u786E\u5B9A\u8981\u6267\u884C \u91CD\u88C5\u7CFB\u7EDF \u64CD\u4F5C\u5417\uFF1F",
      "\u5F00\u53D1\u4E2D...",
      "\u60A8\u786E\u5B9A\u8981\u6267\u884C \u5347\u7EA7 \u64CD\u4F5C\u5417\uFF1F",
      "\u60A8\u786E\u5B9A\u8981\u6267\u884C \u91CD\u8BBE\u5BC6\u7801 \u64CD\u4F5C\u5417\uFF1F",
      "\u60A8\u786E\u5B9A\u8981\u6267\u884C \u7EED\u8D39 \u64CD\u4F5C\u5417\uFF1F",
      "\u60A8\u786E\u5B9A\u8981\u6267\u884C Plus\u8FC7\u6237 \u64CD\u4F5C\u5417\uFF1F"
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
        await renewServerH(id, appContext);
        break;
      case "\u5347\u7EA7":
        t2 = "\u60A8\u786E\u5B9A\u8981\u6267\u884C \u5347\u7EA7 \u64CD\u4F5C\u5417\uFF1F";
        await upgradeServerH(id, appContext);
        break;
      case "Plus\u8FC7\u6237":
        t2 = "\u60A8\u786E\u5B9A\u8981\u6267\u884C Plus\u8FC7\u6237 \u64CD\u4F5C\u5417\uFF1F";
        await plusTransferH(id, appContext);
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

export { BandwidthUpgradePanel as B, DefenseUpgradePanel as D, addIpUpgradePanel as a, serverStore as s, updateCofDialog$1 as u };
//# sourceMappingURL=dedserver-DI7m1BZf.mjs.map
