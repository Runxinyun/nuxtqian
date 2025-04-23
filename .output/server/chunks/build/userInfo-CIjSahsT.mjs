import { E as ElDivider } from './el-divider-rqPm_q6D.mjs';
import { E as ElForm, a as ElFormItem } from './el-form-item-QT6sCr7_.mjs';
import { defineComponent, ref, computed, useAttrs, openBlock, createBlock, resolveDynamicComponent, normalizeClass, unref, normalizeStyle, withCtx, renderSlot, useSSRContext, reactive, watchEffect, mergeProps, createTextVNode, toDisplayString, createVNode, Fragment, renderList } from 'vue';
import { f as buildProps, g as componentSizes, i as useNamespace, k as isUndefined, l as withInstall, _ as _export_sfc, m as useState } from './server.mjs';
import { _ as _export_sfc$1 } from './plugin-vue_export-helper-BqDg8bah.mjs';
import { u as useFormSize } from './use-form-common-props-CC3LSvq9.mjs';
import { E as ElSelect, a as ElOption } from './el-select-BPQlIxTt.mjs';
import { E as ElInput } from './el-input-BNDntKw0.mjs';
import { E as ElButton } from './index-PNCOgS_o.mjs';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderList } from 'vue/server-renderer';
import './constants-BXBCHRH4.mjs';
import './castArray-B4NqdzRs.mjs';
import './index-5xE9ffd3.mjs';
import './index-BHfNRVO3.mjs';
import './_baseClone--WFQqzi1.mjs';
import './_Uint8Array-Dgs1Eo5m.mjs';
import './_initCloneObject-DE465wtn.mjs';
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
import './index-dH96lBgG.mjs';

const textProps = buildProps({
  type: {
    type: String,
    values: ["primary", "success", "info", "warning", "danger", ""],
    default: ""
  },
  size: {
    type: String,
    values: componentSizes,
    default: ""
  },
  truncated: Boolean,
  lineClamp: {
    type: [String, Number]
  },
  tag: {
    type: String,
    default: "span"
  }
});
const __default__ = defineComponent({
  name: "ElText"
});
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  ...__default__,
  props: textProps,
  setup(__props) {
    const props = __props;
    const textRef = ref();
    const textSize = useFormSize();
    const ns = useNamespace("text");
    const textKls = computed(() => [
      ns.b(),
      ns.m(props.type),
      ns.m(textSize.value),
      ns.is("truncated", props.truncated),
      ns.is("line-clamp", !isUndefined(props.lineClamp))
    ]);
    useAttrs().title;
    return (_ctx, _cache) => {
      return openBlock(), createBlock(resolveDynamicComponent(_ctx.tag), {
        ref_key: "textRef",
        ref: textRef,
        class: normalizeClass(unref(textKls)),
        style: normalizeStyle({ "-webkit-line-clamp": _ctx.lineClamp })
      }, {
        default: withCtx(() => [
          renderSlot(_ctx.$slots, "default")
        ]),
        _: 3
      }, 8, ["class", "style"]);
    };
  }
});
var Text = /* @__PURE__ */ _export_sfc$1(_sfc_main$1, [["__file", "text.vue"]]);
const ElText = withInstall(Text);
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "userInfo",
  __ssrInlineRender: true,
  setup(__props) {
    const userInfo2 = computed(() => useState("userInfo").value);
    const formSize = ref("default");
    const ruleFormRef = ref();
    const ruleForm = reactive({
      id: "",
      isAuth: "",
      name: "\u6682\u65E0\u6570\u636E",
      address: "",
      code: "",
      phone: "\u6682\u65E0\u6570\u636E",
      fax: "",
      optionv1: null,
      optionv2: null,
      optionv3: null,
      option1: [],
      option2: [
        {
          value: "option1",
          label: "option1"
        },
        {
          value: "option2",
          label: "option2"
        }
      ],
      option3: [
        {
          value: "option1",
          label: "option1"
        },
        {
          value: "option2",
          label: "option2"
        }
      ]
    });
    watchEffect(() => {
      var _a;
      if (userInfo2.value) {
        ruleForm.id = userInfo2.value.id;
        ruleForm.isAuth = ((_a = userInfo2.value) == null ? void 0 : _a.realNameVerified) === "1" ? "\u5DF2\u8BA4\u8BC1" : "\u672A\u8BA4\u8BC1";
        ruleForm.name = userInfo2.value.name;
        ruleForm.phone = userInfo2.value.phone;
      }
    });
    const rules = reactive({
      address: [{ required: true, message: "\u8BE6\u7EC6\u5730\u5740\u662F\u5FC5\u987B\u7684", trigger: "blur" }],
      code: [{ required: true, message: "\u90AE\u653F\u7F16\u7801\u662F\u5FC5\u987B\u7684", trigger: "blur" }],
      phone: [{ required: true, message: "\u56FA\u5B9A\u7535\u8BDD\u662F\u5FC5\u987B\u7684", trigger: "blur" }],
      fax: [{ required: true, message: "\u4F20\u771F\u662F\u5FC5\u987B\u7684", trigger: "blur" }]
    });
    const loading = ref(false);
    const list = ref([]);
    const remoteMethod = (query) => {
      if (query) {
        loading.value = true;
        setTimeout(() => {
          loading.value = false;
          ruleForm.option1 = list.value.filter((item) => {
            return item.label.toLowerCase().includes(query.toLowerCase());
          });
        }, 200);
      } else {
        ruleForm.option1 = [
          {
            value: "option1",
            label: "option1"
          },
          {
            value: "option2",
            label: "option2"
          }
        ];
      }
    };
    const submitForm = async (formEl) => {
      if (!formEl)
        return;
      await formEl.validate((valid, fields) => {
        if (valid) {
          console.log("submit!");
        } else {
          console.log("error submit!", fields);
        }
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_divider = ElDivider;
      const _component_el_form = ElForm;
      const _component_el_form_item = ElFormItem;
      const _component_el_text = ElText;
      const _component_el_select = ElSelect;
      const _component_el_option = ElOption;
      const _component_el_input = ElInput;
      const _component_el_button = ElButton;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "py-5" }, _attrs))} data-v-18ee9f27><div class="rounded-lg bg-gray-50 border border-gray-200 p-6 md:p-8 transition-all duration-300 bg-gradient-to-r from-blue-50 to-purple-50" data-v-18ee9f27><h2 class="text-xl md:text-2xl font-bold text-gray-800 flex items-center" data-v-18ee9f27>${ssrInterpolate(_ctx.$t("userinfo.tip_message"))}</h2>`);
      _push(ssrRenderComponent(_component_el_divider, null, null, _parent));
      _push(`<div class="flex flex-col md:flex-row items-center md:items-start gap-6" data-v-18ee9f27>${ssrInterpolate(_ctx.$t("userinfo.friendship_tip"))}</div></div>`);
      _push(ssrRenderComponent(_component_el_divider, null, null, _parent));
      _push(ssrRenderComponent(_component_el_form, {
        ref_key: "ruleFormRef",
        ref: ruleFormRef,
        style: { "max-width": "700px" },
        model: ruleForm,
        rules,
        "label-width": "auto",
        class: "userinfoform",
        size: formSize.value,
        "status-icon": ""
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_form_item, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_text, {
                    class: "formtitme",
                    type: "primary"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`${ssrInterpolate(_ctx.$t("userinfo.basic_info"))}`);
                      } else {
                        return [
                          createTextVNode(toDisplayString(_ctx.$t("userinfo.basic_info")), 1)
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_text, {
                      class: "formtitme",
                      type: "primary"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(_ctx.$t("userinfo.basic_info")), 1)
                      ]),
                      _: 1
                    })
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_form_item, {
              label: _ctx.$t("userinfo.member_id")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="lableright" data-v-18ee9f27${_scopeId2}>${ssrInterpolate(ruleForm.id)}</div>`);
                } else {
                  return [
                    createVNode("div", { class: "lableright" }, toDisplayString(ruleForm.id), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_form_item, {
              label: _ctx.$t("userinfo.account_entity")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="lableright" data-v-18ee9f27${_scopeId2}><span data-v-18ee9f27${_scopeId2}>${ssrInterpolate(ruleForm.isAuth)}</span> (${ssrInterpolate(ruleForm.name)}) </div>`);
                } else {
                  return [
                    createVNode("div", { class: "lableright" }, [
                      createVNode("span", null, toDisplayString(ruleForm.isAuth), 1),
                      createTextVNode(" (" + toDisplayString(ruleForm.name) + ") ", 1)
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_form_item, {
              label: _ctx.$t("userinfo.contact_person")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="lableright" data-v-18ee9f27${_scopeId2}>${ssrInterpolate(ruleForm.phone)}</div>`);
                } else {
                  return [
                    createVNode("div", { class: "lableright" }, toDisplayString(ruleForm.phone), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_form_item, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_text, {
                    class: "formtitme",
                    type: "primary"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`\u901A\u4FE1\u5730\u5740`);
                      } else {
                        return [
                          createTextVNode("\u901A\u4FE1\u5730\u5740")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_text, {
                      class: "formtitme",
                      type: "primary"
                    }, {
                      default: withCtx(() => [
                        createTextVNode("\u901A\u4FE1\u5730\u5740")
                      ]),
                      _: 1
                    })
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_form_item, {
              label: _ctx.$t("userinfo.location"),
              prop: "region"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="selectbox" data-v-18ee9f27${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_el_select, {
                    modelValue: ruleForm.optionv1,
                    "onUpdate:modelValue": ($event) => ruleForm.optionv1 = $event,
                    placeholder: _ctx.$t("userinfo.select_province"),
                    multiple: "",
                    filterable: "",
                    remote: "",
                    "reserve-keyword": "",
                    "remote-show-suffix": "",
                    "remote-method": remoteMethod,
                    loading: loading.value
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<!--[-->`);
                        ssrRenderList(ruleForm.option1, (item, index) => {
                          _push4(ssrRenderComponent(_component_el_option, {
                            key: index,
                            label: item.label,
                            value: item.value
                          }, null, _parent4, _scopeId3));
                        });
                        _push4(`<!--]-->`);
                      } else {
                        return [
                          (openBlock(true), createBlock(Fragment, null, renderList(ruleForm.option1, (item, index) => {
                            return openBlock(), createBlock(_component_el_option, {
                              key: index,
                              label: item.label,
                              value: item.value
                            }, null, 8, ["label", "value"]);
                          }), 128))
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_select, {
                    modelValue: ruleForm.optionv2,
                    "onUpdate:modelValue": ($event) => ruleForm.optionv2 = $event,
                    placeholder: _ctx.$t("userinfo.select_city")
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<!--[-->`);
                        ssrRenderList(ruleForm.option2, (item, index) => {
                          _push4(ssrRenderComponent(_component_el_option, {
                            key: index,
                            label: item.label,
                            value: item.value
                          }, null, _parent4, _scopeId3));
                        });
                        _push4(`<!--]-->`);
                      } else {
                        return [
                          (openBlock(true), createBlock(Fragment, null, renderList(ruleForm.option2, (item, index) => {
                            return openBlock(), createBlock(_component_el_option, {
                              key: index,
                              label: item.label,
                              value: item.value
                            }, null, 8, ["label", "value"]);
                          }), 128))
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_select, {
                    modelValue: ruleForm.optionv3,
                    "onUpdate:modelValue": ($event) => ruleForm.optionv3 = $event,
                    placeholder: _ctx.$t("userinfo.select_county")
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<!--[-->`);
                        ssrRenderList(ruleForm.option3, (item, index) => {
                          _push4(ssrRenderComponent(_component_el_option, {
                            key: index,
                            label: item.label,
                            value: item.value
                          }, null, _parent4, _scopeId3));
                        });
                        _push4(`<!--]-->`);
                      } else {
                        return [
                          (openBlock(true), createBlock(Fragment, null, renderList(ruleForm.option3, (item, index) => {
                            return openBlock(), createBlock(_component_el_option, {
                              key: index,
                              label: item.label,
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
                    createVNode("div", { class: "selectbox" }, [
                      createVNode(_component_el_select, {
                        modelValue: ruleForm.optionv1,
                        "onUpdate:modelValue": ($event) => ruleForm.optionv1 = $event,
                        placeholder: _ctx.$t("userinfo.select_province"),
                        multiple: "",
                        filterable: "",
                        remote: "",
                        "reserve-keyword": "",
                        "remote-show-suffix": "",
                        "remote-method": remoteMethod,
                        loading: loading.value
                      }, {
                        default: withCtx(() => [
                          (openBlock(true), createBlock(Fragment, null, renderList(ruleForm.option1, (item, index) => {
                            return openBlock(), createBlock(_component_el_option, {
                              key: index,
                              label: item.label,
                              value: item.value
                            }, null, 8, ["label", "value"]);
                          }), 128))
                        ]),
                        _: 1
                      }, 8, ["modelValue", "onUpdate:modelValue", "placeholder", "loading"]),
                      createVNode(_component_el_select, {
                        modelValue: ruleForm.optionv2,
                        "onUpdate:modelValue": ($event) => ruleForm.optionv2 = $event,
                        placeholder: _ctx.$t("userinfo.select_city")
                      }, {
                        default: withCtx(() => [
                          (openBlock(true), createBlock(Fragment, null, renderList(ruleForm.option2, (item, index) => {
                            return openBlock(), createBlock(_component_el_option, {
                              key: index,
                              label: item.label,
                              value: item.value
                            }, null, 8, ["label", "value"]);
                          }), 128))
                        ]),
                        _: 1
                      }, 8, ["modelValue", "onUpdate:modelValue", "placeholder"]),
                      createVNode(_component_el_select, {
                        modelValue: ruleForm.optionv3,
                        "onUpdate:modelValue": ($event) => ruleForm.optionv3 = $event,
                        placeholder: _ctx.$t("userinfo.select_county")
                      }, {
                        default: withCtx(() => [
                          (openBlock(true), createBlock(Fragment, null, renderList(ruleForm.option3, (item, index) => {
                            return openBlock(), createBlock(_component_el_option, {
                              key: index,
                              label: item.label,
                              value: item.value
                            }, null, 8, ["label", "value"]);
                          }), 128))
                        ]),
                        _: 1
                      }, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_form_item, {
              label: _ctx.$t("userinfo.detailed_address"),
              prop: "address"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_input, {
                    modelValue: ruleForm.address,
                    "onUpdate:modelValue": ($event) => ruleForm.address = $event,
                    placeholder: _ctx.$t("userinfo.enter_detailed_address")
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_input, {
                      modelValue: ruleForm.address,
                      "onUpdate:modelValue": ($event) => ruleForm.address = $event,
                      placeholder: _ctx.$t("userinfo.enter_detailed_address")
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_form_item, {
              label: _ctx.$t("userinfo.postal_code"),
              prop: "code"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_input, {
                    modelValue: ruleForm.code,
                    "onUpdate:modelValue": ($event) => ruleForm.code = $event,
                    placeholder: _ctx.$t("userinfo.enter_postal_code")
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_input, {
                      modelValue: ruleForm.code,
                      "onUpdate:modelValue": ($event) => ruleForm.code = $event,
                      placeholder: _ctx.$t("userinfo.enter_postal_code")
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_form_item, {
              label: _ctx.$t("userinfo.fixed_telephone"),
              prop: "phone"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_input, {
                    modelValue: ruleForm.phone,
                    "onUpdate:modelValue": ($event) => ruleForm.phone = $event,
                    placeholder: _ctx.$t("userinfo.enter_fixed_telephone")
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_input, {
                      modelValue: ruleForm.phone,
                      "onUpdate:modelValue": ($event) => ruleForm.phone = $event,
                      placeholder: _ctx.$t("userinfo.enter_fixed_telephone")
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_form_item, {
              label: _ctx.$t("userinfo.fax"),
              prop: "fax"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_input, {
                    modelValue: ruleForm.fax,
                    "onUpdate:modelValue": ($event) => ruleForm.fax = $event,
                    placeholder: _ctx.$t("userinfo.enter_fax")
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_input, {
                      modelValue: ruleForm.fax,
                      "onUpdate:modelValue": ($event) => ruleForm.fax = $event,
                      placeholder: _ctx.$t("userinfo.enter_fax")
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_form_item, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_button, {
                    class: "submitbtn",
                    type: "primary",
                    onClick: ($event) => submitForm(ruleFormRef.value)
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`${ssrInterpolate(_ctx.$t("userinfo.save"))}`);
                      } else {
                        return [
                          createTextVNode(toDisplayString(_ctx.$t("userinfo.save")), 1)
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_button, {
                      class: "submitbtn",
                      type: "primary",
                      onClick: ($event) => submitForm(ruleFormRef.value)
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(_ctx.$t("userinfo.save")), 1)
                      ]),
                      _: 1
                    }, 8, ["onClick"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_el_form_item, null, {
                default: withCtx(() => [
                  createVNode(_component_el_text, {
                    class: "formtitme",
                    type: "primary"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(_ctx.$t("userinfo.basic_info")), 1)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, {
                label: _ctx.$t("userinfo.member_id")
              }, {
                default: withCtx(() => [
                  createVNode("div", { class: "lableright" }, toDisplayString(ruleForm.id), 1)
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_form_item, {
                label: _ctx.$t("userinfo.account_entity")
              }, {
                default: withCtx(() => [
                  createVNode("div", { class: "lableright" }, [
                    createVNode("span", null, toDisplayString(ruleForm.isAuth), 1),
                    createTextVNode(" (" + toDisplayString(ruleForm.name) + ") ", 1)
                  ])
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_form_item, {
                label: _ctx.$t("userinfo.contact_person")
              }, {
                default: withCtx(() => [
                  createVNode("div", { class: "lableright" }, toDisplayString(ruleForm.phone), 1)
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_form_item, null, {
                default: withCtx(() => [
                  createVNode(_component_el_text, {
                    class: "formtitme",
                    type: "primary"
                  }, {
                    default: withCtx(() => [
                      createTextVNode("\u901A\u4FE1\u5730\u5740")
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, {
                label: _ctx.$t("userinfo.location"),
                prop: "region"
              }, {
                default: withCtx(() => [
                  createVNode("div", { class: "selectbox" }, [
                    createVNode(_component_el_select, {
                      modelValue: ruleForm.optionv1,
                      "onUpdate:modelValue": ($event) => ruleForm.optionv1 = $event,
                      placeholder: _ctx.$t("userinfo.select_province"),
                      multiple: "",
                      filterable: "",
                      remote: "",
                      "reserve-keyword": "",
                      "remote-show-suffix": "",
                      "remote-method": remoteMethod,
                      loading: loading.value
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createBlock(Fragment, null, renderList(ruleForm.option1, (item, index) => {
                          return openBlock(), createBlock(_component_el_option, {
                            key: index,
                            label: item.label,
                            value: item.value
                          }, null, 8, ["label", "value"]);
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue", "placeholder", "loading"]),
                    createVNode(_component_el_select, {
                      modelValue: ruleForm.optionv2,
                      "onUpdate:modelValue": ($event) => ruleForm.optionv2 = $event,
                      placeholder: _ctx.$t("userinfo.select_city")
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createBlock(Fragment, null, renderList(ruleForm.option2, (item, index) => {
                          return openBlock(), createBlock(_component_el_option, {
                            key: index,
                            label: item.label,
                            value: item.value
                          }, null, 8, ["label", "value"]);
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue", "placeholder"]),
                    createVNode(_component_el_select, {
                      modelValue: ruleForm.optionv3,
                      "onUpdate:modelValue": ($event) => ruleForm.optionv3 = $event,
                      placeholder: _ctx.$t("userinfo.select_county")
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createBlock(Fragment, null, renderList(ruleForm.option3, (item, index) => {
                          return openBlock(), createBlock(_component_el_option, {
                            key: index,
                            label: item.label,
                            value: item.value
                          }, null, 8, ["label", "value"]);
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                  ])
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_form_item, {
                label: _ctx.$t("userinfo.detailed_address"),
                prop: "address"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: ruleForm.address,
                    "onUpdate:modelValue": ($event) => ruleForm.address = $event,
                    placeholder: _ctx.$t("userinfo.enter_detailed_address")
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_form_item, {
                label: _ctx.$t("userinfo.postal_code"),
                prop: "code"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: ruleForm.code,
                    "onUpdate:modelValue": ($event) => ruleForm.code = $event,
                    placeholder: _ctx.$t("userinfo.enter_postal_code")
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_form_item, {
                label: _ctx.$t("userinfo.fixed_telephone"),
                prop: "phone"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: ruleForm.phone,
                    "onUpdate:modelValue": ($event) => ruleForm.phone = $event,
                    placeholder: _ctx.$t("userinfo.enter_fixed_telephone")
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_form_item, {
                label: _ctx.$t("userinfo.fax"),
                prop: "fax"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: ruleForm.fax,
                    "onUpdate:modelValue": ($event) => ruleForm.fax = $event,
                    placeholder: _ctx.$t("userinfo.enter_fax")
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_form_item, null, {
                default: withCtx(() => [
                  createVNode(_component_el_button, {
                    class: "submitbtn",
                    type: "primary",
                    onClick: ($event) => submitForm(ruleFormRef.value)
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(_ctx.$t("userinfo.save")), 1)
                    ]),
                    _: 1
                  }, 8, ["onClick"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/baseInfo-template/template1-modules/userInfo.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const userInfo = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-18ee9f27"]]);

export { userInfo as default };
//# sourceMappingURL=userInfo-CIjSahsT.mjs.map
