import { E as ElScrollbar } from './el-scrollbar-BPUhkpTf.mjs';
import { l as useNamespace, P as useZIndex, _ as _export_sfc, N as NOOP_1, J as useId, s as isNumber, a as useRouter, i as useState, f as useI18n, g as useSysBaseConfig, H as throwError, L as isBoolean, Z as defaultNamespace, $ as __nuxt_component_1 } from './server.mjs';
import { defineComponent, createVNode, renderSlot, h, useSlots, computed, ref, openBlock, createBlock, unref, withCtx, Transition, withDirectives, createElementVNode, mergeProps, withModifiers, normalizeClass, createElementBlock, toDisplayString, createCommentVNode, vShow, markRaw, effectScope, shallowRef, watch, nextTick, normalizeStyle, Fragment, resolveDynamicComponent, renderList, useAttrs, toRef, normalizeProps, useSSRContext, getCurrentInstance, isRef } from 'vue';
import { ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderAttr, ssrRenderAttrs } from 'vue/server-renderer';
import { c as ElMenu, d as ElMenuItem, e as ElSubMenu, E as ElDropdown, a as ElDropdownMenu, b as ElDropdownItem } from './el-sub-menu-I0OcKjCb.mjs';
import __nuxt_component_2 from './index-BeET5ddK.mjs';
import { d as ElTeleport, e as ElFocusTrap, i as isUndefined } from './el-popper-D6W-oS5g.mjs';
import { u as useLocaleRouter } from './usePush-HKV2jCMI.mjs';
import { b as useEventListener, c as useTimeoutFn } from './index-DvpH2c-v.mjs';
import { b as buildProps, d as definePropType, a as addUnit, E as ElIcon, O as close_default, w as withInstall, Q as full_screen_default, R as scale_to_original_default, H as arrow_left_default, g as arrow_right_default, T as zoom_out_default, U as zoom_in_default, V as refresh_left_default, W as refresh_right_default, y as fromPairs, X as picture_filled_default, e as withNoopInstall, _ as _export_sfc$1 } from './index-CPOvDPCB.mjs';
import { m as mutable } from './typescript-D6L75muK.mjs';
import { u as useLocale } from './index-Dxxd-xz4.mjs';
import { e as useDeprecated, i as useGlobalConfig, k as keysOf } from './el-button-CA37rQ6x.mjs';
import { t as throttle } from './throttle-BJLhA46v.mjs';
import { u as useAttrs$1, U as UPDATE_MODEL_EVENT } from './index-BSBIeI-3.mjs';
import { E as ElDivider } from './el-divider-GeyWHB5e.mjs';
import { P as PatchFlags } from './vnode-CvS2ro6Y.mjs';
import { i as iconPropType } from './icon-DSUce3XI.mjs';
import { l as loginStore } from './index-FcaZXjVS.mjs';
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
import './aria-DJRDfGoO.mjs';
import './castArray-D42e20gL.mjs';
import './index-DlzCqRZJ.mjs';
import '@iconify/utils/lib/css/icon';
import './constants-Coy9eRa0.mjs';
import './debounce-SelUyGtR.mjs';
import 'sm-crypto';
import './useDevice-B8_3wjUn.mjs';

const useLockscreen = (trigger, options = {}) => {
  if (!isRef(trigger)) {
    throwError("[useLockscreen]", "You need to pass a ref param to this function");
  }
  const ns = options.ns || useNamespace("popup");
  computed(() => ns.bm("parent", "hidden"));
  {
    return;
  }
};
const useSameTarget = (handleClick) => {
  if (!handleClick) {
    return { onClick: NOOP_1, onMousedown: NOOP_1, onMouseup: NOOP_1 };
  }
  let mousedownTarget = false;
  let mouseupTarget = false;
  const onClick = (e) => {
    if (mousedownTarget && mouseupTarget) {
      handleClick(e);
    }
    mousedownTarget = mouseupTarget = false;
  };
  const onMousedown = (e) => {
    mousedownTarget = e.target === e.currentTarget;
  };
  const onMouseup = (e) => {
    mouseupTarget = e.target === e.currentTarget;
  };
  return { onClick, onMousedown, onMouseup };
};
const useThrottleRender = (loading, throttle2 = 0) => {
  if (throttle2 === 0)
    return loading;
  const throttled = ref(false);
  let timeoutHandle = null;
  const dispatchThrottling = () => {
    if (timeoutHandle) {
      clearTimeout(timeoutHandle);
    }
    timeoutHandle = setTimeout(() => {
      throttled.value = loading.value;
    }, throttle2);
  };
  watch(() => loading.value, (val) => {
    if (val) {
      dispatchThrottling();
    } else {
      throttled.value = val;
    }
  });
  return throttled;
};
const overlayProps = buildProps({
  mask: {
    type: Boolean,
    default: true
  },
  customMaskEvent: Boolean,
  overlayClass: {
    type: definePropType([
      String,
      Array,
      Object
    ])
  },
  zIndex: {
    type: definePropType([String, Number])
  }
});
const overlayEmits = {
  click: (evt) => evt instanceof MouseEvent
};
const BLOCK = "overlay";
var Overlay = defineComponent({
  name: "ElOverlay",
  props: overlayProps,
  emits: overlayEmits,
  setup(props, { slots, emit }) {
    const ns = useNamespace(BLOCK);
    const onMaskClick = (e) => {
      emit("click", e);
    };
    const { onClick, onMousedown, onMouseup } = useSameTarget(props.customMaskEvent ? void 0 : onMaskClick);
    return () => {
      return props.mask ? createVNode("div", {
        class: [ns.b(), props.overlayClass],
        style: {
          zIndex: props.zIndex
        },
        onClick,
        onMousedown,
        onMouseup
      }, [renderSlot(slots, "default")], PatchFlags.STYLE | PatchFlags.CLASS | PatchFlags.PROPS, ["onClick", "onMouseup", "onMousedown"]) : h("div", {
        class: props.overlayClass,
        style: {
          zIndex: props.zIndex,
          position: "fixed",
          top: "0px",
          right: "0px",
          bottom: "0px",
          left: "0px"
        }
      }, [renderSlot(slots, "default")]);
    };
  }
});
const ElOverlay = Overlay;
const dialogContentProps = buildProps({
  center: Boolean,
  alignCenter: Boolean,
  closeIcon: {
    type: iconPropType
  },
  draggable: Boolean,
  overflow: Boolean,
  fullscreen: Boolean,
  showClose: {
    type: Boolean,
    default: true
  },
  title: {
    type: String,
    default: ""
  },
  ariaLevel: {
    type: String,
    default: "2"
  }
});
const dialogProps = buildProps({
  ...dialogContentProps,
  appendToBody: Boolean,
  appendTo: {
    type: definePropType([String, Object]),
    default: "body"
  },
  beforeClose: {
    type: definePropType(Function)
  },
  destroyOnClose: Boolean,
  closeOnClickModal: {
    type: Boolean,
    default: true
  },
  closeOnPressEscape: {
    type: Boolean,
    default: true
  },
  lockScroll: {
    type: Boolean,
    default: true
  },
  modal: {
    type: Boolean,
    default: true
  },
  openDelay: {
    type: Number,
    default: 0
  },
  closeDelay: {
    type: Number,
    default: 0
  },
  top: {
    type: String
  },
  modelValue: Boolean,
  modalClass: String,
  width: {
    type: [String, Number]
  },
  zIndex: {
    type: Number
  },
  trapFocus: Boolean,
  headerAriaLevel: {
    type: String,
    default: "2"
  }
});
const dialogEmits = {
  open: () => true,
  opened: () => true,
  close: () => true,
  closed: () => true,
  [UPDATE_MODEL_EVENT]: (value) => isBoolean(value),
  openAutoFocus: () => true,
  closeAutoFocus: () => true
};
const useDialog = (props, targetRef) => {
  var _a;
  const instance = getCurrentInstance();
  const emit = instance.emit;
  const { nextZIndex } = useZIndex();
  let lastPosition = "";
  const titleId = useId();
  const bodyId = useId();
  const visible = ref(false);
  const closed = ref(false);
  const rendered = ref(false);
  const zIndex = ref((_a = props.zIndex) != null ? _a : nextZIndex());
  let openTimer = void 0;
  let closeTimer = void 0;
  const namespace = useGlobalConfig("namespace", defaultNamespace);
  const style = computed(() => {
    const style2 = {};
    const varPrefix = `--${namespace.value}-dialog`;
    if (!props.fullscreen) {
      if (props.top) {
        style2[`${varPrefix}-margin-top`] = props.top;
      }
      if (props.width) {
        style2[`${varPrefix}-width`] = addUnit(props.width);
      }
    }
    return style2;
  });
  const overlayDialogStyle = computed(() => {
    if (props.alignCenter) {
      return { display: "flex" };
    }
    return {};
  });
  function afterEnter() {
    emit("opened");
  }
  function afterLeave() {
    emit("closed");
    emit(UPDATE_MODEL_EVENT, false);
    if (props.destroyOnClose) {
      rendered.value = false;
    }
  }
  function beforeLeave() {
    emit("close");
  }
  function open() {
    closeTimer == null ? void 0 : closeTimer();
    openTimer == null ? void 0 : openTimer();
    if (props.openDelay && props.openDelay > 0) {
      ({ stop: openTimer } = useTimeoutFn(() => doOpen(), props.openDelay));
    }
  }
  function close() {
    openTimer == null ? void 0 : openTimer();
    closeTimer == null ? void 0 : closeTimer();
    if (props.closeDelay && props.closeDelay > 0) {
      ({ stop: closeTimer } = useTimeoutFn(() => doClose(), props.closeDelay));
    } else {
      doClose();
    }
  }
  function handleClose() {
    function hide(shouldCancel) {
      if (shouldCancel)
        return;
      closed.value = true;
      visible.value = false;
    }
    if (props.beforeClose) {
      props.beforeClose(hide);
    } else {
      close();
    }
  }
  function onModalClick() {
    if (props.closeOnClickModal) {
      handleClose();
    }
  }
  function doOpen() {
    return;
  }
  function doClose() {
    visible.value = false;
  }
  function onOpenAutoFocus() {
    emit("openAutoFocus");
  }
  function onCloseAutoFocus() {
    emit("closeAutoFocus");
  }
  function onFocusoutPrevented(event) {
    var _a2;
    if (((_a2 = event.detail) == null ? void 0 : _a2.focusReason) === "pointer") {
      event.preventDefault();
    }
  }
  if (props.lockScroll) {
    useLockscreen(visible);
  }
  function onCloseRequested() {
    if (props.closeOnPressEscape) {
      handleClose();
    }
  }
  watch(() => props.modelValue, (val) => {
    if (val) {
      closed.value = false;
      open();
      rendered.value = true;
      zIndex.value = isUndefined(props.zIndex) ? nextZIndex() : zIndex.value++;
      nextTick(() => {
        emit("open");
        if (targetRef.value) {
          targetRef.value.scrollTop = 0;
        }
      });
    } else {
      if (visible.value) {
        close();
      }
    }
  });
  watch(() => props.fullscreen, (val) => {
    if (!targetRef.value)
      return;
    if (val) {
      lastPosition = targetRef.value.style.transform;
      targetRef.value.style.transform = "";
    } else {
      targetRef.value.style.transform = lastPosition;
    }
  });
  return {
    afterEnter,
    afterLeave,
    beforeLeave,
    handleClose,
    onModalClick,
    close,
    doClose,
    onOpenAutoFocus,
    onCloseAutoFocus,
    onCloseRequested,
    onFocusoutPrevented,
    titleId,
    bodyId,
    closed,
    style,
    overlayDialogStyle,
    rendered,
    visible,
    zIndex
  };
};
const drawerProps = buildProps({
  ...dialogProps,
  direction: {
    type: String,
    default: "rtl",
    values: ["ltr", "rtl", "ttb", "btt"]
  },
  size: {
    type: [String, Number],
    default: "30%"
  },
  withHeader: {
    type: Boolean,
    default: true
  },
  modalFade: {
    type: Boolean,
    default: true
  },
  headerAriaLevel: {
    type: String,
    default: "2"
  }
});
const drawerEmits = dialogEmits;
const __default__$4 = defineComponent({
  name: "ElDrawer",
  inheritAttrs: false
});
const _sfc_main$7 = /* @__PURE__ */ defineComponent({
  ...__default__$4,
  props: drawerProps,
  emits: drawerEmits,
  setup(__props, { expose }) {
    const props = __props;
    const slots = useSlots();
    useDeprecated({
      scope: "el-drawer",
      from: "the title slot",
      replacement: "the header slot",
      version: "3.0.0",
      ref: "https://element-plus.org/en-US/component/drawer.html#slots"
    }, computed(() => !!slots.title));
    const drawerRef = ref();
    const focusStartRef = ref();
    const ns = useNamespace("drawer");
    const { t } = useLocale();
    const {
      afterEnter,
      afterLeave,
      beforeLeave,
      visible,
      rendered,
      titleId,
      bodyId,
      zIndex,
      onModalClick,
      onOpenAutoFocus,
      onCloseAutoFocus,
      onFocusoutPrevented,
      onCloseRequested,
      handleClose
    } = useDialog(props, drawerRef);
    const isHorizontal = computed(() => props.direction === "rtl" || props.direction === "ltr");
    const drawerSize = computed(() => addUnit(props.size));
    expose({
      handleClose,
      afterEnter,
      afterLeave
    });
    return (_ctx, _cache) => {
      return openBlock(), createBlock(unref(ElTeleport), {
        to: _ctx.appendTo,
        disabled: _ctx.appendTo !== "body" ? false : !_ctx.appendToBody
      }, {
        default: withCtx(() => [
          createVNode(Transition, {
            name: unref(ns).b("fade"),
            onAfterEnter: unref(afterEnter),
            onAfterLeave: unref(afterLeave),
            onBeforeLeave: unref(beforeLeave),
            persisted: ""
          }, {
            default: withCtx(() => [
              withDirectives(createVNode(unref(ElOverlay), {
                mask: _ctx.modal,
                "overlay-class": _ctx.modalClass,
                "z-index": unref(zIndex),
                onClick: unref(onModalClick)
              }, {
                default: withCtx(() => [
                  createVNode(unref(ElFocusTrap), {
                    loop: "",
                    trapped: unref(visible),
                    "focus-trap-el": drawerRef.value,
                    "focus-start-el": focusStartRef.value,
                    onFocusAfterTrapped: unref(onOpenAutoFocus),
                    onFocusAfterReleased: unref(onCloseAutoFocus),
                    onFocusoutPrevented: unref(onFocusoutPrevented),
                    onReleaseRequested: unref(onCloseRequested)
                  }, {
                    default: withCtx(() => [
                      createElementVNode("div", mergeProps({
                        ref_key: "drawerRef",
                        ref: drawerRef,
                        "aria-modal": "true",
                        "aria-label": _ctx.title || void 0,
                        "aria-labelledby": !_ctx.title ? unref(titleId) : void 0,
                        "aria-describedby": unref(bodyId)
                      }, _ctx.$attrs, {
                        class: [unref(ns).b(), _ctx.direction, unref(visible) && "open"],
                        style: unref(isHorizontal) ? "width: " + unref(drawerSize) : "height: " + unref(drawerSize),
                        role: "dialog",
                        onClick: withModifiers(() => {
                        }, ["stop"])
                      }), [
                        createElementVNode("span", {
                          ref_key: "focusStartRef",
                          ref: focusStartRef,
                          class: normalizeClass(unref(ns).e("sr-focus")),
                          tabindex: "-1"
                        }, null, 2),
                        _ctx.withHeader ? (openBlock(), createElementBlock("header", {
                          key: 0,
                          class: normalizeClass(unref(ns).e("header"))
                        }, [
                          !_ctx.$slots.title ? renderSlot(_ctx.$slots, "header", {
                            key: 0,
                            close: unref(handleClose),
                            titleId: unref(titleId),
                            titleClass: unref(ns).e("title")
                          }, () => [
                            !_ctx.$slots.title ? (openBlock(), createElementBlock("span", {
                              key: 0,
                              id: unref(titleId),
                              role: "heading",
                              "aria-level": _ctx.headerAriaLevel,
                              class: normalizeClass(unref(ns).e("title"))
                            }, toDisplayString(_ctx.title), 11, ["id", "aria-level"])) : createCommentVNode("v-if", true)
                          ]) : renderSlot(_ctx.$slots, "title", { key: 1 }, () => [
                            createCommentVNode(" DEPRECATED SLOT ")
                          ]),
                          _ctx.showClose ? (openBlock(), createElementBlock("button", {
                            key: 2,
                            "aria-label": unref(t)("el.drawer.close"),
                            class: normalizeClass(unref(ns).e("close-btn")),
                            type: "button",
                            onClick: unref(handleClose)
                          }, [
                            createVNode(unref(ElIcon), {
                              class: normalizeClass(unref(ns).e("close"))
                            }, {
                              default: withCtx(() => [
                                createVNode(unref(close_default))
                              ]),
                              _: 1
                            }, 8, ["class"])
                          ], 10, ["aria-label", "onClick"])) : createCommentVNode("v-if", true)
                        ], 2)) : createCommentVNode("v-if", true),
                        unref(rendered) ? (openBlock(), createElementBlock("div", {
                          key: 1,
                          id: unref(bodyId),
                          class: normalizeClass(unref(ns).e("body"))
                        }, [
                          renderSlot(_ctx.$slots, "default")
                        ], 10, ["id"])) : createCommentVNode("v-if", true),
                        _ctx.$slots.footer ? (openBlock(), createElementBlock("div", {
                          key: 2,
                          class: normalizeClass(unref(ns).e("footer"))
                        }, [
                          renderSlot(_ctx.$slots, "footer")
                        ], 2)) : createCommentVNode("v-if", true)
                      ], 16, ["aria-label", "aria-labelledby", "aria-describedby", "onClick"])
                    ]),
                    _: 3
                  }, 8, ["trapped", "focus-trap-el", "focus-start-el", "onFocusAfterTrapped", "onFocusAfterReleased", "onFocusoutPrevented", "onReleaseRequested"])
                ]),
                _: 3
              }, 8, ["mask", "overlay-class", "z-index", "onClick"]), [
                [vShow, unref(visible)]
              ])
            ]),
            _: 3
          }, 8, ["name", "onAfterEnter", "onAfterLeave", "onBeforeLeave"])
        ]),
        _: 3
      }, 8, ["to", "disabled"]);
    };
  }
});
var Drawer = /* @__PURE__ */ _export_sfc$1(_sfc_main$7, [["__file", "drawer.vue"]]);
const ElDrawer = withInstall(Drawer);
const imageViewerProps = buildProps({
  urlList: {
    type: definePropType(Array),
    default: () => mutable([])
  },
  zIndex: {
    type: Number
  },
  initialIndex: {
    type: Number,
    default: 0
  },
  infinite: {
    type: Boolean,
    default: true
  },
  hideOnClickModal: Boolean,
  teleported: Boolean,
  closeOnPressEscape: {
    type: Boolean,
    default: true
  },
  zoomRate: {
    type: Number,
    default: 1.2
  },
  minScale: {
    type: Number,
    default: 0.2
  },
  maxScale: {
    type: Number,
    default: 7
  },
  crossorigin: {
    type: definePropType(String)
  }
});
const imageViewerEmits = {
  close: () => true,
  switch: (index) => isNumber(index),
  rotate: (deg) => isNumber(deg)
};
const __default__$3 = defineComponent({
  name: "ElImageViewer"
});
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  ...__default__$3,
  props: imageViewerProps,
  emits: imageViewerEmits,
  setup(__props, { expose, emit }) {
    var _a;
    const props = __props;
    const modes = {
      CONTAIN: {
        name: "contain",
        icon: markRaw(full_screen_default)
      },
      ORIGINAL: {
        name: "original",
        icon: markRaw(scale_to_original_default)
      }
    };
    const { t } = useLocale();
    const ns = useNamespace("image-viewer");
    const { nextZIndex } = useZIndex();
    const wrapper = ref();
    const imgRefs = ref([]);
    const scopeEventListener = effectScope();
    const loading = ref(true);
    const activeIndex = ref(props.initialIndex);
    const mode = shallowRef(modes.CONTAIN);
    const transform = ref({
      scale: 1,
      deg: 0,
      offsetX: 0,
      offsetY: 0,
      enableTransition: false
    });
    const zIndex = ref((_a = props.zIndex) != null ? _a : nextZIndex());
    const isSingle = computed(() => {
      const { urlList } = props;
      return urlList.length <= 1;
    });
    const isFirst = computed(() => {
      return activeIndex.value === 0;
    });
    const isLast = computed(() => {
      return activeIndex.value === props.urlList.length - 1;
    });
    const currentImg = computed(() => {
      return props.urlList[activeIndex.value];
    });
    const arrowPrevKls = computed(() => [
      ns.e("btn"),
      ns.e("prev"),
      ns.is("disabled", !props.infinite && isFirst.value)
    ]);
    const arrowNextKls = computed(() => [
      ns.e("btn"),
      ns.e("next"),
      ns.is("disabled", !props.infinite && isLast.value)
    ]);
    const imgStyle = computed(() => {
      const { scale, deg, offsetX, offsetY, enableTransition } = transform.value;
      let translateX = offsetX / scale;
      let translateY = offsetY / scale;
      const radian = deg * Math.PI / 180;
      const cosRadian = Math.cos(radian);
      const sinRadian = Math.sin(radian);
      translateX = translateX * cosRadian + translateY * sinRadian;
      translateY = translateY * cosRadian - offsetX / scale * sinRadian;
      const style = {
        transform: `scale(${scale}) rotate(${deg}deg) translate(${translateX}px, ${translateY}px)`,
        transition: enableTransition ? "transform .3s" : ""
      };
      if (mode.value.name === modes.CONTAIN.name) {
        style.maxWidth = style.maxHeight = "100%";
      }
      return style;
    });
    function hide() {
      unregisterEventListener();
      emit("close");
    }
    function unregisterEventListener() {
      scopeEventListener.stop();
    }
    function handleImgLoad() {
      loading.value = false;
    }
    function handleImgError(e) {
      loading.value = false;
      e.target.alt = t("el.image.error");
    }
    function handleMouseDown(e) {
      if (loading.value || e.button !== 0 || !wrapper.value)
        return;
      transform.value.enableTransition = false;
      const { offsetX, offsetY } = transform.value;
      const startX = e.pageX;
      const startY = e.pageY;
      const dragHandler = throttle((ev) => {
        transform.value = {
          ...transform.value,
          offsetX: offsetX + ev.pageX - startX,
          offsetY: offsetY + ev.pageY - startY
        };
      });
      const removeMousemove = useEventListener(void 0, "mousemove", dragHandler);
      useEventListener(void 0, "mouseup", () => {
        removeMousemove();
      });
      e.preventDefault();
    }
    function reset() {
      transform.value = {
        scale: 1,
        deg: 0,
        offsetX: 0,
        offsetY: 0,
        enableTransition: false
      };
    }
    function toggleMode() {
      if (loading.value)
        return;
      const modeNames = keysOf(modes);
      const modeValues = Object.values(modes);
      const currentMode = mode.value.name;
      const index = modeValues.findIndex((i) => i.name === currentMode);
      const nextIndex = (index + 1) % modeNames.length;
      mode.value = modes[modeNames[nextIndex]];
      reset();
    }
    function setActiveItem(index) {
      const len = props.urlList.length;
      activeIndex.value = (index + len) % len;
    }
    function prev() {
      if (isFirst.value && !props.infinite)
        return;
      setActiveItem(activeIndex.value - 1);
    }
    function next() {
      if (isLast.value && !props.infinite)
        return;
      setActiveItem(activeIndex.value + 1);
    }
    function handleActions(action, options = {}) {
      if (loading.value)
        return;
      const { minScale, maxScale } = props;
      const { zoomRate, rotateDeg, enableTransition } = {
        zoomRate: props.zoomRate,
        rotateDeg: 90,
        enableTransition: true,
        ...options
      };
      switch (action) {
        case "zoomOut":
          if (transform.value.scale > minScale) {
            transform.value.scale = Number.parseFloat((transform.value.scale / zoomRate).toFixed(3));
          }
          break;
        case "zoomIn":
          if (transform.value.scale < maxScale) {
            transform.value.scale = Number.parseFloat((transform.value.scale * zoomRate).toFixed(3));
          }
          break;
        case "clockwise":
          transform.value.deg += rotateDeg;
          emit("rotate", transform.value.deg);
          break;
        case "anticlockwise":
          transform.value.deg -= rotateDeg;
          emit("rotate", transform.value.deg);
          break;
      }
      transform.value.enableTransition = enableTransition;
    }
    watch(currentImg, () => {
      nextTick(() => {
        const $img = imgRefs.value[0];
        if (!($img == null ? void 0 : $img.complete)) {
          loading.value = true;
        }
      });
    });
    watch(activeIndex, (val) => {
      reset();
      emit("switch", val);
    });
    expose({
      setActiveItem
    });
    return (_ctx, _cache) => {
      return openBlock(), createBlock(unref(ElTeleport), {
        to: "body",
        disabled: !_ctx.teleported
      }, {
        default: withCtx(() => [
          createVNode(Transition, {
            name: "viewer-fade",
            appear: ""
          }, {
            default: withCtx(() => [
              createElementVNode("div", {
                ref_key: "wrapper",
                ref: wrapper,
                tabindex: -1,
                class: normalizeClass(unref(ns).e("wrapper")),
                style: normalizeStyle({ zIndex: zIndex.value })
              }, [
                createElementVNode("div", {
                  class: normalizeClass(unref(ns).e("mask")),
                  onClick: withModifiers(($event) => _ctx.hideOnClickModal && hide(), ["self"])
                }, null, 10, ["onClick"]),
                createCommentVNode(" CLOSE "),
                createElementVNode("span", {
                  class: normalizeClass([unref(ns).e("btn"), unref(ns).e("close")]),
                  onClick: hide
                }, [
                  createVNode(unref(ElIcon), null, {
                    default: withCtx(() => [
                      createVNode(unref(close_default))
                    ]),
                    _: 1
                  })
                ], 2),
                createCommentVNode(" ARROW "),
                !unref(isSingle) ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                  createElementVNode("span", {
                    class: normalizeClass(unref(arrowPrevKls)),
                    onClick: prev
                  }, [
                    createVNode(unref(ElIcon), null, {
                      default: withCtx(() => [
                        createVNode(unref(arrow_left_default))
                      ]),
                      _: 1
                    })
                  ], 2),
                  createElementVNode("span", {
                    class: normalizeClass(unref(arrowNextKls)),
                    onClick: next
                  }, [
                    createVNode(unref(ElIcon), null, {
                      default: withCtx(() => [
                        createVNode(unref(arrow_right_default))
                      ]),
                      _: 1
                    })
                  ], 2)
                ], 64)) : createCommentVNode("v-if", true),
                createCommentVNode(" ACTIONS "),
                createElementVNode("div", {
                  class: normalizeClass([unref(ns).e("btn"), unref(ns).e("actions")])
                }, [
                  createElementVNode("div", {
                    class: normalizeClass(unref(ns).e("actions__inner"))
                  }, [
                    createVNode(unref(ElIcon), {
                      onClick: ($event) => handleActions("zoomOut")
                    }, {
                      default: withCtx(() => [
                        createVNode(unref(zoom_out_default))
                      ]),
                      _: 1
                    }, 8, ["onClick"]),
                    createVNode(unref(ElIcon), {
                      onClick: ($event) => handleActions("zoomIn")
                    }, {
                      default: withCtx(() => [
                        createVNode(unref(zoom_in_default))
                      ]),
                      _: 1
                    }, 8, ["onClick"]),
                    createElementVNode("i", {
                      class: normalizeClass(unref(ns).e("actions__divider"))
                    }, null, 2),
                    createVNode(unref(ElIcon), { onClick: toggleMode }, {
                      default: withCtx(() => [
                        (openBlock(), createBlock(resolveDynamicComponent(unref(mode).icon)))
                      ]),
                      _: 1
                    }),
                    createElementVNode("i", {
                      class: normalizeClass(unref(ns).e("actions__divider"))
                    }, null, 2),
                    createVNode(unref(ElIcon), {
                      onClick: ($event) => handleActions("anticlockwise")
                    }, {
                      default: withCtx(() => [
                        createVNode(unref(refresh_left_default))
                      ]),
                      _: 1
                    }, 8, ["onClick"]),
                    createVNode(unref(ElIcon), {
                      onClick: ($event) => handleActions("clockwise")
                    }, {
                      default: withCtx(() => [
                        createVNode(unref(refresh_right_default))
                      ]),
                      _: 1
                    }, 8, ["onClick"])
                  ], 2)
                ], 2),
                createCommentVNode(" CANVAS "),
                createElementVNode("div", {
                  class: normalizeClass(unref(ns).e("canvas"))
                }, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.urlList, (url, i) => {
                    return withDirectives((openBlock(), createElementBlock("img", {
                      ref_for: true,
                      ref: (el) => imgRefs.value[i] = el,
                      key: url,
                      src: url,
                      style: normalizeStyle(unref(imgStyle)),
                      class: normalizeClass(unref(ns).e("img")),
                      crossorigin: _ctx.crossorigin,
                      onLoad: handleImgLoad,
                      onError: handleImgError,
                      onMousedown: handleMouseDown
                    }, null, 46, ["src", "crossorigin"])), [
                      [vShow, i === activeIndex.value]
                    ]);
                  }), 128))
                ], 2),
                renderSlot(_ctx.$slots, "default")
              ], 6)
            ]),
            _: 3
          })
        ]),
        _: 3
      }, 8, ["disabled"]);
    };
  }
});
var ImageViewer = /* @__PURE__ */ _export_sfc$1(_sfc_main$6, [["__file", "image-viewer.vue"]]);
const ElImageViewer = withInstall(ImageViewer);
const imageProps = buildProps({
  hideOnClickModal: Boolean,
  src: {
    type: String,
    default: ""
  },
  fit: {
    type: String,
    values: ["", "contain", "cover", "fill", "none", "scale-down"],
    default: ""
  },
  loading: {
    type: String,
    values: ["eager", "lazy"]
  },
  lazy: Boolean,
  scrollContainer: {
    type: definePropType([String, Object])
  },
  previewSrcList: {
    type: definePropType(Array),
    default: () => mutable([])
  },
  previewTeleported: Boolean,
  zIndex: {
    type: Number
  },
  initialIndex: {
    type: Number,
    default: 0
  },
  infinite: {
    type: Boolean,
    default: true
  },
  closeOnPressEscape: {
    type: Boolean,
    default: true
  },
  zoomRate: {
    type: Number,
    default: 1.2
  },
  minScale: {
    type: Number,
    default: 0.2
  },
  maxScale: {
    type: Number,
    default: 7
  },
  crossorigin: {
    type: definePropType(String)
  }
});
const imageEmits = {
  load: (evt) => evt instanceof Event,
  error: (evt) => evt instanceof Event,
  switch: (val) => isNumber(val),
  close: () => true,
  show: () => true
};
const __default__$2 = defineComponent({
  name: "ElImage",
  inheritAttrs: false
});
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  ...__default__$2,
  props: imageProps,
  emits: imageEmits,
  setup(__props, { emit }) {
    const props = __props;
    let prevOverflow = "";
    const { t } = useLocale();
    const ns = useNamespace("image");
    const rawAttrs = useAttrs();
    const containerAttrs = computed(() => {
      return fromPairs(Object.entries(rawAttrs).filter(([key]) => /^(data-|on[A-Z])/i.test(key) || ["id", "style"].includes(key)));
    });
    const imgAttrs = useAttrs$1({
      excludeListeners: true,
      excludeKeys: computed(() => {
        return Object.keys(containerAttrs.value);
      })
    });
    const imageSrc = ref();
    const hasLoadError = ref(false);
    const isLoading = ref(true);
    const showViewer = ref(false);
    const container = ref();
    ref();
    let stopWheelListener;
    const imageKls = computed(() => [
      ns.e("inner"),
      preview.value && ns.e("preview"),
      isLoading.value && ns.is("loading")
    ]);
    const imageStyle = computed(() => {
      return {};
    });
    const preview = computed(() => {
      const { previewSrcList } = props;
      return Array.isArray(previewSrcList) && previewSrcList.length > 0;
    });
    const imageIndex = computed(() => {
      const { previewSrcList, initialIndex } = props;
      let previewIndex = initialIndex;
      if (initialIndex > previewSrcList.length - 1) {
        previewIndex = 0;
      }
      return previewIndex;
    });
    const isManual = computed(() => {
      if (props.loading === "eager")
        return false;
      return props.loading === "lazy" || props.lazy;
    });
    function handleLoad(event) {
      isLoading.value = false;
      hasLoadError.value = false;
      emit("load", event);
    }
    function handleError(event) {
      isLoading.value = false;
      hasLoadError.value = true;
      emit("error", event);
    }
    async function addLazyLoadListener() {
      return;
    }
    function wheelHandler(e) {
      if (!e.ctrlKey)
        return;
      if (e.deltaY < 0) {
        e.preventDefault();
        return false;
      } else if (e.deltaY > 0) {
        e.preventDefault();
        return false;
      }
    }
    function clickHandler() {
      if (!preview.value)
        return;
      stopWheelListener = useEventListener("wheel", wheelHandler, {
        passive: false
      });
      prevOverflow = (void 0).body.style.overflow;
      (void 0).body.style.overflow = "hidden";
      showViewer.value = true;
      emit("show");
    }
    function closeViewer() {
      stopWheelListener == null ? void 0 : stopWheelListener();
      (void 0).body.style.overflow = prevOverflow;
      showViewer.value = false;
      emit("close");
    }
    function switchViewer(val) {
      emit("switch", val);
    }
    watch(() => props.src, () => {
      if (isManual.value) {
        isLoading.value = true;
        hasLoadError.value = false;
        addLazyLoadListener();
      }
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", mergeProps({
        ref_key: "container",
        ref: container
      }, unref(containerAttrs), {
        class: [unref(ns).b(), _ctx.$attrs.class]
      }), [
        hasLoadError.value ? renderSlot(_ctx.$slots, "error", { key: 0 }, () => [
          createElementVNode("div", {
            class: normalizeClass(unref(ns).e("error"))
          }, toDisplayString(unref(t)("el.image.error")), 3)
        ]) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
          imageSrc.value !== void 0 ? (openBlock(), createElementBlock("img", mergeProps({ key: 0 }, unref(imgAttrs), {
            src: imageSrc.value,
            loading: _ctx.loading,
            style: unref(imageStyle),
            class: unref(imageKls),
            crossorigin: _ctx.crossorigin,
            onClick: clickHandler,
            onLoad: handleLoad,
            onError: handleError
          }), null, 16, ["src", "loading", "crossorigin"])) : createCommentVNode("v-if", true),
          isLoading.value ? (openBlock(), createElementBlock("div", {
            key: 1,
            class: normalizeClass(unref(ns).e("wrapper"))
          }, [
            renderSlot(_ctx.$slots, "placeholder", {}, () => [
              createElementVNode("div", {
                class: normalizeClass(unref(ns).e("placeholder"))
              }, null, 2)
            ])
          ], 2)) : createCommentVNode("v-if", true)
        ], 64)),
        unref(preview) ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [
          showViewer.value ? (openBlock(), createBlock(unref(ElImageViewer), {
            key: 0,
            "z-index": _ctx.zIndex,
            "initial-index": unref(imageIndex),
            infinite: _ctx.infinite,
            "zoom-rate": _ctx.zoomRate,
            "min-scale": _ctx.minScale,
            "max-scale": _ctx.maxScale,
            "url-list": _ctx.previewSrcList,
            crossorigin: _ctx.crossorigin,
            "hide-on-click-modal": _ctx.hideOnClickModal,
            teleported: _ctx.previewTeleported,
            "close-on-press-escape": _ctx.closeOnPressEscape,
            onClose: closeViewer,
            onSwitch: switchViewer
          }, {
            default: withCtx(() => [
              _ctx.$slots.viewer ? (openBlock(), createElementBlock("div", { key: 0 }, [
                renderSlot(_ctx.$slots, "viewer")
              ])) : createCommentVNode("v-if", true)
            ]),
            _: 3
          }, 8, ["z-index", "initial-index", "infinite", "zoom-rate", "min-scale", "max-scale", "url-list", "crossorigin", "hide-on-click-modal", "teleported", "close-on-press-escape"])) : createCommentVNode("v-if", true)
        ], 64)) : createCommentVNode("v-if", true)
      ], 16);
    };
  }
});
var Image = /* @__PURE__ */ _export_sfc$1(_sfc_main$5, [["__file", "image.vue"]]);
const ElImage = withInstall(Image);
const skeletonProps = buildProps({
  animated: {
    type: Boolean,
    default: false
  },
  count: {
    type: Number,
    default: 1
  },
  rows: {
    type: Number,
    default: 3
  },
  loading: {
    type: Boolean,
    default: true
  },
  throttle: {
    type: Number
  }
});
const skeletonItemProps = buildProps({
  variant: {
    type: String,
    values: [
      "circle",
      "rect",
      "h1",
      "h3",
      "text",
      "caption",
      "p",
      "image",
      "button"
    ],
    default: "text"
  }
});
const __default__$1 = defineComponent({
  name: "ElSkeletonItem"
});
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  ...__default__$1,
  props: skeletonItemProps,
  setup(__props) {
    const ns = useNamespace("skeleton");
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass([unref(ns).e("item"), unref(ns).e(_ctx.variant)])
      }, [
        _ctx.variant === "image" ? (openBlock(), createBlock(unref(picture_filled_default), { key: 0 })) : createCommentVNode("v-if", true)
      ], 2);
    };
  }
});
var SkeletonItem = /* @__PURE__ */ _export_sfc$1(_sfc_main$4, [["__file", "skeleton-item.vue"]]);
const __default__ = defineComponent({
  name: "ElSkeleton"
});
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  ...__default__,
  props: skeletonProps,
  setup(__props, { expose }) {
    const props = __props;
    const ns = useNamespace("skeleton");
    const uiLoading = useThrottleRender(toRef(props, "loading"), props.throttle);
    expose({
      uiLoading
    });
    return (_ctx, _cache) => {
      return unref(uiLoading) ? (openBlock(), createElementBlock("div", mergeProps({
        key: 0,
        class: [unref(ns).b(), unref(ns).is("animated", _ctx.animated)]
      }, _ctx.$attrs), [
        (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.count, (i) => {
          return openBlock(), createElementBlock(Fragment, { key: i }, [
            _ctx.loading ? renderSlot(_ctx.$slots, "template", { key: i }, () => [
              createVNode(SkeletonItem, {
                class: normalizeClass(unref(ns).is("first")),
                variant: "p"
              }, null, 8, ["class"]),
              (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.rows, (item) => {
                return openBlock(), createBlock(SkeletonItem, {
                  key: item,
                  class: normalizeClass([
                    unref(ns).e("paragraph"),
                    unref(ns).is("last", item === _ctx.rows && _ctx.rows > 1)
                  ]),
                  variant: "p"
                }, null, 8, ["class"]);
              }), 128))
            ]) : createCommentVNode("v-if", true)
          ], 64);
        }), 128))
      ], 16)) : renderSlot(_ctx.$slots, "default", normalizeProps(mergeProps({ key: 1 }, _ctx.$attrs)));
    };
  }
});
var Skeleton = /* @__PURE__ */ _export_sfc$1(_sfc_main$3, [["__file", "skeleton.vue"]]);
const ElSkeleton = withInstall(Skeleton, {
  SkeletonItem
});
withNoopInstall(SkeletonItem);
const NAV_DATA = [
  {
    icon: "mdi:view-dashboard-outline",
    // 总览 - 优雅的仪表盘轮廓图标
    t: "\u603B\u89C8",
    path: "/console"
  },
  {
    icon: "mdi:monitor-dashboard",
    // 控制台 - 精美的仪表盘图标
    t: "\u63A7\u5236\u53F0",
    list: [
      {
        icon: "mdi:server-network",
        // 云服务器 - 服务器与网络组合
        t0: "\u4E91\u670D\u52A1\u5668",
        path: "/console/serverManage",
        list1: []
      }
    ]
  },
  {
    icon: "mdi:account-circle-outline",
    // 用户中心 - 优雅的用户轮廓图标
    t: "\u7528\u6237\u4E2D\u5FC3",
    list: [
      {
        icon: "mdi:wallet-outline",
        // 财务中心 - 简洁的钱包轮廓
        t0: "\u8D22\u52A1\u4E2D\u5FC3",
        path: "14",
        list1: [
          {
            icon: "mdi:cash-plus",
            // 充值中心 - 带加号的现金图标
            t1: "\u5145\u503C\u4E2D\u5FC3",
            path1: "/console/payment"
          },
          {
            icon: "mdi:receipt-text",
            // 收支明细 - 详细的收据图标
            t1: "\u6536\u652F\u660E\u7EC6",
            path1: "/console/money"
          },
          {
            icon: "mdi:cart-check",
            // 订单管理 - 购物车确认图标
            t1: "\u8BA2\u5355\u7BA1\u7406",
            path1: "/console/order"
          }
        ]
      },
      {
        icon: "mdi:cog-outline",
        // 账号设置 - 简洁的齿轮轮廓
        t0: "\u8D26\u53F7\u8BBE\u7F6E",
        path: "18",
        list1: [
          {
            icon: "mdi:shield-key",
            // 安全设置 - 盾牌与钥匙组合
            t1: "\u5B89\u5168\u8BBE\u7F6E",
            path1: "/console/safesetting"
          },
          {
            icon: "mdi:card-account-details-outline",
            // 基本资料 - 用户卡片轮廓
            t1: "\u57FA\u672C\u8D44\u6599",
            path1: "/console/userinfo"
          },
          {
            icon: "mdi:account-check-outline",
            // 实名认证 - 用户验证轮廓
            t1: "\u5B9E\u540D\u8BA4\u8BC1",
            path1: "/console/verified"
          }
        ]
      }
    ]
  },
  {
    icon: "mdi:lifebuoy",
    // 支持与服务 - 救生圈，象征支持
    t: "\u652F\u6301\u4E0E\u670D\u52A1",
    list: [
      {
        icon: "mdi:ticket-confirmation-outline",
        // 工单管理 - 工单确认图标
        t0: "\u5DE5\u5355\u7BA1\u7406",
        path: "14",
        list1: [
          {
            icon: "mdi:ticket-account",
            // 工单列表 - 用户相关的工单图标
            t1: "\u5DE5\u5355\u5217\u8868",
            path1: "/console/service"
          }
        ]
      }
    ]
  }
];
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const activePath = ref("");
    useRouter();
    const { myPush } = useLocaleRouter();
    const navigateTo = (path) => {
      if (path && path !== "14" && path !== "18") {
        myPush(path);
        activePath.value = path;
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_scrollbar = ElScrollbar;
      const _component_el_menu = ElMenu;
      const _component_el_menu_item = ElMenuItem;
      const _component_Icon = __nuxt_component_2;
      const _component_el_sub_menu = ElSubMenu;
      _push(ssrRenderComponent(_component_el_scrollbar, mergeProps({ class: "scrollbar" }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_menu, {
              "default-active": activePath.value,
              class: "nav-menu",
              collapse: false,
              "background-color": "transparent",
              "text-color": "#4b5563",
              "active-text-color": "#2563eb",
              "unique-opened": true,
              router: ""
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<!--[-->`);
                  ssrRenderList(unref(NAV_DATA), (item, index) => {
                    _push3(`<!--[-->`);
                    if (!item.list) {
                      _push3(ssrRenderComponent(_component_el_menu_item, {
                        onClick: ($event) => navigateTo(item.path)
                      }, {
                        default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                          if (_push4) {
                            _push4(ssrRenderComponent(_component_Icon, {
                              name: item.icon,
                              class: "mr-2 text-xl"
                            }, null, _parent4, _scopeId3));
                            _push4(`<span class="font-medium" data-v-33c4b622${_scopeId3}>${ssrInterpolate(item.t)}</span>`);
                          } else {
                            return [
                              createVNode(_component_Icon, {
                                name: item.icon,
                                class: "mr-2 text-xl"
                              }, null, 8, ["name"]),
                              createVNode("span", { class: "font-medium" }, toDisplayString(item.t), 1)
                            ];
                          }
                        }),
                        _: 2
                      }, _parent3, _scopeId2));
                    } else {
                      _push3(ssrRenderComponent(_component_el_sub_menu, {
                        index: String(index)
                      }, {
                        title: withCtx((_3, _push4, _parent4, _scopeId3) => {
                          if (_push4) {
                            _push4(ssrRenderComponent(_component_Icon, {
                              name: item.icon,
                              class: "mr-2 text-xl"
                            }, null, _parent4, _scopeId3));
                            _push4(`<span class="font-medium" data-v-33c4b622${_scopeId3}>${ssrInterpolate(item.t)}</span>`);
                          } else {
                            return [
                              createVNode(_component_Icon, {
                                name: item.icon,
                                class: "mr-2 text-xl"
                              }, null, 8, ["name"]),
                              createVNode("span", { class: "font-medium" }, toDisplayString(item.t), 1)
                            ];
                          }
                        }),
                        default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                          if (_push4) {
                            _push4(`<!--[-->`);
                            ssrRenderList(item.list, (subItem, subIndex) => {
                              _push4(`<!--[-->`);
                              if (subItem.list1 && subItem.list1.length) {
                                _push4(ssrRenderComponent(_component_el_sub_menu, {
                                  index: `${index}-${subIndex}`
                                }, {
                                  title: withCtx((_4, _push5, _parent5, _scopeId4) => {
                                    if (_push5) {
                                      _push5(ssrRenderComponent(_component_Icon, {
                                        name: subItem.icon,
                                        class: "mr-2 text-lg"
                                      }, null, _parent5, _scopeId4));
                                      _push5(`<span data-v-33c4b622${_scopeId4}>${ssrInterpolate(subItem.t0)}</span>`);
                                    } else {
                                      return [
                                        createVNode(_component_Icon, {
                                          name: subItem.icon,
                                          class: "mr-2 text-lg"
                                        }, null, 8, ["name"]),
                                        createVNode("span", null, toDisplayString(subItem.t0), 1)
                                      ];
                                    }
                                  }),
                                  default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                                    if (_push5) {
                                      _push5(`<!--[-->`);
                                      ssrRenderList(subItem.list1, (childItem, childIndex) => {
                                        _push5(ssrRenderComponent(_component_el_menu_item, {
                                          key: childIndex,
                                          index: childItem.path1,
                                          onClick: ($event) => navigateTo(childItem.path1)
                                        }, {
                                          default: withCtx((_5, _push6, _parent6, _scopeId5) => {
                                            if (_push6) {
                                              _push6(ssrRenderComponent(_component_Icon, {
                                                name: childItem.icon,
                                                class: "mr-2 text-base"
                                              }, null, _parent6, _scopeId5));
                                              _push6(`<span data-v-33c4b622${_scopeId5}>${ssrInterpolate(childItem.t1)}</span>`);
                                            } else {
                                              return [
                                                createVNode(_component_Icon, {
                                                  name: childItem.icon,
                                                  class: "mr-2 text-base"
                                                }, null, 8, ["name"]),
                                                createVNode("span", null, toDisplayString(childItem.t1), 1)
                                              ];
                                            }
                                          }),
                                          _: 2
                                        }, _parent5, _scopeId4));
                                      });
                                      _push5(`<!--]-->`);
                                    } else {
                                      return [
                                        (openBlock(true), createBlock(Fragment, null, renderList(subItem.list1, (childItem, childIndex) => {
                                          return openBlock(), createBlock(_component_el_menu_item, {
                                            key: childIndex,
                                            index: childItem.path1,
                                            onClick: ($event) => navigateTo(childItem.path1)
                                          }, {
                                            default: withCtx(() => [
                                              createVNode(_component_Icon, {
                                                name: childItem.icon,
                                                class: "mr-2 text-base"
                                              }, null, 8, ["name"]),
                                              createVNode("span", null, toDisplayString(childItem.t1), 1)
                                            ]),
                                            _: 2
                                          }, 1032, ["index", "onClick"]);
                                        }), 128))
                                      ];
                                    }
                                  }),
                                  _: 2
                                }, _parent4, _scopeId3));
                              } else {
                                _push4(ssrRenderComponent(_component_el_menu_item, {
                                  index: subItem.path,
                                  onClick: ($event) => navigateTo(subItem.path)
                                }, {
                                  default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                                    if (_push5) {
                                      _push5(ssrRenderComponent(_component_Icon, {
                                        name: subItem.icon,
                                        class: "mr-2 text-lg"
                                      }, null, _parent5, _scopeId4));
                                      _push5(`<span data-v-33c4b622${_scopeId4}>${ssrInterpolate(subItem.t0)}</span>`);
                                    } else {
                                      return [
                                        createVNode(_component_Icon, {
                                          name: subItem.icon,
                                          class: "mr-2 text-lg"
                                        }, null, 8, ["name"]),
                                        createVNode("span", null, toDisplayString(subItem.t0), 1)
                                      ];
                                    }
                                  }),
                                  _: 2
                                }, _parent4, _scopeId3));
                              }
                              _push4(`<!--]-->`);
                            });
                            _push4(`<!--]-->`);
                          } else {
                            return [
                              (openBlock(true), createBlock(Fragment, null, renderList(item.list, (subItem, subIndex) => {
                                return openBlock(), createBlock(Fragment, { key: subIndex }, [
                                  subItem.list1 && subItem.list1.length ? (openBlock(), createBlock(_component_el_sub_menu, {
                                    key: 0,
                                    index: `${index}-${subIndex}`
                                  }, {
                                    title: withCtx(() => [
                                      createVNode(_component_Icon, {
                                        name: subItem.icon,
                                        class: "mr-2 text-lg"
                                      }, null, 8, ["name"]),
                                      createVNode("span", null, toDisplayString(subItem.t0), 1)
                                    ]),
                                    default: withCtx(() => [
                                      (openBlock(true), createBlock(Fragment, null, renderList(subItem.list1, (childItem, childIndex) => {
                                        return openBlock(), createBlock(_component_el_menu_item, {
                                          key: childIndex,
                                          index: childItem.path1,
                                          onClick: ($event) => navigateTo(childItem.path1)
                                        }, {
                                          default: withCtx(() => [
                                            createVNode(_component_Icon, {
                                              name: childItem.icon,
                                              class: "mr-2 text-base"
                                            }, null, 8, ["name"]),
                                            createVNode("span", null, toDisplayString(childItem.t1), 1)
                                          ]),
                                          _: 2
                                        }, 1032, ["index", "onClick"]);
                                      }), 128))
                                    ]),
                                    _: 2
                                  }, 1032, ["index"])) : (openBlock(), createBlock(_component_el_menu_item, {
                                    key: 1,
                                    index: subItem.path,
                                    onClick: ($event) => navigateTo(subItem.path)
                                  }, {
                                    default: withCtx(() => [
                                      createVNode(_component_Icon, {
                                        name: subItem.icon,
                                        class: "mr-2 text-lg"
                                      }, null, 8, ["name"]),
                                      createVNode("span", null, toDisplayString(subItem.t0), 1)
                                    ]),
                                    _: 2
                                  }, 1032, ["index", "onClick"]))
                                ], 64);
                              }), 128))
                            ];
                          }
                        }),
                        _: 2
                      }, _parent3, _scopeId2));
                    }
                    _push3(`<!--]-->`);
                  });
                  _push3(`<!--]-->`);
                } else {
                  return [
                    (openBlock(true), createBlock(Fragment, null, renderList(unref(NAV_DATA), (item, index) => {
                      return openBlock(), createBlock(Fragment, { key: index }, [
                        !item.list ? (openBlock(), createBlock(_component_el_menu_item, {
                          key: 0,
                          onClick: ($event) => navigateTo(item.path)
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_Icon, {
                              name: item.icon,
                              class: "mr-2 text-xl"
                            }, null, 8, ["name"]),
                            createVNode("span", { class: "font-medium" }, toDisplayString(item.t), 1)
                          ]),
                          _: 2
                        }, 1032, ["onClick"])) : (openBlock(), createBlock(_component_el_sub_menu, {
                          key: 1,
                          index: String(index)
                        }, {
                          title: withCtx(() => [
                            createVNode(_component_Icon, {
                              name: item.icon,
                              class: "mr-2 text-xl"
                            }, null, 8, ["name"]),
                            createVNode("span", { class: "font-medium" }, toDisplayString(item.t), 1)
                          ]),
                          default: withCtx(() => [
                            (openBlock(true), createBlock(Fragment, null, renderList(item.list, (subItem, subIndex) => {
                              return openBlock(), createBlock(Fragment, { key: subIndex }, [
                                subItem.list1 && subItem.list1.length ? (openBlock(), createBlock(_component_el_sub_menu, {
                                  key: 0,
                                  index: `${index}-${subIndex}`
                                }, {
                                  title: withCtx(() => [
                                    createVNode(_component_Icon, {
                                      name: subItem.icon,
                                      class: "mr-2 text-lg"
                                    }, null, 8, ["name"]),
                                    createVNode("span", null, toDisplayString(subItem.t0), 1)
                                  ]),
                                  default: withCtx(() => [
                                    (openBlock(true), createBlock(Fragment, null, renderList(subItem.list1, (childItem, childIndex) => {
                                      return openBlock(), createBlock(_component_el_menu_item, {
                                        key: childIndex,
                                        index: childItem.path1,
                                        onClick: ($event) => navigateTo(childItem.path1)
                                      }, {
                                        default: withCtx(() => [
                                          createVNode(_component_Icon, {
                                            name: childItem.icon,
                                            class: "mr-2 text-base"
                                          }, null, 8, ["name"]),
                                          createVNode("span", null, toDisplayString(childItem.t1), 1)
                                        ]),
                                        _: 2
                                      }, 1032, ["index", "onClick"]);
                                    }), 128))
                                  ]),
                                  _: 2
                                }, 1032, ["index"])) : (openBlock(), createBlock(_component_el_menu_item, {
                                  key: 1,
                                  index: subItem.path,
                                  onClick: ($event) => navigateTo(subItem.path)
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_Icon, {
                                      name: subItem.icon,
                                      class: "mr-2 text-lg"
                                    }, null, 8, ["name"]),
                                    createVNode("span", null, toDisplayString(subItem.t0), 1)
                                  ]),
                                  _: 2
                                }, 1032, ["index", "onClick"]))
                              ], 64);
                            }), 128))
                          ]),
                          _: 2
                        }, 1032, ["index"]))
                      ], 64);
                    }), 128))
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_el_menu, {
                "default-active": activePath.value,
                class: "nav-menu",
                collapse: false,
                "background-color": "transparent",
                "text-color": "#4b5563",
                "active-text-color": "#2563eb",
                "unique-opened": true,
                router: ""
              }, {
                default: withCtx(() => [
                  (openBlock(true), createBlock(Fragment, null, renderList(unref(NAV_DATA), (item, index) => {
                    return openBlock(), createBlock(Fragment, { key: index }, [
                      !item.list ? (openBlock(), createBlock(_component_el_menu_item, {
                        key: 0,
                        onClick: ($event) => navigateTo(item.path)
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_Icon, {
                            name: item.icon,
                            class: "mr-2 text-xl"
                          }, null, 8, ["name"]),
                          createVNode("span", { class: "font-medium" }, toDisplayString(item.t), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])) : (openBlock(), createBlock(_component_el_sub_menu, {
                        key: 1,
                        index: String(index)
                      }, {
                        title: withCtx(() => [
                          createVNode(_component_Icon, {
                            name: item.icon,
                            class: "mr-2 text-xl"
                          }, null, 8, ["name"]),
                          createVNode("span", { class: "font-medium" }, toDisplayString(item.t), 1)
                        ]),
                        default: withCtx(() => [
                          (openBlock(true), createBlock(Fragment, null, renderList(item.list, (subItem, subIndex) => {
                            return openBlock(), createBlock(Fragment, { key: subIndex }, [
                              subItem.list1 && subItem.list1.length ? (openBlock(), createBlock(_component_el_sub_menu, {
                                key: 0,
                                index: `${index}-${subIndex}`
                              }, {
                                title: withCtx(() => [
                                  createVNode(_component_Icon, {
                                    name: subItem.icon,
                                    class: "mr-2 text-lg"
                                  }, null, 8, ["name"]),
                                  createVNode("span", null, toDisplayString(subItem.t0), 1)
                                ]),
                                default: withCtx(() => [
                                  (openBlock(true), createBlock(Fragment, null, renderList(subItem.list1, (childItem, childIndex) => {
                                    return openBlock(), createBlock(_component_el_menu_item, {
                                      key: childIndex,
                                      index: childItem.path1,
                                      onClick: ($event) => navigateTo(childItem.path1)
                                    }, {
                                      default: withCtx(() => [
                                        createVNode(_component_Icon, {
                                          name: childItem.icon,
                                          class: "mr-2 text-base"
                                        }, null, 8, ["name"]),
                                        createVNode("span", null, toDisplayString(childItem.t1), 1)
                                      ]),
                                      _: 2
                                    }, 1032, ["index", "onClick"]);
                                  }), 128))
                                ]),
                                _: 2
                              }, 1032, ["index"])) : (openBlock(), createBlock(_component_el_menu_item, {
                                key: 1,
                                index: subItem.path,
                                onClick: ($event) => navigateTo(subItem.path)
                              }, {
                                default: withCtx(() => [
                                  createVNode(_component_Icon, {
                                    name: subItem.icon,
                                    class: "mr-2 text-lg"
                                  }, null, 8, ["name"]),
                                  createVNode("span", null, toDisplayString(subItem.t0), 1)
                                ]),
                                _: 2
                              }, 1032, ["index", "onClick"]))
                            ], 64);
                          }), 128))
                        ]),
                        _: 2
                      }, 1032, ["index"]))
                    ], 64);
                  }), 128))
                ]),
                _: 1
              }, 8, ["default-active"])
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/console-nav/index.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const ConsoleNav = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-33c4b622"]]);
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "header",
  __ssrInlineRender: true,
  setup(__props) {
    const userInfo = computed(() => useState("userInfo").value);
    const { myPush } = useLocaleRouter();
    const login = loginStore();
    const drawer = ref(false);
    const { locale, setLocale } = useI18n();
    function switchLocale(newLocale) {
      setLocale(newLocale);
      console.log("\u5F53\u524D\u8BED\u8A00:", locale.value);
    }
    const handleUserCommand = (command) => {
      if (command === "logout") {
        console.log("\u9000\u51FA\u767B\u5F55");
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_image = ElImage;
      const _component_el_skeleton = ElSkeleton;
      const _component_Icon = __nuxt_component_2;
      const _component_el_dropdown = ElDropdown;
      const _component_el_dropdown_menu = ElDropdownMenu;
      const _component_el_dropdown_item = ElDropdownItem;
      const _component_el_divider = ElDivider;
      const _component_el_drawer = ElDrawer;
      _push(`<!--[--><div class="bg-blue-500 text-white py-3 md:py-3 px-3 md:px-6 fixed top-0 left-0 right-0 z-10 flex items-center justify-between">`);
      _push(ssrRenderComponent(_component_el_image, {
        onClick: ($event) => unref(myPush)("/"),
        class: "!hidden md:!block !w-[106px] !h-[36px] hover:cursor-pointer",
        fit: "cover",
        src: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_LOGO"),
        alt: "logo"
      }, {
        error: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_skeleton, {
              variant: "image",
              class: "flex w-[106px] h-[36px]",
              rows: 0,
              animated: ""
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_el_skeleton, {
                variant: "image",
                class: "flex w-[106px] h-[36px]",
                rows: 0,
                animated: ""
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="flex items-center justify-between md:justify-end w-full">`);
      _push(ssrRenderComponent(_component_Icon, {
        onClick: ($event) => drawer.value = true,
        name: drawer.value ? "mdi:close" : "material-symbols:lists-rounded",
        class: "text-3xl block md:hidden"
      }, null, _parent));
      _push(`<div class="flex items-center gap-4">`);
      _push(ssrRenderComponent(_component_el_dropdown, { trigger: "click" }, {
        dropdown: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_dropdown_menu, { class: "language-menu" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_dropdown_item, {
                    onClick: ($event) => switchLocale("zh"),
                    class: "language-item"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<div class="flex items-center gap-2"${_scopeId3}>`);
                        _push4(ssrRenderComponent(_component_Icon, {
                          name: "twemoji:flag-china",
                          class: "text-lg"
                        }, null, _parent4, _scopeId3));
                        _push4(`<span${_scopeId3}>\u4E2D\u6587</span></div>`);
                      } else {
                        return [
                          createVNode("div", { class: "flex items-center gap-2" }, [
                            createVNode(_component_Icon, {
                              name: "twemoji:flag-china",
                              class: "text-lg"
                            }),
                            createVNode("span", null, "\u4E2D\u6587")
                          ])
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_divider, { class: "!my-2" }, null, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_dropdown_item, {
                    onClick: ($event) => switchLocale("zh-TW"),
                    class: "language-item"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<div class="flex items-center gap-2"${_scopeId3}>`);
                        _push4(ssrRenderComponent(_component_Icon, {
                          name: "twemoji:flag-united-kingdom",
                          class: "text-lg"
                        }, null, _parent4, _scopeId3));
                        _push4(`<span${_scopeId3}>\u7E41\u9AD4\u4E2D\u6587</span></div>`);
                      } else {
                        return [
                          createVNode("div", { class: "flex items-center gap-2" }, [
                            createVNode(_component_Icon, {
                              name: "twemoji:flag-united-kingdom",
                              class: "text-lg"
                            }),
                            createVNode("span", null, "\u7E41\u9AD4\u4E2D\u6587")
                          ])
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_divider, { class: "!my-2" }, null, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_dropdown_item, {
                    onClick: ($event) => switchLocale("en"),
                    class: "language-item"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<div class="flex items-center gap-2"${_scopeId3}>`);
                        _push4(ssrRenderComponent(_component_Icon, {
                          name: "twemoji:flag-taiwan",
                          class: "text-lg"
                        }, null, _parent4, _scopeId3));
                        _push4(`<span${_scopeId3}>English</span></div>`);
                      } else {
                        return [
                          createVNode("div", { class: "flex items-center gap-2" }, [
                            createVNode(_component_Icon, {
                              name: "twemoji:flag-taiwan",
                              class: "text-lg"
                            }),
                            createVNode("span", null, "English")
                          ])
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_dropdown_item, {
                      onClick: ($event) => switchLocale("zh"),
                      class: "language-item"
                    }, {
                      default: withCtx(() => [
                        createVNode("div", { class: "flex items-center gap-2" }, [
                          createVNode(_component_Icon, {
                            name: "twemoji:flag-china",
                            class: "text-lg"
                          }),
                          createVNode("span", null, "\u4E2D\u6587")
                        ])
                      ]),
                      _: 1
                    }, 8, ["onClick"]),
                    createVNode(_component_el_divider, { class: "!my-2" }),
                    createVNode(_component_el_dropdown_item, {
                      onClick: ($event) => switchLocale("zh-TW"),
                      class: "language-item"
                    }, {
                      default: withCtx(() => [
                        createVNode("div", { class: "flex items-center gap-2" }, [
                          createVNode(_component_Icon, {
                            name: "twemoji:flag-united-kingdom",
                            class: "text-lg"
                          }),
                          createVNode("span", null, "\u7E41\u9AD4\u4E2D\u6587")
                        ])
                      ]),
                      _: 1
                    }, 8, ["onClick"]),
                    createVNode(_component_el_divider, { class: "!my-2" }),
                    createVNode(_component_el_dropdown_item, {
                      onClick: ($event) => switchLocale("en"),
                      class: "language-item"
                    }, {
                      default: withCtx(() => [
                        createVNode("div", { class: "flex items-center gap-2" }, [
                          createVNode(_component_Icon, {
                            name: "twemoji:flag-taiwan",
                            class: "text-lg"
                          }),
                          createVNode("span", null, "English")
                        ])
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
              createVNode(_component_el_dropdown_menu, { class: "language-menu" }, {
                default: withCtx(() => [
                  createVNode(_component_el_dropdown_item, {
                    onClick: ($event) => switchLocale("zh"),
                    class: "language-item"
                  }, {
                    default: withCtx(() => [
                      createVNode("div", { class: "flex items-center gap-2" }, [
                        createVNode(_component_Icon, {
                          name: "twemoji:flag-china",
                          class: "text-lg"
                        }),
                        createVNode("span", null, "\u4E2D\u6587")
                      ])
                    ]),
                    _: 1
                  }, 8, ["onClick"]),
                  createVNode(_component_el_divider, { class: "!my-2" }),
                  createVNode(_component_el_dropdown_item, {
                    onClick: ($event) => switchLocale("zh-TW"),
                    class: "language-item"
                  }, {
                    default: withCtx(() => [
                      createVNode("div", { class: "flex items-center gap-2" }, [
                        createVNode(_component_Icon, {
                          name: "twemoji:flag-united-kingdom",
                          class: "text-lg"
                        }),
                        createVNode("span", null, "\u7E41\u9AD4\u4E2D\u6587")
                      ])
                    ]),
                    _: 1
                  }, 8, ["onClick"]),
                  createVNode(_component_el_divider, { class: "!my-2" }),
                  createVNode(_component_el_dropdown_item, {
                    onClick: ($event) => switchLocale("en"),
                    class: "language-item"
                  }, {
                    default: withCtx(() => [
                      createVNode("div", { class: "flex items-center gap-2" }, [
                        createVNode(_component_Icon, {
                          name: "twemoji:flag-taiwan",
                          class: "text-lg"
                        }),
                        createVNode("span", null, "English")
                      ])
                    ]),
                    _: 1
                  }, 8, ["onClick"])
                ]),
                _: 1
              })
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="flex items-center cursor-pointer"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "tabler:language",
              class: "text-2xl text-white hover:text-gray-200 transition-colors"
            }, null, _parent2, _scopeId));
            _push2(`</span>`);
          } else {
            return [
              createVNode("span", { class: "flex items-center cursor-pointer" }, [
                createVNode(_component_Icon, {
                  name: "tabler:language",
                  class: "text-2xl text-white hover:text-gray-200 transition-colors"
                })
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_el_dropdown, {
        trigger: "click",
        onCommand: handleUserCommand
      }, {
        dropdown: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_dropdown_menu, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_dropdown_item, {
                    disabled: "",
                    class: "user-info"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      var _a, _b, _c, _d, _e, _f;
                      if (_push4) {
                        _push4(`<div class="flex flex-col text-gray-800 py-2"${_scopeId3}><div class="flex items-center gap-2"${_scopeId3}>`);
                        _push4(ssrRenderComponent(_component_Icon, {
                          name: "mdi:account",
                          class: "text-lg text-blue-500"
                        }, null, _parent4, _scopeId3));
                        _push4(`<span class="text-sm"${_scopeId3}>\u7528\u6237\u540D: ${ssrInterpolate((_a = unref(userInfo)) == null ? void 0 : _a.name)}</span></div>`);
                        _push4(ssrRenderComponent(_component_el_divider, { class: "!my-2" }, null, _parent4, _scopeId3));
                        _push4(`<div class="flex items-center gap-2 mt-1"${_scopeId3}>`);
                        _push4(ssrRenderComponent(_component_Icon, {
                          name: "mdi:phone",
                          class: "text-lg text-green-500"
                        }, null, _parent4, _scopeId3));
                        _push4(`<span class="text-sm"${_scopeId3}>\u624B\u673A\u53F7\u7801: ${ssrInterpolate(((_b = unref(userInfo)) == null ? void 0 : _b.phone) || "\u672A\u7ED1\u5B9A")}</span></div>`);
                        _push4(ssrRenderComponent(_component_el_divider, { class: "!my-2" }, null, _parent4, _scopeId3));
                        _push4(`<div class="flex items-center gap-2 mt-1"${_scopeId3}>`);
                        _push4(ssrRenderComponent(_component_Icon, {
                          name: unref(userInfo).realNameVerified === "1" ? "mdi:check-circle" : "mdi:alert-circle",
                          class: ["text-lg", unref(userInfo).realNameVerified === "1" ? "text-green-500" : "text-red-500"]
                        }, null, _parent4, _scopeId3));
                        _push4(`<span class="text-sm"${_scopeId3}> \u5B9E\u540D\u8BA4\u8BC1: ${ssrInterpolate(((_c = unref(userInfo)) == null ? void 0 : _c.realNameVerified) === "1" ? "\u5DF2\u5B9E\u540D" : "\u672A\u5B9E\u540D")}</span></div></div>`);
                      } else {
                        return [
                          createVNode("div", { class: "flex flex-col text-gray-800 py-2" }, [
                            createVNode("div", { class: "flex items-center gap-2" }, [
                              createVNode(_component_Icon, {
                                name: "mdi:account",
                                class: "text-lg text-blue-500"
                              }),
                              createVNode("span", { class: "text-sm" }, "\u7528\u6237\u540D: " + toDisplayString((_d = unref(userInfo)) == null ? void 0 : _d.name), 1)
                            ]),
                            createVNode(_component_el_divider, { class: "!my-2" }),
                            createVNode("div", { class: "flex items-center gap-2 mt-1" }, [
                              createVNode(_component_Icon, {
                                name: "mdi:phone",
                                class: "text-lg text-green-500"
                              }),
                              createVNode("span", { class: "text-sm" }, "\u624B\u673A\u53F7\u7801: " + toDisplayString(((_e = unref(userInfo)) == null ? void 0 : _e.phone) || "\u672A\u7ED1\u5B9A"), 1)
                            ]),
                            createVNode(_component_el_divider, { class: "!my-2" }),
                            createVNode("div", { class: "flex items-center gap-2 mt-1" }, [
                              createVNode(_component_Icon, {
                                name: unref(userInfo).realNameVerified === "1" ? "mdi:check-circle" : "mdi:alert-circle",
                                class: ["text-lg", unref(userInfo).realNameVerified === "1" ? "text-green-500" : "text-red-500"]
                              }, null, 8, ["name", "class"]),
                              createVNode("span", { class: "text-sm" }, " \u5B9E\u540D\u8BA4\u8BC1: " + toDisplayString(((_f = unref(userInfo)) == null ? void 0 : _f.realNameVerified) === "1" ? "\u5DF2\u5B9E\u540D" : "\u672A\u5B9E\u540D"), 1)
                            ])
                          ])
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_dropdown_item, {
                    divided: "",
                    onClick: unref(login).logout,
                    class: "logout-item"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<div class="flex items-center gap-2 text-gray-700 hover:text-red-500"${_scopeId3}>`);
                        _push4(ssrRenderComponent(_component_Icon, {
                          name: "mdi:logout",
                          class: "text-lg"
                        }, null, _parent4, _scopeId3));
                        _push4(`<span${_scopeId3}>\u9000\u51FA\u767B\u5F55</span></div>`);
                      } else {
                        return [
                          createVNode("div", { class: "flex items-center gap-2 text-gray-700 hover:text-red-500" }, [
                            createVNode(_component_Icon, {
                              name: "mdi:logout",
                              class: "text-lg"
                            }),
                            createVNode("span", null, "\u9000\u51FA\u767B\u5F55")
                          ])
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_dropdown_item, {
                      disabled: "",
                      class: "user-info"
                    }, {
                      default: withCtx(() => {
                        var _a, _b, _c;
                        return [
                          createVNode("div", { class: "flex flex-col text-gray-800 py-2" }, [
                            createVNode("div", { class: "flex items-center gap-2" }, [
                              createVNode(_component_Icon, {
                                name: "mdi:account",
                                class: "text-lg text-blue-500"
                              }),
                              createVNode("span", { class: "text-sm" }, "\u7528\u6237\u540D: " + toDisplayString((_a = unref(userInfo)) == null ? void 0 : _a.name), 1)
                            ]),
                            createVNode(_component_el_divider, { class: "!my-2" }),
                            createVNode("div", { class: "flex items-center gap-2 mt-1" }, [
                              createVNode(_component_Icon, {
                                name: "mdi:phone",
                                class: "text-lg text-green-500"
                              }),
                              createVNode("span", { class: "text-sm" }, "\u624B\u673A\u53F7\u7801: " + toDisplayString(((_b = unref(userInfo)) == null ? void 0 : _b.phone) || "\u672A\u7ED1\u5B9A"), 1)
                            ]),
                            createVNode(_component_el_divider, { class: "!my-2" }),
                            createVNode("div", { class: "flex items-center gap-2 mt-1" }, [
                              createVNode(_component_Icon, {
                                name: unref(userInfo).realNameVerified === "1" ? "mdi:check-circle" : "mdi:alert-circle",
                                class: ["text-lg", unref(userInfo).realNameVerified === "1" ? "text-green-500" : "text-red-500"]
                              }, null, 8, ["name", "class"]),
                              createVNode("span", { class: "text-sm" }, " \u5B9E\u540D\u8BA4\u8BC1: " + toDisplayString(((_c = unref(userInfo)) == null ? void 0 : _c.realNameVerified) === "1" ? "\u5DF2\u5B9E\u540D" : "\u672A\u5B9E\u540D"), 1)
                            ])
                          ])
                        ];
                      }),
                      _: 1
                    }),
                    createVNode(_component_el_dropdown_item, {
                      divided: "",
                      onClick: unref(login).logout,
                      class: "logout-item"
                    }, {
                      default: withCtx(() => [
                        createVNode("div", { class: "flex items-center gap-2 text-gray-700 hover:text-red-500" }, [
                          createVNode(_component_Icon, {
                            name: "mdi:logout",
                            class: "text-lg"
                          }),
                          createVNode("span", null, "\u9000\u51FA\u767B\u5F55")
                        ])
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
              createVNode(_component_el_dropdown_menu, null, {
                default: withCtx(() => [
                  createVNode(_component_el_dropdown_item, {
                    disabled: "",
                    class: "user-info"
                  }, {
                    default: withCtx(() => {
                      var _a, _b, _c;
                      return [
                        createVNode("div", { class: "flex flex-col text-gray-800 py-2" }, [
                          createVNode("div", { class: "flex items-center gap-2" }, [
                            createVNode(_component_Icon, {
                              name: "mdi:account",
                              class: "text-lg text-blue-500"
                            }),
                            createVNode("span", { class: "text-sm" }, "\u7528\u6237\u540D: " + toDisplayString((_a = unref(userInfo)) == null ? void 0 : _a.name), 1)
                          ]),
                          createVNode(_component_el_divider, { class: "!my-2" }),
                          createVNode("div", { class: "flex items-center gap-2 mt-1" }, [
                            createVNode(_component_Icon, {
                              name: "mdi:phone",
                              class: "text-lg text-green-500"
                            }),
                            createVNode("span", { class: "text-sm" }, "\u624B\u673A\u53F7\u7801: " + toDisplayString(((_b = unref(userInfo)) == null ? void 0 : _b.phone) || "\u672A\u7ED1\u5B9A"), 1)
                          ]),
                          createVNode(_component_el_divider, { class: "!my-2" }),
                          createVNode("div", { class: "flex items-center gap-2 mt-1" }, [
                            createVNode(_component_Icon, {
                              name: unref(userInfo).realNameVerified === "1" ? "mdi:check-circle" : "mdi:alert-circle",
                              class: ["text-lg", unref(userInfo).realNameVerified === "1" ? "text-green-500" : "text-red-500"]
                            }, null, 8, ["name", "class"]),
                            createVNode("span", { class: "text-sm" }, " \u5B9E\u540D\u8BA4\u8BC1: " + toDisplayString(((_c = unref(userInfo)) == null ? void 0 : _c.realNameVerified) === "1" ? "\u5DF2\u5B9E\u540D" : "\u672A\u5B9E\u540D"), 1)
                          ])
                        ])
                      ];
                    }),
                    _: 1
                  }),
                  createVNode(_component_el_dropdown_item, {
                    divided: "",
                    onClick: unref(login).logout,
                    class: "logout-item"
                  }, {
                    default: withCtx(() => [
                      createVNode("div", { class: "flex items-center gap-2 text-gray-700 hover:text-red-500" }, [
                        createVNode(_component_Icon, {
                          name: "mdi:logout",
                          class: "text-lg"
                        }),
                        createVNode("span", null, "\u9000\u51FA\u767B\u5F55")
                      ])
                    ]),
                    _: 1
                  }, 8, ["onClick"])
                ]),
                _: 1
              })
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="flex items-center cursor-pointer"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "material-symbols:account-circle-full",
              class: "text-2xl text-white"
            }, null, _parent2, _scopeId));
            _push2(`</span>`);
          } else {
            return [
              createVNode("span", { class: "flex items-center cursor-pointer" }, [
                createVNode(_component_Icon, {
                  name: "material-symbols:account-circle-full",
                  class: "text-2xl text-white"
                })
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div>`);
      _push(ssrRenderComponent(_component_el_drawer, {
        style: { "width": "100%" },
        direction: "ltr",
        modelValue: drawer.value,
        "onUpdate:modelValue": ($event) => drawer.value = $event,
        "show-close": false,
        title: "I am the title"
      }, {
        header: withCtx(({ close, titleId, titleClass }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center"${_scopeId}><img class="w-[120px] h-[24px] object-cover" alt="logo"${ssrRenderAttr("src", ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_LOGO"))}${_scopeId}></div>`);
          } else {
            return [
              createVNode("div", { class: "flex items-center" }, [
                createVNode("img", {
                  class: "w-[120px] h-[24px] object-cover",
                  alt: "logo",
                  src: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_LOGO")
                }, null, 8, ["src"])
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(ConsoleNav, null, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(ConsoleNav)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--]-->`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/console/header.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "console",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_scrollbar = ElScrollbar;
      const _component_NuxtPage = __nuxt_component_1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "console-layout" }, _attrs))} data-v-bc97a020>`);
      _push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
      _push(`<div class="flex mt-16" data-v-bc97a020><nav class="bg-white p-2 w-60 shrink-0 fixed top-16 bottom-0 hidden md:block border-r border-gray-200 shadow-sm" data-v-bc97a020>`);
      _push(ssrRenderComponent(ConsoleNav, null, null, _parent));
      _push(`</nav><main class="flex-1 p-2 md:ml-60" data-v-bc97a020>`);
      _push(ssrRenderComponent(_component_el_scrollbar, { class: "scrollbar px-5" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_NuxtPage, null, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_NuxtPage)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</main></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/console.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const console$1 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-bc97a020"]]);

export { console$1 as default };
//# sourceMappingURL=console-cKY0OAZN.mjs.map
