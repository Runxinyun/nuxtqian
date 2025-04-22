import { b as buildAssetsURL } from '../routes/renderer.mjs';
import { defineComponent, openBlock, createElementBlock, normalizeClass, unref, createElementVNode, withDirectives, isRef, withModifiers, vModelRadio, renderSlot, createTextVNode, toDisplayString, computed, normalizeStyle, ref, provide, reactive, toRefs, watch, useSSRContext, inject, nextTick, resolveComponent, mergeProps, withCtx } from 'vue';
import { f as buildProps, N as useSizeProp, i as useNamespace, D as useId, A as debugWarn, l as withInstall, G as withNoopInstall, _ as _export_sfc, y as isString_1, L as isNumber, z as isBoolean, aF as isPropAbsent } from './server.mjs';
import { U as UPDATE_MODEL_EVENT, C as CHANGE_EVENT } from './event-BZTOGHfp.mjs';
import { a as useFormItem, b as useFormItemInputId, u as useFormSize, c as useFormDisabled } from './use-form-common-props-CxP3g5hW.mjs';
import { u as useDeprecated } from './index-DoDd4e0d.mjs';
import { _ as _export_sfc$1 } from './plugin-vue_export-helper-BqDg8bah.mjs';
import { b as useAriaProps } from './index-Bsw34X3V.mjs';
import { E as ElButton } from './index-DAGKwXun.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr } from 'vue/server-renderer';
import { Vue3NextQrcode } from 'vue3-next-qrcode';

const radioPropsBase = buildProps({
  modelValue: {
    type: [String, Number, Boolean],
    default: void 0
  },
  size: useSizeProp,
  disabled: Boolean,
  label: {
    type: [String, Number, Boolean],
    default: void 0
  },
  value: {
    type: [String, Number, Boolean],
    default: void 0
  },
  name: {
    type: String,
    default: void 0
  }
});
const radioProps = buildProps({
  ...radioPropsBase,
  border: Boolean
});
const radioEmits = {
  [UPDATE_MODEL_EVENT]: (val) => isString_1(val) || isNumber(val) || isBoolean(val),
  [CHANGE_EVENT]: (val) => isString_1(val) || isNumber(val) || isBoolean(val)
};
const radioGroupKey = Symbol("radioGroupKey");
const useRadio = (props, emit) => {
  const radioRef = ref();
  const radioGroup = inject(radioGroupKey, void 0);
  const isGroup = computed(() => !!radioGroup);
  const actualValue = computed(() => {
    if (!isPropAbsent(props.value)) {
      return props.value;
    }
    return props.label;
  });
  const modelValue = computed({
    get() {
      return isGroup.value ? radioGroup.modelValue : props.modelValue;
    },
    set(val) {
      if (isGroup.value) {
        radioGroup.changeEvent(val);
      } else {
        emit && emit(UPDATE_MODEL_EVENT, val);
      }
      radioRef.value.checked = props.modelValue === actualValue.value;
    }
  });
  const size = useFormSize(computed(() => radioGroup == null ? void 0 : radioGroup.size));
  const disabled = useFormDisabled(computed(() => radioGroup == null ? void 0 : radioGroup.disabled));
  const focus = ref(false);
  const tabIndex = computed(() => {
    return disabled.value || isGroup.value && modelValue.value !== actualValue.value ? -1 : 0;
  });
  useDeprecated({
    from: "label act as value",
    replacement: "value",
    version: "3.0.0",
    scope: "el-radio",
    ref: "https://element-plus.org/en-US/component/radio.html"
  }, computed(() => isGroup.value && isPropAbsent(props.value)));
  return {
    radioRef,
    isGroup,
    radioGroup,
    focus,
    size,
    disabled,
    tabIndex,
    modelValue,
    actualValue
  };
};
const __default__$2 = defineComponent({
  name: "ElRadio"
});
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  ...__default__$2,
  props: radioProps,
  emits: radioEmits,
  setup(__props, { emit }) {
    const props = __props;
    const ns = useNamespace("radio");
    const { radioRef, radioGroup, focus, size, disabled, modelValue, actualValue } = useRadio(props, emit);
    function handleChange() {
      nextTick(() => emit(CHANGE_EVENT, modelValue.value));
    }
    return (_ctx, _cache) => {
      var _a;
      return openBlock(), createElementBlock("label", {
        class: normalizeClass([
          unref(ns).b(),
          unref(ns).is("disabled", unref(disabled)),
          unref(ns).is("focus", unref(focus)),
          unref(ns).is("bordered", _ctx.border),
          unref(ns).is("checked", unref(modelValue) === unref(actualValue)),
          unref(ns).m(unref(size))
        ])
      }, [
        createElementVNode("span", {
          class: normalizeClass([
            unref(ns).e("input"),
            unref(ns).is("disabled", unref(disabled)),
            unref(ns).is("checked", unref(modelValue) === unref(actualValue))
          ])
        }, [
          withDirectives(createElementVNode("input", {
            ref_key: "radioRef",
            ref: radioRef,
            "onUpdate:modelValue": ($event) => isRef(modelValue) ? modelValue.value = $event : null,
            class: normalizeClass(unref(ns).e("original")),
            value: unref(actualValue),
            name: _ctx.name || ((_a = unref(radioGroup)) == null ? void 0 : _a.name),
            disabled: unref(disabled),
            checked: unref(modelValue) === unref(actualValue),
            type: "radio",
            onFocus: ($event) => focus.value = true,
            onBlur: ($event) => focus.value = false,
            onChange: handleChange,
            onClick: withModifiers(() => {
            }, ["stop"])
          }, null, 42, ["onUpdate:modelValue", "value", "name", "disabled", "checked", "onFocus", "onBlur", "onClick"]), [
            [vModelRadio, unref(modelValue)]
          ]),
          createElementVNode("span", {
            class: normalizeClass(unref(ns).e("inner"))
          }, null, 2)
        ], 2),
        createElementVNode("span", {
          class: normalizeClass(unref(ns).e("label")),
          onKeydown: withModifiers(() => {
          }, ["stop"])
        }, [
          renderSlot(_ctx.$slots, "default", {}, () => [
            createTextVNode(toDisplayString(_ctx.label), 1)
          ])
        ], 42, ["onKeydown"])
      ], 2);
    };
  }
});
var Radio = /* @__PURE__ */ _export_sfc$1(_sfc_main$3, [["__file", "radio.vue"]]);
const radioButtonProps = buildProps({
  ...radioPropsBase
});
const __default__$1 = defineComponent({
  name: "ElRadioButton"
});
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  ...__default__$1,
  props: radioButtonProps,
  setup(__props) {
    const props = __props;
    const ns = useNamespace("radio");
    const { radioRef, focus, size, disabled, modelValue, radioGroup, actualValue } = useRadio(props);
    const activeStyle = computed(() => {
      return {
        backgroundColor: (radioGroup == null ? void 0 : radioGroup.fill) || "",
        borderColor: (radioGroup == null ? void 0 : radioGroup.fill) || "",
        boxShadow: (radioGroup == null ? void 0 : radioGroup.fill) ? `-1px 0 0 0 ${radioGroup.fill}` : "",
        color: (radioGroup == null ? void 0 : radioGroup.textColor) || ""
      };
    });
    return (_ctx, _cache) => {
      var _a;
      return openBlock(), createElementBlock("label", {
        class: normalizeClass([
          unref(ns).b("button"),
          unref(ns).is("active", unref(modelValue) === unref(actualValue)),
          unref(ns).is("disabled", unref(disabled)),
          unref(ns).is("focus", unref(focus)),
          unref(ns).bm("button", unref(size))
        ])
      }, [
        withDirectives(createElementVNode("input", {
          ref_key: "radioRef",
          ref: radioRef,
          "onUpdate:modelValue": ($event) => isRef(modelValue) ? modelValue.value = $event : null,
          class: normalizeClass(unref(ns).be("button", "original-radio")),
          value: unref(actualValue),
          type: "radio",
          name: _ctx.name || ((_a = unref(radioGroup)) == null ? void 0 : _a.name),
          disabled: unref(disabled),
          onFocus: ($event) => focus.value = true,
          onBlur: ($event) => focus.value = false,
          onClick: withModifiers(() => {
          }, ["stop"])
        }, null, 42, ["onUpdate:modelValue", "value", "name", "disabled", "onFocus", "onBlur", "onClick"]), [
          [vModelRadio, unref(modelValue)]
        ]),
        createElementVNode("span", {
          class: normalizeClass(unref(ns).be("button", "inner")),
          style: normalizeStyle(unref(modelValue) === unref(actualValue) ? unref(activeStyle) : {}),
          onKeydown: withModifiers(() => {
          }, ["stop"])
        }, [
          renderSlot(_ctx.$slots, "default", {}, () => [
            createTextVNode(toDisplayString(_ctx.label), 1)
          ])
        ], 46, ["onKeydown"])
      ], 2);
    };
  }
});
var RadioButton = /* @__PURE__ */ _export_sfc$1(_sfc_main$2, [["__file", "radio-button.vue"]]);
const radioGroupProps = buildProps({
  id: {
    type: String,
    default: void 0
  },
  size: useSizeProp,
  disabled: Boolean,
  modelValue: {
    type: [String, Number, Boolean],
    default: void 0
  },
  fill: {
    type: String,
    default: ""
  },
  textColor: {
    type: String,
    default: ""
  },
  name: {
    type: String,
    default: void 0
  },
  validateEvent: {
    type: Boolean,
    default: true
  },
  ...useAriaProps(["ariaLabel"])
});
const radioGroupEmits = radioEmits;
const __default__ = defineComponent({
  name: "ElRadioGroup"
});
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  ...__default__,
  props: radioGroupProps,
  emits: radioGroupEmits,
  setup(__props, { emit }) {
    const props = __props;
    const ns = useNamespace("radio");
    const radioId = useId();
    const radioGroupRef = ref();
    const { formItem } = useFormItem();
    const { inputId: groupId, isLabeledByFormItem } = useFormItemInputId(props, {
      formItemContext: formItem
    });
    const changeEvent = (value) => {
      emit(UPDATE_MODEL_EVENT, value);
      nextTick(() => emit(CHANGE_EVENT, value));
    };
    const name = computed(() => {
      return props.name || radioId.value;
    });
    provide(radioGroupKey, reactive({
      ...toRefs(props),
      changeEvent,
      name
    }));
    watch(() => props.modelValue, () => {
      if (props.validateEvent) {
        formItem == null ? void 0 : formItem.validate("change").catch((err) => debugWarn());
      }
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        id: unref(groupId),
        ref_key: "radioGroupRef",
        ref: radioGroupRef,
        class: normalizeClass(unref(ns).b("group")),
        role: "radiogroup",
        "aria-label": !unref(isLabeledByFormItem) ? _ctx.ariaLabel || "radio-group" : void 0,
        "aria-labelledby": unref(isLabeledByFormItem) ? unref(formItem).labelId : void 0
      }, [
        renderSlot(_ctx.$slots, "default")
      ], 10, ["id", "aria-label", "aria-labelledby"]);
    };
  }
});
var RadioGroup = /* @__PURE__ */ _export_sfc$1(_sfc_main$1, [["__file", "radio-group.vue"]]);
const ElRadio = withInstall(Radio, {
  RadioButton,
  RadioGroup
});
const ElRadioGroup = withNoopInstall(RadioGroup);
withNoopInstall(RadioButton);
const ewm = "" + buildAssetsURL("wxTips.D_Y4mqwz.png");
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "wxCode",
  __ssrInlineRender: true,
  props: {
    link: {
      type: String,
      default: ""
    }
  },
  setup(__props) {
    const props = __props;
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_button = ElButton;
      const _component_my_svg = resolveComponent("my-svg");
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "admin" }, _attrs))} data-v-b2fb9a52><div class="textbox" data-v-b2fb9a52><div class="rpay" data-v-b2fb9a52><div class="pl" data-v-b2fb9a52>`);
      _push(ssrRenderComponent(unref(Vue3NextQrcode), {
        text: props.link
      }, null, _parent));
      _push(ssrRenderComponent(_component_el_button, {
        type: "success",
        class: "plbottom"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`\u8BF7\u6253\u5F00\u624B\u673A\u5FAE\u4FE1\uFF0C\u626B\u4E00\u626B\u5B8C\u6210\u652F\u4ED8`);
          } else {
            return [
              createTextVNode("\u8BF7\u6253\u5F00\u624B\u673A\u5FAE\u4FE1\uFF0C\u626B\u4E00\u626B\u5B8C\u6210\u652F\u4ED8")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><img class="pr"${ssrRenderAttr("src", unref(ewm))} alt="" data-v-b2fb9a52></div><div class="h1" data-v-b2fb9a52><span data-v-b2fb9a52>`);
      _push(ssrRenderComponent(_component_my_svg, { name: "notice" }, null, _parent));
      _push(`</span> \u62B5\u5236\u4E00\u5207\u6D17\u94B1\u3001\u8BC8\u9A97\u3001\u5957\u73B0\u7B49\u975E\u6CD5\u884C\u4E3A\uFF01\u5426\u5219\u5C06\u8FFD\u7A76\u76F8\u5E94\u6CD5\u5F8B\u8D23\u4EFB\uFF01 </div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("store/modules/order-detail/modules/wxCode.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const wxCode = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-b2fb9a52"]]);
const Environment = {
  OA: "OA",
  // 微信公众号
  PC: "PC",
  // 电脑端
  H5: "H5",
  // 手机浏览器
  MP: "MP",
  // 小程序
  APP: "APP"
  // APP
};
function useEnvironment(appIdentifier = "MyApp") {
  const env = ref(Environment.PC);
  const isIOS = ref(false);
  const checkEnvironment = () => {
    {
      console.log("Window \u672A\u5B9A\u4E49\uFF0C\u9ED8\u8BA4\u8FD4\u56DE PC");
      return Environment.PC;
    }
  };
  const checkIOS = () => {
    {
      console.log("Window \u672A\u5B9A\u4E49\uFF0C\u9ED8\u8BA4\u975E iOS");
      return false;
    }
  };
  env.value = checkEnvironment();
  isIOS.value = checkIOS();
  console.log("\u521D\u59CB\u5316 - env:", env.value);
  console.log("\u521D\u59CB\u5316 - isIOS:", isIOS.value);
  const isPC = computed(() => env.value === Environment.PC);
  const isMobile = computed(() => env.value === Environment.H5);
  const isWeChatOfficial = computed(() => env.value === Environment.OA);
  const isMiniProgramEnv = computed(() => env.value === Environment.MP);
  const isApp = computed(() => env.value === Environment.APP);
  const isIOSComputed = computed(() => isIOS.value);
  return {
    env,
    // 当前环境
    isPC,
    // 是否为 PC
    isMobile,
    // 是否为移动浏览器
    isWeChatOfficial,
    // 是否为微信公众号
    isMiniProgram: isMiniProgramEnv,
    // 是否为小程序
    isApp,
    // 是否为 APP
    isIOS: isIOSComputed,
    // 是否为 iOS
    Environment
    // 环境枚举
  };
}
function useFormPage() {
  const pageUrl = ref(null);
  const generateFormPageUrl = (formHtml) => {
    if (pageUrl.value) {
      URL.revokeObjectURL(pageUrl.value);
    }
    const fullHtml = `
      <!DOCTYPE html>
      <html lang="zh">
      <head>
        <meta charset="UTF-8">
        <title>\u52A8\u6001\u8868\u5355</title>
      </head>
      <body>
        ${formHtml}
      </body>
      </html>
    `;
    const blob = new Blob([fullHtml], { type: "text/html" });
    pageUrl.value = URL.createObjectURL(blob);
    return pageUrl.value;
  };
  return { generateFormPageUrl };
}
const isAppleDevice = /iPhone|iPad|Macintosh/.test((void 0).userAgent);
function useExternalWindow() {
  const isWindowOpened = ref(false);
  const openExternalWindow = async (htmlContent, title = "\u65B0\u7A97\u53E3", url) => {
    let externalWindow = null;
    if (isAppleDevice) {
      externalWindow = (void 0).open("", "_blank");
      if (!externalWindow) {
        console.error("\u65E0\u6CD5\u6253\u5F00\u65B0\u7A97\u53E3\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u662F\u5426\u963B\u6B62\u5F39\u51FA\u7A97\u53E3\u3002");
        isWindowOpened.value = false;
        return;
      }
      isWindowOpened.value = true;
      try {
        if (url) {
          externalWindow.location.href = url;
        } else {
          externalWindow.document.open();
          externalWindow.document.write(`
            <html>
              <head><title>${title}</title></head>
              <body>${htmlContent}</body>
            </html>
          `);
          externalWindow.document.close();
        }
      } catch (error) {
        console.error("\u66F4\u65B0\u7A97\u53E3\u5185\u5BB9\u65F6\u51FA\u9519:", error);
        externalWindow.close();
        isWindowOpened.value = false;
      }
    } else {
      externalWindow = (void 0).open("", "_blank");
      if (externalWindow) {
        isWindowOpened.value = true;
        if (url) {
          externalWindow.location.href = url;
        } else {
          externalWindow.document.open();
          externalWindow.document.write(`
            <html>
              <head><title>${title}</title></head>
              <body>${htmlContent}</body>
            </html>
          `);
          externalWindow.document.close();
        }
      } else {
        console.error("\u65E0\u6CD5\u6253\u5F00\u65B0\u7A97\u53E3\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u662F\u5426\u963B\u6B62\u5F39\u51FA\u7A97\u53E3\u3002");
        isWindowOpened.value = false;
      }
    }
  };
  return {
    openExternalWindow,
    isWindowOpened: isWindowOpened.value
  };
}

export { ElRadioGroup as E, useFormPage as a, useExternalWindow as b, ElRadio as c, useEnvironment as u, wxCode as w };
//# sourceMappingURL=useWindow-DR6X_ss4.mjs.map
