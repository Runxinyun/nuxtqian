import { E as ElCard } from './el-card-DzSmXEvp.mjs';
import { E as ElForm, a as ElFormItem } from './el-form-item-QT6sCr7_.mjs';
import { E as ElInput } from './el-input-BNDntKw0.mjs';
import { _ as _export_sfc } from './server.mjs';
import { useSSRContext, defineComponent, reactive, ref, mergeProps, withCtx, unref, createVNode } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import './plugin-vue_export-helper-BqDg8bah.mjs';
import './constants-BXBCHRH4.mjs';
import './castArray-B4NqdzRs.mjs';
import './use-form-common-props-CC3LSvq9.mjs';
import './index-5xE9ffd3.mjs';
import './index-BHfNRVO3.mjs';
import './_baseClone--WFQqzi1.mjs';
import './_Uint8Array-Dgs1Eo5m.mjs';
import './_initCloneObject-DE465wtn.mjs';
import './icon-CuxPGMYe.mjs';
import './typescript-D6L75muK.mjs';
import './event-BZTOGHfp.mjs';
import './index-DIc9CGeI.mjs';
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
  __name: "addPort",
  __ssrInlineRender: true,
  setup(__props, { expose: __expose }) {
    const form = reactive({
      serviceName: "",
      privatePort: 0
    });
    const formRef = ref();
    __expose({
      formRef,
      form
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_card = ElCard;
      const _component_el_form_item = ElFormItem;
      const _component_el_input = ElInput;
      _push(ssrRenderComponent(_component_el_card, mergeProps({ shadow: "never" }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(ElForm), {
              ref_key: "formRef",
              ref: formRef,
              model: form,
              "label-width": "100px"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_form_item, {
                    label: "\u7AEF\u53E3\u53F7\u540D\u79F0",
                    prop: "serviceName"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_component_el_input, {
                          modelValue: form.serviceName,
                          "onUpdate:modelValue": ($event) => form.serviceName = $event,
                          placeholder: "\u8BF7\u8F93\u5165\u7AEF\u53E3\u53F7\u540D\u79F0",
                          clearable: ""
                        }, null, _parent4, _scopeId3));
                      } else {
                        return [
                          createVNode(_component_el_input, {
                            modelValue: form.serviceName,
                            "onUpdate:modelValue": ($event) => form.serviceName = $event,
                            placeholder: "\u8BF7\u8F93\u5165\u7AEF\u53E3\u53F7\u540D\u79F0",
                            clearable: ""
                          }, null, 8, ["modelValue", "onUpdate:modelValue"])
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_form_item, {
                    label: "\u5185\u7F51\u7AEF\u53E3",
                    prop: "privatePort"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_component_el_input, {
                          style: { "width": "100%" },
                          modelValue: form.privatePort,
                          "onUpdate:modelValue": ($event) => form.privatePort = $event,
                          placeholder: "\u8BF7\u8F93\u5165\u8981\u6620\u5C04\u7684\u5185\u7F51\u7AEF\u53E3",
                          type: "number"
                        }, null, _parent4, _scopeId3));
                      } else {
                        return [
                          createVNode(_component_el_input, {
                            style: { "width": "100%" },
                            modelValue: form.privatePort,
                            "onUpdate:modelValue": ($event) => form.privatePort = $event,
                            placeholder: "\u8BF7\u8F93\u5165\u8981\u6620\u5C04\u7684\u5185\u7F51\u7AEF\u53E3",
                            type: "number"
                          }, null, 8, ["modelValue", "onUpdate:modelValue"])
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_form_item, {
                      label: "\u7AEF\u53E3\u53F7\u540D\u79F0",
                      prop: "serviceName"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input, {
                          modelValue: form.serviceName,
                          "onUpdate:modelValue": ($event) => form.serviceName = $event,
                          placeholder: "\u8BF7\u8F93\u5165\u7AEF\u53E3\u53F7\u540D\u79F0",
                          clearable: ""
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_form_item, {
                      label: "\u5185\u7F51\u7AEF\u53E3",
                      prop: "privatePort"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input, {
                          style: { "width": "100%" },
                          modelValue: form.privatePort,
                          "onUpdate:modelValue": ($event) => form.privatePort = $event,
                          placeholder: "\u8BF7\u8F93\u5165\u8981\u6620\u5C04\u7684\u5185\u7F51\u7AEF\u53E3",
                          type: "number"
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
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
              createVNode(unref(ElForm), {
                ref_key: "formRef",
                ref: formRef,
                model: form,
                "label-width": "100px"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_form_item, {
                    label: "\u7AEF\u53E3\u53F7\u540D\u79F0",
                    prop: "serviceName"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_input, {
                        modelValue: form.serviceName,
                        "onUpdate:modelValue": ($event) => form.serviceName = $event,
                        placeholder: "\u8BF7\u8F93\u5165\u7AEF\u53E3\u53F7\u540D\u79F0",
                        clearable: ""
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_form_item, {
                    label: "\u5185\u7F51\u7AEF\u53E3",
                    prop: "privatePort"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_input, {
                        style: { "width": "100%" },
                        modelValue: form.privatePort,
                        "onUpdate:modelValue": ($event) => form.privatePort = $event,
                        placeholder: "\u8BF7\u8F93\u5165\u8981\u6620\u5C04\u7684\u5185\u7F51\u7AEF\u53E3",
                        type: "number"
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["model"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const AddPort = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-f1aa715e"]]);

export { AddPort as default };
//# sourceMappingURL=addPort-D9BCaJUB.mjs.map
