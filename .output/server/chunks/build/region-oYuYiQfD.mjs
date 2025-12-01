import { E as ElCard } from './el-card-81zYSk7P.mjs';
import { E as ElTable, a as ElTableColumn } from './el-table-column-BDhzkfhJ.mjs';
import { a as ElRadio } from './el-radio-D26VxAQ7.mjs';
import { E as ElTag } from './index-D9ANNrrG.mjs';
import { E as ElSlider } from './el-slider-CyliZBRz.mjs';
import { K as _export_sfc, N as ElButton } from './server.mjs';
import { useSSRContext, defineComponent, mergeProps, unref, withCtx, createVNode, toDisplayString, createTextVNode } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrInterpolate, ssrRenderClass, ssrRenderComponent } from 'vue/server-renderer';
import { i as independentStore } from './index-Dgc0x1-1.mjs';
import './index-DkhcRogv.mjs';
import './_Uint8Array-C7FRi0l3.mjs';
import './_initCloneObject-VMQKJv05.mjs';
import './_baseIteratee-CYvBussD.mjs';
import './isEqual-Chh7Ecs0.mjs';
import './debounce-B3ndU3Ve.mjs';
import './el-checkbox-COXGXPYE.mjs';
import './event-BZTOGHfp.mjs';
import './index-BznHALL9.mjs';
import './el-input-number-CrYp_QVz.mjs';
import './el-input-P0VW8b29.mjs';
import './typescript-D6L75muK.mjs';
import './index-DCTrhFOz.mjs';
import './index-BiEK2N6p.mjs';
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
import './index-DHzEID3G.mjs';
import './usePush-D6aSaMm8.mjs';
import './index-BX8I2q4p.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "region",
  __ssrInlineRender: true,
  setup(__props) {
    const independent = independentStore();
    independent.getRegion();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_card = ElCard;
      const _component_el_table = ElTable;
      const _component_el_table_column = ElTableColumn;
      const _component_el_radio = ElRadio;
      const _component_el_tag = ElTag;
      const _component_el_slider = ElSlider;
      const _component_el_button = ElButton;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "region-select p-6 bg-white rounded-xl shadow-sm w-full relative z-0" }, _attrs))} data-v-18fdeed1><h2 class="section-title text-2xl font-bold text-[#1e293b] mb-6 animate-fade-in-up" data-v-18fdeed1>\u9009\u62E9\u533A\u57DF</h2><!--[-->`);
      ssrRenderList(unref(independent).selectGroups, (group, groupIndex) => {
        _push(`<div class="select-group mb-6" data-v-18fdeed1>`);
        if (group.key === "conf" && group.options.length !== 0) {
          _push(`<div class="select-options flex flex-col md:flex-row gap-4 mb-6" data-v-18fdeed1><div class="option-label min-w-[70px] text-sm text-[#64748b] pt-4" data-v-18fdeed1>${ssrInterpolate(group.label)}\uFF1A</div><div class="block md:hidden" data-v-18fdeed1><div class="grid grid-cols-1 md:grid-cols-2 gap-4 w-full" data-v-18fdeed1><!--[-->`);
          ssrRenderList(group.options, (item, index) => {
            var _a;
            _push(`<div class="${ssrRenderClass([
              item.active ? "isactive" : "",
              "select-item p-4 rounded-lg border border-[#e2e8f0]/80 bg-gradient-to-br from-white to-[#f8fafc] shadow-sm cursor-pointer transition-all",
              "hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0066ff]/10"
            ])}" data-v-18fdeed1><div class="flex flex-col gap-2 text-sm text-[#1e293b]" data-v-18fdeed1><div class="font-medium text-base" data-v-18fdeed1>${ssrInterpolate(item.name)}</div><div class="grid grid-cols-4 gap-2" data-v-18fdeed1><div class="col-span-1 text-[#64748b]" data-v-18fdeed1>\u5904\u7406\u5668\uFF1A</div><div class="col-span-3" data-v-18fdeed1>${ssrInterpolate(item.specs.core)}</div><div class="col-span-1 text-[#64748b]" data-v-18fdeed1>\u5185\u5B58\uFF1A</div><div class="col-span-3" data-v-18fdeed1>${ssrInterpolate(item.specs.memory)}</div><div class="col-span-1 text-[#64748b]" data-v-18fdeed1>\u786C\u76D8\uFF1A</div><div class="col-span-3" data-v-18fdeed1>${ssrInterpolate(item.specs.disk)}</div><div class="col-span-1 text-[#64748b]" data-v-18fdeed1>\u8D60\u9001ip\u6570\u91CF\uFF1A</div><div class="col-span-3" data-v-18fdeed1>${ssrInterpolate(item.specs.cpu)}</div><div class="col-span-1 text-[#64748b]" data-v-18fdeed1>\u4EF7\u683C\u9884\u4F30\uFF1A</div><div class="col-span-3" data-v-18fdeed1><span class="text-red-600 !font-thin text-[15px]" data-v-18fdeed1>\xA5${ssrInterpolate((_a = item.specs) == null ? void 0 : _a.monthlyPrice)}/\u6708</span></div></div></div></div>`);
          });
          _push(`<!--]--></div></div><div class="hidden md:block" data-v-18fdeed1>`);
          if (group.key === "conf" && group.options.length !== 0) {
            _push(`<div class="select-options flex flex-col gap-4 mb-6" data-v-18fdeed1><div class="w-full overflow-x-auto" data-v-18fdeed1><div class="hidden md:block" data-v-18fdeed1>`);
            if (group.key === "conf" && group.options.length !== 0) {
              _push(`<div class="select-options flex flex-col gap-4 mb-6" data-v-18fdeed1><div class="w-full overflow-x-auto" data-v-18fdeed1>`);
              _push(ssrRenderComponent(_component_el_card, {
                shadow: "never",
                class: "w-full"
              }, {
                footer: withCtx((_, _push2, _parent2, _scopeId) => {
                  if (_push2) {
                    _push2(`<div class="flex items-center gap-2 text-[13px]" data-v-18fdeed1${_scopeId}><span class="text-gray-500" data-v-18fdeed1${_scopeId}> \u5F53\u524D\u5DF2\u9009\u62E9:</span><span class="text-primary-light" data-v-18fdeed1${_scopeId}>${ssrInterpolate((() => {
                      var _a, _b;
                      const selected = group.options.find((item) => item.active);
                      return selected ? `${selected.name} \uFF5C \u5904\u7406\u5668: ${(_a = selected.specs) == null ? void 0 : _a.core} \uFF5C \u5185\u5B58: ${(_b = selected.specs) == null ? void 0 : _b.memory}` : "\u6682\u65E0\u9009\u62E9";
                    })())}</span></div>`);
                  } else {
                    return [
                      createVNode("div", { class: "flex items-center gap-2 text-[13px]" }, [
                        createVNode("span", { class: "text-gray-500" }, " \u5F53\u524D\u5DF2\u9009\u62E9:"),
                        createVNode("span", { class: "text-primary-light" }, toDisplayString((() => {
                          var _a, _b;
                          const selected = group.options.find((item) => item.active);
                          return selected ? `${selected.name} \uFF5C \u5904\u7406\u5668: ${(_a = selected.specs) == null ? void 0 : _a.core} \uFF5C \u5185\u5B58: ${(_b = selected.specs) == null ? void 0 : _b.memory}` : "\u6682\u65E0\u9009\u62E9";
                        })()), 1)
                      ])
                    ];
                  }
                }),
                default: withCtx((_, _push2, _parent2, _scopeId) => {
                  if (_push2) {
                    _push2(ssrRenderComponent(_component_el_table, {
                      data: group.options,
                      class: "hidden md:block min-w-[720px]",
                      style: { "width": "100%" },
                      "max-height": "300",
                      stripe: "",
                      "row-class-name": ({ row }) => row.active ? "isactive" : ""
                    }, {
                      default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                        if (_push3) {
                          _push3(ssrRenderComponent(_component_el_table_column, {
                            label: "\u89C4\u683C\u540D\u79F0",
                            "min-width": "220"
                          }, {
                            default: withCtx(({ row, $index }, _push4, _parent4, _scopeId3) => {
                              if (_push4) {
                                _push4(ssrRenderComponent(_component_el_radio, {
                                  "model-value": !!row.active,
                                  label: true,
                                  onChange: () => unref(independent).setActive($index, groupIndex, group.key, row)
                                }, {
                                  default: withCtx((_3, _push5, _parent5, _scopeId4) => {
                                    if (_push5) {
                                      _push5(`${ssrInterpolate(row.name)}`);
                                    } else {
                                      return [
                                        createTextVNode(toDisplayString(row.name), 1)
                                      ];
                                    }
                                  }),
                                  _: 2
                                }, _parent4, _scopeId3));
                              } else {
                                return [
                                  createVNode(_component_el_radio, {
                                    "model-value": !!row.active,
                                    label: true,
                                    onChange: () => unref(independent).setActive($index, groupIndex, group.key, row)
                                  }, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString(row.name), 1)
                                    ]),
                                    _: 2
                                  }, 1032, ["model-value", "onChange"])
                                ];
                              }
                            }),
                            _: 2
                          }, _parent3, _scopeId2));
                          _push3(ssrRenderComponent(_component_el_table_column, {
                            label: "vCPU / \u5904\u7406\u5668",
                            align: "center",
                            "min-width": "140"
                          }, {
                            default: withCtx(({ row }, _push4, _parent4, _scopeId3) => {
                              var _a, _b;
                              if (_push4) {
                                _push4(`<span data-v-18fdeed1${_scopeId3}>${ssrInterpolate((_a = row.specs) == null ? void 0 : _a.core)}</span>`);
                              } else {
                                return [
                                  createVNode("span", null, toDisplayString((_b = row.specs) == null ? void 0 : _b.core), 1)
                                ];
                              }
                            }),
                            _: 2
                          }, _parent3, _scopeId2));
                          _push3(ssrRenderComponent(_component_el_table_column, {
                            label: "\u5185\u5B58",
                            align: "center",
                            "min-width": "120"
                          }, {
                            default: withCtx(({ row }, _push4, _parent4, _scopeId3) => {
                              if (_push4) {
                                _push4(ssrRenderComponent(_component_el_tag, {
                                  type: "success",
                                  size: "small"
                                }, {
                                  default: withCtx((_3, _push5, _parent5, _scopeId4) => {
                                    var _a, _b;
                                    if (_push5) {
                                      _push5(`${ssrInterpolate((_a = row.specs) == null ? void 0 : _a.memory)}`);
                                    } else {
                                      return [
                                        createTextVNode(toDisplayString((_b = row.specs) == null ? void 0 : _b.memory), 1)
                                      ];
                                    }
                                  }),
                                  _: 2
                                }, _parent4, _scopeId3));
                              } else {
                                return [
                                  createVNode(_component_el_tag, {
                                    type: "success",
                                    size: "small"
                                  }, {
                                    default: withCtx(() => {
                                      var _a;
                                      return [
                                        createTextVNode(toDisplayString((_a = row.specs) == null ? void 0 : _a.memory), 1)
                                      ];
                                    }),
                                    _: 2
                                  }, 1024)
                                ];
                              }
                            }),
                            _: 2
                          }, _parent3, _scopeId2));
                          _push3(ssrRenderComponent(_component_el_table_column, {
                            label: "\u786C\u76D8",
                            align: "center",
                            "min-width": "140"
                          }, {
                            default: withCtx(({ row }, _push4, _parent4, _scopeId3) => {
                              var _a, _b;
                              if (_push4) {
                                _push4(`<span data-v-18fdeed1${_scopeId3}>${ssrInterpolate((_a = row.specs) == null ? void 0 : _a.disk)}</span>`);
                              } else {
                                return [
                                  createVNode("span", null, toDisplayString((_b = row.specs) == null ? void 0 : _b.disk), 1)
                                ];
                              }
                            }),
                            _: 2
                          }, _parent3, _scopeId2));
                          _push3(ssrRenderComponent(_component_el_table_column, {
                            label: "\u8D60\u9001IP\u6570\u91CF",
                            align: "center",
                            "min-width": "120"
                          }, {
                            default: withCtx(({ row }, _push4, _parent4, _scopeId3) => {
                              var _a, _b;
                              if (_push4) {
                                _push4(`<span data-v-18fdeed1${_scopeId3}>${ssrInterpolate((_a = row.specs) == null ? void 0 : _a.cpu)}</span>`);
                              } else {
                                return [
                                  createVNode("span", null, toDisplayString((_b = row.specs) == null ? void 0 : _b.cpu), 1)
                                ];
                              }
                            }),
                            _: 2
                          }, _parent3, _scopeId2));
                          _push3(ssrRenderComponent(_component_el_table_column, {
                            label: "\u4EF7\u683C\u9884\u4F30",
                            align: "center",
                            "min-width": "140"
                          }, {
                            default: withCtx(({ row }, _push4, _parent4, _scopeId3) => {
                              var _a, _b;
                              if (_push4) {
                                _push4(`<span class="text-[#ef4444] text-sm" data-v-18fdeed1${_scopeId3}> \xA5 ${ssrInterpolate((_a = row.specs) == null ? void 0 : _a.monthlyPrice)}/\u6708 </span>`);
                              } else {
                                return [
                                  createVNode("span", { class: "text-[#ef4444] text-sm" }, " \xA5 " + toDisplayString((_b = row.specs) == null ? void 0 : _b.monthlyPrice) + "/\u6708 ", 1)
                                ];
                              }
                            }),
                            _: 2
                          }, _parent3, _scopeId2));
                        } else {
                          return [
                            createVNode(_component_el_table_column, {
                              label: "\u89C4\u683C\u540D\u79F0",
                              "min-width": "220"
                            }, {
                              default: withCtx(({ row, $index }) => [
                                createVNode(_component_el_radio, {
                                  "model-value": !!row.active,
                                  label: true,
                                  onChange: () => unref(independent).setActive($index, groupIndex, group.key, row)
                                }, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(row.name), 1)
                                  ]),
                                  _: 2
                                }, 1032, ["model-value", "onChange"])
                              ]),
                              _: 2
                            }, 1024),
                            createVNode(_component_el_table_column, {
                              label: "vCPU / \u5904\u7406\u5668",
                              align: "center",
                              "min-width": "140"
                            }, {
                              default: withCtx(({ row }) => {
                                var _a;
                                return [
                                  createVNode("span", null, toDisplayString((_a = row.specs) == null ? void 0 : _a.core), 1)
                                ];
                              }),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "\u5185\u5B58",
                              align: "center",
                              "min-width": "120"
                            }, {
                              default: withCtx(({ row }) => [
                                createVNode(_component_el_tag, {
                                  type: "success",
                                  size: "small"
                                }, {
                                  default: withCtx(() => {
                                    var _a;
                                    return [
                                      createTextVNode(toDisplayString((_a = row.specs) == null ? void 0 : _a.memory), 1)
                                    ];
                                  }),
                                  _: 2
                                }, 1024)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "\u786C\u76D8",
                              align: "center",
                              "min-width": "140"
                            }, {
                              default: withCtx(({ row }) => {
                                var _a;
                                return [
                                  createVNode("span", null, toDisplayString((_a = row.specs) == null ? void 0 : _a.disk), 1)
                                ];
                              }),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "\u8D60\u9001IP\u6570\u91CF",
                              align: "center",
                              "min-width": "120"
                            }, {
                              default: withCtx(({ row }) => {
                                var _a;
                                return [
                                  createVNode("span", null, toDisplayString((_a = row.specs) == null ? void 0 : _a.cpu), 1)
                                ];
                              }),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "\u4EF7\u683C\u9884\u4F30",
                              align: "center",
                              "min-width": "140"
                            }, {
                              default: withCtx(({ row }) => {
                                var _a;
                                return [
                                  createVNode("span", { class: "text-[#ef4444] text-sm" }, " \xA5 " + toDisplayString((_a = row.specs) == null ? void 0 : _a.monthlyPrice) + "/\u6708 ", 1)
                                ];
                              }),
                              _: 1
                            })
                          ];
                        }
                      }),
                      _: 2
                    }, _parent2, _scopeId));
                  } else {
                    return [
                      createVNode(_component_el_table, {
                        data: group.options,
                        class: "hidden md:block min-w-[720px]",
                        style: { "width": "100%" },
                        "max-height": "300",
                        stripe: "",
                        "row-class-name": ({ row }) => row.active ? "isactive" : ""
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_table_column, {
                            label: "\u89C4\u683C\u540D\u79F0",
                            "min-width": "220"
                          }, {
                            default: withCtx(({ row, $index }) => [
                              createVNode(_component_el_radio, {
                                "model-value": !!row.active,
                                label: true,
                                onChange: () => unref(independent).setActive($index, groupIndex, group.key, row)
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(row.name), 1)
                                ]),
                                _: 2
                              }, 1032, ["model-value", "onChange"])
                            ]),
                            _: 2
                          }, 1024),
                          createVNode(_component_el_table_column, {
                            label: "vCPU / \u5904\u7406\u5668",
                            align: "center",
                            "min-width": "140"
                          }, {
                            default: withCtx(({ row }) => {
                              var _a;
                              return [
                                createVNode("span", null, toDisplayString((_a = row.specs) == null ? void 0 : _a.core), 1)
                              ];
                            }),
                            _: 1
                          }),
                          createVNode(_component_el_table_column, {
                            label: "\u5185\u5B58",
                            align: "center",
                            "min-width": "120"
                          }, {
                            default: withCtx(({ row }) => [
                              createVNode(_component_el_tag, {
                                type: "success",
                                size: "small"
                              }, {
                                default: withCtx(() => {
                                  var _a;
                                  return [
                                    createTextVNode(toDisplayString((_a = row.specs) == null ? void 0 : _a.memory), 1)
                                  ];
                                }),
                                _: 2
                              }, 1024)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_table_column, {
                            label: "\u786C\u76D8",
                            align: "center",
                            "min-width": "140"
                          }, {
                            default: withCtx(({ row }) => {
                              var _a;
                              return [
                                createVNode("span", null, toDisplayString((_a = row.specs) == null ? void 0 : _a.disk), 1)
                              ];
                            }),
                            _: 1
                          }),
                          createVNode(_component_el_table_column, {
                            label: "\u8D60\u9001IP\u6570\u91CF",
                            align: "center",
                            "min-width": "120"
                          }, {
                            default: withCtx(({ row }) => {
                              var _a;
                              return [
                                createVNode("span", null, toDisplayString((_a = row.specs) == null ? void 0 : _a.cpu), 1)
                              ];
                            }),
                            _: 1
                          }),
                          createVNode(_component_el_table_column, {
                            label: "\u4EF7\u683C\u9884\u4F30",
                            align: "center",
                            "min-width": "140"
                          }, {
                            default: withCtx(({ row }) => {
                              var _a;
                              return [
                                createVNode("span", { class: "text-[#ef4444] text-sm" }, " \xA5 " + toDisplayString((_a = row.specs) == null ? void 0 : _a.monthlyPrice) + "/\u6708 ", 1)
                              ];
                            }),
                            _: 1
                          })
                        ]),
                        _: 2
                      }, 1032, ["data", "row-class-name"])
                    ];
                  }
                }),
                _: 2
              }, _parent));
              _push(`</div></div>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</div></div></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div></div>`);
        } else if (group.key === "bandwidth" && group.flag) {
          _push(`<div class="select-options flex flex-col md:flex-row gap-4 mb-6" data-v-18fdeed1><div class="option-label min-w-[70px] text-sm text-[#64748b] pt-4" data-v-18fdeed1>${ssrInterpolate(group.label)}\uFF1A</div><div class="option-items grid grid-cols-1 md:grid-cols-2 gap-4 w-full" data-v-18fdeed1><div class="row-content flex-1" data-v-18fdeed1><div class="slider-container flex items-center gap-4" data-v-18fdeed1><div class="flex flex-col gap-6 w-full" data-v-18fdeed1>`);
          _push(ssrRenderComponent(_component_el_slider, {
            modelValue: group.bandwidth,
            "onUpdate:modelValue": ($event) => group.bandwidth = $event,
            min: group.bandwidthMinSize,
            max: group.bandwidthMaxSize,
            "show-input": ""
          }, null, _parent));
          _push(`<p class="bg-[#f8fafc] text-[#1e293b] text-sm" data-v-18fdeed1> \u6700\u5C0F\u53EF\u9009\u62E9\uFF1A `);
          _push(ssrRenderComponent(_component_el_button, {
            type: "primary",
            text: "",
            size: "small"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(group.bandwidthMinSize)}Mbps`);
              } else {
                return [
                  createTextVNode(toDisplayString(group.bandwidthMinSize) + "Mbps", 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(` \u6700\u5927\u53EF\u9009\u62E9 `);
          _push(ssrRenderComponent(_component_el_button, {
            type: "primary",
            text: "",
            size: "small"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(group.bandwidthMaxSize || 0)}Mbps`);
              } else {
                return [
                  createTextVNode(toDisplayString(group.bandwidthMaxSize || 0) + "Mbps", 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`</p></div></div></div></div></div>`);
        } else if (group.key === "ip" && group.flag) {
          _push(`<div class="select-options flex flex-col md:flex-row gap-4 mb-6" data-v-18fdeed1><div class="option-label min-w-[70px] text-sm text-[#64748b] pt-4" data-v-18fdeed1>${ssrInterpolate(group.label)}\uFF1A</div><div class="option-items grid grid-cols-1 md:grid-cols-2 gap-4 w-full" data-v-18fdeed1><div class="row-content flex-1" data-v-18fdeed1><div class="slider-container flex items-center gap-4" data-v-18fdeed1><div class="flex flex-col gap-6 w-full" data-v-18fdeed1>`);
          _push(ssrRenderComponent(_component_el_slider, {
            modelValue: group.bandwidth,
            "onUpdate:modelValue": ($event) => group.bandwidth = $event,
            min: group.bandwidthMinSize,
            max: group.bandwidthMaxSize,
            "show-input": ""
          }, null, _parent));
          _push(`<p class="bg-[#f8fafc] text-[#1e293b] text-sm" data-v-18fdeed1> \u6700\u5C0F\u53EF\u9009\u62E9\uFF1A `);
          _push(ssrRenderComponent(_component_el_button, {
            type: "primary",
            text: "",
            size: "small"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(group.bandwidthMinSize)}\u4E2A`);
              } else {
                return [
                  createTextVNode(toDisplayString(group.bandwidthMinSize) + "\u4E2A", 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(` \u6700\u5927\u53EF\u9009\u62E9 `);
          _push(ssrRenderComponent(_component_el_button, {
            type: "primary",
            text: "",
            size: "small"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(group.bandwidthMaxSize || 0)}\u4E2A`);
              } else {
                return [
                  createTextVNode(toDisplayString(group.bandwidthMaxSize || 0) + "\u4E2A", 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`</p></div></div></div></div></div>`);
        } else if (group.key === "defen" && group.options.length !== 0 && group.flag) {
          _push(`<div data-v-18fdeed1>`);
          if (group.options.length !== 0) {
            _push(`<div class="select-options flex flex-col md:flex-row gap-4" data-v-18fdeed1><div class="option-label min-w-[70px] text-sm text-[#64748b] pt-4" data-v-18fdeed1>${ssrInterpolate(group.label)}\uFF1A</div><div class="flex flex-col gap-4" data-v-18fdeed1><div class="option-items grid grid-cols-2 md:grid-cols-8 gap-3 w-full" data-v-18fdeed1><!--[-->`);
            ssrRenderList(group.options, (item, index) => {
              _push(`<div class="${ssrRenderClass([
                item.active ? "isactive" : "",
                "select-item flex-1 p-4 rounded-lg border border-[#e2e8f0]/80 bg-gradient-to-br from-white to-[#f8fafc] shadow-sm cursor-pointer transition-all",
                "hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0066ff]/10"
              ])}" data-v-18fdeed1><div class="item-content flex items-center gap-3" data-v-18fdeed1><div class="item-main flex items-center gap-3 flex-1" data-v-18fdeed1><div class="item-info flex flex-col gap-1" data-v-18fdeed1><span class="item-name text-sm font-medium text-[#1e293b]" data-v-18fdeed1>${ssrInterpolate(item.name)}</span></div></div></div></div>`);
            });
            _push(`<!--]--></div><p class="bg-[#f8fafc] text-[#1e293b] text-sm" data-v-18fdeed1> \u8D60\u9001\u9632\u5FA1\uFF1A `);
            _push(ssrRenderComponent(_component_el_button, {
              type: "primary",
              text: "",
              size: "small"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(group.defense)}G`);
                } else {
                  return [
                    createTextVNode(toDisplayString(group.defense) + "G", 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
            _push(`</p></div></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
        } else if (group.key === "auto") {
          _push(`<div data-v-18fdeed1>`);
          if (group.options.length !== 0) {
            _push(`<div class="select-options flex flex-col md:flex-row gap-4" data-v-18fdeed1><div class="option-label min-w-[70px] text-sm text-[#64748b] pt-4" data-v-18fdeed1>${ssrInterpolate(group.label)}\uFF1A</div><div class="option-items grid grid-cols-2 md:!grid-cols-6 gap-3 w-full" data-v-18fdeed1><!--[-->`);
            ssrRenderList(group.options, (item, index) => {
              _push(`<div class="${ssrRenderClass([
                item.active ? "isactive" : "",
                "select-item flex-1 p-4 rounded-lg border border-[#e2e8f0]/80 bg-gradient-to-br from-white to-[#f8fafc] shadow-sm cursor-pointer transition-all",
                "hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0066ff]/10"
              ])}" data-v-18fdeed1><div class="item-content flex items-center gap-3" data-v-18fdeed1><div class="item-main flex items-center gap-3 flex-1" data-v-18fdeed1><div class="item-info flex flex-col gap-1" data-v-18fdeed1><span class="item-name text-sm font-medium text-[#1e293b]" data-v-18fdeed1>${ssrInterpolate(item.name)}</span></div></div></div></div>`);
            });
            _push(`<!--]--></div></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
        } else {
          _push(`<div data-v-18fdeed1>`);
          if (group.options.length !== 0) {
            _push(`<div class="select-options flex flex-col md:flex-row gap-4" data-v-18fdeed1><div class="option-label min-w-[70px] text-sm text-[#64748b] pt-4" data-v-18fdeed1>${ssrInterpolate(group.label)}\uFF1A</div><div class="${ssrRenderClass([group.key === "auto" ? "md:!grid-cols-6" : "", "option-items grid grid-cols-2 md:grid-cols-8 gap-3 w-full"])}" data-v-18fdeed1><!--[-->`);
            ssrRenderList(group.options, (item, index) => {
              _push(`<div class="${ssrRenderClass([
                item.active ? "isactive" : "",
                "select-item flex-1 p-4 rounded-lg border border-[#e2e8f0]/80 bg-gradient-to-br from-white to-[#f8fafc] shadow-sm cursor-pointer transition-all",
                "hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0066ff]/10"
              ])}" data-v-18fdeed1><div class="item-content flex items-center gap-3" data-v-18fdeed1><div class="item-main flex items-center gap-3 flex-1" data-v-18fdeed1><div class="item-info w-full flex flex-col gap-1" data-v-18fdeed1><span class="text-center item-name text-sm font-medium text-[#1e293b]" data-v-18fdeed1>${ssrInterpolate(item.name)}</span></div></div></div></div>`);
            });
            _push(`<!--]--></div></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
        }
        _push(`</div>`);
      });
      _push(`<!--]--></section>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/dedicatedCloudServer-buy-template/template1-modules/region.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const MyRegion = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-18fdeed1"]]);

export { MyRegion as default };
//# sourceMappingURL=region-oYuYiQfD.mjs.map
