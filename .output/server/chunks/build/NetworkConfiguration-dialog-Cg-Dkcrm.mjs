import { E as ElForm, a as ElFormItem } from './el-form-item-QT6sCr7_.mjs';
import { E as ElSelect, a as ElOption } from './el-select-BPQlIxTt.mjs';
import { E as ElInput } from './el-input-BNDntKw0.mjs';
import { E as ElInputNumber } from './el-input-number-BCoJU65e.mjs';
import { _ as _export_sfc } from './server.mjs';
import { useSSRContext, defineComponent, ref, reactive, mergeProps, withCtx, openBlock, createBlock, Fragment, renderList, createVNode } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList } from 'vue/server-renderer';
import './constants-BXBCHRH4.mjs';
import './castArray-B4NqdzRs.mjs';
import './plugin-vue_export-helper-BqDg8bah.mjs';
import './use-form-common-props-CC3LSvq9.mjs';
import './index-5xE9ffd3.mjs';
import './index-BHfNRVO3.mjs';
import './_baseClone--WFQqzi1.mjs';
import './_Uint8Array-Dgs1Eo5m.mjs';
import './_initCloneObject-DE465wtn.mjs';
import './el-popper-CQsfiySM.mjs';
import './aria-DJRDfGoO.mjs';
import './index-Czm_4dsy.mjs';
import './index-CC9P-XPQ.mjs';
import './strings-BM6rn5bN.mjs';
import './isEqual-CLX_Tx8i.mjs';
import './index-DIc9CGeI.mjs';
import './icon-CuxPGMYe.mjs';
import './event-BZTOGHfp.mjs';
import './debounce-C3sYCFTN.mjs';
import './_baseIteratee-BGwjWxGZ.mjs';
import './index-Ljao8dGX.mjs';
import './typescript-D6L75muK.mjs';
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
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "c" }, _attrs))} data-v-db774c11>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/server-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const NetworkConfiguration = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-db774c11"]]);

export { NetworkConfiguration as default };
//# sourceMappingURL=NetworkConfiguration-dialog-Cg-Dkcrm.mjs.map
