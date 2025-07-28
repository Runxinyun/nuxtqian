import { q as buildProps, s as iconPropType, B as definePropType, S as useAriaProps, aL as useFormItem, a4 as useFormSize, i as useNamespace, aM as useFormItemInputId, aW as useFormDisabled, V as addUnit, W as debugWarn, E as ElIcon, bu as loading_default, I as withInstall, K as _export_sfc, ag as componentSizes, aF as isBoolean, y as isString_1, U as isNumber, bP as isPromise_1, t as throwError, k as _export_sfc$1, b as useI18n, c as useRouter, bl as useRoute, _ as __nuxt_component_1, N as ElButton, O as ElDivider } from './server.mjs';
import { defineComponent, computed, ref, watch, openBlock, createElementBlock, normalizeClass, unref, withModifiers, createElementVNode, withKeys, createBlock, withCtx, resolveDynamicComponent, createCommentVNode, toDisplayString, normalizeStyle, createVNode, renderSlot, useSSRContext, nextTick, getCurrentInstance, mergeProps } from 'vue';
import { U as UPDATE_MODEL_EVENT, C as CHANGE_EVENT, I as INPUT_EVENT } from './event-BZTOGHfp.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderClass, ssrRenderList } from 'vue/server-renderer';
import { u as useClipboard } from './index-Bp0dWy3m.mjs';
import { s as serverStore } from './index-BGdp-V7C.mjs';
import { a as useDateFormat } from './index-BX8I2q4p.mjs';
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
import './resetPws-BP8oft9V.mjs';
import './el-alert-tuGJPufR.mjs';
import './el-form-item-BL7sXyDO.mjs';
import './castArray-Dfo_ADyP.mjs';
import './_baseClone-CkAo-7x7.mjs';
import './_Uint8Array-C7FRi0l3.mjs';
import './_initCloneObject-VMQKJv05.mjs';
import './el-input-P0VW8b29.mjs';
import './typescript-D6L75muK.mjs';
import './index-DCTrhFOz.mjs';
import './index-BiEK2N6p.mjs';
import './generatePassword-BUC7CnQp.mjs';
import './reinstall-server-D75DG_2m.mjs';
import './el-select-F_8TRCGe.mjs';
import './index-DkhcRogv.mjs';
import './index-D9ANNrrG.mjs';
import './strings-DNtGygIW.mjs';
import './isEqual-Chh7Ecs0.mjs';
import './debounce-B3ndU3Ve.mjs';
import './_baseIteratee-CYvBussD.mjs';
import './index-BznHALL9.mjs';
import './el-card-81zYSk7P.mjs';
import './el-skeleton-item-BR-sps0Z.mjs';
import './el-input-number-CrYp_QVz.mjs';
import './transferDialog-Dp1Ql8r9.mjs';
import './usePush-D6aSaMm8.mjs';
import './useSM2Encrypt-Q0Lfle1K.mjs';
import 'sm-crypto';

const isValidComponentSize = (val) => ["", ...componentSizes].includes(val);
const switchProps = buildProps({
  modelValue: {
    type: [Boolean, String, Number],
    default: false
  },
  disabled: Boolean,
  loading: Boolean,
  size: {
    type: String,
    validator: isValidComponentSize
  },
  width: {
    type: [String, Number],
    default: ""
  },
  inlinePrompt: Boolean,
  inactiveActionIcon: {
    type: iconPropType
  },
  activeActionIcon: {
    type: iconPropType
  },
  activeIcon: {
    type: iconPropType
  },
  inactiveIcon: {
    type: iconPropType
  },
  activeText: {
    type: String,
    default: ""
  },
  inactiveText: {
    type: String,
    default: ""
  },
  activeValue: {
    type: [Boolean, String, Number],
    default: true
  },
  inactiveValue: {
    type: [Boolean, String, Number],
    default: false
  },
  name: {
    type: String,
    default: ""
  },
  validateEvent: {
    type: Boolean,
    default: true
  },
  beforeChange: {
    type: definePropType(Function)
  },
  id: String,
  tabindex: {
    type: [String, Number]
  },
  ...useAriaProps(["ariaLabel"])
});
const switchEmits = {
  [UPDATE_MODEL_EVENT]: (val) => isBoolean(val) || isString_1(val) || isNumber(val),
  [CHANGE_EVENT]: (val) => isBoolean(val) || isString_1(val) || isNumber(val),
  [INPUT_EVENT]: (val) => isBoolean(val) || isString_1(val) || isNumber(val)
};
const COMPONENT_NAME = "ElSwitch";
const __default__ = defineComponent({
  name: COMPONENT_NAME
});
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  ...__default__,
  props: switchProps,
  emits: switchEmits,
  setup(__props, { expose, emit }) {
    const props = __props;
    const { formItem } = useFormItem();
    const switchSize = useFormSize();
    const ns = useNamespace("switch");
    const { inputId } = useFormItemInputId(props, {
      formItemContext: formItem
    });
    const switchDisabled = useFormDisabled(computed(() => props.loading));
    const isControlled = ref(props.modelValue !== false);
    const input = ref();
    const core = ref();
    const switchKls = computed(() => [
      ns.b(),
      ns.m(switchSize.value),
      ns.is("disabled", switchDisabled.value),
      ns.is("checked", checked.value)
    ]);
    const labelLeftKls = computed(() => [
      ns.e("label"),
      ns.em("label", "left"),
      ns.is("active", !checked.value)
    ]);
    const labelRightKls = computed(() => [
      ns.e("label"),
      ns.em("label", "right"),
      ns.is("active", checked.value)
    ]);
    const coreStyle = computed(() => ({
      width: addUnit(props.width)
    }));
    watch(() => props.modelValue, () => {
      isControlled.value = true;
    });
    const actualValue = computed(() => {
      return isControlled.value ? props.modelValue : false;
    });
    const checked = computed(() => actualValue.value === props.activeValue);
    if (![props.activeValue, props.inactiveValue].includes(actualValue.value)) {
      emit(UPDATE_MODEL_EVENT, props.inactiveValue);
      emit(CHANGE_EVENT, props.inactiveValue);
      emit(INPUT_EVENT, props.inactiveValue);
    }
    watch(checked, (val) => {
      var _a;
      input.value.checked = val;
      if (props.validateEvent) {
        (_a = formItem == null ? void 0 : formItem.validate) == null ? void 0 : _a.call(formItem, "change").catch((err) => debugWarn());
      }
    });
    const handleChange = () => {
      const val = checked.value ? props.inactiveValue : props.activeValue;
      emit(UPDATE_MODEL_EVENT, val);
      emit(CHANGE_EVENT, val);
      emit(INPUT_EVENT, val);
      nextTick(() => {
        input.value.checked = checked.value;
      });
    };
    const switchValue = () => {
      if (switchDisabled.value)
        return;
      const { beforeChange } = props;
      if (!beforeChange) {
        handleChange();
        return;
      }
      const shouldChange = beforeChange();
      const isPromiseOrBool = [
        isPromise_1(shouldChange),
        isBoolean(shouldChange)
      ].includes(true);
      if (!isPromiseOrBool) {
        throwError(COMPONENT_NAME, "beforeChange must return type `Promise<boolean>` or `boolean`");
      }
      if (isPromise_1(shouldChange)) {
        shouldChange.then((result) => {
          if (result) {
            handleChange();
          }
        }).catch((e) => {
        });
      } else if (shouldChange) {
        handleChange();
      }
    };
    const focus = () => {
      var _a, _b;
      (_b = (_a = input.value) == null ? void 0 : _a.focus) == null ? void 0 : _b.call(_a);
    };
    expose({
      focus,
      checked
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(unref(switchKls)),
        onClick: withModifiers(switchValue, ["prevent"])
      }, [
        createElementVNode("input", {
          id: unref(inputId),
          ref_key: "input",
          ref: input,
          class: normalizeClass(unref(ns).e("input")),
          type: "checkbox",
          role: "switch",
          "aria-checked": unref(checked),
          "aria-disabled": unref(switchDisabled),
          "aria-label": _ctx.ariaLabel,
          name: _ctx.name,
          "true-value": _ctx.activeValue,
          "false-value": _ctx.inactiveValue,
          disabled: unref(switchDisabled),
          tabindex: _ctx.tabindex,
          onChange: handleChange,
          onKeydown: withKeys(switchValue, ["enter"])
        }, null, 42, ["id", "aria-checked", "aria-disabled", "aria-label", "name", "true-value", "false-value", "disabled", "tabindex", "onKeydown"]),
        !_ctx.inlinePrompt && (_ctx.inactiveIcon || _ctx.inactiveText) ? (openBlock(), createElementBlock("span", {
          key: 0,
          class: normalizeClass(unref(labelLeftKls))
        }, [
          _ctx.inactiveIcon ? (openBlock(), createBlock(unref(ElIcon), { key: 0 }, {
            default: withCtx(() => [
              (openBlock(), createBlock(resolveDynamicComponent(_ctx.inactiveIcon)))
            ]),
            _: 1
          })) : createCommentVNode("v-if", true),
          !_ctx.inactiveIcon && _ctx.inactiveText ? (openBlock(), createElementBlock("span", {
            key: 1,
            "aria-hidden": unref(checked)
          }, toDisplayString(_ctx.inactiveText), 9, ["aria-hidden"])) : createCommentVNode("v-if", true)
        ], 2)) : createCommentVNode("v-if", true),
        createElementVNode("span", {
          ref_key: "core",
          ref: core,
          class: normalizeClass(unref(ns).e("core")),
          style: normalizeStyle(unref(coreStyle))
        }, [
          _ctx.inlinePrompt ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: normalizeClass(unref(ns).e("inner"))
          }, [
            _ctx.activeIcon || _ctx.inactiveIcon ? (openBlock(), createBlock(unref(ElIcon), {
              key: 0,
              class: normalizeClass(unref(ns).is("icon"))
            }, {
              default: withCtx(() => [
                (openBlock(), createBlock(resolveDynamicComponent(unref(checked) ? _ctx.activeIcon : _ctx.inactiveIcon)))
              ]),
              _: 1
            }, 8, ["class"])) : _ctx.activeText || _ctx.inactiveText ? (openBlock(), createElementBlock("span", {
              key: 1,
              class: normalizeClass(unref(ns).is("text")),
              "aria-hidden": !unref(checked)
            }, toDisplayString(unref(checked) ? _ctx.activeText : _ctx.inactiveText), 11, ["aria-hidden"])) : createCommentVNode("v-if", true)
          ], 2)) : createCommentVNode("v-if", true),
          createElementVNode("div", {
            class: normalizeClass(unref(ns).e("action"))
          }, [
            _ctx.loading ? (openBlock(), createBlock(unref(ElIcon), {
              key: 0,
              class: normalizeClass(unref(ns).is("loading"))
            }, {
              default: withCtx(() => [
                createVNode(unref(loading_default))
              ]),
              _: 1
            }, 8, ["class"])) : unref(checked) ? renderSlot(_ctx.$slots, "active-action", { key: 1 }, () => [
              _ctx.activeActionIcon ? (openBlock(), createBlock(unref(ElIcon), { key: 0 }, {
                default: withCtx(() => [
                  (openBlock(), createBlock(resolveDynamicComponent(_ctx.activeActionIcon)))
                ]),
                _: 1
              })) : createCommentVNode("v-if", true)
            ]) : !unref(checked) ? renderSlot(_ctx.$slots, "inactive-action", { key: 2 }, () => [
              _ctx.inactiveActionIcon ? (openBlock(), createBlock(unref(ElIcon), { key: 0 }, {
                default: withCtx(() => [
                  (openBlock(), createBlock(resolveDynamicComponent(_ctx.inactiveActionIcon)))
                ]),
                _: 1
              })) : createCommentVNode("v-if", true)
            ]) : createCommentVNode("v-if", true)
          ], 2)
        ], 6),
        !_ctx.inlinePrompt && (_ctx.activeIcon || _ctx.activeText) ? (openBlock(), createElementBlock("span", {
          key: 1,
          class: normalizeClass(unref(labelRightKls))
        }, [
          _ctx.activeIcon ? (openBlock(), createBlock(unref(ElIcon), { key: 0 }, {
            default: withCtx(() => [
              (openBlock(), createBlock(resolveDynamicComponent(_ctx.activeIcon)))
            ]),
            _: 1
          })) : createCommentVNode("v-if", true),
          !_ctx.activeIcon && _ctx.activeText ? (openBlock(), createElementBlock("span", {
            key: 1,
            "aria-hidden": !unref(checked)
          }, toDisplayString(_ctx.activeText), 9, ["aria-hidden"])) : createCommentVNode("v-if", true)
        ], 2)) : createCommentVNode("v-if", true)
      ], 10, ["onClick"]);
    };
  }
});
var Switch = /* @__PURE__ */ _export_sfc$1(_sfc_main$1, [["__file", "switch.vue"]]);
const ElSwitch = withInstall(Switch);
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "m1",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    const { appContext } = getCurrentInstance();
    const server = serverStore();
    useRouter();
    const route = useRoute();
    server.getServerDetail(route.query.id);
    const serverStatusData = computed(() => {
      if (server.serverDetail) {
        if (server.serverDetail.serverStatus === "CREATING") {
          return {
            label: "\u521B\u5EFA\u4E2D",
            icon: "mdi:progress-wrench",
            color: "#FFA500"
          };
        } else if (server.serverDetail.serverStatus === "RUNNING") {
          return {
            label: "\u8FD0\u884C\u4E2D",
            icon: "mdi:play-circle",
            color: "text-green-600"
          };
        } else if (server.serverDetail.serverStatus === "STOP") {
          return {
            label: "\u5DF2\u5173\u673A",
            icon: "mdi:progress-close",
            color: "#FF6347"
          };
        } else if (server.serverDetail.serverStatus === "LOCKED") {
          return {
            label: "\u9501\u5B9A",
            icon: "mdi:lock",
            color: "#808080"
          };
        } else if (server.serverDetail.serverStatus === "REINSTALLING") {
          return {
            label: "\u7CFB\u7EDF\u91CD\u88C5\u4E2D",
            icon: "mdi:desktop-classic",
            color: "#FFD700"
          };
        } else if (server.serverDetail.serverStatus === "REBUILDING") {
          return {
            label: "\u91CD\u5EFA\u4E2D",
            icon: "tabler-refresh-dot",
            color: "#007bff"
          };
        } else if (server.serverDetail.serverStatus === "DELETING") {
          return {
            label: "\u5220\u9664\u4E2D",
            icon: "tabler-refresh-dot",
            color: "#dc3545"
          };
        } else if (server.serverDetail.serverStatus === "UPGRADE") {
          return {
            label: "\u5347\u7EA7\u4E2D",
            icon: "mdi-progress-wrench",
            color: "#ffc107"
          };
        } else {
          return {
            label: "\u5F02\u5E38",
            icon: "mdi:alert-circle",
            color: "#FF0000"
          };
        }
      } else {
        return {
          label: "\u5F02\u5E38",
          icon: "mdi:alert-circle",
          color: "#FF0000"
        };
      }
    });
    const actions = ref([
      { label: "\u5F00\u673A", icon: "mdi:power", type: "success" },
      { label: "\u5173\u673A", icon: "mdi:power-off", type: "danger" },
      { label: "\u91CD\u542F", icon: "mdi:restart", type: "primary" },
      { label: "\u65AD\u5F00\u7535\u6E90", icon: "mdi:power-plug-off", type: "danger" },
      { label: "\u91CD\u8BBE\u5BC6\u7801", icon: "mdi:lock-reset", type: "warning" },
      { label: "VNC\u8FDE\u63A5", icon: "mdi:monitor", type: "info" },
      { label: "\u91CD\u88C5\u7CFB\u7EDF", icon: "mdi:reload", type: "warning" },
      { label: "\u540C\u6B65", icon: "mdi:sync", type: "primary" },
      { label: "\u7EED\u8D39", icon: "mdi:currency-usd", type: "success" },
      { label: "\u5347\u7EA7", icon: "mdi:arrow-up-bold", type: "primary" },
      { label: "Plus\u8FC7\u6237", icon: "mdi-transfer", type: "primary" }
    ]);
    const stateRules = {
      \u6B63\u5E38: {
        \u7CFB\u7EDF\u91CD\u88C5\u4E2D: ["\u540C\u6B65"],
        \u91CD\u5EFA\u4E2D: ["\u540C\u6B65"],
        \u521B\u5EFA\u4E2D: ["\u540C\u6B65"],
        \u5DF2\u5173\u673A: ["\u5F00\u673A", "\u91CD\u88C5\u7CFB\u7EDF", "\u91CD\u8BBE\u5BC6\u7801", "\u540C\u6B65", "\u7EED\u8D39", "\u5347\u7EA7"],
        \u5347\u7EA7\u4E2D: ["\u540C\u6B65"],
        \u9501\u5B9A: ["\u540C\u6B65"],
        \u8FD0\u884C\u4E2D: ["\u5F00\u673A", "\u5173\u673A", "\u91CD\u8BBE\u5BC6\u7801", "\u91CD\u542F", "VNC\u8FDE\u63A5", "\u91CD\u88C5\u7CFB\u7EDF", "\u65AD\u5F00\u7535\u6E90", "\u540C\u6B65", "\u7EED\u8D39", "\u5347\u7EA7", "Plus\u8FC7\u6237"]
      },
      \u8FC7\u671F: {
        \u5DF2\u5173\u673A: ["\u7EED\u8D39", "\u540C\u6B65"]
      }
    };
    function computeButtonStatus(businessStatus, runStatus) {
      var _a;
      console.log(businessStatus, runStatus);
      const enabledButtons = ((_a = stateRules[businessStatus]) == null ? void 0 : _a[runStatus]) || [];
      console.log(enabledButtons);
      return actions.value.map((btn) => ({
        ...btn,
        disabled: !enabledButtons.includes(btn.label)
        // 不在启用列表则禁用
      }));
    }
    const buttonStatuses = computed(() => {
      var _a;
      let str = "";
      if (server.serverDetail) {
        if (((_a = server.serverDetail) == null ? void 0 : _a.businessStatus) === 1) {
          str = "\u6B63\u5E38";
        } else if (server.serverDetail.businessStatus === -1) {
          str = "\u8FC7\u671F";
        } else if (server.serverDetail.businessStatus === -2) {
          str = "\u5220\u9664";
        }
        return computeButtonStatus(str, serverStatusData.value.label);
      }
    });
    const basicInfo = computed(() => {
      var _a, _b, _c, _d, _e;
      if (server.serverDetail) {
        return [
          {
            label: t("server_main.hostname"),
            value: ((_a = server.serverDetail) == null ? void 0 : _a.hostName) || "\u6682\u65E0\u6570\u636E",
            icon: "mdi:desktop-classic"
          },
          { label: t("server_main.region"), value: ((_b = server.serverDetail) == null ? void 0 : _b.areaName) || "\u6682\u65E0\u6570\u636E", icon: "mdi:map-marker" },
          { label: t("server_main.network_line"), value: ((_c = server.serverDetail) == null ? void 0 : _c.lineName) || "\u6682\u65E0\u6570\u636E", icon: "mdi:network" },
          {
            label: t("server_main.operating_system"),
            value: ((_d = server.serverDetail) == null ? void 0 : _d.osName) || "\u6682\u65E0\u6570\u636E",
            icon: "mdi:windows"
          },
          {
            label: t("server_main.host_status"),
            value: (() => {
              var _a2, _b2;
              if (!((_a2 = server.serverDetail) == null ? void 0 : _a2.serverStatus))
                return "\u6682\u65E0\u6570\u636E";
              switch ((_b2 = server.serverDetail) == null ? void 0 : _b2.serverStatus) {
                case "CREATING":
                  return t("server_main.creating");
                case "RUNNING":
                  return t("server_main.running");
                case "STOP":
                  return t("server_main.stopped");
                case "LOCKED":
                  return t("server_main.locked");
                case "REINSTALLING":
                  return t("server_main.reinstalling");
                case "REBUILDING":
                  return t("server_main.rebuilding");
                case "DELETING":
                  return t("server_main.deleting");
                case "UPGRADE":
                  return t("server_main.upgrading");
                default:
                  return t("server_main.abnormal");
              }
            })(),
            icon: (() => {
              var _a2, _b2;
              if (!((_a2 = server.serverDetail) == null ? void 0 : _a2.serverStatus))
                return "mdi:shield-check";
              switch ((_b2 = server.serverDetail) == null ? void 0 : _b2.serverStatus) {
                case "CREATING":
                  return "mdi:progress-wrench";
                case "RUNNING":
                  return "mdi:server";
                case "STOP":
                  return "mdi:progress-close";
                case "LOCKED":
                  return "mdi:lock";
                case "REINSTALLING":
                  return "mdi:desktop-classic";
                case "REBUILDING":
                  return "tabler-refresh-dot";
                case "DELETING":
                  return "tabler-refresh-dot";
                case "UPGRADE":
                  return "mdi:progress-wrench";
                default:
                  return "mdi:alert-circle";
              }
            })()
          },
          {
            label: t("server_main.system_password"),
            value: ((_e = server.serverDetail) == null ? void 0 : _e.osPassword) || "\u6682\u65E0\u6570\u636E",
            icon: "mdi:lock"
          }
        ];
      }
      return [];
    });
    const configInfo = computed(() => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o;
      if (server.serverDetail) {
        return [
          {
            label: t("server_main.core_count"),
            value: ((_a = server.serverDetail) == null ? void 0 : _a.cpu) ? `${(_b = server.serverDetail) == null ? void 0 : _b.cpu}\u6838` : "\u6682\u65E0\u6570\u636E",
            icon: "mdi:cpu-64-bit"
          },
          {
            label: t("server_main.actual_memory"),
            value: ((_c = server.serverDetail) == null ? void 0 : _c.ram) ? `${(_d = server.serverDetail) == null ? void 0 : _d.ram}G` : "\u6682\u65E0\u6570\u636E",
            icon: "mdi:memory"
          },
          {
            label: t("server_main.actual_bandwidth"),
            value: ((_e = server.serverDetail) == null ? void 0 : _e.bandwidth) ? `${(_f = server.serverDetail) == null ? void 0 : _f.bandwidth}M` : "\u6682\u65E0\u6570\u636E",
            icon: "mdi:speedometer"
          },
          {
            label: t("server_main.data_disk"),
            value: ((_g = server.serverDetail) == null ? void 0 : _g.hardDisks) ? `${(_h = server.serverDetail) == null ? void 0 : _h.hardDisks}GB` : "\u6682\u65E0\u6570\u636E",
            icon: "mdi:harddisk"
          },
          {
            label: t("server_main.defense_peak"),
            value: `${(_i = server.serverDetail) == null ? void 0 : _i.defense}GB`,
            icon: "mdi:shield"
          },
          ...route.query.shareIp === "1" ? [
            {
              label: t("server_main.remote_address"),
              value: ((_j = server.serverDetail) == null ? void 0 : _j.masterIp) || "\u6682\u65E0\u6570\u636E",
              icon: "mdi:ip"
            }
          ] : [{ label: "\u8FDC\u7A0B\u5730\u5740", value: ((_k = server.serverDetail) == null ? void 0 : _k.publicIp) || "\u6682\u65E0\u6570\u636E", icon: "mdi:ip" }],
          { label: t("server_main.remote_port"), value: ((_l = server.serverDetail) == null ? void 0 : _l.port) || "\u6682\u65E0\u6570\u636E", icon: "mdi:door" },
          {
            label: t("server_main.remote_username"),
            value: ((_m = server.serverDetail) == null ? void 0 : _m.osUserName) || "\u6682\u65E0\u6570\u636E",
            icon: "mdi:account"
          },
          {
            label: t("server_main.remote_password"),
            value: ((_n = server.serverDetail) == null ? void 0 : _n.osPassword) || "\u6682\u65E0\u6570\u636E",
            icon: "mdi:key"
          },
          {
            label: t("server_main.sync_physical_machine_time"),
            value: ((_o = server.serverDetail) == null ? void 0 : _o.syncTimeFlag) === 1 ? "\u662F" : "\u5426",
            icon: "mdi:clock"
          }
        ];
      }
      return [];
    });
    const otherInfo = computed(() => {
      var _a, _b, _c, _d, _e, _f, _g;
      if (server.serverDetail) {
        return [
          {
            label: t("server_main.activation_date"),
            value: ((_a = server.serverDetail) == null ? void 0 : _a.buyTime) ? useDateFormat((_b = server.serverDetail) == null ? void 0 : _b.buyTime, "YYYY-MM-DD HH:mm:ss").value : "\u6682\u65E0\u6570\u636E",
            icon: "mdi:calendar-start"
          },
          {
            label: t("server_main.expiration_date"),
            value: ((_c = server.serverDetail) == null ? void 0 : _c.endTime) ? useDateFormat((_d = server.serverDetail) == null ? void 0 : _d.endTime, "YYYY-MM-DD HH:mm:ss").value : "\u6682\u65E0\u6570\u636E",
            icon: "mdi:calendar-end"
          },
          {
            label: t("server_main.member_id"),
            value: ((_e = server.serverDetail) == null ? void 0 : _e.memberNo) || "\u6682\u65E0\u6570\u636E",
            icon: "mdi:account-box"
          },
          {
            label: t("server_main.renewal_price"),
            value: ((_f = server.serverDetail) == null ? void 0 : _f.renewPrice) ? `${(_g = server.serverDetail) == null ? void 0 : _g.renewPrice.toFixed(2)}\u5143` : "\u6682\u65E0\u6570\u636E",
            icon: "mdi:cash"
          }
        ];
      }
      return [];
    });
    useClipboard();
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d;
      const _component_Icon = __nuxt_component_1;
      const _component_el_button = ElButton;
      const _component_el_divider = ElDivider;
      const _component_el_switch = ElSwitch;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "server-overview bg-white p-6 rounded-lg shadow-lg" }, _attrs))} data-v-3c761b5d><div class="mb-6" data-v-3c761b5d><div class="flex items-center space-x-4" data-v-3c761b5d>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: (_a = serverStatusData.value) == null ? void 0 : _a.icon,
        class: ["text-4xl", (_b = serverStatusData.value) == null ? void 0 : _b.color]
      }, null, _parent));
      _push(`<div data-v-3c761b5d><span class="text-lg font-medium text-gray-600" data-v-3c761b5d>${ssrInterpolate(_ctx.$t("server_main.status"))}: <span class="${ssrRenderClass((_c = serverStatusData.value) == null ? void 0 : _c.color)}" data-v-3c761b5d>${ssrInterpolate((_d = serverStatusData.value) == null ? void 0 : _d.label)}</span></span></div></div></div><div class="mb-6" data-v-3c761b5d><div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4" data-v-3c761b5d><!--[-->`);
      ssrRenderList(buttonStatuses.value, (action, index) => {
        _push(ssrRenderComponent(_component_el_button, {
          key: index,
          type: action.type,
          size: "small",
          disabled: action.disabled,
          round: "",
          class: ["action-btn", {
            "power-btn": ["\u5F00\u673A", "\u5173\u673A", "\u91CD\u542F", "\u65AD\u5F00\u7535\u6E90"].includes(action.label),
            "manage-btn": ["\u91CD\u8BBE\u5BC6\u7801", "VNC\u8FDE\u63A5", "\u91CD\u88C5\u7CFB\u7EDF", "\u540C\u6B65"].includes(action.label),
            "billing-btn": ["\u7EED\u8D39", "\u5347\u7EA7"].includes(action.label)
          }],
          onClick: ($event) => unref(server).btnClick(action.label, unref(route).query.id, unref(appContext))
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_Icon, {
                name: action.icon,
                class: "mr-1 text-[22px] transition-transform duration-300"
              }, null, _parent2, _scopeId));
              _push2(`<span class="font-medium text-[15px]" data-v-3c761b5d${_scopeId}>${ssrInterpolate(action.label)}</span>`);
            } else {
              return [
                createVNode(_component_Icon, {
                  name: action.icon,
                  class: "mr-1 text-[22px] transition-transform duration-300"
                }, null, 8, ["name"]),
                createVNode("span", { class: "font-medium text-[15px]" }, toDisplayString(action.label), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></div></div>`);
      _push(ssrRenderComponent(_component_el_divider, null, null, _parent));
      _push(`<div class="grid grid-cols-1 md:grid-cols-3 gap-6" data-v-3c761b5d><div class="info-section" data-v-3c761b5d><h2 class="section-title" data-v-3c761b5d>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "mdi:information-outline",
        class: "mr-2"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("server_main.basic_info"))}</h2><ul class="space-y-2" data-v-3c761b5d><!--[-->`);
      ssrRenderList(basicInfo.value, (item, index) => {
        _push(`<li data-v-3c761b5d>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: item.icon,
          class: "mr-2 text-blue-500"
        }, null, _parent));
        _push(` ${ssrInterpolate(item.label)}: ${ssrInterpolate(item.value)}</li>`);
      });
      _push(`<!--]--></ul></div><div class="info-section" data-v-3c761b5d><h2 class="section-title" data-v-3c761b5d>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "mdi:cog",
        class: "mr-2"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("server_main.config_info"))}</h2><ul class="space-y-2" data-v-3c761b5d><!--[-->`);
      ssrRenderList(configInfo.value, (item, index) => {
        _push(`<li class="flex items-center" data-v-3c761b5d>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: item.icon,
          class: "mr-2 text-green-500"
        }, null, _parent));
        _push(`<span data-v-3c761b5d>${ssrInterpolate(item.label)}: ${ssrInterpolate(item.value)}</span>`);
        if (item.label === "\u8FDC\u7A0B\u5730\u5740" || item.label === "\u8FDC\u7A0B\u5BC6\u7801") {
          _push(`<button class="ml-2 p-1 text-green-500 hover:text-green-700 focus:outline-none" title="\u590D\u5236" data-v-3c761b5d>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "mdi:content-copy",
            class: "w-4 h-4"
          }, null, _parent));
          _push(`</button>`);
        } else {
          _push(`<!---->`);
        }
        if (item.label === "\u662F\u5426\u540C\u6B65\u7269\u7406\u673A\u5668\u65F6\u95F4") {
          _push(ssrRenderComponent(_component_el_switch, {
            modelValue: item.value,
            "onUpdate:modelValue": ($event) => item.value = $event,
            "active-value": "\u662F",
            "inactive-value": "\u5426",
            "active-color": "#13ce66",
            "inactive-color": "#ff4949",
            class: "ml-2"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</li>`);
      });
      _push(`<!--]--></ul></div><div class="info-section" data-v-3c761b5d><h2 class="section-title" data-v-3c761b5d>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "mdi:file-document-outline",
        class: "mr-2"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("server_main.other_info"))}</h2><ul class="space-y-2" data-v-3c761b5d><!--[-->`);
      ssrRenderList(otherInfo.value, (item, index) => {
        _push(`<li data-v-3c761b5d>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: item.icon,
          class: "mr-2 text-purple-500"
        }, null, _parent));
        _push(` ${ssrInterpolate(item.label)}: ${ssrInterpolate(item.value)}</li>`);
      });
      _push(`<!--]--></ul></div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/server-admin-template/template1-modules/server-admin-index-modules/m1.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const m1 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-3c761b5d"]]);

export { m1 as default };
//# sourceMappingURL=m1-9s_Hn1nY.mjs.map
