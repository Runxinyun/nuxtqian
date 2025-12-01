import { E as ElSkeleton } from './el-skeleton-item-BR-sps0Z.mjs';
import { E as ElCard } from './el-card-81zYSk7P.mjs';
import { E as ElTable, a as ElTableColumn } from './el-table-column-BDhzkfhJ.mjs';
import { a as ElRadio } from './el-radio-D26VxAQ7.mjs';
import { E as ElTag } from './index-D9ANNrrG.mjs';
import { K as _export_sfc } from './server.mjs';
import { useSSRContext, defineComponent, ref, computed, watch, unref, mergeProps, withCtx, createVNode, toDisplayString, createTextVNode, openBlock, createBlock, Fragment, renderList } from 'vue';
import { ssrRenderComponent, ssrRenderAttrs, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
import { s as serverBuyStore } from './index-DHzEID3G.mjs';
import { u as useTimeoutFn } from './index-BX8I2q4p.mjs';
import './index-DkhcRogv.mjs';
import './_Uint8Array-C7FRi0l3.mjs';
import './_initCloneObject-VMQKJv05.mjs';
import './_baseIteratee-CYvBussD.mjs';
import './isEqual-Chh7Ecs0.mjs';
import './debounce-B3ndU3Ve.mjs';
import './el-checkbox-COXGXPYE.mjs';
import './event-BZTOGHfp.mjs';
import './index-BznHALL9.mjs';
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
import './usePush-D6aSaMm8.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "config",
  __ssrInlineRender: true,
  setup(__props) {
    const { isPending, start, stop } = useTimeoutFn(() => {
    }, 1e3);
    const serverBuy = serverBuyStore();
    ref("");
    const selectedSpec = ref("");
    const tableData = computed(() => {
      var _a;
      if (serverBuy.lineDetail) {
        console.log(serverBuy.lineDetail, "MMMMM");
        if (serverBuy.lineDetail.serverLineSkuList.length !== 0) {
          return (_a = serverBuy.lineDetail) == null ? void 0 : _a.serverLineSkuList.map((item) => {
            return {
              id: item.id,
              name: item.name,
              vcpu: item.cpu,
              memory: item.ram,
              price: item.coreMonthPrice
            };
          });
        }
      }
    });
    const currentSpec = computed(() => {
      if (serverBuy.lineDetail && serverBuy.lineDetail.serverLineSkuList.length !== 0) {
        const matchedItem = serverBuy.lineDetail.serverLineSkuList.find((item) => item.id === selectedSpec.value);
        if (matchedItem) {
          serverBuy.userServerConf.cpu = matchedItem.cpu;
          serverBuy.userServerConf.ram = matchedItem.ram;
          return `${matchedItem.name} (${matchedItem.cpu}vCPU  ${matchedItem.ram}GB)`;
        }
      }
      return "\u60A8\u8FD8\u6CA1\u6709\u9009\u62E9\u4EFB\u4F55\u914D\u7F6E";
    });
    watch(
      () => serverBuy.lineDetail,
      (val) => {
        if (val && val.serverLineSkuList) {
          selectedSpec.value = val.serverLineSkuList[0].id;
        }
      },
      { immediate: true, deep: true }
    );
    watch(
      () => selectedSpec.value,
      () => {
        if (serverBuy.lineDetail && serverBuy.lineDetail.serverLineSkuList.length !== 0) {
          const matchedItem = serverBuy.lineDetail.serverLineSkuList.find((item) => item.id === selectedSpec.value);
          console.log(matchedItem, "matchedItemccccc");
          if (matchedItem) {
            serverBuy.collectConfig.cpu = matchedItem.cpu;
            serverBuy.collectConfig.ram = matchedItem.ram;
            serverBuy.userServerConf.cpu = matchedItem.cpu;
            serverBuy.userServerConf.ram = matchedItem.ram;
          }
        }
      },
      { immediate: true }
    );
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_skeleton = ElSkeleton;
      const _component_el_card = ElCard;
      const _component_el_table = ElTable;
      const _component_el_table_column = ElTableColumn;
      const _component_el_radio = ElRadio;
      const _component_el_tag = ElTag;
      if (unref(isPending)) {
        _push(ssrRenderComponent(_component_el_skeleton, mergeProps({
          rows: 5,
          class: "p-6 bg-white rounded-xl shadow-sm min-h-[300px] mb-6 w-full",
          loading: "",
          animated: ""
        }, _attrs), null, _parent));
      } else {
        _push(`<section${ssrRenderAttrs(mergeProps({ class: "config-select p-6 bg-white rounded-xl" }, _attrs))} data-v-f76da864><h2 class="section-title text-2xl font-bold text-[#1e293b] mb-6 animate-fade-in-up" data-v-f76da864>\u9009\u62E9\u914D\u7F6E</h2>`);
        _push(ssrRenderComponent(_component_el_card, { shadow: "never" }, {
          footer: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="flex items-center gap-2 text-[13px]" data-v-f76da864${_scopeId}><span class="text-gray-500" data-v-f76da864${_scopeId}> \u5F53\u524D\u5DF2\u9009\u62E9:</span><span class="text-primary-light" data-v-f76da864${_scopeId}>${ssrInterpolate(unref(currentSpec))}</span></div>`);
            } else {
              return [
                createVNode("div", { class: "flex items-center gap-2 text-[13px]" }, [
                  createVNode("span", { class: "text-gray-500" }, " \u5F53\u524D\u5DF2\u9009\u62E9:"),
                  createVNode("span", { class: "text-primary-light" }, toDisplayString(unref(currentSpec)), 1)
                ])
              ];
            }
          }),
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_el_table, {
                "max-height": "300",
                class: "hidden md:block",
                data: unref(tableData),
                style: { "width": "100%" },
                stripe: ""
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(_component_el_table_column, { label: "\u89C4\u683C\u540D\u79F0" }, {
                      default: withCtx(({ row }, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(ssrRenderComponent(_component_el_radio, {
                            modelValue: selectedSpec.value,
                            "onUpdate:modelValue": ($event) => selectedSpec.value = $event,
                            value: row.id,
                            label: row.name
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
                              modelValue: selectedSpec.value,
                              "onUpdate:modelValue": ($event) => selectedSpec.value = $event,
                              value: row.id,
                              label: row.name
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(row.name), 1)
                              ]),
                              _: 2
                            }, 1032, ["modelValue", "onUpdate:modelValue", "value", "label"])
                          ];
                        }
                      }),
                      _: 1
                    }, _parent3, _scopeId2));
                    _push3(ssrRenderComponent(_component_el_table_column, {
                      prop: "vcpu",
                      label: "vCPU",
                      align: "center",
                      "min-width": "80"
                    }, {
                      default: withCtx(({ row }, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`<span data-v-f76da864${_scopeId3}>${ssrInterpolate(row.vcpu)} \u6838</span>`);
                        } else {
                          return [
                            createVNode("span", null, toDisplayString(row.vcpu) + " \u6838", 1)
                          ];
                        }
                      }),
                      _: 1
                    }, _parent3, _scopeId2));
                    _push3(ssrRenderComponent(_component_el_table_column, {
                      prop: "memory",
                      label: "\u5185\u5B58",
                      align: "center",
                      "min-width": "100"
                    }, {
                      default: withCtx(({ row }, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(ssrRenderComponent(_component_el_tag, {
                            type: "success",
                            size: "small"
                          }, {
                            default: withCtx((_3, _push5, _parent5, _scopeId4) => {
                              if (_push5) {
                                _push5(`${ssrInterpolate(row.memory)} GB`);
                              } else {
                                return [
                                  createTextVNode(toDisplayString(row.memory) + " GB", 1)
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
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(row.memory) + " GB", 1)
                              ]),
                              _: 2
                            }, 1024)
                          ];
                        }
                      }),
                      _: 1
                    }, _parent3, _scopeId2));
                    _push3(ssrRenderComponent(_component_el_table_column, {
                      prop: "price",
                      label: "\u4EF7\u683C\u9884\u4F30",
                      align: "center",
                      "min-width": "120"
                    }, {
                      default: withCtx(({ row }, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`<span class="text-[#ef4444] text-sm" data-v-f76da864${_scopeId3}>\xA5 ${ssrInterpolate(row.price)}/\u6708</span>`);
                        } else {
                          return [
                            createVNode("span", { class: "text-[#ef4444] text-sm" }, "\xA5 " + toDisplayString(row.price) + "/\u6708", 1)
                          ];
                        }
                      }),
                      _: 1
                    }, _parent3, _scopeId2));
                  } else {
                    return [
                      createVNode(_component_el_table_column, { label: "\u89C4\u683C\u540D\u79F0" }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_radio, {
                            modelValue: selectedSpec.value,
                            "onUpdate:modelValue": ($event) => selectedSpec.value = $event,
                            value: row.id,
                            label: row.name
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.name), 1)
                            ]),
                            _: 2
                          }, 1032, ["modelValue", "onUpdate:modelValue", "value", "label"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "vcpu",
                        label: "vCPU",
                        align: "center",
                        "min-width": "80"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode("span", null, toDisplayString(row.vcpu) + " \u6838", 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "memory",
                        label: "\u5185\u5B58",
                        align: "center",
                        "min-width": "100"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_tag, {
                            type: "success",
                            size: "small"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.memory) + " GB", 1)
                            ]),
                            _: 2
                          }, 1024)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "price",
                        label: "\u4EF7\u683C\u9884\u4F30",
                        align: "center",
                        "min-width": "120"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode("span", { class: "text-[#ef4444] text-sm" }, "\xA5 " + toDisplayString(row.price) + "/\u6708", 1)
                        ]),
                        _: 1
                      })
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`<div class="space-y-4 block md:hidden" data-v-f76da864${_scopeId}><!--[-->`);
              ssrRenderList(unref(tableData), (row, index) => {
                _push2(`<div class="rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md" data-v-f76da864${_scopeId}><div class="flex items-center justify-between mb-3" data-v-f76da864${_scopeId}><div class="text-base font-semibold text-gray-900 h-full" data-v-f76da864${_scopeId}>`);
                _push2(ssrRenderComponent(_component_el_radio, {
                  modelValue: selectedSpec.value,
                  "onUpdate:modelValue": ($event) => selectedSpec.value = $event,
                  label: row.id,
                  size: "small",
                  class: "mr-2 h-full"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`<span class="font-bold text-base" data-v-f76da864${_scopeId2}>${ssrInterpolate(row.name)}</span>`);
                    } else {
                      return [
                        createVNode("span", { class: "font-bold text-base" }, toDisplayString(row.name), 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`</div></div><div class="grid grid-cols-1 gap-2 text-sm text-gray-700" data-v-f76da864${_scopeId}><div class="flex justify-between" data-v-f76da864${_scopeId}><span class="text-gray-500" data-v-f76da864${_scopeId}>vCPU</span><span class="font-medium text-gray-900" data-v-f76da864${_scopeId}>${ssrInterpolate(row.vcpu)} \u6838</span></div><div class="flex justify-between" data-v-f76da864${_scopeId}><span class="text-gray-500" data-v-f76da864${_scopeId}>\u5185\u5B58</span>`);
                _push2(ssrRenderComponent(_component_el_tag, {
                  type: "success",
                  size: "small"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(row.memory)} GB`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(row.memory) + " GB", 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`</div><div class="flex justify-between" data-v-f76da864${_scopeId}><span class="text-gray-500" data-v-f76da864${_scopeId}>\u4EF7\u683C\u9884\u4F30</span><span class="text-red-600 !font-thin" data-v-f76da864${_scopeId}>\xA5 ${ssrInterpolate(row.price)}/\u6708</span></div></div></div>`);
              });
              _push2(`<!--]--></div>`);
            } else {
              return [
                createVNode(_component_el_table, {
                  "max-height": "300",
                  class: "hidden md:block",
                  data: unref(tableData),
                  style: { "width": "100%" },
                  stripe: ""
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, { label: "\u89C4\u683C\u540D\u79F0" }, {
                      default: withCtx(({ row }) => [
                        createVNode(_component_el_radio, {
                          modelValue: selectedSpec.value,
                          "onUpdate:modelValue": ($event) => selectedSpec.value = $event,
                          value: row.id,
                          label: row.name
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(row.name), 1)
                          ]),
                          _: 2
                        }, 1032, ["modelValue", "onUpdate:modelValue", "value", "label"])
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "vcpu",
                      label: "vCPU",
                      align: "center",
                      "min-width": "80"
                    }, {
                      default: withCtx(({ row }) => [
                        createVNode("span", null, toDisplayString(row.vcpu) + " \u6838", 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "memory",
                      label: "\u5185\u5B58",
                      align: "center",
                      "min-width": "100"
                    }, {
                      default: withCtx(({ row }) => [
                        createVNode(_component_el_tag, {
                          type: "success",
                          size: "small"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(row.memory) + " GB", 1)
                          ]),
                          _: 2
                        }, 1024)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "price",
                      label: "\u4EF7\u683C\u9884\u4F30",
                      align: "center",
                      "min-width": "120"
                    }, {
                      default: withCtx(({ row }) => [
                        createVNode("span", { class: "text-[#ef4444] text-sm" }, "\xA5 " + toDisplayString(row.price) + "/\u6708", 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"]),
                createVNode("div", { class: "space-y-4 block md:hidden" }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(unref(tableData), (row, index) => {
                    return openBlock(), createBlock("div", {
                      key: index,
                      class: "rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md"
                    }, [
                      createVNode("div", { class: "flex items-center justify-between mb-3" }, [
                        createVNode("div", { class: "text-base font-semibold text-gray-900 h-full" }, [
                          createVNode(_component_el_radio, {
                            modelValue: selectedSpec.value,
                            "onUpdate:modelValue": ($event) => selectedSpec.value = $event,
                            label: row.id,
                            size: "small",
                            class: "mr-2 h-full"
                          }, {
                            default: withCtx(() => [
                              createVNode("span", { class: "font-bold text-base" }, toDisplayString(row.name), 1)
                            ]),
                            _: 2
                          }, 1032, ["modelValue", "onUpdate:modelValue", "label"])
                        ])
                      ]),
                      createVNode("div", { class: "grid grid-cols-1 gap-2 text-sm text-gray-700" }, [
                        createVNode("div", { class: "flex justify-between" }, [
                          createVNode("span", { class: "text-gray-500" }, "vCPU"),
                          createVNode("span", { class: "font-medium text-gray-900" }, toDisplayString(row.vcpu) + " \u6838", 1)
                        ]),
                        createVNode("div", { class: "flex justify-between" }, [
                          createVNode("span", { class: "text-gray-500" }, "\u5185\u5B58"),
                          createVNode(_component_el_tag, {
                            type: "success",
                            size: "small"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.memory) + " GB", 1)
                            ]),
                            _: 2
                          }, 1024)
                        ]),
                        createVNode("div", { class: "flex justify-between" }, [
                          createVNode("span", { class: "text-gray-500" }, "\u4EF7\u683C\u9884\u4F30"),
                          createVNode("span", { class: "text-red-600 !font-thin" }, "\xA5 " + toDisplayString(row.price) + "/\u6708", 1)
                        ])
                      ])
                    ]);
                  }), 128))
                ])
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</section>`);
      }
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/cloud-server-buy-template/template1-modules/config.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Config = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-f76da864"]]);

export { Config as default };
//# sourceMappingURL=config-DrCVkYIW.mjs.map
