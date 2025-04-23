import { E as ElAlert } from './el-alert-CTUTBHzw.mjs';
import { E as ElForm, a as ElFormItem } from './el-form-item-QT6sCr7_.mjs';
import { E as ElInput } from './el-input-BNDntKw0.mjs';
import { E as ElButton } from './index-PNCOgS_o.mjs';
import __nuxt_component_1 from './index-DWIXlG0p.mjs';
import { _ as _export_sfc } from './server.mjs';
import { useSSRContext, defineComponent, ref, reactive, unref, mergeProps, withCtx, createVNode, createTextVNode } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
import { u as useGeneratePassword } from './generatePassword-BWJR7zgd.mjs';
import './index-BHfNRVO3.mjs';
import './plugin-vue_export-helper-BqDg8bah.mjs';
import './icon-CuxPGMYe.mjs';
import './constants-BXBCHRH4.mjs';
import './castArray-B4NqdzRs.mjs';
import './use-form-common-props-CC3LSvq9.mjs';
import './index-5xE9ffd3.mjs';
import './_baseClone--WFQqzi1.mjs';
import './_Uint8Array-Dgs1Eo5m.mjs';
import './_initCloneObject-DE465wtn.mjs';
import './typescript-D6L75muK.mjs';
import './event-BZTOGHfp.mjs';
import './index-DIc9CGeI.mjs';
import './index-dH96lBgG.mjs';
import '@iconify/utils/lib/css/icon';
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
  __name: "resetPws",
  __ssrInlineRender: true,
  setup(__props, { expose: __expose }) {
    const { generatePassword } = useGeneratePassword();
    let isLastStep0 = ref(false);
    const formSize = ref("default");
    const ruleFormRef = ref(null);
    const ruleForm = reactive({
      inputValue0: null,
      inputValue1: null
    });
    const validator1 = (rule, value, callback) => {
      if (value) {
        const lengthValid = value.length >= 12 && value.length <= 30;
        const hasLowercase = /[a-z]/.test(value);
        const hasUppercase = /[A-Z]/.test(value);
        const hasDigit = /\d/.test(value);
        const isValid = lengthValid && hasLowercase && hasUppercase && hasDigit;
        if (!isValid) {
          callback(new Error("\u5BC6\u7801\u5FC5\u987B\u4E3A12-30\u4F4D\uFF0C\u4E14\u5305\u542B\u5927\u5C0F\u5199\u5B57\u6BCD\u548C\u6570\u5B57"));
        } else {
          callback();
        }
      } else {
        callback(new Error("\u8BF7\u8F93\u5165\u91CD\u88C5\u540E\u7684\u7CFB\u7EDF\u5BC6\u7801"));
      }
    };
    const validator2 = (rule, value, callback) => {
      if (value) {
        if (value !== ruleForm.inputValue0) {
          callback(new Error("\u4E24\u6B21\u5BC6\u7801\u4E0D\u4E00\u81F4,\u8BF7\u68C0\u67E5"));
        } else {
          callback();
        }
      } else {
        callback(new Error("\u8BF7\u8F93\u5165\u91CD\u88C5\u540E\u7684\u7CFB\u7EDF\u5BC6\u7801"));
      }
    };
    const rules = reactive({
      inputValue0: [
        {
          required: true,
          trigger: "blur",
          validator: validator1
        }
      ],
      inputValue1: [
        {
          required: true,
          trigger: "change",
          validator: validator2
        }
      ]
    });
    const generatePwd = () => {
      ruleForm.inputValue0 = generatePassword();
      ruleForm.inputValue1 = ruleForm.inputValue0;
    };
    __expose({
      ruleFormRef,
      ruleForm,
      isLastStep0
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_alert = ElAlert;
      const _component_el_form = ElForm;
      const _component_el_form_item = ElFormItem;
      const _component_el_input = ElInput;
      const _component_el_button = ElButton;
      const _component_Icon = __nuxt_component_1;
      if (!unref(isLastStep0)) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "dialog0" }, _attrs))} data-v-f2d0aa10>`);
        _push(ssrRenderComponent(_component_el_alert, {
          "show-icon": "",
          title: "\u60A8\u6240\u9009\u7684\u4E00\u53F0\u4E91\u670D\u52A1\u5668\u5C06\u6267\u884C\u91CD\u7F6E\u5BC6\u7801\u64CD\u4F5C\uFF0C\u662F\u5426\u786E\u5B9A\u8BE5\u64CD\u4F5C\uFF1F",
          type: "warning",
          closable: false
        }, null, _parent));
        _push(`<p class="leading-10" data-v-f2d0aa10> \u91CD\u8BBE\u4E91\u670D\u52A1\u5668\u5BC6\u7801\u540E\u4E0D\u5F71\u54CDVNC\u8FDE\u63A5\u5BC6\u7801,\u5982\u9700\u4FEE\u6539VNC\u5BC6\u7801,\u8BF7\u5355\u72EC\u4FEE\u6539;<br data-v-f2d0aa10> \u8BF7\u63D0\u524D\u4FDD\u5B58\u597D\u4E91\u670D\u52A1\u5668\u7684\u6570\u636E,\u91CD\u8BBE\u5BC6\u7801\u5C06\u4F1A\u5BFC\u81F4\u4E91\u670D\u52A1\u5668\u81EA\u52A8\u91CD\u542F,\u5E76\u751F\u6548\u3002 </p></div>`);
      } else {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "dialog1 flex-col" }, _attrs))} data-v-f2d0aa10>`);
        _push(ssrRenderComponent(_component_el_alert, {
          "show-icon": "",
          title: "\u91CD\u8BBE\u5BC6\u7801\u540E\u7CFB\u7EDF\u81EA\u884C\u91CD\u542F\u4E91\u670D\u52A1\u5668\u751F\u6548,\u8BF7\u63D0\u524D\u4FDD\u5B58\u597D\u76F8\u5173\u4FE1\u606F!",
          type: "warning",
          closable: false
        }, null, _parent));
        _push(ssrRenderComponent(_component_el_form, {
          ref_key: "ruleFormRef",
          ref: ruleFormRef,
          model: ruleForm,
          rules,
          "label-width": "auto",
          class: "demo-ruleForm",
          size: formSize.value,
          "label-position": "top",
          "status-icon": ""
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_el_form_item, {
                label: "\u65B0\u767B\u5F55\u5BC6\u7801",
                prop: "inputValue0"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<div class="flex gap-x-6 w-full" data-v-f2d0aa10${_scopeId2}>`);
                    _push3(ssrRenderComponent(_component_el_input, {
                      modelValue: ruleForm.inputValue0,
                      "onUpdate:modelValue": ($event) => ruleForm.inputValue0 = $event,
                      placeholder: "\u8BF7\u8F93\u5165\u65B0\u767B\u5F55\u5BC6\u7801",
                      type: "password",
                      "show-password": ""
                    }, null, _parent3, _scopeId2));
                    _push3(ssrRenderComponent(_component_el_button, {
                      onClick: generatePwd,
                      type: "primary"
                    }, {
                      icon: withCtx((_3, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(ssrRenderComponent(_component_Icon, {
                            name: "mdi-key-plus",
                            class: "text-24px"
                          }, null, _parent4, _scopeId3));
                        } else {
                          return [
                            createVNode(_component_Icon, {
                              name: "mdi-key-plus",
                              class: "text-24px"
                            })
                          ];
                        }
                      }),
                      default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(` \u751F\u6210\u968F\u673A\u5BC6\u7801 `);
                        } else {
                          return [
                            createTextVNode(" \u751F\u6210\u968F\u673A\u5BC6\u7801 ")
                          ];
                        }
                      }),
                      _: 1
                    }, _parent3, _scopeId2));
                    _push3(`</div>`);
                  } else {
                    return [
                      createVNode("div", { class: "flex gap-x-6 w-full" }, [
                        createVNode(_component_el_input, {
                          modelValue: ruleForm.inputValue0,
                          "onUpdate:modelValue": ($event) => ruleForm.inputValue0 = $event,
                          placeholder: "\u8BF7\u8F93\u5165\u65B0\u767B\u5F55\u5BC6\u7801",
                          type: "password",
                          "show-password": ""
                        }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                        createVNode(_component_el_button, {
                          onClick: generatePwd,
                          type: "primary"
                        }, {
                          icon: withCtx(() => [
                            createVNode(_component_Icon, {
                              name: "mdi-key-plus",
                              class: "text-24px"
                            })
                          ]),
                          default: withCtx(() => [
                            createTextVNode(" \u751F\u6210\u968F\u673A\u5BC6\u7801 ")
                          ]),
                          _: 1
                        })
                      ])
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(ssrRenderComponent(_component_el_form_item, {
                label: "\u786E\u8BA4\u767B\u5F55\u5BC6\u7801",
                prop: "inputValue1"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(_component_el_input, {
                      modelValue: ruleForm.inputValue1,
                      "onUpdate:modelValue": ($event) => ruleForm.inputValue1 = $event,
                      placeholder: "\u8BF7\u786E\u8BA4\u767B\u5F55\u5BC6\u7801",
                      type: "password",
                      "show-password": ""
                    }, null, _parent3, _scopeId2));
                  } else {
                    return [
                      createVNode(_component_el_input, {
                        modelValue: ruleForm.inputValue1,
                        "onUpdate:modelValue": ($event) => ruleForm.inputValue1 = $event,
                        placeholder: "\u8BF7\u786E\u8BA4\u767B\u5F55\u5BC6\u7801",
                        type: "password",
                        "show-password": ""
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              return [
                createVNode(_component_el_form_item, {
                  label: "\u65B0\u767B\u5F55\u5BC6\u7801",
                  prop: "inputValue0"
                }, {
                  default: withCtx(() => [
                    createVNode("div", { class: "flex gap-x-6 w-full" }, [
                      createVNode(_component_el_input, {
                        modelValue: ruleForm.inputValue0,
                        "onUpdate:modelValue": ($event) => ruleForm.inputValue0 = $event,
                        placeholder: "\u8BF7\u8F93\u5165\u65B0\u767B\u5F55\u5BC6\u7801",
                        type: "password",
                        "show-password": ""
                      }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                      createVNode(_component_el_button, {
                        onClick: generatePwd,
                        type: "primary"
                      }, {
                        icon: withCtx(() => [
                          createVNode(_component_Icon, {
                            name: "mdi-key-plus",
                            class: "text-24px"
                          })
                        ]),
                        default: withCtx(() => [
                          createTextVNode(" \u751F\u6210\u968F\u673A\u5BC6\u7801 ")
                        ]),
                        _: 1
                      })
                    ])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, {
                  label: "\u786E\u8BA4\u767B\u5F55\u5BC6\u7801",
                  prop: "inputValue1"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: ruleForm.inputValue1,
                      "onUpdate:modelValue": ($event) => ruleForm.inputValue1 = $event,
                      placeholder: "\u8BF7\u786E\u8BA4\u767B\u5F55\u5BC6\u7801",
                      type: "password",
                      "show-password": ""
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
      }
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const changePwd = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-f2d0aa10"]]);

export { changePwd as default };
//# sourceMappingURL=resetPws-BkIYj8pb.mjs.map
