import { E as ElButton } from './index-DAGKwXun.mjs';
import { defineComponent, reactive, computed, toRefs, openBlock, createElementBlock, normalizeClass, unref, normalizeStyle, createVNode, withCtx, createElementVNode, toDisplayString, h, provide, createBlock, createCommentVNode, Fragment, renderList, withModifiers, useSSRContext, inject, ref, watch, shallowRef, watchEffect, mergeProps, createTextVNode, nextTick } from 'vue';
import { b as useAriaProps, e as useEventListener } from './index-Bsw34X3V.mjs';
import { E as ElInputNumber } from './el-input-number-CmZzWcRk.mjs';
import { a as Ee, E as ElTooltip } from './el-popper-UPN36dDp.mjs';
import { f as buildProps, o as definePropType, N as useSizeProp, i as useNamespace, y as isString_1, J as useLocale, l as withInstall, _ as _export_sfc, L as isNumber, x as isArray_1, C as throwError, A as debugWarn, aC as useApiFetch } from './server.mjs';
import { U as UPDATE_MODEL_EVENT, I as INPUT_EVENT, C as CHANGE_EVENT } from './event-BZTOGHfp.mjs';
import { _ as _export_sfc$1 } from './plugin-vue_export-helper-BqDg8bah.mjs';
import { E as EVENT_CODE } from './aria-DJRDfGoO.mjs';
import { d as debounce } from './debounce-D9AigEKf.mjs';
import { b as useFormItemInputId, u as useFormSize, a as useFormItem } from './use-form-common-props-CxP3g5hW.mjs';
import { ssrRenderAttrs, ssrRenderList, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
import { s as serverBuyStore } from './index-D9U9NbXl.mjs';
import './index-dSYMWh-4.mjs';
import './index-DoDd4e0d.mjs';
import './icon-DoeDBwWE.mjs';
import './el-input-hM2Q5bPN.mjs';
import './typescript-D6L75muK.mjs';
import './index-ClO4LGYP.mjs';
import './constants-BXBCHRH4.mjs';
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
import './usePush-DCu1BBaX.mjs';
import './index-DGORNb70.mjs';

const sliderContextKey = Symbol("sliderContextKey");
const sliderProps = buildProps({
  modelValue: {
    type: definePropType([Number, Array]),
    default: 0
  },
  id: {
    type: String,
    default: void 0
  },
  min: {
    type: Number,
    default: 0
  },
  max: {
    type: Number,
    default: 100
  },
  step: {
    type: Number,
    default: 1
  },
  showInput: Boolean,
  showInputControls: {
    type: Boolean,
    default: true
  },
  size: useSizeProp,
  inputSize: useSizeProp,
  showStops: Boolean,
  showTooltip: {
    type: Boolean,
    default: true
  },
  formatTooltip: {
    type: definePropType(Function),
    default: void 0
  },
  disabled: Boolean,
  range: Boolean,
  vertical: Boolean,
  height: String,
  debounce: {
    type: Number,
    default: 300
  },
  rangeStartLabel: {
    type: String,
    default: void 0
  },
  rangeEndLabel: {
    type: String,
    default: void 0
  },
  formatValueText: {
    type: definePropType(Function),
    default: void 0
  },
  tooltipClass: {
    type: String,
    default: void 0
  },
  placement: {
    type: String,
    values: Ee,
    default: "top"
  },
  marks: {
    type: definePropType(Object)
  },
  validateEvent: {
    type: Boolean,
    default: true
  },
  persistent: {
    type: Boolean,
    default: true
  },
  ...useAriaProps(["ariaLabel"])
});
const isValidValue = (value) => isNumber(value) || isArray_1(value) && value.every(isNumber);
const sliderEmits = {
  [UPDATE_MODEL_EVENT]: isValidValue,
  [INPUT_EVENT]: isValidValue,
  [CHANGE_EVENT]: isValidValue
};
const sliderButtonProps = buildProps({
  modelValue: {
    type: Number,
    default: 0
  },
  vertical: Boolean,
  tooltipClass: String,
  placement: {
    type: String,
    values: Ee,
    default: "top"
  }
});
const sliderButtonEmits = {
  [UPDATE_MODEL_EVENT]: (value) => isNumber(value)
};
const useTooltip = (props, formatTooltip, showTooltip) => {
  const tooltip = ref();
  const tooltipVisible = ref(false);
  const enableFormat = computed(() => {
    return formatTooltip.value instanceof Function;
  });
  const formatValue = computed(() => {
    return enableFormat.value && formatTooltip.value(props.modelValue) || props.modelValue;
  });
  const displayTooltip = debounce(() => {
    showTooltip.value && (tooltipVisible.value = true);
  }, 50);
  const hideTooltip = debounce(() => {
    showTooltip.value && (tooltipVisible.value = false);
  }, 50);
  return {
    tooltip,
    tooltipVisible,
    formatValue,
    displayTooltip,
    hideTooltip
  };
};
const useSliderButton = (props, initData, emit) => {
  const {
    disabled,
    min,
    max,
    step,
    showTooltip,
    persistent,
    precision,
    sliderSize,
    formatTooltip,
    emitChange,
    resetSize,
    updateDragging
  } = inject(sliderContextKey);
  const { tooltip, tooltipVisible, formatValue, displayTooltip, hideTooltip } = useTooltip(props, formatTooltip, showTooltip);
  const button = ref();
  const currentPosition = computed(() => {
    return `${(props.modelValue - min.value) / (max.value - min.value) * 100}%`;
  });
  const wrapperStyle = computed(() => {
    return props.vertical ? { bottom: currentPosition.value } : { left: currentPosition.value };
  });
  const handleMouseEnter = () => {
    initData.hovering = true;
    displayTooltip();
  };
  const handleMouseLeave = () => {
    initData.hovering = false;
    if (!initData.dragging) {
      hideTooltip();
    }
  };
  const onButtonDown = (event) => {
    if (disabled.value)
      return;
    event.preventDefault();
    onDragStart(event);
    (void 0).addEventListener("mousemove", onDragging);
    (void 0).addEventListener("touchmove", onDragging);
    (void 0).addEventListener("mouseup", onDragEnd);
    (void 0).addEventListener("touchend", onDragEnd);
    (void 0).addEventListener("contextmenu", onDragEnd);
    button.value.focus();
  };
  const incrementPosition = (amount) => {
    if (disabled.value)
      return;
    initData.newPosition = Number.parseFloat(currentPosition.value) + amount / (max.value - min.value) * 100;
    setPosition(initData.newPosition);
    emitChange();
  };
  const onLeftKeyDown = () => {
    incrementPosition(-step.value);
  };
  const onRightKeyDown = () => {
    incrementPosition(step.value);
  };
  const onPageDownKeyDown = () => {
    incrementPosition(-step.value * 4);
  };
  const onPageUpKeyDown = () => {
    incrementPosition(step.value * 4);
  };
  const onHomeKeyDown = () => {
    if (disabled.value)
      return;
    setPosition(0);
    emitChange();
  };
  const onEndKeyDown = () => {
    if (disabled.value)
      return;
    setPosition(100);
    emitChange();
  };
  const onKeyDown = (event) => {
    let isPreventDefault = true;
    switch (event.code) {
      case EVENT_CODE.left:
      case EVENT_CODE.down:
        onLeftKeyDown();
        break;
      case EVENT_CODE.right:
      case EVENT_CODE.up:
        onRightKeyDown();
        break;
      case EVENT_CODE.home:
        onHomeKeyDown();
        break;
      case EVENT_CODE.end:
        onEndKeyDown();
        break;
      case EVENT_CODE.pageDown:
        onPageDownKeyDown();
        break;
      case EVENT_CODE.pageUp:
        onPageUpKeyDown();
        break;
      default:
        isPreventDefault = false;
        break;
    }
    isPreventDefault && event.preventDefault();
  };
  const getClientXY = (event) => {
    let clientX;
    let clientY;
    if (event.type.startsWith("touch")) {
      clientY = event.touches[0].clientY;
      clientX = event.touches[0].clientX;
    } else {
      clientY = event.clientY;
      clientX = event.clientX;
    }
    return {
      clientX,
      clientY
    };
  };
  const onDragStart = (event) => {
    initData.dragging = true;
    initData.isClick = true;
    const { clientX, clientY } = getClientXY(event);
    if (props.vertical) {
      initData.startY = clientY;
    } else {
      initData.startX = clientX;
    }
    initData.startPosition = Number.parseFloat(currentPosition.value);
    initData.newPosition = initData.startPosition;
  };
  const onDragging = (event) => {
    if (initData.dragging) {
      initData.isClick = false;
      displayTooltip();
      resetSize();
      let diff;
      const { clientX, clientY } = getClientXY(event);
      if (props.vertical) {
        initData.currentY = clientY;
        diff = (initData.startY - initData.currentY) / sliderSize.value * 100;
      } else {
        initData.currentX = clientX;
        diff = (initData.currentX - initData.startX) / sliderSize.value * 100;
      }
      initData.newPosition = initData.startPosition + diff;
      setPosition(initData.newPosition);
    }
  };
  const onDragEnd = () => {
    if (initData.dragging) {
      setTimeout(() => {
        initData.dragging = false;
        if (!initData.hovering) {
          hideTooltip();
        }
        if (!initData.isClick) {
          setPosition(initData.newPosition);
        }
        emitChange();
      }, 0);
      (void 0).removeEventListener("mousemove", onDragging);
      (void 0).removeEventListener("touchmove", onDragging);
      (void 0).removeEventListener("mouseup", onDragEnd);
      (void 0).removeEventListener("touchend", onDragEnd);
      (void 0).removeEventListener("contextmenu", onDragEnd);
    }
  };
  const setPosition = async (newPosition) => {
    if (newPosition === null || Number.isNaN(+newPosition))
      return;
    if (newPosition < 0) {
      newPosition = 0;
    } else if (newPosition > 100) {
      newPosition = 100;
    }
    const lengthPerStep = 100 / ((max.value - min.value) / step.value);
    const steps = Math.round(newPosition / lengthPerStep);
    let value = steps * lengthPerStep * (max.value - min.value) * 0.01 + min.value;
    value = Number.parseFloat(value.toFixed(precision.value));
    if (value !== props.modelValue) {
      emit(UPDATE_MODEL_EVENT, value);
    }
    if (!initData.dragging && props.modelValue !== initData.oldValue) {
      initData.oldValue = props.modelValue;
    }
    await nextTick();
    initData.dragging && displayTooltip();
    tooltip.value.updatePopper();
  };
  watch(() => initData.dragging, (val) => {
    updateDragging(val);
  });
  useEventListener(button, "touchstart", onButtonDown, { passive: false });
  return {
    disabled,
    button,
    tooltip,
    tooltipVisible,
    showTooltip,
    persistent,
    wrapperStyle,
    formatValue,
    handleMouseEnter,
    handleMouseLeave,
    onButtonDown,
    onKeyDown,
    setPosition
  };
};
const __default__$1 = defineComponent({
  name: "ElSliderButton"
});
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  ...__default__$1,
  props: sliderButtonProps,
  emits: sliderButtonEmits,
  setup(__props, { expose, emit }) {
    const props = __props;
    const ns = useNamespace("slider");
    const initData = reactive({
      hovering: false,
      dragging: false,
      isClick: false,
      startX: 0,
      currentX: 0,
      startY: 0,
      currentY: 0,
      startPosition: 0,
      newPosition: 0,
      oldValue: props.modelValue
    });
    const tooltipPersistent = computed(() => !showTooltip.value ? false : persistent.value);
    const {
      disabled,
      button,
      tooltip,
      showTooltip,
      persistent,
      tooltipVisible,
      wrapperStyle,
      formatValue,
      handleMouseEnter,
      handleMouseLeave,
      onButtonDown,
      onKeyDown,
      setPosition
    } = useSliderButton(props, initData, emit);
    const { hovering, dragging } = toRefs(initData);
    expose({
      onButtonDown,
      onKeyDown,
      setPosition,
      hovering,
      dragging
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        ref_key: "button",
        ref: button,
        class: normalizeClass([unref(ns).e("button-wrapper"), { hover: unref(hovering), dragging: unref(dragging) }]),
        style: normalizeStyle(unref(wrapperStyle)),
        tabindex: unref(disabled) ? -1 : 0,
        onMouseenter: unref(handleMouseEnter),
        onMouseleave: unref(handleMouseLeave),
        onMousedown: unref(onButtonDown),
        onFocus: unref(handleMouseEnter),
        onBlur: unref(handleMouseLeave),
        onKeydown: unref(onKeyDown)
      }, [
        createVNode(unref(ElTooltip), {
          ref_key: "tooltip",
          ref: tooltip,
          visible: unref(tooltipVisible),
          placement: _ctx.placement,
          "fallback-placements": ["top", "bottom", "right", "left"],
          "stop-popper-mouse-event": false,
          "popper-class": _ctx.tooltipClass,
          disabled: !unref(showTooltip),
          persistent: unref(tooltipPersistent)
        }, {
          content: withCtx(() => [
            createElementVNode("span", null, toDisplayString(unref(formatValue)), 1)
          ]),
          default: withCtx(() => [
            createElementVNode("div", {
              class: normalizeClass([unref(ns).e("button"), { hover: unref(hovering), dragging: unref(dragging) }])
            }, null, 2)
          ]),
          _: 1
        }, 8, ["visible", "placement", "popper-class", "disabled", "persistent"])
      ], 46, ["tabindex", "onMouseenter", "onMouseleave", "onMousedown", "onFocus", "onBlur", "onKeydown"]);
    };
  }
});
var SliderButton = /* @__PURE__ */ _export_sfc$1(_sfc_main$2, [["__file", "button.vue"]]);
const sliderMarkerProps = buildProps({
  mark: {
    type: definePropType([String, Object]),
    default: void 0
  }
});
var SliderMarker = defineComponent({
  name: "ElSliderMarker",
  props: sliderMarkerProps,
  setup(props) {
    const ns = useNamespace("slider");
    const label = computed(() => {
      return isString_1(props.mark) ? props.mark : props.mark.label;
    });
    const style = computed(() => isString_1(props.mark) ? void 0 : props.mark.style);
    return () => h("div", {
      class: ns.e("marks-text"),
      style: style.value
    }, label.value);
  }
});
const useSlide = (props, initData, emit) => {
  const { form: elForm, formItem: elFormItem } = useFormItem();
  const slider = shallowRef();
  const firstButton = ref();
  const secondButton = ref();
  const buttonRefs = {
    firstButton,
    secondButton
  };
  const sliderDisabled = computed(() => {
    return props.disabled || (elForm == null ? void 0 : elForm.disabled) || false;
  });
  const minValue = computed(() => {
    return Math.min(initData.firstValue, initData.secondValue);
  });
  const maxValue = computed(() => {
    return Math.max(initData.firstValue, initData.secondValue);
  });
  const barSize = computed(() => {
    return props.range ? `${100 * (maxValue.value - minValue.value) / (props.max - props.min)}%` : `${100 * (initData.firstValue - props.min) / (props.max - props.min)}%`;
  });
  const barStart = computed(() => {
    return props.range ? `${100 * (minValue.value - props.min) / (props.max - props.min)}%` : "0%";
  });
  const runwayStyle = computed(() => {
    return props.vertical ? { height: props.height } : {};
  });
  const barStyle = computed(() => {
    return props.vertical ? {
      height: barSize.value,
      bottom: barStart.value
    } : {
      width: barSize.value,
      left: barStart.value
    };
  });
  const resetSize = () => {
    if (slider.value) {
      initData.sliderSize = slider.value[`client${props.vertical ? "Height" : "Width"}`];
    }
  };
  const getButtonRefByPercent = (percent) => {
    const targetValue = props.min + percent * (props.max - props.min) / 100;
    if (!props.range) {
      return firstButton;
    }
    let buttonRefName;
    if (Math.abs(minValue.value - targetValue) < Math.abs(maxValue.value - targetValue)) {
      buttonRefName = initData.firstValue < initData.secondValue ? "firstButton" : "secondButton";
    } else {
      buttonRefName = initData.firstValue > initData.secondValue ? "firstButton" : "secondButton";
    }
    return buttonRefs[buttonRefName];
  };
  const setPosition = (percent) => {
    const buttonRef = getButtonRefByPercent(percent);
    buttonRef.value.setPosition(percent);
    return buttonRef;
  };
  const setFirstValue = (firstValue) => {
    initData.firstValue = firstValue != null ? firstValue : props.min;
    _emit(props.range ? [minValue.value, maxValue.value] : firstValue != null ? firstValue : props.min);
  };
  const setSecondValue = (secondValue) => {
    initData.secondValue = secondValue;
    if (props.range) {
      _emit([minValue.value, maxValue.value]);
    }
  };
  const _emit = (val) => {
    emit(UPDATE_MODEL_EVENT, val);
    emit(INPUT_EVENT, val);
  };
  const emitChange = async () => {
    await nextTick();
    emit(CHANGE_EVENT, props.range ? [minValue.value, maxValue.value] : props.modelValue);
  };
  const handleSliderPointerEvent = (event) => {
    var _a, _b, _c, _d, _e, _f;
    if (sliderDisabled.value || initData.dragging)
      return;
    resetSize();
    let newPercent = 0;
    if (props.vertical) {
      const clientY = (_c = (_b = (_a = event.touches) == null ? void 0 : _a.item(0)) == null ? void 0 : _b.clientY) != null ? _c : event.clientY;
      const sliderOffsetBottom = slider.value.getBoundingClientRect().bottom;
      newPercent = (sliderOffsetBottom - clientY) / initData.sliderSize * 100;
    } else {
      const clientX = (_f = (_e = (_d = event.touches) == null ? void 0 : _d.item(0)) == null ? void 0 : _e.clientX) != null ? _f : event.clientX;
      const sliderOffsetLeft = slider.value.getBoundingClientRect().left;
      newPercent = (clientX - sliderOffsetLeft) / initData.sliderSize * 100;
    }
    if (newPercent < 0 || newPercent > 100)
      return;
    return setPosition(newPercent);
  };
  const onSliderWrapperPrevent = (event) => {
    var _a, _b;
    if (((_a = buttonRefs["firstButton"].value) == null ? void 0 : _a.dragging) || ((_b = buttonRefs["secondButton"].value) == null ? void 0 : _b.dragging)) {
      event.preventDefault();
    }
  };
  const onSliderDown = async (event) => {
    const buttonRef = handleSliderPointerEvent(event);
    if (buttonRef) {
      await nextTick();
      buttonRef.value.onButtonDown(event);
    }
  };
  const onSliderClick = (event) => {
    const buttonRef = handleSliderPointerEvent(event);
    if (buttonRef) {
      emitChange();
    }
  };
  const onSliderMarkerDown = (position) => {
    if (sliderDisabled.value || initData.dragging)
      return;
    setPosition(position);
  };
  return {
    elFormItem,
    slider,
    firstButton,
    secondButton,
    sliderDisabled,
    minValue,
    maxValue,
    runwayStyle,
    barStyle,
    resetSize,
    setPosition,
    emitChange,
    onSliderWrapperPrevent,
    onSliderClick,
    onSliderDown,
    onSliderMarkerDown,
    setFirstValue,
    setSecondValue
  };
};
const useStops = (props, initData, minValue, maxValue) => {
  const stops = computed(() => {
    if (!props.showStops || props.min > props.max)
      return [];
    if (props.step === 0) {
      return [];
    }
    const stopCount = (props.max - props.min) / props.step;
    const stepWidth = 100 * props.step / (props.max - props.min);
    const result = Array.from({ length: stopCount - 1 }).map((_, index) => (index + 1) * stepWidth);
    if (props.range) {
      return result.filter((step) => {
        return step < 100 * (minValue.value - props.min) / (props.max - props.min) || step > 100 * (maxValue.value - props.min) / (props.max - props.min);
      });
    } else {
      return result.filter((step) => step > 100 * (initData.firstValue - props.min) / (props.max - props.min));
    }
  });
  const getStopStyle = (position) => {
    return props.vertical ? { bottom: `${position}%` } : { left: `${position}%` };
  };
  return {
    stops,
    getStopStyle
  };
};
const useMarks = (props) => {
  return computed(() => {
    if (!props.marks) {
      return [];
    }
    const marksKeys = Object.keys(props.marks);
    return marksKeys.map(Number.parseFloat).sort((a, b) => a - b).filter((point) => point <= props.max && point >= props.min).map((point) => ({
      point,
      position: (point - props.min) * 100 / (props.max - props.min),
      mark: props.marks[point]
    }));
  });
};
const useWatch = (props, initData, minValue, maxValue, emit, elFormItem) => {
  const _emit = (val) => {
    emit(UPDATE_MODEL_EVENT, val);
    emit(INPUT_EVENT, val);
  };
  const valueChanged = () => {
    if (props.range) {
      return ![minValue.value, maxValue.value].every((item, index) => item === initData.oldValue[index]);
    } else {
      return props.modelValue !== initData.oldValue;
    }
  };
  const setValues = () => {
    var _a, _b;
    if (props.min > props.max) {
      throwError("Slider", "min should not be greater than max.");
    }
    const val = props.modelValue;
    if (props.range && isArray_1(val)) {
      if (val[1] < props.min) {
        _emit([props.min, props.min]);
      } else if (val[0] > props.max) {
        _emit([props.max, props.max]);
      } else if (val[0] < props.min) {
        _emit([props.min, val[1]]);
      } else if (val[1] > props.max) {
        _emit([val[0], props.max]);
      } else {
        initData.firstValue = val[0];
        initData.secondValue = val[1];
        if (valueChanged()) {
          if (props.validateEvent) {
            (_a = elFormItem == null ? void 0 : elFormItem.validate) == null ? void 0 : _a.call(elFormItem, "change").catch((err) => debugWarn());
          }
          initData.oldValue = val.slice();
        }
      }
    } else if (!props.range && isNumber(val) && !Number.isNaN(val)) {
      if (val < props.min) {
        _emit(props.min);
      } else if (val > props.max) {
        _emit(props.max);
      } else {
        initData.firstValue = val;
        if (valueChanged()) {
          if (props.validateEvent) {
            (_b = elFormItem == null ? void 0 : elFormItem.validate) == null ? void 0 : _b.call(elFormItem, "change").catch((err) => debugWarn());
          }
          initData.oldValue = val;
        }
      }
    }
  };
  setValues();
  watch(() => initData.dragging, (val) => {
    if (!val) {
      setValues();
    }
  });
  watch(() => props.modelValue, (val, oldVal) => {
    if (initData.dragging || isArray_1(val) && isArray_1(oldVal) && val.every((item, index) => item === oldVal[index]) && initData.firstValue === val[0] && initData.secondValue === val[1]) {
      return;
    }
    setValues();
  }, {
    deep: true
  });
  watch(() => [props.min, props.max], () => {
    setValues();
  });
};
const useLifecycle = (props, initData, resetSize) => {
  const sliderWrapper = ref();
  return {
    sliderWrapper
  };
};
const __default__ = defineComponent({
  name: "ElSlider"
});
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  ...__default__,
  props: sliderProps,
  emits: sliderEmits,
  setup(__props, { expose, emit }) {
    const props = __props;
    const ns = useNamespace("slider");
    const { t } = useLocale();
    const initData = reactive({
      firstValue: 0,
      secondValue: 0,
      oldValue: 0,
      dragging: false,
      sliderSize: 1
    });
    const {
      elFormItem,
      slider,
      firstButton,
      secondButton,
      sliderDisabled,
      minValue,
      maxValue,
      runwayStyle,
      barStyle,
      resetSize,
      emitChange,
      onSliderWrapperPrevent,
      onSliderClick,
      onSliderDown,
      onSliderMarkerDown,
      setFirstValue,
      setSecondValue
    } = useSlide(props, initData, emit);
    const { stops, getStopStyle } = useStops(props, initData, minValue, maxValue);
    const { inputId, isLabeledByFormItem } = useFormItemInputId(props, {
      formItemContext: elFormItem
    });
    const sliderWrapperSize = useFormSize();
    const sliderInputSize = computed(() => props.inputSize || sliderWrapperSize.value);
    const groupLabel = computed(() => {
      return props.ariaLabel || t("el.slider.defaultLabel", {
        min: props.min,
        max: props.max
      });
    });
    const firstButtonLabel = computed(() => {
      if (props.range) {
        return props.rangeStartLabel || t("el.slider.defaultRangeStartLabel");
      } else {
        return groupLabel.value;
      }
    });
    const firstValueText = computed(() => {
      return props.formatValueText ? props.formatValueText(firstValue.value) : `${firstValue.value}`;
    });
    const secondButtonLabel = computed(() => {
      return props.rangeEndLabel || t("el.slider.defaultRangeEndLabel");
    });
    const secondValueText = computed(() => {
      return props.formatValueText ? props.formatValueText(secondValue.value) : `${secondValue.value}`;
    });
    const sliderKls = computed(() => [
      ns.b(),
      ns.m(sliderWrapperSize.value),
      ns.is("vertical", props.vertical),
      { [ns.m("with-input")]: props.showInput }
    ]);
    const markList = useMarks(props);
    useWatch(props, initData, minValue, maxValue, emit, elFormItem);
    const precision = computed(() => {
      const precisions = [props.min, props.max, props.step].map((item) => {
        const decimal = `${item}`.split(".")[1];
        return decimal ? decimal.length : 0;
      });
      return Math.max.apply(null, precisions);
    });
    const { sliderWrapper } = useLifecycle();
    const { firstValue, secondValue, sliderSize } = toRefs(initData);
    const updateDragging = (val) => {
      initData.dragging = val;
    };
    useEventListener(sliderWrapper, "touchstart", onSliderWrapperPrevent, {
      passive: false
    });
    useEventListener(sliderWrapper, "touchmove", onSliderWrapperPrevent, {
      passive: false
    });
    provide(sliderContextKey, {
      ...toRefs(props),
      sliderSize,
      disabled: sliderDisabled,
      precision,
      emitChange,
      resetSize,
      updateDragging
    });
    expose({
      onSliderClick
    });
    return (_ctx, _cache) => {
      var _a, _b;
      return openBlock(), createElementBlock("div", {
        id: _ctx.range ? unref(inputId) : void 0,
        ref_key: "sliderWrapper",
        ref: sliderWrapper,
        class: normalizeClass(unref(sliderKls)),
        role: _ctx.range ? "group" : void 0,
        "aria-label": _ctx.range && !unref(isLabeledByFormItem) ? unref(groupLabel) : void 0,
        "aria-labelledby": _ctx.range && unref(isLabeledByFormItem) ? (_a = unref(elFormItem)) == null ? void 0 : _a.labelId : void 0
      }, [
        createElementVNode("div", {
          ref_key: "slider",
          ref: slider,
          class: normalizeClass([
            unref(ns).e("runway"),
            { "show-input": _ctx.showInput && !_ctx.range },
            unref(ns).is("disabled", unref(sliderDisabled))
          ]),
          style: normalizeStyle(unref(runwayStyle)),
          onMousedown: unref(onSliderDown),
          onTouchstartPassive: unref(onSliderDown)
        }, [
          createElementVNode("div", {
            class: normalizeClass(unref(ns).e("bar")),
            style: normalizeStyle(unref(barStyle))
          }, null, 6),
          createVNode(SliderButton, {
            id: !_ctx.range ? unref(inputId) : void 0,
            ref_key: "firstButton",
            ref: firstButton,
            "model-value": unref(firstValue),
            vertical: _ctx.vertical,
            "tooltip-class": _ctx.tooltipClass,
            placement: _ctx.placement,
            role: "slider",
            "aria-label": _ctx.range || !unref(isLabeledByFormItem) ? unref(firstButtonLabel) : void 0,
            "aria-labelledby": !_ctx.range && unref(isLabeledByFormItem) ? (_b = unref(elFormItem)) == null ? void 0 : _b.labelId : void 0,
            "aria-valuemin": _ctx.min,
            "aria-valuemax": _ctx.range ? unref(secondValue) : _ctx.max,
            "aria-valuenow": unref(firstValue),
            "aria-valuetext": unref(firstValueText),
            "aria-orientation": _ctx.vertical ? "vertical" : "horizontal",
            "aria-disabled": unref(sliderDisabled),
            "onUpdate:modelValue": unref(setFirstValue)
          }, null, 8, ["id", "model-value", "vertical", "tooltip-class", "placement", "aria-label", "aria-labelledby", "aria-valuemin", "aria-valuemax", "aria-valuenow", "aria-valuetext", "aria-orientation", "aria-disabled", "onUpdate:modelValue"]),
          _ctx.range ? (openBlock(), createBlock(SliderButton, {
            key: 0,
            ref_key: "secondButton",
            ref: secondButton,
            "model-value": unref(secondValue),
            vertical: _ctx.vertical,
            "tooltip-class": _ctx.tooltipClass,
            placement: _ctx.placement,
            role: "slider",
            "aria-label": unref(secondButtonLabel),
            "aria-valuemin": unref(firstValue),
            "aria-valuemax": _ctx.max,
            "aria-valuenow": unref(secondValue),
            "aria-valuetext": unref(secondValueText),
            "aria-orientation": _ctx.vertical ? "vertical" : "horizontal",
            "aria-disabled": unref(sliderDisabled),
            "onUpdate:modelValue": unref(setSecondValue)
          }, null, 8, ["model-value", "vertical", "tooltip-class", "placement", "aria-label", "aria-valuemin", "aria-valuemax", "aria-valuenow", "aria-valuetext", "aria-orientation", "aria-disabled", "onUpdate:modelValue"])) : createCommentVNode("v-if", true),
          _ctx.showStops ? (openBlock(), createElementBlock("div", { key: 1 }, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(stops), (item, key) => {
              return openBlock(), createElementBlock("div", {
                key,
                class: normalizeClass(unref(ns).e("stop")),
                style: normalizeStyle(unref(getStopStyle)(item))
              }, null, 6);
            }), 128))
          ])) : createCommentVNode("v-if", true),
          unref(markList).length > 0 ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [
            createElementVNode("div", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(markList), (item, key) => {
                return openBlock(), createElementBlock("div", {
                  key,
                  style: normalizeStyle(unref(getStopStyle)(item.position)),
                  class: normalizeClass([unref(ns).e("stop"), unref(ns).e("marks-stop")])
                }, null, 6);
              }), 128))
            ]),
            createElementVNode("div", {
              class: normalizeClass(unref(ns).e("marks"))
            }, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(markList), (item, key) => {
                return openBlock(), createBlock(unref(SliderMarker), {
                  key,
                  mark: item.mark,
                  style: normalizeStyle(unref(getStopStyle)(item.position)),
                  onMousedown: withModifiers(($event) => unref(onSliderMarkerDown)(item.position), ["stop"])
                }, null, 8, ["mark", "style", "onMousedown"]);
              }), 128))
            ], 2)
          ], 64)) : createCommentVNode("v-if", true)
        ], 46, ["onMousedown", "onTouchstartPassive"]),
        _ctx.showInput && !_ctx.range ? (openBlock(), createBlock(unref(ElInputNumber), {
          key: 0,
          ref: "input",
          "model-value": unref(firstValue),
          class: normalizeClass(unref(ns).e("input")),
          step: _ctx.step,
          disabled: unref(sliderDisabled),
          controls: _ctx.showInputControls,
          min: _ctx.min,
          max: _ctx.max,
          precision: unref(precision),
          debounce: _ctx.debounce,
          size: unref(sliderInputSize),
          "onUpdate:modelValue": unref(setFirstValue),
          onChange: unref(emitChange)
        }, null, 8, ["model-value", "class", "step", "disabled", "controls", "min", "max", "precision", "debounce", "size", "onUpdate:modelValue", "onChange"])) : createCommentVNode("v-if", true)
      ], 10, ["id", "role", "aria-label", "aria-labelledby"]);
    };
  }
});
var Slider = /* @__PURE__ */ _export_sfc$1(_sfc_main$1, [["__file", "slider.vue"]]);
const ElSlider = withInstall(Slider);
function generateRandomPassword() {
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const passwordLength = 12;
  let password = "";
  for (let i = 0; i < passwordLength; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    password += characters.charAt(randomIndex);
  }
  return password;
}
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "config",
  __ssrInlineRender: true,
  setup(__props) {
    const serverBuy = serverBuyStore();
    const dataDisk = ref(0);
    const bandwidth = ref(0);
    const cpus = ref([]);
    const memories = ref([]);
    const defenses = ref([]);
    const setActive = async (selectedIndex, arr, type) => {
      console.log(arr, "OOOOOOOO");
      if (type === "cpu") {
        await getLineCpu(arr[selectedIndex]);
        memories.value[0].active = true;
        cpus.value.forEach((item, index) => {
          item.active = index === selectedIndex;
          if (item.active) {
            serverBuy.collectConfig.cpu = item.v;
            serverBuy.userServerConf.cpu = item.v;
          }
        });
      } else if (type === "memory") {
        memories.value.forEach((item, index) => {
          item.active = index === selectedIndex;
          if (item.active) {
            serverBuy.collectConfig.ram = item.v;
            serverBuy.userServerConf.ram = item.v;
          }
        });
      } else if (type === "defense") {
        defenses.value.forEach((item, index) => {
          item.active = index === selectedIndex;
          if (item.active) {
            serverBuy.collectConfig.defense = item.v;
          }
        });
      }
    };
    const getLineCpu = async (item) => {
      var _a;
      console.log(item);
      if (serverBuy.lineDetail) {
        const { data: res } = await useApiFetch("/member/line/sku/cpu", {
          params: {
            lineId: (_a = serverBuy.lineDetail) == null ? void 0 : _a.id,
            cpu: item.v
          }
        });
        console.log(res, "\u67E5\u8BE2\u7EBF\u8DEF\u4E0B\u7684cpu");
        if (res.code === 200) {
          memories.value = res.data.map((item2) => {
            return { name: item2.ram + "G", active: false, id: item2.id, v: item2.ram };
          });
        }
      }
    };
    const initData = async () => {
      var _a, _b;
      const uniqueCpus = /* @__PURE__ */ new Map();
      (_a = serverBuy.lineDetail) == null ? void 0 : _a.serverLineSkuList.forEach((item) => {
        if (!uniqueCpus.has(item.cpu)) {
          uniqueCpus.set(item.cpu, { name: item.cpu + "\u6838", active: false, id: item.id, v: item.cpu });
        }
      });
      cpus.value = Array.from(uniqueCpus.values());
      if (cpus.value.length > 0) {
        await getLineCpu(cpus.value[0]);
        memories.value[0].active = true;
        if (serverBuy.lineDetail) {
          defenses.value = (_b = serverBuy.lineDetail) == null ? void 0 : _b.defenseSize.split(",").map((item) => ({ name: item + "G", active: false, v: Number(item) }));
          defenses.value[0].active = true;
          cpus.value[0].active = true;
          dataDisk.value = serverBuy.lineDetail.hardDiskMinSize;
          bandwidth.value = serverBuy.lineDetail.bandwidthFreeSize;
        }
        cpus.value.forEach((item) => {
          if (item.active) {
            serverBuy.collectConfig.cpu = item.v;
            serverBuy.userServerConf.cpu = item.v;
          }
        });
      }
      if (memories.value.length > 0) {
        memories.value.forEach((item) => {
          if (item.active) {
            serverBuy.collectConfig.ram = item.v;
            serverBuy.userServerConf.ram = item.v;
          }
        });
      }
      if (defenses.value.length > 0) {
        defenses.value.forEach((item) => {
          if (item.active) {
            console.log(item.v, "\u5BFB\u627E\u9632\u5FA1\u5CF0\u503C");
            serverBuy.collectConfig.defense = item.v;
          }
        });
      }
      let n = generateRandomPassword();
      serverBuy.collectConfig.loginPassword = n;
      serverBuy.collectConfig.loginPassword2 = n;
    };
    watchEffect(() => {
      initData();
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d, _e;
      const _component_el_button = ElButton;
      const _component_el_slider = ElSlider;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "config-select p-6 bg-white rounded-xl shadow-sm" }, _attrs))} data-v-90d22ad8><h2 class="section-title text-2xl font-bold text-[#1e293b] mb-6 animate-fade-in-up" data-v-90d22ad8>\u9009\u62E9\u914D\u7F6E</h2><div class="config-row flex mb-6 items-center" data-v-90d22ad8><div class="row-label w-[80px] md:w-[100px] text-sm text-[#1e293b]" data-v-90d22ad8>I/O\u4F18\u5316</div><div class="row-content flex-1" data-v-90d22ad8><div class="io-option" data-v-90d22ad8><span class="io-text px-3 py-1.5 text-sm text-[#0066ff] bg-[#f0f7ff] rounded font-medium" data-v-90d22ad8>\u514D\u8D39\u5F00\u542F</span></div></div></div><div class="config-row flex mb-6 items-center" data-v-90d22ad8><div class="row-label w-[80px] md:w-[100px] text-sm text-[#1e293b]" data-v-90d22ad8>CPU\uFF1A</div><div class="row-content flex-1" data-v-90d22ad8><div class="grid grid-cols-2 md:grid-cols-10 gap-3 w-full" data-v-90d22ad8>`);
      if (unref(serverBuy).lineDetail) {
        _push(`<!--[-->`);
        ssrRenderList(cpus.value, (cpu, index) => {
          _push(ssrRenderComponent(_component_el_button, {
            key: index,
            onClick: ($event) => setActive(index, cpus.value, "cpu"),
            class: [
              cpu.active ? "isactive" : "",
              "option-btn min-h-[39px] px-5 py-2 text-sm border border-[#e2e8f0]/80 bg-gradient-to-b from-white to-[#f8fafc] text-[#64748b] rounded-lg transition-all",
              "hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#0066ff]/10"
            ],
            plain: true
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(cpu.name)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(cpu.name), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]-->`);
      } else {
        _push(ssrRenderComponent(_component_el_button, {
          class: [
            "option-btn min-h-[39px] px-5 py-2 text-sm border border-[#e2e8f0]/80 bg-gradient-to-b from-white to-[#f8fafc] text-[#64748b] rounded-lg transition-all",
            "hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#0066ff]/10"
          ],
          plain: true
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` \u6682\u65E0\u6570\u636E `);
            } else {
              return [
                createTextVNode(" \u6682\u65E0\u6570\u636E ")
              ];
            }
          }),
          _: 1
        }, _parent));
      }
      _push(`</div></div></div><div class="config-row flex mb-6 items-center" data-v-90d22ad8><div class="row-label w-[80px] md:w-[100px] text-sm text-[#1e293b]" data-v-90d22ad8>\u5185\u5B58\uFF1A</div><div class="row-content flex-1" data-v-90d22ad8><div class="grid grid-cols-2 md:grid-cols-10 gap-3 w-full" data-v-90d22ad8>`);
      if (unref(serverBuy).lineDetail) {
        _push(`<!--[-->`);
        ssrRenderList(memories.value, (memory, index) => {
          _push(ssrRenderComponent(_component_el_button, {
            key: index,
            onClick: ($event) => setActive(index, memories.value, "memory"),
            class: [
              memory.active ? "isactive" : "",
              "min-h-[39px] px-5 py-2 text-sm border border-[#e2e8f0]/80 bg-gradient-to-b from-white to-[#f8fafc] text-[#64748b] rounded-lg transition-all",
              "hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#0066ff]/10"
            ],
            plain: true
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(memory.name)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(memory.name), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]-->`);
      } else {
        _push(ssrRenderComponent(_component_el_button, {
          class: [
            "option-btn min-h-[39px] px-5 py-2 text-sm border border-[#e2e8f0]/80 bg-gradient-to-b from-white to-[#f8fafc] text-[#64748b] rounded-lg transition-all",
            "hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#0066ff]/10"
          ],
          plain: true
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` \u6682\u65E0\u6570\u636E `);
            } else {
              return [
                createTextVNode(" \u6682\u65E0\u6570\u636E ")
              ];
            }
          }),
          _: 1
        }, _parent));
      }
      _push(`</div></div></div><div class="config-row flex mb-6 items-center" data-v-90d22ad8><div class="row-label w-[80px] md:w-[100px] text-sm text-[#1e293b]" data-v-90d22ad8>\u7CFB\u7EDF\u76D8\uFF1A</div><div class="row-content flex-1" data-v-90d22ad8><div class="grid grid-cols-2 md:grid-cols-10 gap-3 w-full" data-v-90d22ad8>`);
      _push(ssrRenderComponent(_component_el_button, {
        type: "primary",
        class: "option-btn min-h-[39px] px-5 py-2 text-sm border border-[#e2e8f0]/80 rounded-lg transition-all",
        plain: true
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` \u514D\u8D39\u5F00\u542F `);
          } else {
            return [
              createTextVNode(" \u514D\u8D39\u5F00\u542F ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div><div class="config-row flex mb-6 items-center" data-v-90d22ad8><div class="row-label w-[80px] md:w-[100px] text-sm text-[#1e293b]" data-v-90d22ad8>\u9632\u5FA1\u5CF0\u503C\uFF1A</div><div class="row-content flex-1" data-v-90d22ad8><div class="grid grid-cols-2 md:grid-cols-10 gap-3 w-full" data-v-90d22ad8>`);
      if (unref(serverBuy).lineDetail) {
        _push(`<!--[-->`);
        ssrRenderList(defenses.value, (defense, index) => {
          _push(ssrRenderComponent(_component_el_button, {
            key: index,
            onClick: ($event) => setActive(index, defenses.value, "defense"),
            class: [
              defense.active ? "isactive" : "",
              "option-btn min-h-[39px] px-5 py-2 text-sm border border-[#e2e8f0]/80 bg-gradient-to-b from-white to-[#f8fafc] text-[#64748b] rounded-lg transition-all",
              "hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#0066ff]/10"
            ],
            plain: true
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(defense.name)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(defense.name), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]-->`);
      } else {
        _push(ssrRenderComponent(_component_el_button, {
          class: [
            "option-btn min-h-[39px] px-5 py-2 text-sm border border-[#e2e8f0]/80 bg-gradient-to-b from-white to-[#f8fafc] text-[#64748b] rounded-lg transition-all",
            "hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#0066ff]/10"
          ],
          plain: true
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` \u6682\u65E0\u6570\u636E `);
            } else {
              return [
                createTextVNode(" \u6682\u65E0\u6570\u636E ")
              ];
            }
          }),
          _: 1
        }, _parent));
      }
      _push(`</div></div></div><div class="config-row flex mb-6 items-center" data-v-90d22ad8><div class="row-label w-[80px] md:w-[100px] text-sm text-[#1e293b]" data-v-90d22ad8>\u6570\u636E\u76D8\uFF1A</div><div class="row-content flex-1" data-v-90d22ad8><div class="slider-container flex items-center gap-4" data-v-90d22ad8><div class="flex flex-col gap-6 w-full" data-v-90d22ad8>`);
      _push(ssrRenderComponent(_component_el_slider, {
        modelValue: unref(serverBuy).collectConfig.harddisks,
        "onUpdate:modelValue": ($event) => unref(serverBuy).collectConfig.harddisks = $event,
        min: (_a = unref(serverBuy).lineDetail) == null ? void 0 : _a.hardDiskMinSize,
        max: (_b = unref(serverBuy).lineDetail) == null ? void 0 : _b.hardDiskMaxSize,
        "show-input": "",
        step: (_c = unref(serverBuy).lineDetail) == null ? void 0 : _c.hardDiskStep,
        disabled: unref(serverBuy).lineDetail ? false : true
      }, null, _parent));
      _push(`<p class="bg-[#f8fafc] text-[#1e293b] text-sm" data-v-90d22ad8> \u5DF2\u9009\u62E9\uFF1A `);
      _push(ssrRenderComponent(_component_el_button, {
        type: "primary",
        text: "",
        size: "small"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(serverBuy).collectConfig.harddisks)}G`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(serverBuy).collectConfig.harddisks) + "G", 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(` \u6700\u5927\u53EF\u9009\u62E9 `);
      _push(ssrRenderComponent(_component_el_button, {
        type: "primary",
        text: "",
        size: "small"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a2, _b2;
          if (_push2) {
            _push2(`${ssrInterpolate(((_a2 = unref(serverBuy).lineDetail) == null ? void 0 : _a2.hardDiskMaxSize) || 0)}G`);
          } else {
            return [
              createTextVNode(toDisplayString(((_b2 = unref(serverBuy).lineDetail) == null ? void 0 : _b2.hardDiskMaxSize) || 0) + "G", 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</p></div></div></div></div><div class="config-row flex mb-6 items-center" data-v-90d22ad8><div class="row-label w-[80px] md:w-[100px] text-sm text-[#1e293b]" data-v-90d22ad8>\u516C\u7F51\u5E26\u5BBD\uFF1A</div><div class="row-content flex-1" data-v-90d22ad8><div class="slider-container flex items-center gap-4" data-v-90d22ad8><div class="flex flex-col gap-6 w-full" data-v-90d22ad8>`);
      _push(ssrRenderComponent(_component_el_slider, {
        modelValue: unref(serverBuy).collectConfig.bandwidth,
        "onUpdate:modelValue": ($event) => unref(serverBuy).collectConfig.bandwidth = $event,
        min: (_d = unref(serverBuy).lineDetail) == null ? void 0 : _d.bandwidthMinSize,
        max: (_e = unref(serverBuy).lineDetail) == null ? void 0 : _e.bandwidthMaxSize,
        "show-input": "",
        disabled: unref(serverBuy).lineDetail ? false : true
      }, null, _parent));
      _push(`<p class="bg-[#f8fafc] text-[#1e293b] text-sm" data-v-90d22ad8> \u5DF2\u9009\u62E9\uFF1A `);
      _push(ssrRenderComponent(_component_el_button, {
        type: "primary",
        text: "",
        size: "small"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(serverBuy).collectConfig.bandwidth)}Mbps`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(serverBuy).collectConfig.bandwidth) + "Mbps", 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(` \u6700\u5927\u53EF\u9009\u62E9 `);
      _push(ssrRenderComponent(_component_el_button, {
        type: "primary",
        text: "",
        size: "small"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a2, _b2;
          if (_push2) {
            _push2(`${ssrInterpolate(((_a2 = unref(serverBuy).lineDetail) == null ? void 0 : _a2.bandwidthMaxSize) || 0)}Mbps`);
          } else {
            return [
              createTextVNode(toDisplayString(((_b2 = unref(serverBuy).lineDetail) == null ? void 0 : _b2.bandwidthMaxSize) || 0) + "Mbps", 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</p></div></div></div></div></section>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/cloud-server-buy-template/template1-modules/config.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Config = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-90d22ad8"]]);

export { Config as default };
//# sourceMappingURL=config-DphpHpDm.mjs.map
