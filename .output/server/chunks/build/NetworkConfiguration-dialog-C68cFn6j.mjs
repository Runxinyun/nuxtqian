import { E as ElForm, a as ElFormItem } from './el-form-item-p0IUjTQA.mjs';
import { E as ElSelect, a as ElOption } from './el-select-CXfjs7l_.mjs';
import { E as ElInput } from './el-input-BDawRh-5.mjs';
import { E as ElInputNumber } from './el-input-number-CXoVk8b4.mjs';
import { y as _export_sfc } from './server.mjs';
import { useSSRContext, defineComponent, ref, reactive, mergeProps, withCtx, openBlock, createBlock, Fragment, renderList, createVNode } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList } from 'vue/server-renderer';
import './castArray-Dfo_ADyP.mjs';
import './_baseClone-iKitIS8B.mjs';
import './_Uint8Array-9OQ_FCfF.mjs';
import './_initCloneObject-M93z6wyh.mjs';
import './index-CR_4ooXs.mjs';
import './index-OKUqUaE7.mjs';
import './strings-By01yGM7.mjs';
import './isEqual-Doakmqur.mjs';
import './index-BiEK2N6p.mjs';
import './event-BZTOGHfp.mjs';
import './debounce-BfhlLB9G.mjs';
import './_baseIteratee-C7vAfVX4.mjs';
import './index-KDfpkI7s.mjs';
import './typescript-D6L75muK.mjs';
import './index-DC2extKb.mjs';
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
  __name: "NetworkConfiguration-dialog",
  __ssrInlineRender: true,
  setup(__props, { expose: __expose }) {
    const formSize = ref("default");
    const ruleFormRef = ref();
    const ruleForm = reactive({
      v0: null,
      v1: null,
      v2: null,
      v3: "",
      v4: null,
      v5: null,
      v1Options: [
        {
          label: "\u51FA",
          value: "\u51FA"
        },
        {
          label: "\u5165",
          value: "\u5165"
        }
      ],
      v2Options: [
        {
          label: "\u5141\u8BB8",
          value: "\u5141\u8BB8"
        },
        {
          label: "\u62D2\u7EDD",
          value: "\u62D2\u7EDD"
        }
      ],
      v3Options: [
        {
          label: "\u5168\u90E8\u534F\u8BAE",
          value: "\u5168\u90E8\u534F\u8BAE"
        },
        {
          label: "TCP",
          value: "TCP"
        },
        {
          label: "UDP",
          value: "UDP"
        },
        {
          label: "ICMP",
          value: "ICMP"
        }
      ]
    });
    const rules = reactive({
      v0: [{ required: true, message: "\u8BF7\u9009\u62E9\u89C4\u5219\u65B9\u5411", trigger: "change" }],
      v1: [{ required: true, message: "\u8BF7\u9009\u62E9\u6388\u6743\u7B56\u7565", trigger: "change" }],
      v2: [{ required: true, message: "\u8BF7\u9009\u62E9\u534F\u8BAE\u7C7B\u578B", trigger: "change" }],
      v3: [{ required: true, message: "\u8BF7\u8F93\u5165IP", trigger: "blur" }],
      v4: [{ required: true, message: "\u8BF7\u8F93\u5165\u4F18\u5148\u7EA7", trigger: "blur" }],
      v5: [{ required: true, message: "\u8BF7\u8F93\u5165\u7AEF\u53E3", trigger: "blur" }]
    });
    __expose({
      ruleFormRef,
      ruleForm
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_form = ElForm;
      const _component_el_form_item = ElFormItem;
      const _component_el_select = ElSelect;
      const _component_el_option = ElOption;
      const _component_el_input = ElInput;
      const _component_el_input_number = ElInputNumber;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "c" }, _attrs))} data-v-7290ada1>`);
      _push(ssrRenderComponent(_component_el_form, {
        ref_key: "ruleFormRef",
        ref: ruleFormRef,
        model: ruleForm,
        rules,
        "label-width": "auto",
        class: "demo-ruleForm",
        size: formSize.value,
        "status-icon": "",
        "label-position": "top",
        style: { "width": "100%" }
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_form_item, {
              label: "\u89C4\u5219\u65B9\u5411",
              prop: "v0"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_select, {
                    modelValue: ruleForm.v0,
                    "onUpdate:modelValue": ($event) => ruleForm.v0 = $event,
                    placeholder: "\u8BF7\u9009\u62E9\u89C4\u5219\u65B9\u5411"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<!--[-->`);
                        ssrRenderList(ruleForm.v1Options, (item, index) => {
                          _push4(ssrRenderComponent(_component_el_option, {
                            label: item.label,
                            value: item.value,
                            key: index
                          }, null, _parent4, _scopeId3));
                        });
                        _push4(`<!--]-->`);
                      } else {
                        return [
                          (openBlock(true), createBlock(Fragment, null, renderList(ruleForm.v1Options, (item, index) => {
                            return openBlock(), createBlock(_component_el_option, {
                              label: item.label,
                              value: item.value,
                              key: index
                            }, null, 8, ["label", "value"]);
                          }), 128))
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_select, {
                      modelValue: ruleForm.v0,
                      "onUpdate:modelValue": ($event) => ruleForm.v0 = $event,
                      placeholder: "\u8BF7\u9009\u62E9\u89C4\u5219\u65B9\u5411"
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createBlock(Fragment, null, renderList(ruleForm.v1Options, (item, index) => {
                          return openBlock(), createBlock(_component_el_option, {
                            label: item.label,
                            value: item.value,
                            key: index
                          }, null, 8, ["label", "value"]);
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_form_item, {
              label: "\u6388\u6743\u7B56\u7565",
              prop: "v1"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_select, {
                    modelValue: ruleForm.v1,
                    "onUpdate:modelValue": ($event) => ruleForm.v1 = $event,
                    placeholder: "\u8BF7\u9009\u62E9\u6388\u6743\u7B56\u7565"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<!--[-->`);
                        ssrRenderList(ruleForm.v2Options, (item, index) => {
                          _push4(ssrRenderComponent(_component_el_option, {
                            label: item.label,
                            value: item.value,
                            key: index
                          }, null, _parent4, _scopeId3));
                        });
                        _push4(`<!--]-->`);
                      } else {
                        return [
                          (openBlock(true), createBlock(Fragment, null, renderList(ruleForm.v2Options, (item, index) => {
                            return openBlock(), createBlock(_component_el_option, {
                              label: item.label,
                              value: item.value,
                              key: index
                            }, null, 8, ["label", "value"]);
                          }), 128))
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_select, {
                      modelValue: ruleForm.v1,
                      "onUpdate:modelValue": ($event) => ruleForm.v1 = $event,
                      placeholder: "\u8BF7\u9009\u62E9\u6388\u6743\u7B56\u7565"
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createBlock(Fragment, null, renderList(ruleForm.v2Options, (item, index) => {
                          return openBlock(), createBlock(_component_el_option, {
                            label: item.label,
                            value: item.value,
                            key: index
                          }, null, 8, ["label", "value"]);
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_form_item, {
              label: "\u534F\u8BAE\u7C7B\u578B",
              prop: "v2"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_select, {
                    modelValue: ruleForm.v2,
                    "onUpdate:modelValue": ($event) => ruleForm.v2 = $event,
                    placeholder: "\u8BF7\u9009\u62E9\u534F\u8BAE\u7C7B\u578B"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<!--[-->`);
                        ssrRenderList(ruleForm.v3Options, (item, index) => {
                          _push4(ssrRenderComponent(_component_el_option, {
                            label: item.label,
                            value: item.value,
                            key: index
                          }, null, _parent4, _scopeId3));
                        });
                        _push4(`<!--]-->`);
                      } else {
                        return [
                          (openBlock(true), createBlock(Fragment, null, renderList(ruleForm.v3Options, (item, index) => {
                            return openBlock(), createBlock(_component_el_option, {
                              label: item.label,
                              value: item.value,
                              key: index
                            }, null, 8, ["label", "value"]);
                          }), 128))
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_select, {
                      modelValue: ruleForm.v2,
                      "onUpdate:modelValue": ($event) => ruleForm.v2 = $event,
                      placeholder: "\u8BF7\u9009\u62E9\u534F\u8BAE\u7C7B\u578B"
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createBlock(Fragment, null, renderList(ruleForm.v3Options, (item, index) => {
                          return openBlock(), createBlock(_component_el_option, {
                            label: item.label,
                            value: item.value,
                            key: index
                          }, null, 8, ["label", "value"]);
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_form_item, {
              label: "IP",
              prop: "v3"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_input, {
                    modelValue: ruleForm.v3,
                    "onUpdate:modelValue": ($event) => ruleForm.v3 = $event,
                    placeholder: "\u8BF7\u8F93\u5165IP"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_input, {
                      modelValue: ruleForm.v3,
                      "onUpdate:modelValue": ($event) => ruleForm.v3 = $event,
                      placeholder: "\u8BF7\u8F93\u5165IP"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_form_item, {
              label: "\u4F18\u5148\u7EA7",
              prop: "v4"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_input_number, {
                    modelValue: ruleForm.v4,
                    "onUpdate:modelValue": ($event) => ruleForm.v4 = $event,
                    min: 1,
                    max: 1e3,
                    placeholder: "\u8BF7\u8F93\u5165\u4F18\u5148\u7EA7"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_input_number, {
                      modelValue: ruleForm.v4,
                      "onUpdate:modelValue": ($event) => ruleForm.v4 = $event,
                      min: 1,
                      max: 1e3,
                      placeholder: "\u8BF7\u8F93\u5165\u4F18\u5148\u7EA7"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_form_item, {
              label: "\u7AEF\u53E3",
              prop: "v5"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_input_number, {
                    modelValue: ruleForm.v5,
                    "onUpdate:modelValue": ($event) => ruleForm.v5 = $event,
                    min: -1,
                    max: 10,
                    placeholder: "\u8BF7\u8F93\u5165\u7AEF\u53E3"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_input_number, {
                      modelValue: ruleForm.v5,
                      "onUpdate:modelValue": ($event) => ruleForm.v5 = $event,
                      min: -1,
                      max: 10,
                      placeholder: "\u8BF7\u8F93\u5165\u7AEF\u53E3"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_el_form_item, {
                label: "\u89C4\u5219\u65B9\u5411",
                prop: "v0"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_select, {
                    modelValue: ruleForm.v0,
                    "onUpdate:modelValue": ($event) => ruleForm.v0 = $event,
                    placeholder: "\u8BF7\u9009\u62E9\u89C4\u5219\u65B9\u5411"
                  }, {
                    default: withCtx(() => [
                      (openBlock(true), createBlock(Fragment, null, renderList(ruleForm.v1Options, (item, index) => {
                        return openBlock(), createBlock(_component_el_option, {
                          label: item.label,
                          value: item.value,
                          key: index
                        }, null, 8, ["label", "value"]);
                      }), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, {
                label: "\u6388\u6743\u7B56\u7565",
                prop: "v1"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_select, {
                    modelValue: ruleForm.v1,
                    "onUpdate:modelValue": ($event) => ruleForm.v1 = $event,
                    placeholder: "\u8BF7\u9009\u62E9\u6388\u6743\u7B56\u7565"
                  }, {
                    default: withCtx(() => [
                      (openBlock(true), createBlock(Fragment, null, renderList(ruleForm.v2Options, (item, index) => {
                        return openBlock(), createBlock(_component_el_option, {
                          label: item.label,
                          value: item.value,
                          key: index
                        }, null, 8, ["label", "value"]);
                      }), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, {
                label: "\u534F\u8BAE\u7C7B\u578B",
                prop: "v2"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_select, {
                    modelValue: ruleForm.v2,
                    "onUpdate:modelValue": ($event) => ruleForm.v2 = $event,
                    placeholder: "\u8BF7\u9009\u62E9\u534F\u8BAE\u7C7B\u578B"
                  }, {
                    default: withCtx(() => [
                      (openBlock(true), createBlock(Fragment, null, renderList(ruleForm.v3Options, (item, index) => {
                        return openBlock(), createBlock(_component_el_option, {
                          label: item.label,
                          value: item.value,
                          key: index
                        }, null, 8, ["label", "value"]);
                      }), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, {
                label: "IP",
                prop: "v3"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: ruleForm.v3,
                    "onUpdate:modelValue": ($event) => ruleForm.v3 = $event,
                    placeholder: "\u8BF7\u8F93\u5165IP"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, {
                label: "\u4F18\u5148\u7EA7",
                prop: "v4"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input_number, {
                    modelValue: ruleForm.v4,
                    "onUpdate:modelValue": ($event) => ruleForm.v4 = $event,
                    min: 1,
                    max: 1e3,
                    placeholder: "\u8BF7\u8F93\u5165\u4F18\u5148\u7EA7"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, {
                label: "\u7AEF\u53E3",
                prop: "v5"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input_number, {
                    modelValue: ruleForm.v5,
                    "onUpdate:modelValue": ($event) => ruleForm.v5 = $event,
                    min: -1,
                    max: 10,
                    placeholder: "\u8BF7\u8F93\u5165\u7AEF\u53E3"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                _: 1
              })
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const NetworkConfigurationDialog = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-7290ada1"]]);

export { NetworkConfigurationDialog as default };
//# sourceMappingURL=NetworkConfiguration-dialog-C68cFn6j.mjs.map
