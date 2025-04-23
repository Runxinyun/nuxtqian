import { E as ElAlert } from './el-alert-CTUTBHzw.mjs';
import { E as ElForm, a as ElFormItem } from './el-form-item-QT6sCr7_.mjs';
import { E as ElSelect, a as ElOption } from './el-select-BPQlIxTt.mjs';
import { E as ElInput } from './el-input-BNDntKw0.mjs';
import { E as ElButton } from './index-PNCOgS_o.mjs';
import __nuxt_component_1 from './index-DWIXlG0p.mjs';
import { _ as _export_sfc, aC as useApiFetch } from './server.mjs';
import { useSSRContext, defineComponent, ref, reactive, mergeProps, withCtx, unref, createTextVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, createVNode } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
import { useRouter, useRoute } from 'vue-router';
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
import './el-popper-CQsfiySM.mjs';
import './aria-DJRDfGoO.mjs';
import './index-Czm_4dsy.mjs';
import './index-CC9P-XPQ.mjs';
import './strings-BM6rn5bN.mjs';
import './isEqual-CLX_Tx8i.mjs';
import './index-DIc9CGeI.mjs';
import './event-BZTOGHfp.mjs';
import './debounce-C3sYCFTN.mjs';
import './_baseIteratee-BGwjWxGZ.mjs';
import './index-Ljao8dGX.mjs';
import './typescript-D6L75muK.mjs';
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
import 'dayjs';
import 'dayjs/plugin/updateLocale.js';
import 'dayjs/plugin/relativeTime.js';
import 'dayjs/plugin/utc.js';
import 'pinia';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "reinstall-server",
  __ssrInlineRender: true,
  setup(__props, { expose: __expose }) {
    const { generatePassword } = useGeneratePassword();
    useRouter();
    const route = useRoute();
    const isLastStep = ref(false);
    const formSize = ref("default");
    const ruleFormRef = ref();
    const ruleForm = reactive({
      inputValue: null,
      optionObj: {
        optionV1: null,
        optionV2: null,
        option1: [],
        option2: []
      }
    });
    const changeH = async (value) => {
      ruleForm.optionObj.optionV2 = null;
      const { data: res } = await useApiFetch("/member/os/version/page", {
        params: { current: 1, size: 999999, osClassId: value }
      });
      if (res.code === 200) {
        console.log(res, "\u6839\u636E\u6240\u9009\u62E9\u7684\u64CD\u4F5C\u7CFB\u7EDF\u67E5\u8BE2\u5BF9\u5E94\u4E0B\u7684\u64CD\u4F5C\u7CFB\u7EDF\u7248\u672C");
        ruleForm.optionObj.option2 = res.data.records.map((item) => {
          return {
            label: item.osName,
            value: item.id
          };
        });
      }
      ruleForm.optionObj.optionV1;
    };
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
      console.log(value, "valuevaluevaluevaluevalue");
      if (value.optionV1 === null) {
        callback(new Error("\u8BF7\u9009\u62E9\u64CD\u4F5C\u7CFB\u7EDF"));
      } else if (value.optionV2 === null) {
        callback(new Error("\u8BF7\u9009\u62E9\u64CD\u4F5C\u7CFB\u7EDF\u7248\u672C"));
      } else {
        callback();
      }
    };
    const rules = reactive({
      inputValue: [
        {
          required: true,
          trigger: "change",
          validator: validator1
        }
      ],
      optionObj: {
        required: true,
        trigger: "change",
        validator: validator2
      }
    });
    const generatePwd = () => {
      ruleForm.inputValue = generatePassword();
    };
    __expose({
      ruleFormRef,
      ruleForm,
      isLastStep
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_alert = ElAlert;
      const _component_el_form = ElForm;
      const _component_el_form_item = ElFormItem;
      const _component_el_select = ElSelect;
      const _component_el_option = ElOption;
      const _component_el_input = ElInput;
      const _component_el_button = ElButton;
      const _component_Icon = __nuxt_component_1;
      if (!isLastStep.value) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "dialog0" }, _attrs))} data-v-0c9f6965>`);
        _push(ssrRenderComponent(_component_el_alert, {
          "show-icon": "",
          title: "\u60A8\u6240\u9009\u7684\u4E00\u53F0\u4E91\u670D\u52A1\u5668\u5C06\u6267\u884C\u91CD\u88C5\u7CFB\u7EDF\u64CD\u4F5C\uFF0C\u662F\u5426\u786E\u5B9A\u8BE5\u64CD\u4F5C\uFF1F\u8BF7\u5728\u91CD\u88C5\u524D\u786E\u8BA4\u6570\u636E\u5DF2\u5907\u4EFD\uFF0C\u91CA\u653E\u540E\u6570\u636E\u65E0\u6CD5\u627E\u56DE",
          type: "warning",
          closable: false
        }, null, _parent));
        _push(`<p data-v-0c9f6965> \u540CWindows\u7CFB\u7EDF\u6216\u540CLinux\u7CFB\u7EDF\uFF0C\u53EA\u683C\u5F0F\u5316\u7CFB\u7EDF\u76D8\uFF0C\u6570\u636E\u76D8\u4E0D\u53D8\uFF1B Windows\u7CFB\u5217\u548CLinux\u7CFB\u5217\u4E92\u6362\uFF0C\u7CFB\u7EDF\u76D8\u548C\u6570\u636E\u76D8\u5C06\u540C\u65F6\u683C\u5F0F\u5316\u3002 </p></div>`);
      } else {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "dialog1 flex-col" }, _attrs))} data-v-0c9f6965>`);
        _push(ssrRenderComponent(_component_el_alert, {
          "show-icon": "",
          title: "\u64CD\u4F5C\u7CFB\u7EDF\u5C06\u91CD\u88C5\uFF0C\u8BF7\u5728\u91CD\u88C5\u524D\u786E\u8BA4\u6570\u636E\u5DF2\u5907\u4EFD\uFF0C\u91CA\u653E\u540E\u6570\u636E\u65E0\u6CD5\u627E\u56DE\uFF01",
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
                "label-position": "left",
                label: "IP\u5730\u5740"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(unref(route).query.ip)}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(unref(route).query.ip), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(ssrRenderComponent(_component_el_form_item, {
                label: "\u8FDC\u7A0B\u64CD\u4F5C\u7CFB\u7EDF",
                prop: "optionObj"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<div class="box1 flex" data-v-0c9f6965${_scopeId2}>`);
                    _push3(ssrRenderComponent(_component_el_select, {
                      onChange: changeH,
                      modelValue: ruleForm.optionObj.optionV1,
                      "onUpdate:modelValue": ($event) => ruleForm.optionObj.optionV1 = $event,
                      placeholder: "\u8BF7\u9009\u62E9\u9009\u62E9\u7CFB\u7EDF"
                    }, {
                      default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`<!--[-->`);
                          ssrRenderList(ruleForm.optionObj.option1, (item, index) => {
                            _push4(ssrRenderComponent(_component_el_option, {
                              label: item.label,
                              key: index,
                              value: item.value
                            }, null, _parent4, _scopeId3));
                          });
                          _push4(`<!--]-->`);
                        } else {
                          return [
                            (openBlock(true), createBlock(Fragment, null, renderList(ruleForm.optionObj.option1, (item, index) => {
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
                    }, _parent3, _scopeId2));
                    _push3(ssrRenderComponent(_component_el_select, {
                      modelValue: ruleForm.optionObj.optionV2,
                      "onUpdate:modelValue": ($event) => ruleForm.optionObj.optionV2 = $event,
                      placeholder: "\u8BF7\u9009\u62E9\u9009\u62E9\u7CFB\u7EDF\u7248\u672C"
                    }, {
                      default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`<!--[-->`);
                          ssrRenderList(ruleForm.optionObj.option2, (item, index) => {
                            _push4(ssrRenderComponent(_component_el_option, {
                              label: item.label,
                              key: index,
                              value: item.value
                            }, null, _parent4, _scopeId3));
                          });
                          _push4(`<!--]-->`);
                        } else {
                          return [
                            (openBlock(true), createBlock(Fragment, null, renderList(ruleForm.optionObj.option2, (item, index) => {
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
                    }, _parent3, _scopeId2));
                    _push3(`</div>`);
                  } else {
                    return [
                      createVNode("div", { class: "box1 flex" }, [
                        createVNode(_component_el_select, {
                          onChange: changeH,
                          modelValue: ruleForm.optionObj.optionV1,
                          "onUpdate:modelValue": ($event) => ruleForm.optionObj.optionV1 = $event,
                          placeholder: "\u8BF7\u9009\u62E9\u9009\u62E9\u7CFB\u7EDF"
                        }, {
                          default: withCtx(() => [
                            (openBlock(true), createBlock(Fragment, null, renderList(ruleForm.optionObj.option1, (item, index) => {
                              return openBlock(), createBlock(_component_el_option, {
                                label: item.label,
                                key: index,
                                value: item.value
                              }, null, 8, ["label", "value"]);
                            }), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue", "onUpdate:modelValue"]),
                        createVNode(_component_el_select, {
                          modelValue: ruleForm.optionObj.optionV2,
                          "onUpdate:modelValue": ($event) => ruleForm.optionObj.optionV2 = $event,
                          placeholder: "\u8BF7\u9009\u62E9\u9009\u62E9\u7CFB\u7EDF\u7248\u672C"
                        }, {
                          default: withCtx(() => [
                            (openBlock(true), createBlock(Fragment, null, renderList(ruleForm.optionObj.option2, (item, index) => {
                              return openBlock(), createBlock(_component_el_option, {
                                label: item.label,
                                key: index,
                                value: item.value
                              }, null, 8, ["label", "value"]);
                            }), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue", "onUpdate:modelValue"])
                      ])
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(ssrRenderComponent(_component_el_form_item, {
                label: "\u91CD\u88C5\u540E\u7684\u7CFB\u7EDF\u5BC6\u7801",
                prop: "inputValue"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<div class="flex gap-x-4 w-full" data-v-0c9f6965${_scopeId2}>`);
                    _push3(ssrRenderComponent(_component_el_input, {
                      modelValue: ruleForm.inputValue,
                      "onUpdate:modelValue": ($event) => ruleForm.inputValue = $event,
                      placeholder: "\u8BF7\u8F93\u5165\u91CD\u88C5\u540E\u7684\u7CFB\u7EDF\u5BC6\u7801",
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
                      createVNode("div", { class: "flex gap-x-4 w-full" }, [
                        createVNode(_component_el_input, {
                          modelValue: ruleForm.inputValue,
                          "onUpdate:modelValue": ($event) => ruleForm.inputValue = $event,
                          placeholder: "\u8BF7\u8F93\u5165\u91CD\u88C5\u540E\u7684\u7CFB\u7EDF\u5BC6\u7801",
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
            } else {
              return [
                createVNode(_component_el_form_item, {
                  "label-position": "left",
                  label: "IP\u5730\u5740"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(route).query.ip), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, {
                  label: "\u8FDC\u7A0B\u64CD\u4F5C\u7CFB\u7EDF",
                  prop: "optionObj"
                }, {
                  default: withCtx(() => [
                    createVNode("div", { class: "box1 flex" }, [
                      createVNode(_component_el_select, {
                        onChange: changeH,
                        modelValue: ruleForm.optionObj.optionV1,
                        "onUpdate:modelValue": ($event) => ruleForm.optionObj.optionV1 = $event,
                        placeholder: "\u8BF7\u9009\u62E9\u9009\u62E9\u7CFB\u7EDF"
                      }, {
                        default: withCtx(() => [
                          (openBlock(true), createBlock(Fragment, null, renderList(ruleForm.optionObj.option1, (item, index) => {
                            return openBlock(), createBlock(_component_el_option, {
                              label: item.label,
                              key: index,
                              value: item.value
                            }, null, 8, ["label", "value"]);
                          }), 128))
                        ]),
                        _: 1
                      }, 8, ["modelValue", "onUpdate:modelValue"]),
                      createVNode(_component_el_select, {
                        modelValue: ruleForm.optionObj.optionV2,
                        "onUpdate:modelValue": ($event) => ruleForm.optionObj.optionV2 = $event,
                        placeholder: "\u8BF7\u9009\u62E9\u9009\u62E9\u7CFB\u7EDF\u7248\u672C"
                      }, {
                        default: withCtx(() => [
                          (openBlock(true), createBlock(Fragment, null, renderList(ruleForm.optionObj.option2, (item, index) => {
                            return openBlock(), createBlock(_component_el_option, {
                              label: item.label,
                              key: index,
                              value: item.value
                            }, null, 8, ["label", "value"]);
                          }), 128))
                        ]),
                        _: 1
                      }, 8, ["modelValue", "onUpdate:modelValue"])
                    ])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, {
                  label: "\u91CD\u88C5\u540E\u7684\u7CFB\u7EDF\u5BC6\u7801",
                  prop: "inputValue"
                }, {
                  default: withCtx(() => [
                    createVNode("div", { class: "flex gap-x-4 w-full" }, [
                      createVNode(_component_el_input, {
                        modelValue: ruleForm.inputValue,
                        "onUpdate:modelValue": ($event) => ruleForm.inputValue = $event,
                        placeholder: "\u8BF7\u8F93\u5165\u91CD\u88C5\u540E\u7684\u7CFB\u7EDF\u5BC6\u7801",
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const reinstallServer = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-0c9f6965"]]);

export { reinstallServer as default };
//# sourceMappingURL=reinstall-server-CY4mk_AJ.mjs.map
