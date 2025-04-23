import { E as ElForm, a as ElFormItem } from './el-form-item-QT6sCr7_.mjs';
import { E as ElInput } from './el-input-BNDntKw0.mjs';
import { defineComponent, ref, reactive, mergeProps, withCtx, createVNode, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import './constants-BXBCHRH4.mjs';
import './server.mjs';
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
import './castArray-B4NqdzRs.mjs';
import './plugin-vue_export-helper-BqDg8bah.mjs';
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

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "message-box",
  __ssrInlineRender: true,
  setup(__props, { expose: __expose }) {
    const formSize = ref("default");
    const ruleFormRef = ref();
    const ruleForm = reactive({
      oldPwd: "",
      pwd: "",
      okPwd: ""
    });
    const validatePasswordComplexity = (rule, value, callback) => {
      if (value === "") {
        callback(new Error("\u8BF7\u8F93\u5165\u5BC6\u7801"));
      } else if (value.length < 8) {
        callback(new Error("\u5BC6\u7801\u957F\u5EA6\u5FC5\u987B\u81F3\u5C118\u4F4D"));
      } else if (!/[A-Z]/.test(value)) {
        callback(new Error("\u5BC6\u7801\u5FC5\u987B\u5305\u542B\u5927\u5199\u5B57\u6BCD"));
      } else if (!/[a-z]/.test(value)) {
        callback(new Error("\u5BC6\u7801\u5FC5\u987B\u5305\u542B\u5C0F\u5199\u5B57\u6BCD"));
      } else {
        callback();
      }
    };
    const validatePass = (rule, value, callback) => {
      if (value === "") {
        callback(new Error("\u8BF7\u786E\u8BA4\u5BC6\u7801"));
      } else if (value !== ruleForm.pwd) {
        callback(new Error("\u4E24\u6B21\u5BC6\u7801\u8F93\u5165\u7684\u4E0D\u4E00\u81F4\uFF0C\u8BF7\u68C0\u67E5!"));
      } else {
        callback();
      }
    };
    const rules = reactive({
      oldPwd: [
        {
          required: true,
          message: "\u8BF7\u8F93\u5165\u5BC6\u7801",
          trigger: "change"
        }
      ],
      pwd: [
        {
          required: true,
          validator: validatePasswordComplexity,
          trigger: "change"
        }
      ],
      okPwd: [
        {
          required: true,
          validator: validatePass,
          trigger: "change"
        }
      ]
    });
    __expose({ ruleFormRef, ruleForm });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_form = ElForm;
      const _component_el_form_item = ElFormItem;
      const _component_el_input = ElInput;
      _push(ssrRenderComponent(_component_el_form, mergeProps({
        ref_key: "ruleFormRef",
        ref: ruleFormRef,
        model: ruleForm,
        rules,
        "label-width": "auto",
        size: formSize.value,
        "status-icon": "",
        class: "!min-w-[350px] p-4"
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_form_item, {
              label: "\u65E7\u5BC6\u7801",
              prop: "oldPwd"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_input, {
                    "show-password": "",
                    class: "w-full",
                    modelValue: ruleForm.oldPwd,
                    "onUpdate:modelValue": ($event) => ruleForm.oldPwd = $event,
                    placeholder: "\u8BF7\u8F93\u5165\u60A8\u7684\u65E7\u5BC6\u7801"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_input, {
                      "show-password": "",
                      class: "w-full",
                      modelValue: ruleForm.oldPwd,
                      "onUpdate:modelValue": ($event) => ruleForm.oldPwd = $event,
                      placeholder: "\u8BF7\u8F93\u5165\u60A8\u7684\u65E7\u5BC6\u7801"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_form_item, {
              label: "\u65B0\u5BC6\u7801",
              prop: "pwd"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_input, {
                    "show-password": "",
                    class: "w-full",
                    modelValue: ruleForm.pwd,
                    "onUpdate:modelValue": ($event) => ruleForm.pwd = $event,
                    placeholder: "\u8BF7\u8F93\u5165\u60A8\u7684\u65B0\u5BC6\u7801"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_input, {
                      "show-password": "",
                      class: "w-full",
                      modelValue: ruleForm.pwd,
                      "onUpdate:modelValue": ($event) => ruleForm.pwd = $event,
                      placeholder: "\u8BF7\u8F93\u5165\u60A8\u7684\u65B0\u5BC6\u7801"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_form_item, {
              label: "\u786E\u8BA4\u5BC6\u7801",
              prop: "okPwd"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_input, {
                    "show-password": "",
                    class: "w-full",
                    modelValue: ruleForm.okPwd,
                    "onUpdate:modelValue": ($event) => ruleForm.okPwd = $event,
                    placeholder: "\u8BF7\u786E\u8BA4\u60A8\u7684\u65B0\u5BC6\u7801"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_input, {
                      "show-password": "",
                      class: "w-full",
                      modelValue: ruleForm.okPwd,
                      "onUpdate:modelValue": ($event) => ruleForm.okPwd = $event,
                      placeholder: "\u8BF7\u786E\u8BA4\u60A8\u7684\u65B0\u5BC6\u7801"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_el_form_item, {
                label: "\u65E7\u5BC6\u7801",
                prop: "oldPwd"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    "show-password": "",
                    class: "w-full",
                    modelValue: ruleForm.oldPwd,
                    "onUpdate:modelValue": ($event) => ruleForm.oldPwd = $event,
                    placeholder: "\u8BF7\u8F93\u5165\u60A8\u7684\u65E7\u5BC6\u7801"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, {
                label: "\u65B0\u5BC6\u7801",
                prop: "pwd"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    "show-password": "",
                    class: "w-full",
                    modelValue: ruleForm.pwd,
                    "onUpdate:modelValue": ($event) => ruleForm.pwd = $event,
                    placeholder: "\u8BF7\u8F93\u5165\u60A8\u7684\u65B0\u5BC6\u7801"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, {
                label: "\u786E\u8BA4\u5BC6\u7801",
                prop: "okPwd"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    "show-password": "",
                    class: "w-full",
                    modelValue: ruleForm.okPwd,
                    "onUpdate:modelValue": ($event) => ruleForm.okPwd = $event,
                    placeholder: "\u8BF7\u786E\u8BA4\u60A8\u7684\u65B0\u5BC6\u7801"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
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
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/safesetting-template/template1-modules/module/message-box.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=message-box-Dsf-LtkN.mjs.map
