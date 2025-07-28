import { _ as __nuxt_component_0, a as __nuxt_component_1$2 } from './Footer-BzkOeyGi.mjs';
import { _ as __nuxt_component_1 } from './AppBanner-9D5GSgIY.mjs';
import { q as buildProps, B as definePropType, al as full_screen_default, am as scale_to_original_default, a2 as useLocale, i as useNamespace, an as useZIndex, ao as ElTeleport, ap as ElFocusTrap, E as ElIcon, aq as close_default, ar as arrow_left_default, x as arrow_right_default, as as zoom_out_default, at as zoom_in_default, au as refresh_left_default, av as refresh_right_default, I as withInstall, ax as fromPairs, H as isArray_1, s as iconPropType, U as isNumber, ay as check_default, J as withNoopInstall, a as useHead, u as useSysBaseConfig, R as useEventListener, k as _export_sfc$1, O as ElDivider, N as ElButton, _ as __nuxt_component_1$1, az as ElLink, aw as keysOf } from './server.mjs';
import { defineComponent, shallowRef, inject, computed, toRaw, onMounted, watch, onBeforeUnmount, h as h$1, markRaw, ref, effectScope, nextTick, openBlock, createBlock, unref, withCtx, createVNode, Transition, createElementVNode, normalizeClass, normalizeStyle, withModifiers, createCommentVNode, createElementBlock, Fragment, renderSlot, createTextVNode, toDisplayString, resolveDynamicComponent, renderList, withDirectives, vShow, useAttrs, mergeProps, normalizeProps, guardReactiveProps, getCurrentInstance, provide, reactive, useSSRContext } from 'vue';
import { C as CHANGE_EVENT } from './event-BZTOGHfp.mjs';
import { u as useOrderedChildren } from './index-BMGgNRX-.mjs';
import { m as mutable } from './typescript-D6L75muK.mjs';
import { t as throttle } from './throttle-jye_suDj.mjs';
import { u as useAttrs$1 } from './index-DCTrhFOz.mjs';
import { E as ElSkeleton } from './el-skeleton-item-BR-sps0Z.mjs';
import { ssrRenderComponent, ssrInterpolate, ssrRenderStyle } from 'vue/server-renderer';
import { basicSetup } from 'codemirror';
import { EditorState, Compartment, StateEffect } from '@codemirror/state';
import { EditorView, keymap, placeholder } from '@codemirror/view';
import { indentWithTab } from '@codemirror/commands';
import { indentUnit } from '@codemirror/language';
import { javascript } from '@codemirror/lang-javascript';
import { oneDark } from '@codemirror/theme-one-dark';
import { u as useClipboard } from './index-Bp0dWy3m.mjs';
import './client-only-Bwxzq3Sq.mjs';
import './index-DkhcRogv.mjs';
import './el-dropdown-item-D-RGbJVD.mjs';
import './castArray-Dfo_ADyP.mjs';
import './el-avatar-WjaMCZM7.mjs';
import 'vue-router';
import './usePush-D6aSaMm8.mjs';
import './index-5j2mKh8h.mjs';
import 'pinia';
import './useSM2Encrypt-Q0Lfle1K.mjs';
import 'sm-crypto';
import './useDevice-HKbB_D79.mjs';
import './index-w2xSNbOG.mjs';
import './index-BznHALL9.mjs';
import './vnode-DDXzNtWa.mjs';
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
import '@iconify/utils/lib/css/icon';
import './debounce-B3ndU3Ve.mjs';
import './index-BX8I2q4p.mjs';

/*!
* VueCodemirror v6.1.1
* Copyright (c) Surmon. All rights reserved.
* Released under the MIT License.
* Surmon
*/
var h=Object.freeze({autofocus:!1,disabled:!1,indentWithTab:!0,tabSize:2,placeholder:"",autoDestroy:!0,extensions:[basicSetup]}),y=Symbol("vue-codemirror-global-config");var O,j=function(e){var t=e.onUpdate,n=e.onChange,o=e.onFocus,r=e.onBlur,u=function(e,t){var n={};for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&t.indexOf(o)<0&&(n[o]=e[o]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var r=0;for(o=Object.getOwnPropertySymbols(e);r<o.length;r++)t.indexOf(o[r])<0&&Object.prototype.propertyIsEnumerable.call(e,o[r])&&(n[o[r]]=e[o[r]]);}return n}(e,["onUpdate","onChange","onFocus","onBlur"]);return EditorState.create({doc:u.doc,selection:u.selection,extensions:(Array.isArray(u.extensions)?u.extensions:[u.extensions]).concat([EditorView.updateListener.of((function(e){t(e),e.docChanged&&n(e.state.doc.toString(),e),e.focusChanged&&(e.view.hasFocus?o(e):r(e));}))])})},S=function(e){var t=new Compartment;return {compartment:t,run:function(n){t.get(e.state)?e.dispatch({effects:t.reconfigure(n)}):e.dispatch({effects:StateEffect.appendConfig.of(t.of(n))});}}},x=function(e,t){var n=S(e),o=n.compartment,r=n.run;return function(n){var u=o.get(e.state);r((null!=n?n:u!==t)?t:[]);}},C={type:Boolean,default:void 0},D={autofocus:C,disabled:C,indentWithTab:C,tabSize:Number,placeholder:String,style:Object,autoDestroy:C,phrases:Object,root:Object,extensions:Array,selection:Object},U={modelValue:{type:String,default:""}},w=Object.assign(Object.assign({},D),U);!function(e){e.Change="change",e.Update="update",e.Focus="focus",e.Blur="blur",e.Ready="ready",e.ModelUpdate="update:modelValue";}(O||(O={}));var z={};z[O.Change]=function(e,t){return !0},z[O.Update]=function(e){return !0},z[O.Focus]=function(e){return !0},z[O.Blur]=function(e){return !0},z[O.Ready]=function(e){return !0};var B={};B[O.ModelUpdate]=z[O.Change];var F=Object.assign(Object.assign({},z),B),P=defineComponent({name:"VueCodemirror",props:Object.assign({},w),emits:Object.assign({},F),setup:function(t,s){var f=shallowRef(),d=shallowRef(),C=shallowRef(),D=Object.assign(Object.assign({},h),inject(y,{})),U=computed((function(){var e={};return Object.keys(toRaw(t)).forEach((function(n){var o;"modelValue"!==n&&(e[n]=null!==(o=t[n])&&void 0!==o?o:D[n]);})),e}));return onMounted((function(){var e;d.value=j({doc:t.modelValue,selection:U.value.selection,extensions:null!==(e=D.extensions)&&void 0!==e?e:[],onFocus:function(e){return s.emit(O.Focus,e)},onBlur:function(e){return s.emit(O.Blur,e)},onUpdate:function(e){return s.emit(O.Update,e)},onChange:function(e,n){e!==t.modelValue&&(s.emit(O.Change,e,n),s.emit(O.ModelUpdate,e,n));}}),C.value=function(e){return new EditorView(Object.assign({},e))}({state:d.value,parent:f.value,root:U.value.root});var n=function(e){var t=function(){return e.state.doc.toString()},n=S(e).run,o=x(e,[EditorView.editable.of(!1),EditorState.readOnly.of(!0)]),r=x(e,keymap.of([indentWithTab])),u=S(e).run,a=S(e).run,i=S(e).run,c=S(e).run;return {focus:function(){return e.focus()},getDoc:t,setDoc:function(n){n!==t()&&e.dispatch({changes:{from:0,to:e.state.doc.length,insert:n}});},reExtensions:n,toggleDisabled:o,toggleIndentWithTab:r,setTabSize:function(e){u([EditorState.tabSize.of(e),indentUnit.of(" ".repeat(e))]);},setPhrases:function(e){a([EditorState.phrases.of(e)]);},setPlaceholder:function(e){i(placeholder(e));},setStyle:function(e){void 0===e&&(e={}),c(EditorView.theme({"&":Object.assign({},e)}));}}}(C.value);watch((function(){return t.modelValue}),(function(e){e!==n.getDoc()&&n.setDoc(e);})),watch((function(){return t.extensions}),(function(e){return n.reExtensions(e||[])}),{immediate:!0}),watch((function(){return U.value.disabled}),(function(e){return n.toggleDisabled(e)}),{immediate:!0}),watch((function(){return U.value.indentWithTab}),(function(e){return n.toggleIndentWithTab(e)}),{immediate:!0}),watch((function(){return U.value.tabSize}),(function(e){return n.setTabSize(e)}),{immediate:!0}),watch((function(){return U.value.phrases}),(function(e){return n.setPhrases(e||{})}),{immediate:!0}),watch((function(){return U.value.placeholder}),(function(e){return n.setPlaceholder(e)}),{immediate:!0}),watch((function(){return U.value.style}),(function(e){return n.setStyle(e)}),{immediate:!0}),U.value.autofocus&&n.focus(),s.emit(O.Ready,{state:d.value,view:C.value,container:f.value});})),onBeforeUnmount((function(){U.value.autoDestroy&&C.value&&function(e){e.destroy();}(C.value);})),function(){return h$1("div",{class:"v-codemirror",style:{display:"contents"},ref:f})}}}),T=P;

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
  showProgress: {
    type: Boolean,
    default: false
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
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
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
    let prevOverflow = "";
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
    const isFirst = computed(() => activeIndex.value === 0);
    const isLast = computed(() => activeIndex.value === props.urlList.length - 1);
    const currentImg = computed(() => props.urlList[activeIndex.value]);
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
    const progress = computed(() => `${activeIndex.value + 1} / ${props.urlList.length}`);
    function hide() {
      unregisterEventListener();
      (void 0).body.style.overflow = prevOverflow;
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
    function onFocusoutPrevented(event) {
      var _a2;
      if (((_a2 = event.detail) == null ? void 0 : _a2.focusReason) === "pointer") {
        event.preventDefault();
      }
    }
    function onCloseRequested() {
      if (props.closeOnPressEscape) {
        hide();
      }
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
                createVNode(unref(ElFocusTrap), {
                  loop: "",
                  trapped: "",
                  "focus-trap-el": wrapper.value,
                  "focus-start-el": "container",
                  onFocusoutPrevented,
                  onReleaseRequested: onCloseRequested
                }, {
                  default: withCtx(() => [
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
                    _ctx.showProgress ? (openBlock(), createElementBlock("div", {
                      key: 1,
                      class: normalizeClass([unref(ns).e("btn"), unref(ns).e("progress")])
                    }, [
                      renderSlot(_ctx.$slots, "progress", {
                        activeIndex: activeIndex.value,
                        total: _ctx.urlList.length
                      }, () => [
                        createTextVNode(toDisplayString(unref(progress)), 1)
                      ])
                    ], 2)) : createCommentVNode("v-if", true),
                    createCommentVNode(" ACTIONS "),
                    createElementVNode("div", {
                      class: normalizeClass([unref(ns).e("btn"), unref(ns).e("actions")])
                    }, [
                      createElementVNode("div", {
                        class: normalizeClass(unref(ns).e("actions__inner"))
                      }, [
                        renderSlot(_ctx.$slots, "toolbar", {
                          actions: handleActions,
                          prev,
                          next,
                          reset: toggleMode,
                          activeIndex: activeIndex.value,
                          setActiveItem
                        }, () => [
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
                        ])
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
                  ]),
                  _: 3
                }, 8, ["focus-trap-el"])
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
var ImageViewer = /* @__PURE__ */ _export_sfc$1(_sfc_main$4, [["__file", "image-viewer.vue"]]);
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
  showProgress: {
    type: Boolean,
    default: false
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
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  ...__default__$2,
  props: imageProps,
  emits: imageEmits,
  setup(__props, { expose, emit }) {
    const props = __props;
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
      return isArray_1(previewSrcList) && previewSrcList.length > 0;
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
    function clickHandler() {
      if (!preview.value)
        return;
      showViewer.value = true;
      emit("show");
    }
    function closeViewer() {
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
    expose({
      showPreview: clickHandler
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
            "show-progress": _ctx.showProgress,
            "url-list": _ctx.previewSrcList,
            crossorigin: _ctx.crossorigin,
            "hide-on-click-modal": _ctx.hideOnClickModal,
            teleported: _ctx.previewTeleported,
            "close-on-press-escape": _ctx.closeOnPressEscape,
            onClose: closeViewer,
            onSwitch: switchViewer
          }, {
            progress: withCtx((progress) => [
              renderSlot(_ctx.$slots, "progress", normalizeProps(guardReactiveProps(progress)))
            ]),
            toolbar: withCtx((toolbar) => [
              renderSlot(_ctx.$slots, "toolbar", normalizeProps(guardReactiveProps(toolbar)))
            ]),
            default: withCtx(() => [
              _ctx.$slots.viewer ? (openBlock(), createElementBlock("div", { key: 0 }, [
                renderSlot(_ctx.$slots, "viewer")
              ])) : createCommentVNode("v-if", true)
            ]),
            _: 3
          }, 8, ["z-index", "initial-index", "infinite", "zoom-rate", "min-scale", "max-scale", "show-progress", "url-list", "crossorigin", "hide-on-click-modal", "teleported", "close-on-press-escape"])) : createCommentVNode("v-if", true)
        ], 64)) : createCommentVNode("v-if", true)
      ], 16);
    };
  }
});
var Image = /* @__PURE__ */ _export_sfc$1(_sfc_main$3, [["__file", "image.vue"]]);
const ElImage = withInstall(Image);
const stepsProps = buildProps({
  space: {
    type: [Number, String],
    default: ""
  },
  active: {
    type: Number,
    default: 0
  },
  direction: {
    type: String,
    default: "horizontal",
    values: ["horizontal", "vertical"]
  },
  alignCenter: {
    type: Boolean
  },
  simple: {
    type: Boolean
  },
  finishStatus: {
    type: String,
    values: ["wait", "process", "finish", "error", "success"],
    default: "finish"
  },
  processStatus: {
    type: String,
    values: ["wait", "process", "finish", "error", "success"],
    default: "process"
  }
});
const stepsEmits = {
  [CHANGE_EVENT]: (newVal, oldVal) => [newVal, oldVal].every(isNumber)
};
const __default__$1 = defineComponent({
  name: "ElSteps"
});
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  ...__default__$1,
  props: stepsProps,
  emits: stepsEmits,
  setup(__props, { emit }) {
    const props = __props;
    const ns = useNamespace("steps");
    const {
      children: steps,
      addChild: addStep,
      removeChild: removeStep
    } = useOrderedChildren(getCurrentInstance(), "ElStep");
    watch(steps, () => {
      steps.value.forEach((instance, index) => {
        instance.setIndex(index);
      });
    });
    provide("ElSteps", { props, steps, addStep, removeStep });
    watch(() => props.active, (newVal, oldVal) => {
      emit(CHANGE_EVENT, newVal, oldVal);
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass([unref(ns).b(), unref(ns).m(_ctx.simple ? "simple" : _ctx.direction)])
      }, [
        renderSlot(_ctx.$slots, "default")
      ], 2);
    };
  }
});
var Steps = /* @__PURE__ */ _export_sfc$1(_sfc_main$2, [["__file", "steps.vue"]]);
const stepProps = buildProps({
  title: {
    type: String,
    default: ""
  },
  icon: {
    type: iconPropType
  },
  description: {
    type: String,
    default: ""
  },
  status: {
    type: String,
    values: ["", "wait", "process", "finish", "error", "success"],
    default: ""
  }
});
const __default__ = defineComponent({
  name: "ElStep"
});
const _sfc_main$1 = defineComponent({
  ...__default__,
  props: stepProps,
  setup(__props) {
    const props = __props;
    const ns = useNamespace("step");
    const index = ref(-1);
    const lineStyle = ref({});
    const internalStatus = ref("");
    const parent = inject("ElSteps");
    const currentInstance = getCurrentInstance();
    const currentStatus = computed(() => {
      return props.status || internalStatus.value;
    });
    computed(() => {
      const prevStep = parent.steps.value[index.value - 1];
      return prevStep ? prevStep.currentStatus : "wait";
    });
    const isCenter = computed(() => {
      return parent.props.alignCenter;
    });
    const isVertical = computed(() => {
      return parent.props.direction === "vertical";
    });
    const isSimple = computed(() => {
      return parent.props.simple;
    });
    const stepsCount = computed(() => {
      return parent.steps.value.length;
    });
    const isLast = computed(() => {
      var _a;
      return ((_a = parent.steps.value[stepsCount.value - 1]) == null ? void 0 : _a.uid) === (currentInstance == null ? void 0 : currentInstance.uid);
    });
    const space = computed(() => {
      return isSimple.value ? "" : parent.props.space;
    });
    const containerKls = computed(() => {
      return [
        ns.b(),
        ns.is(isSimple.value ? "simple" : parent.props.direction),
        ns.is("flex", isLast.value && !space.value && !isCenter.value),
        ns.is("center", isCenter.value && !isVertical.value && !isSimple.value)
      ];
    });
    const style = computed(() => {
      const style2 = {
        flexBasis: isNumber(space.value) ? `${space.value}px` : space.value ? space.value : `${100 / (stepsCount.value - (isCenter.value ? 0 : 1))}%`
      };
      if (isVertical.value)
        return style2;
      if (isLast.value) {
        style2.maxWidth = `${100 / stepsCount.value}%`;
      }
      return style2;
    });
    const setIndex = (val) => {
      index.value = val;
    };
    const calcProgress = (status) => {
      const isWait = status === "wait";
      const style2 = {
        transitionDelay: `${isWait ? "-" : ""}${150 * index.value}ms`
      };
      const step = status === parent.props.processStatus || isWait ? 0 : 100;
      style2.borderWidth = step && !isSimple.value ? "1px" : 0;
      style2[parent.props.direction === "vertical" ? "height" : "width"] = `${step}%`;
      lineStyle.value = style2;
    };
    const stepItemState = reactive({
      uid: currentInstance.uid,
      currentStatus,
      setIndex,
      calcProgress
    });
    parent.addStep(stepItemState);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        style: normalizeStyle(unref(style)),
        class: normalizeClass(unref(containerKls))
      }, [
        createCommentVNode(" icon & line "),
        createElementVNode("div", {
          class: normalizeClass([unref(ns).e("head"), unref(ns).is(unref(currentStatus))])
        }, [
          !unref(isSimple) ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: normalizeClass(unref(ns).e("line"))
          }, [
            createElementVNode("i", {
              class: normalizeClass(unref(ns).e("line-inner")),
              style: normalizeStyle(lineStyle.value)
            }, null, 6)
          ], 2)) : createCommentVNode("v-if", true),
          createElementVNode("div", {
            class: normalizeClass([unref(ns).e("icon"), unref(ns).is(_ctx.icon || _ctx.$slots.icon ? "icon" : "text")])
          }, [
            renderSlot(_ctx.$slots, "icon", {}, () => [
              _ctx.icon ? (openBlock(), createBlock(unref(ElIcon), {
                key: 0,
                class: normalizeClass(unref(ns).e("icon-inner"))
              }, {
                default: withCtx(() => [
                  (openBlock(), createBlock(resolveDynamicComponent(_ctx.icon)))
                ]),
                _: 1
              }, 8, ["class"])) : unref(currentStatus) === "success" ? (openBlock(), createBlock(unref(ElIcon), {
                key: 1,
                class: normalizeClass([unref(ns).e("icon-inner"), unref(ns).is("status")])
              }, {
                default: withCtx(() => [
                  createVNode(unref(check_default))
                ]),
                _: 1
              }, 8, ["class"])) : unref(currentStatus) === "error" ? (openBlock(), createBlock(unref(ElIcon), {
                key: 2,
                class: normalizeClass([unref(ns).e("icon-inner"), unref(ns).is("status")])
              }, {
                default: withCtx(() => [
                  createVNode(unref(close_default))
                ]),
                _: 1
              }, 8, ["class"])) : !unref(isSimple) ? (openBlock(), createElementBlock("div", {
                key: 3,
                class: normalizeClass(unref(ns).e("icon-inner"))
              }, toDisplayString(index.value + 1), 3)) : createCommentVNode("v-if", true)
            ])
          ], 2)
        ], 2),
        createCommentVNode(" title & description "),
        createElementVNode("div", {
          class: normalizeClass(unref(ns).e("main"))
        }, [
          createElementVNode("div", {
            class: normalizeClass([unref(ns).e("title"), unref(ns).is(unref(currentStatus))])
          }, [
            renderSlot(_ctx.$slots, "title", {}, () => [
              createTextVNode(toDisplayString(_ctx.title), 1)
            ])
          ], 2),
          unref(isSimple) ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: normalizeClass(unref(ns).e("arrow"))
          }, null, 2)) : (openBlock(), createElementBlock("div", {
            key: 1,
            class: normalizeClass([unref(ns).e("description"), unref(ns).is(unref(currentStatus))])
          }, [
            renderSlot(_ctx.$slots, "description", {}, () => [
              createTextVNode(toDisplayString(_ctx.description), 1)
            ])
          ], 2))
        ], 2)
      ], 6);
    };
  }
});
var Step = /* @__PURE__ */ _export_sfc$1(_sfc_main$1, [["__file", "item.vue"]]);
const ElSteps = withInstall(Steps, {
  Step
});
const ElStep = withNoopInstall(Step);
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "template1",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: `${useSysBaseConfig("RUNXIN_SYS_NAME")}-\u53CB\u60C5\u94FE\u63A5`,
      meta: [
        {
          name: "description",
          content: useSysBaseConfig("RUNXIN_SYS_DEFAULT_DESCRRIPTION")
        },
        {
          name: "keywords",
          content: useSysBaseConfig("RUNXIN_SYS_KEYWORDS")
        }
      ]
    });
    const code = computed(() => {
      return `<a target="_blank" href="${useSysBaseConfig("RUNXIN_SYS_HOME_URL")}">${useSysBaseConfig(
        "RUNXIN_SYS_NAME"
      )}</a>`;
    });
    const logo = computed(() => {
      return `<a target="_blank" href="${useSysBaseConfig("RUNXIN_SYS_HOME_URL")}"><img src="${useSysBaseConfig(
        "RUNXIN_SYS_LOGO"
      )}" alt=""></a>`;
    });
    const extensions = [javascript(), oneDark];
    const source = computed(() => {
      return `<a target="_blank" href="${useSysBaseConfig("RUNXIN_SYS_HOME_URL")}">${useSysBaseConfig(
        "RUNXIN_SYS_NAME"
      )}</a>`;
    });
    let source2 = computed(() => {
      return `<a target="_blank" href="${useSysBaseConfig("RUNXIN_SYS_HOME_URL")}"><img src="${useSysBaseConfig(
        "RUNXIN_SYS_LOGO"
      )}" alt=""></a>`;
    });
    const { text, copy, copied, isSupported } = useClipboard({ source });
    const {
      text: text2,
      copy: copy2,
      copied: copied2,
      isSupported: isSupported2
    } = useClipboard({ source: source2.value });
    watch(
      () => copied.value,
      () => {
        var _a, _b;
        if (isSupported.value) {
          if (copied.value) {
            (_a = (void 0).$message) == null ? void 0 : _a.success("\u590D\u5236\u6210\u529F");
          }
        } else {
          (_b = (void 0).$message) == null ? void 0 : _b.warning("\u5BF9\u4E0D\u8D77,\u60A8\u5F53\u524D\u8BBE\u5907\u4E0D\u652F\u6301\u590D\u5236");
        }
      }
    );
    watch(
      () => copied2.value,
      () => {
        var _a, _b;
        if (isSupported2.value) {
          if (copied2.value) {
            (_a = (void 0).$message) == null ? void 0 : _a.success("\u590D\u5236\u6210\u529F");
          }
        } else {
          (_b = (void 0).$message) == null ? void 0 : _b.warning("\u5BF9\u4E0D\u8D77,\u60A8\u5F53\u524D\u8BBE\u5907\u4E0D\u652F\u6301\u590D\u5236");
        }
      }
    );
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Header = __nuxt_component_0;
      const _component_AppBanner = __nuxt_component_1;
      const _component_el_divider = ElDivider;
      const _component_el_steps = ElSteps;
      const _component_el_step = ElStep;
      const _component_el_button = ElButton;
      const _component_Icon = __nuxt_component_1$1;
      const _component_el_link = ElLink;
      const _component_el_image = ElImage;
      const _component_el_skeleton = ElSkeleton;
      const _component_Footer = __nuxt_component_1$2;
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_component_Header, null, null, _parent));
      _push(`<div class="body pt-[60px] xl:pt-[67.8px]">`);
      _push(ssrRenderComponent(_component_AppBanner, {
        title: _ctx.$t("friendLinks.title"),
        des: _ctx.$t("introx.companyValues")
      }, null, _parent));
      _push(`<div class="px-10 md:px-52 mb-96 gap-24"><h1 class="text-xl mt-6 md:mt-20 mb-8 relative pl-8 before:content-[&#39;&#39;] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[5px] before:bg-blue-500 text-blue-500">${ssrInterpolate(_ctx.$t("friendLinks.companyProfile"))}</h1><p style="${ssrRenderStyle({ "color": "var(--el-color-info)" })}" class="text-sm">${ssrInterpolate(_ctx.$t("friendLinks.requirements", { sysName: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME") }))}</p>`);
      _push(ssrRenderComponent(_component_el_divider, null, null, _parent));
      _push(`<div class="flex h-[400px] mb-48"><div class="flex-1 h-full">`);
      _push(ssrRenderComponent(_component_el_steps, {
        direction: "vertical",
        active: 3
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_step, {
              title: _ctx.$t("friendLinks.step1")
            }, {
              description: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flex gap-x-28 flex-wrap"${_scopeId2}><div${_scopeId2}><p style="${ssrRenderStyle({ "color": "var(--el-color-info)" })}" class="text-sm my-3 mb-8"${_scopeId2}>${ssrInterpolate(_ctx.$t("friendLinks.requirements", { sysName: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME") }))}</p><h1 class="my-3 text-[14px]" style="${ssrRenderStyle({ "color": "var(--el-color-info)" })}"${_scopeId2}>${ssrInterpolate(_ctx.$t("friendLinks.textLinkCode"))}</h1>`);
                  _push3(ssrRenderComponent(unref(T), {
                    class: "code",
                    modelValue: code.value,
                    "onUpdate:modelValue": ($event) => code.value = $event,
                    extensions,
                    style: { maxWidth: "300px" },
                    autofocus: true,
                    disabled: false
                  }, null, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_button, {
                    class: "mt-3",
                    type: unref(copied) ? "success" : "primary",
                    onClick: ($event) => unref(copy)(source.value)
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        if (unref(copied)) {
                          _push4(ssrRenderComponent(_component_Icon, { name: "mdi:check-circle" }, null, _parent4, _scopeId3));
                        } else {
                          _push4(`<!---->`);
                        }
                        _push4(` ${ssrInterpolate(unref(copied) ? _ctx.$t("friendLinks.copySuccess") : _ctx.$t("friendLinks.copyCode"))}`);
                      } else {
                        return [
                          unref(copied) ? (openBlock(), createBlock(_component_Icon, {
                            key: 0,
                            name: "mdi:check-circle"
                          })) : createCommentVNode("", true),
                          createTextVNode(" " + toDisplayString(unref(copied) ? _ctx.$t("friendLinks.copySuccess") : _ctx.$t("friendLinks.copyCode")), 1)
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(`</div><h1${_scopeId2}><div class="my-3 text-[14px]" style="${ssrRenderStyle({ "color": "var(--el-color-info)" })}"${_scopeId2}>${ssrInterpolate(_ctx.$t("friendLinks.previewText"))}</div><div class="my-3 text-[14px]" style="${ssrRenderStyle({ "color": "var(--el-color-info)" })}"${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_el_link, {
                    type: "primary",
                    underline: false,
                    target: "_blank",
                    href: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_INTERNATIONAL_SITE_URL")
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`${ssrInterpolate(("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME"))}`);
                      } else {
                        return [
                          createTextVNode(toDisplayString(("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME")), 1)
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(`</div></h1></div>`);
                  _push3(ssrRenderComponent(_component_el_divider, null, null, _parent3, _scopeId2));
                  _push3(`<div class="flex gap-x-28 flex-wrap"${_scopeId2}><div${_scopeId2}><h1 class="my-3 text-[14px]" style="${ssrRenderStyle({ "color": "var(--el-color-info)" })}"${_scopeId2}>${ssrInterpolate(_ctx.$t("friendLinks.logoLinkCode"))}</h1>`);
                  _push3(ssrRenderComponent(unref(T), {
                    modelValue: logo.value,
                    "onUpdate:modelValue": ($event) => logo.value = $event,
                    style: { maxWidth: "300px" },
                    extensions,
                    autofocus: true,
                    disabled: false
                  }, null, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_button, {
                    class: "my-3 mb-12",
                    type: unref(copied2) ? "success" : "primary",
                    onClick: ($event) => unref(copy2)(unref(source2))
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        if (unref(copied2)) {
                          _push4(ssrRenderComponent(_component_Icon, { name: "mdi:check-circle" }, null, _parent4, _scopeId3));
                        } else {
                          _push4(`<!---->`);
                        }
                        _push4(` ${ssrInterpolate(unref(copied2) ? _ctx.$t("friendLinks.copySuccess") : _ctx.$t("friendLinks.copyCode"))}`);
                      } else {
                        return [
                          unref(copied2) ? (openBlock(), createBlock(_component_Icon, {
                            key: 0,
                            name: "mdi:check-circle"
                          })) : createCommentVNode("", true),
                          createTextVNode(" " + toDisplayString(unref(copied2) ? _ctx.$t("friendLinks.copySuccess") : _ctx.$t("friendLinks.copyCode")), 1)
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(`</div><h1${_scopeId2}><div class="my-3 text-[14px]" style="${ssrRenderStyle({ "color": "var(--el-color-info)" })}"${_scopeId2}>${ssrInterpolate(_ctx.$t("friendLinks.previewLogo"))}</div>`);
                  _push3(ssrRenderComponent(_component_el_image, {
                    class: "flex w-[106px] h-[36px]",
                    fit: "cover",
                    src: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_LOGO"),
                    alt: "logo"
                  }, {
                    error: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_component_el_skeleton, {
                          variant: "image",
                          class: "flex w-[106px] h-[36px]",
                          rows: 0,
                          animated: ""
                        }, null, _parent4, _scopeId3));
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
                  }, _parent3, _scopeId2));
                  _push3(`</h1></div>`);
                } else {
                  return [
                    createVNode("div", { class: "flex gap-x-28 flex-wrap" }, [
                      createVNode("div", null, [
                        createVNode("p", {
                          style: { "color": "var(--el-color-info)" },
                          class: "text-sm my-3 mb-8"
                        }, toDisplayString(_ctx.$t("friendLinks.requirements", { sysName: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME") })), 1),
                        createVNode("h1", {
                          class: "my-3 text-[14px]",
                          style: { "color": "var(--el-color-info)" }
                        }, toDisplayString(_ctx.$t("friendLinks.textLinkCode")), 1),
                        createVNode(unref(T), {
                          class: "code",
                          modelValue: code.value,
                          "onUpdate:modelValue": ($event) => code.value = $event,
                          extensions,
                          style: { maxWidth: "300px" },
                          autofocus: true,
                          disabled: false
                        }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                        createVNode(_component_el_button, {
                          class: "mt-3",
                          type: unref(copied) ? "success" : "primary",
                          onClick: ($event) => unref(copy)(source.value)
                        }, {
                          default: withCtx(() => [
                            unref(copied) ? (openBlock(), createBlock(_component_Icon, {
                              key: 0,
                              name: "mdi:check-circle"
                            })) : createCommentVNode("", true),
                            createTextVNode(" " + toDisplayString(unref(copied) ? _ctx.$t("friendLinks.copySuccess") : _ctx.$t("friendLinks.copyCode")), 1)
                          ]),
                          _: 1
                        }, 8, ["type", "onClick"])
                      ]),
                      createVNode("h1", null, [
                        createVNode("div", {
                          class: "my-3 text-[14px]",
                          style: { "color": "var(--el-color-info)" }
                        }, toDisplayString(_ctx.$t("friendLinks.previewText")), 1),
                        createVNode("div", {
                          class: "my-3 text-[14px]",
                          style: { "color": "var(--el-color-info)" }
                        }, [
                          createVNode(_component_el_link, {
                            type: "primary",
                            underline: false,
                            target: "_blank",
                            href: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_INTERNATIONAL_SITE_URL")
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME")), 1)
                            ]),
                            _: 1
                          }, 8, ["href"])
                        ])
                      ])
                    ]),
                    createVNode(_component_el_divider),
                    createVNode("div", { class: "flex gap-x-28 flex-wrap" }, [
                      createVNode("div", null, [
                        createVNode("h1", {
                          class: "my-3 text-[14px]",
                          style: { "color": "var(--el-color-info)" }
                        }, toDisplayString(_ctx.$t("friendLinks.logoLinkCode")), 1),
                        createVNode(unref(T), {
                          modelValue: logo.value,
                          "onUpdate:modelValue": ($event) => logo.value = $event,
                          style: { maxWidth: "300px" },
                          extensions,
                          autofocus: true,
                          disabled: false
                        }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                        createVNode(_component_el_button, {
                          class: "my-3 mb-12",
                          type: unref(copied2) ? "success" : "primary",
                          onClick: ($event) => unref(copy2)(unref(source2))
                        }, {
                          default: withCtx(() => [
                            unref(copied2) ? (openBlock(), createBlock(_component_Icon, {
                              key: 0,
                              name: "mdi:check-circle"
                            })) : createCommentVNode("", true),
                            createTextVNode(" " + toDisplayString(unref(copied2) ? _ctx.$t("friendLinks.copySuccess") : _ctx.$t("friendLinks.copyCode")), 1)
                          ]),
                          _: 1
                        }, 8, ["type", "onClick"])
                      ]),
                      createVNode("h1", null, [
                        createVNode("div", {
                          class: "my-3 text-[14px]",
                          style: { "color": "var(--el-color-info)" }
                        }, toDisplayString(_ctx.$t("friendLinks.previewLogo")), 1),
                        createVNode(_component_el_image, {
                          class: "flex w-[106px] h-[36px]",
                          fit: "cover",
                          src: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_LOGO"),
                          alt: "logo"
                        }, {
                          error: withCtx(() => [
                            createVNode(_component_el_skeleton, {
                              variant: "image",
                              class: "flex w-[106px] h-[36px]",
                              rows: 0,
                              animated: ""
                            })
                          ]),
                          _: 1
                        }, 8, ["src"])
                      ])
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_step, {
              title: _ctx.$t("friendLinks.step2")
            }, {
              description: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<p style="${ssrRenderStyle({ "color": "var(--el-color-info)" })}" class="text-sm my-3 mb-12"${_scopeId2}>${ssrInterpolate(_ctx.$t("friendLinks.sendEmail"))} <span style="${ssrRenderStyle({ "color": "var(--el-color-primary)" })}"${_scopeId2}>${ssrInterpolate(("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_EMAIL"))}</span> \u3002 </p>`);
                } else {
                  return [
                    createVNode("p", {
                      style: { "color": "var(--el-color-info)" },
                      class: "text-sm my-3 mb-12"
                    }, [
                      createTextVNode(toDisplayString(_ctx.$t("friendLinks.sendEmail")) + " ", 1),
                      createVNode("span", { style: { "color": "var(--el-color-primary)" } }, toDisplayString(("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_EMAIL")), 1),
                      createTextVNode(" \u3002 ")
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_step, {
              title: `${("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME")}${_ctx.$t("friendLinks.reviewReply")}`
            }, {
              description: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<p style="${ssrRenderStyle({ "color": "var(--el-color-info)" })}" class="text-sm my-3 mb-12"${_scopeId2}>${ssrInterpolate(_ctx.$t("friendLinks.reviewNotice"))}</p>`);
                } else {
                  return [
                    createVNode("p", {
                      style: { "color": "var(--el-color-info)" },
                      class: "text-sm my-3 mb-12"
                    }, toDisplayString(_ctx.$t("friendLinks.reviewNotice")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_el_step, {
                title: _ctx.$t("friendLinks.step1")
              }, {
                description: withCtx(() => [
                  createVNode("div", { class: "flex gap-x-28 flex-wrap" }, [
                    createVNode("div", null, [
                      createVNode("p", {
                        style: { "color": "var(--el-color-info)" },
                        class: "text-sm my-3 mb-8"
                      }, toDisplayString(_ctx.$t("friendLinks.requirements", { sysName: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME") })), 1),
                      createVNode("h1", {
                        class: "my-3 text-[14px]",
                        style: { "color": "var(--el-color-info)" }
                      }, toDisplayString(_ctx.$t("friendLinks.textLinkCode")), 1),
                      createVNode(unref(T), {
                        class: "code",
                        modelValue: code.value,
                        "onUpdate:modelValue": ($event) => code.value = $event,
                        extensions,
                        style: { maxWidth: "300px" },
                        autofocus: true,
                        disabled: false
                      }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                      createVNode(_component_el_button, {
                        class: "mt-3",
                        type: unref(copied) ? "success" : "primary",
                        onClick: ($event) => unref(copy)(source.value)
                      }, {
                        default: withCtx(() => [
                          unref(copied) ? (openBlock(), createBlock(_component_Icon, {
                            key: 0,
                            name: "mdi:check-circle"
                          })) : createCommentVNode("", true),
                          createTextVNode(" " + toDisplayString(unref(copied) ? _ctx.$t("friendLinks.copySuccess") : _ctx.$t("friendLinks.copyCode")), 1)
                        ]),
                        _: 1
                      }, 8, ["type", "onClick"])
                    ]),
                    createVNode("h1", null, [
                      createVNode("div", {
                        class: "my-3 text-[14px]",
                        style: { "color": "var(--el-color-info)" }
                      }, toDisplayString(_ctx.$t("friendLinks.previewText")), 1),
                      createVNode("div", {
                        class: "my-3 text-[14px]",
                        style: { "color": "var(--el-color-info)" }
                      }, [
                        createVNode(_component_el_link, {
                          type: "primary",
                          underline: false,
                          target: "_blank",
                          href: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_INTERNATIONAL_SITE_URL")
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME")), 1)
                          ]),
                          _: 1
                        }, 8, ["href"])
                      ])
                    ])
                  ]),
                  createVNode(_component_el_divider),
                  createVNode("div", { class: "flex gap-x-28 flex-wrap" }, [
                    createVNode("div", null, [
                      createVNode("h1", {
                        class: "my-3 text-[14px]",
                        style: { "color": "var(--el-color-info)" }
                      }, toDisplayString(_ctx.$t("friendLinks.logoLinkCode")), 1),
                      createVNode(unref(T), {
                        modelValue: logo.value,
                        "onUpdate:modelValue": ($event) => logo.value = $event,
                        style: { maxWidth: "300px" },
                        extensions,
                        autofocus: true,
                        disabled: false
                      }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                      createVNode(_component_el_button, {
                        class: "my-3 mb-12",
                        type: unref(copied2) ? "success" : "primary",
                        onClick: ($event) => unref(copy2)(unref(source2))
                      }, {
                        default: withCtx(() => [
                          unref(copied2) ? (openBlock(), createBlock(_component_Icon, {
                            key: 0,
                            name: "mdi:check-circle"
                          })) : createCommentVNode("", true),
                          createTextVNode(" " + toDisplayString(unref(copied2) ? _ctx.$t("friendLinks.copySuccess") : _ctx.$t("friendLinks.copyCode")), 1)
                        ]),
                        _: 1
                      }, 8, ["type", "onClick"])
                    ]),
                    createVNode("h1", null, [
                      createVNode("div", {
                        class: "my-3 text-[14px]",
                        style: { "color": "var(--el-color-info)" }
                      }, toDisplayString(_ctx.$t("friendLinks.previewLogo")), 1),
                      createVNode(_component_el_image, {
                        class: "flex w-[106px] h-[36px]",
                        fit: "cover",
                        src: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_LOGO"),
                        alt: "logo"
                      }, {
                        error: withCtx(() => [
                          createVNode(_component_el_skeleton, {
                            variant: "image",
                            class: "flex w-[106px] h-[36px]",
                            rows: 0,
                            animated: ""
                          })
                        ]),
                        _: 1
                      }, 8, ["src"])
                    ])
                  ])
                ]),
                _: 1
              }, 8, ["title"]),
              createVNode(_component_el_step, {
                title: _ctx.$t("friendLinks.step2")
              }, {
                description: withCtx(() => [
                  createVNode("p", {
                    style: { "color": "var(--el-color-info)" },
                    class: "text-sm my-3 mb-12"
                  }, [
                    createTextVNode(toDisplayString(_ctx.$t("friendLinks.sendEmail")) + " ", 1),
                    createVNode("span", { style: { "color": "var(--el-color-primary)" } }, toDisplayString(("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_EMAIL")), 1),
                    createTextVNode(" \u3002 ")
                  ])
                ]),
                _: 1
              }, 8, ["title"]),
              createVNode(_component_el_step, {
                title: `${("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME")}${_ctx.$t("friendLinks.reviewReply")}`
              }, {
                description: withCtx(() => [
                  createVNode("p", {
                    style: { "color": "var(--el-color-info)" },
                    class: "text-sm my-3 mb-12"
                  }, toDisplayString(_ctx.$t("friendLinks.reviewNotice")), 1)
                ]),
                _: 1
              }, 8, ["title"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div></div>`);
      _push(ssrRenderComponent(_component_Footer, null, null, _parent));
      _push(`<!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/about/links-template/template1.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=template1-CkutLCQ7.mjs.map
