import { E as ElCard } from './el-card-DCwHGh_Q.mjs';
import { defineComponent, inject, withDirectives, h, unref, openBlock, createElementBlock, Fragment, createElementVNode, renderList, createBlock, createVNode, useSlots, provide, computed, normalizeClass, renderSlot, createTextVNode, toDisplayString, createCommentVNode, shallowReactive, useSSRContext, ref, mergeProps, withCtx, withKeys, isVNode, isRef, nextTick } from 'vue';
import { g as getNormalizedProps, f as flattedChildren } from './vnode-ASOoNfKD.mjs';
import { V as addUnit, b as useNamespace, q as isNil, e as buildProps, m as definePropType, aR as useSizeProp, a4 as useFormSize, w as withInstall, v as withNoopInstall, i as iconPropType, bR as withInstallFunction, y as _export_sfc, c as _export_sfc$1, j as isString_1, X as isFunction_1, ai as isElement, aG as isBoolean, bQ as messageConfig, U as isNumber, Q as useApiFetch, D as ElButton, _ as __nuxt_component_1 } from './server.mjs';
import { E as ElTag } from './index-OKUqUaE7.mjs';
import { E as ElScrollbar } from './index-CR_4ooXs.mjs';
import { E as ElImage } from './el-image-viewer-CLrqPglr.mjs';
import { E as ElInput } from './el-input-BDawRh-5.mjs';
import { E as ElUpload } from './el-progress-jFSHzbOW.mjs';
import { ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass } from 'vue/server-renderer';
import { m as mutable } from './typescript-D6L75muK.mjs';
import { d as useIntervalFn, f as useDateFormat } from './index-BX8I2q4p.mjs';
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
import './throttle-rmw_V3BF.mjs';
import './debounce-BfhlLB9G.mjs';
import './index-DC2extKb.mjs';
import './event-BZTOGHfp.mjs';
import './index-BiEK2N6p.mjs';
import './_baseClone-iKitIS8B.mjs';
import './_Uint8Array-9OQ_FCfF.mjs';
import './_initCloneObject-M93z6wyh.mjs';
import './isEqual-Doakmqur.mjs';

const descriptionsKey = Symbol("elDescriptions");
var ElDescriptionsCell = defineComponent({
  name: "ElDescriptionsCell",
  props: {
    cell: {
      type: Object
    },
    tag: {
      type: String,
      default: "td"
    },
    type: {
      type: String
    }
  },
  setup() {
    const descriptions = inject(descriptionsKey, {});
    return {
      descriptions
    };
  },
  render() {
    var _a;
    const item = getNormalizedProps(this.cell);
    const directives = (((_a = this.cell) == null ? void 0 : _a.dirs) || []).map((dire) => {
      const { dir, arg, modifiers, value } = dire;
      return [dir, value, arg, modifiers];
    });
    const { border, direction } = this.descriptions;
    const isVertical = direction === "vertical";
    const renderLabel = () => {
      var _a2, _b, _c;
      return ((_c = (_b = (_a2 = this.cell) == null ? void 0 : _a2.children) == null ? void 0 : _b.label) == null ? void 0 : _c.call(_b)) || item.label;
    };
    const renderContent = () => {
      var _a2, _b, _c;
      return (_c = (_b = (_a2 = this.cell) == null ? void 0 : _a2.children) == null ? void 0 : _b.default) == null ? void 0 : _c.call(_b);
    };
    const span = item.span;
    const rowspan = item.rowspan;
    const align = item.align ? `is-${item.align}` : "";
    const labelAlign = item.labelAlign ? `is-${item.labelAlign}` : align;
    const className = item.className;
    const labelClassName = item.labelClassName;
    const width = this.type === "label" ? item.labelWidth || this.descriptions.labelWidth || item.width : item.width;
    const style = {
      width: addUnit(width),
      minWidth: addUnit(item.minWidth)
    };
    const ns = useNamespace("descriptions");
    switch (this.type) {
      case "label":
        return withDirectives(h(this.tag, {
          style,
          class: [
            ns.e("cell"),
            ns.e("label"),
            ns.is("bordered-label", border),
            ns.is("vertical-label", isVertical),
            labelAlign,
            labelClassName
          ],
          colSpan: isVertical ? span : 1,
          rowspan: isVertical ? 1 : rowspan
        }, renderLabel()), directives);
      case "content":
        return withDirectives(h(this.tag, {
          style,
          class: [
            ns.e("cell"),
            ns.e("content"),
            ns.is("bordered-content", border),
            ns.is("vertical-content", isVertical),
            align,
            className
          ],
          colSpan: isVertical ? span : span * 2 - 1,
          rowspan: isVertical ? rowspan * 2 - 1 : rowspan
        }, renderContent()), directives);
      default: {
        const label = renderLabel();
        const labelStyle = {};
        const width2 = addUnit(item.labelWidth || this.descriptions.labelWidth);
        if (width2) {
          labelStyle.width = width2;
          labelStyle.display = "inline-block";
        }
        return withDirectives(h("td", {
          style,
          class: [ns.e("cell"), align],
          colSpan: span,
          rowspan
        }, [
          !isNil(label) ? h("span", {
            style: labelStyle,
            class: [ns.e("label"), labelClassName]
          }, label) : void 0,
          h("span", {
            class: [ns.e("content"), className]
          }, renderContent())
        ]), directives);
      }
    }
  }
});
const descriptionsRowProps = buildProps({
  row: {
    type: definePropType(Array),
    default: () => []
  }
});
const __default__$1 = defineComponent({
  name: "ElDescriptionsRow"
});
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  ...__default__$1,
  props: descriptionsRowProps,
  setup(__props) {
    const descriptions = inject(descriptionsKey, {});
    return (_ctx, _cache) => {
      return unref(descriptions).direction === "vertical" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
        createElementVNode("tr", null, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.row, (cell, _index) => {
            return openBlock(), createBlock(unref(ElDescriptionsCell), {
              key: `tr1-${_index}`,
              cell,
              tag: "th",
              type: "label"
            }, null, 8, ["cell"]);
          }), 128))
        ]),
        createElementVNode("tr", null, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.row, (cell, _index) => {
            return openBlock(), createBlock(unref(ElDescriptionsCell), {
              key: `tr2-${_index}`,
              cell,
              tag: "td",
              type: "content"
            }, null, 8, ["cell"]);
          }), 128))
        ])
      ], 64)) : (openBlock(), createElementBlock("tr", { key: 1 }, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.row, (cell, _index) => {
          return openBlock(), createElementBlock(Fragment, {
            key: `tr3-${_index}`
          }, [
            unref(descriptions).border ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              createVNode(unref(ElDescriptionsCell), {
                cell,
                tag: "td",
                type: "label"
              }, null, 8, ["cell"]),
              createVNode(unref(ElDescriptionsCell), {
                cell,
                tag: "td",
                type: "content"
              }, null, 8, ["cell"])
            ], 64)) : (openBlock(), createBlock(unref(ElDescriptionsCell), {
              key: 1,
              cell,
              tag: "td",
              type: "both"
            }, null, 8, ["cell"]))
          ], 64);
        }), 128))
      ]));
    };
  }
});
var ElDescriptionsRow = /* @__PURE__ */ _export_sfc$1(_sfc_main$2, [["__file", "descriptions-row.vue"]]);
const descriptionProps = buildProps({
  border: Boolean,
  column: {
    type: Number,
    default: 3
  },
  direction: {
    type: String,
    values: ["horizontal", "vertical"],
    default: "horizontal"
  },
  size: useSizeProp,
  title: {
    type: String,
    default: ""
  },
  extra: {
    type: String,
    default: ""
  },
  labelWidth: {
    type: [String, Number],
    default: ""
  }
});
const COMPONENT_NAME = "ElDescriptionsItem";
const __default__ = defineComponent({
  name: "ElDescriptions"
});
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  ...__default__,
  props: descriptionProps,
  setup(__props) {
    const props = __props;
    const ns = useNamespace("descriptions");
    const descriptionsSize = useFormSize();
    const slots = useSlots();
    provide(descriptionsKey, props);
    const descriptionKls = computed(() => [ns.b(), ns.m(descriptionsSize.value)]);
    const filledNode = (node, span, count, isLast = false) => {
      if (!node.props) {
        node.props = {};
      }
      if (span > count) {
        node.props.span = count;
      }
      if (isLast) {
        node.props.span = span;
      }
      return node;
    };
    const getRows = () => {
      if (!slots.default)
        return [];
      const children = flattedChildren(slots.default()).filter((node) => {
        var _a;
        return ((_a = node == null ? void 0 : node.type) == null ? void 0 : _a.name) === COMPONENT_NAME;
      });
      const rows = [];
      let temp = [];
      let count = props.column;
      let totalSpan = 0;
      const rowspanTemp = [];
      children.forEach((node, index) => {
        var _a, _b, _c;
        const span = ((_a = node.props) == null ? void 0 : _a.span) || 1;
        const rowspan = ((_b = node.props) == null ? void 0 : _b.rowspan) || 1;
        const rowNo = rows.length;
        rowspanTemp[rowNo] || (rowspanTemp[rowNo] = 0);
        if (rowspan > 1) {
          for (let i = 1; i < rowspan; i++) {
            rowspanTemp[_c = rowNo + i] || (rowspanTemp[_c] = 0);
            rowspanTemp[rowNo + i]++;
            totalSpan++;
          }
        }
        if (rowspanTemp[rowNo] > 0) {
          count -= rowspanTemp[rowNo];
          rowspanTemp[rowNo] = 0;
        }
        if (index < children.length - 1) {
          totalSpan += span > count ? count : span;
        }
        if (index === children.length - 1) {
          const lastSpan = props.column - totalSpan % props.column;
          temp.push(filledNode(node, lastSpan, count, true));
          rows.push(temp);
          return;
        }
        if (span < count) {
          count -= span;
          temp.push(node);
        } else {
          temp.push(filledNode(node, span, count));
          rows.push(temp);
          count = props.column;
          temp = [];
        }
      });
      return rows;
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(unref(descriptionKls))
      }, [
        _ctx.title || _ctx.extra || _ctx.$slots.title || _ctx.$slots.extra ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: normalizeClass(unref(ns).e("header"))
        }, [
          createElementVNode("div", {
            class: normalizeClass(unref(ns).e("title"))
          }, [
            renderSlot(_ctx.$slots, "title", {}, () => [
              createTextVNode(toDisplayString(_ctx.title), 1)
            ])
          ], 2),
          createElementVNode("div", {
            class: normalizeClass(unref(ns).e("extra"))
          }, [
            renderSlot(_ctx.$slots, "extra", {}, () => [
              createTextVNode(toDisplayString(_ctx.extra), 1)
            ])
          ], 2)
        ], 2)) : createCommentVNode("v-if", true),
        createElementVNode("div", {
          class: normalizeClass(unref(ns).e("body"))
        }, [
          createElementVNode("table", {
            class: normalizeClass([unref(ns).e("table"), unref(ns).is("bordered", _ctx.border)])
          }, [
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(getRows(), (row, _index) => {
                return openBlock(), createBlock(ElDescriptionsRow, {
                  key: _index,
                  row
                }, null, 8, ["row"]);
              }), 128))
            ])
          ], 2)
        ], 2)
      ], 2);
    };
  }
});
var Descriptions = /* @__PURE__ */ _export_sfc$1(_sfc_main$1, [["__file", "description.vue"]]);
const descriptionItemProps = buildProps({
  label: {
    type: String,
    default: ""
  },
  span: {
    type: Number,
    default: 1
  },
  rowspan: {
    type: Number,
    default: 1
  },
  width: {
    type: [String, Number],
    default: ""
  },
  minWidth: {
    type: [String, Number],
    default: ""
  },
  labelWidth: {
    type: [String, Number],
    default: ""
  },
  align: {
    type: String,
    default: "left"
  },
  labelAlign: {
    type: String,
    default: ""
  },
  className: {
    type: String,
    default: ""
  },
  labelClassName: {
    type: String,
    default: ""
  }
});
const DescriptionItem = defineComponent({
  name: COMPONENT_NAME,
  props: descriptionItemProps
});
const ElDescriptions = withInstall(Descriptions, {
  DescriptionsItem: DescriptionItem
});
const ElDescriptionsItem = withNoopInstall(DescriptionItem);
const messageTypes = ["success", "info", "warning", "error"];
const messageDefaults = mutable({
  customClass: "",
  center: false,
  dangerouslyUseHTMLString: false,
  duration: 3e3,
  icon: void 0,
  id: "",
  message: "",
  onClose: void 0,
  showClose: false,
  type: "info",
  plain: false,
  offset: 16,
  zIndex: 0,
  grouping: false,
  repeatNum: 1,
  appendTo: void 0
});
buildProps({
  customClass: {
    type: String,
    default: messageDefaults.customClass
  },
  center: {
    type: Boolean,
    default: messageDefaults.center
  },
  dangerouslyUseHTMLString: {
    type: Boolean,
    default: messageDefaults.dangerouslyUseHTMLString
  },
  duration: {
    type: Number,
    default: messageDefaults.duration
  },
  icon: {
    type: iconPropType,
    default: messageDefaults.icon
  },
  id: {
    type: String,
    default: messageDefaults.id
  },
  message: {
    type: definePropType([
      String,
      Object,
      Function
    ]),
    default: messageDefaults.message
  },
  onClose: {
    type: definePropType(Function),
    default: messageDefaults.onClose
  },
  showClose: {
    type: Boolean,
    default: messageDefaults.showClose
  },
  type: {
    type: String,
    values: messageTypes,
    default: messageDefaults.type
  },
  plain: {
    type: Boolean,
    default: messageDefaults.plain
  },
  offset: {
    type: Number,
    default: messageDefaults.offset
  },
  zIndex: {
    type: Number,
    default: messageDefaults.zIndex
  },
  grouping: {
    type: Boolean,
    default: messageDefaults.grouping
  },
  repeatNum: {
    type: Number,
    default: messageDefaults.repeatNum
  }
});
const instances = shallowReactive([]);
const normalizeOptions = (params) => {
  const options = !params || isString_1(params) || isVNode(params) || isFunction_1(params) ? { message: params } : params;
  const normalized = {
    ...messageDefaults,
    ...options
  };
  if (!normalized.appendTo) {
    normalized.appendTo = (void 0).body;
  } else if (isString_1(normalized.appendTo)) {
    let appendTo = (void 0).querySelector(normalized.appendTo);
    if (!isElement(appendTo)) {
      appendTo = (void 0).body;
    }
    normalized.appendTo = appendTo;
  }
  if (isBoolean(messageConfig.grouping) && !normalized.grouping) {
    normalized.grouping = messageConfig.grouping;
  }
  if (isNumber(messageConfig.duration) && normalized.duration === 3e3) {
    normalized.duration = messageConfig.duration;
  }
  if (isNumber(messageConfig.offset) && normalized.offset === 16) {
    normalized.offset = messageConfig.offset;
  }
  if (isBoolean(messageConfig.showClose) && !normalized.showClose) {
    normalized.showClose = messageConfig.showClose;
  }
  return normalized;
};
const message = (options = {}, context) => {
  return { close: () => void 0 };
};
messageTypes.forEach((type) => {
  message[type] = (options = {}, appContext) => {
    const normalized = normalizeOptions(options);
    return message({ ...normalized, type });
  };
});
function closeAll(type) {
  for (const instance of instances) {
    if (!type || type === instance.props.type) {
      instance.handler.close();
    }
  }
}
message.closeAll = closeAll;
message._context = null;
const ElMessage = withInstallFunction(message, "$message");
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "msg-dialog",
  __ssrInlineRender: true,
  props: {
    row: {
      type: Object,
      default: null
    }
  },
  setup(__props, { expose: __expose }) {
    const props = __props;
    let workorderInfo = ref(null);
    const ipt = ref("");
    let wrapRef = ref();
    let messages = ref([]);
    const formatDate = (time) => {
      if (!time)
        return "-";
      return useDateFormat(time, "YYYY-MM-DD HH:mm:ss").value;
    };
    const isImageUrl = (url) => {
      if (!url || typeof url !== "string")
        return false;
      return /\.(jpeg|jpg|gif|png|webp|bmp)$/i.test(url) || url.startsWith("http") && url.includes("image");
    };
    const scrollToBottom = () => {
      nextTick(() => {
        if (wrapRef.value) {
          wrapRef.value.setScrollTop(wrapRef.value.wrapRef.scrollHeight);
        }
      });
    };
    const getWorkorderDetailH = async () => {
      if (props.row) {
        const { data: res } = await useApiFetch(`/workorder/findMessage/${props.row.id}`);
        const result = isRef(res) ? res.value : res;
        if (result && result.code === 200) {
          workorderInfo.value = result.data;
        }
      }
    };
    const setWorkorderSolvedH = async () => {
      var _a;
      if (props.row) {
        const { data: res } = await useApiFetch(`/workorder/setStatusOut/${props.row.id}`, { method: "post" });
        const result = isRef(res) ? res.value : res;
        if (result && result.code === 200) {
          (_a = (void 0).$message) == null ? void 0 : _a.success("\u8BBE\u7F6E\u6210\u529F");
          getWorkorderDetailH();
          if (props.row)
            props.row.statusOut = 1;
        }
      }
    };
    useIntervalFn(async () => {
      var _a;
      if (!((_a = props.row) == null ? void 0 : _a.id))
        return;
      const { data: res } = await useApiFetch(`/workorder/message/findMessage/${props.row.id}`);
      const result = isRef(res) ? res.value : res;
      if (result && result.code === 200) {
        const nextMessages = result.data.map((item) => {
          const isMe = item.clientId === props.row.clientId;
          return {
            sender: isMe ? "me" : "other",
            text: item.messageContent,
            time: item.createTime ? formatDate(item.createTime) : ""
          };
        });
        if (nextMessages.length > messages.value.length) {
          messages.value = nextMessages;
          scrollToBottom();
        } else {
          messages.value = nextMessages;
        }
      }
    }, 1e3);
    const sendMessage = async (content) => {
      var _a;
      if (props.row.statusOut === 1) {
        (_a = (void 0).$message) == null ? void 0 : _a.warning("\u5DE5\u5355\u5DF2\u89E3\u51B3");
        return;
      }
      const { data: res } = await useApiFetch("/workorder/message/add", {
        method: "post",
        body: {
          clientId: props.row.clientId,
          workOrderId: props.row.id,
          messageContent: content
        }
      });
      const result = isRef(res) ? res.value : res;
      if (result && result.code === 200) {
        const { data: res2 } = await useApiFetch(`/workorder/message/findMessage/${props.row.id}`);
        const result2 = isRef(res2) ? res2.value : res2;
        if (result2 && result2.code === 200) {
          messages.value = result2.data.map((item) => {
            const isMe = item.clientId === props.row.clientId;
            return {
              sender: isMe ? "me" : "other",
              text: item.messageContent,
              time: item.createTime ? formatDate(item.createTime) : ""
            };
          });
          scrollToBottom();
        }
      }
    };
    const keydownH = async (e) => {
      if (ipt.value.length === 0)
        return;
      await sendMessage(ipt.value);
      ipt.value = "";
    };
    const handleUpload = async (options) => {
      var _a;
      if (props.row.statusOut === 1) {
        (_a = (void 0).$message) == null ? void 0 : _a.warning("\u5DE5\u5355\u5DF2\u89E3\u51B3");
        return;
      }
      try {
        const formData0 = new FormData();
        formData0.append("file", options.file);
        const { data: res0 } = await useApiFetch("/tools/file/uploadDynamicReturnUrl", {
          method: "post",
          body: formData0
        });
        const result0 = isRef(res0) ? res0.value : res0;
        if (result0 && result0.code === 200) {
          await sendMessage(result0.data);
        } else {
          ElMessage.error("\u4E0A\u4F20\u5931\u8D25");
        }
      } catch (error) {
        console.error(error);
        ElMessage.error("\u4E0A\u4F20\u51FA\u9519");
      }
    };
    __expose({
      getWorkorderDetailH
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_card = ElCard;
      const _component_el_descriptions = ElDescriptions;
      const _component_el_descriptions_item = ElDescriptionsItem;
      const _component_el_tag = ElTag;
      const _component_el_button = ElButton;
      const _component_el_scrollbar = ElScrollbar;
      const _component_Icon = __nuxt_component_1;
      const _component_el_image = ElImage;
      const _component_el_input = ElInput;
      const _component_el_upload = ElUpload;
      _push(ssrRenderComponent(_component_el_card, mergeProps({ shadow: "never" }, _attrs), {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="card-header" data-v-d90c9e36${_scopeId}>`);
            _push2(ssrRenderComponent(_component_el_descriptions, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_descriptions_item, { label: "\u6807\u9898:" }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      var _a, _b;
                      if (_push4) {
                        _push4(`${ssrInterpolate((_a = unref(workorderInfo)) == null ? void 0 : _a.title)}`);
                      } else {
                        return [
                          createTextVNode(toDisplayString((_b = unref(workorderInfo)) == null ? void 0 : _b.title), 1)
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_descriptions_item, { label: "\u5DE5\u5355\u7F16\u53F7:" }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      var _a, _b;
                      if (_push4) {
                        _push4(`${ssrInterpolate((_a = unref(workorderInfo)) == null ? void 0 : _a.id)}`);
                      } else {
                        return [
                          createTextVNode(toDisplayString((_b = unref(workorderInfo)) == null ? void 0 : _b.id), 1)
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_descriptions_item, { label: "\u5206\u7C7B:" }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      var _a, _b;
                      if (_push4) {
                        _push4(`${ssrInterpolate((_a = unref(workorderInfo)) == null ? void 0 : _a.productName)}`);
                      } else {
                        return [
                          createTextVNode(toDisplayString((_b = unref(workorderInfo)) == null ? void 0 : _b.productName), 1)
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_descriptions_item, { label: "\u521B\u5EFA\u65F6\u95F4:" }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      var _a, _b;
                      if (_push4) {
                        _push4(`${ssrInterpolate(formatDate((_a = unref(workorderInfo)) == null ? void 0 : _a.orderCreateTime))}`);
                      } else {
                        return [
                          createTextVNode(toDisplayString(formatDate((_b = unref(workorderInfo)) == null ? void 0 : _b.orderCreateTime)), 1)
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_descriptions_item, { label: "\u56DE\u590D\u72B6\u6001:" }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      var _a, _b;
                      if (_push4) {
                        _push4(ssrRenderComponent(_component_el_tag, {
                          size: "small",
                          type: ((_a = unref(workorderInfo)) == null ? void 0 : _a.statusReply) === 1 ? "success" : "danger"
                        }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            var _a2, _b2;
                            if (_push5) {
                              _push5(`${ssrInterpolate(((_a2 = unref(workorderInfo)) == null ? void 0 : _a2.statusReply) === 1 ? "\u5DF2\u56DE\u590D" : "\u672A\u56DE\u590D")}`);
                            } else {
                              return [
                                createTextVNode(toDisplayString(((_b2 = unref(workorderInfo)) == null ? void 0 : _b2.statusReply) === 1 ? "\u5DF2\u56DE\u590D" : "\u672A\u56DE\u590D"), 1)
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                      } else {
                        return [
                          createVNode(_component_el_tag, {
                            size: "small",
                            type: ((_b = unref(workorderInfo)) == null ? void 0 : _b.statusReply) === 1 ? "success" : "danger"
                          }, {
                            default: withCtx(() => {
                              var _a2;
                              return [
                                createTextVNode(toDisplayString(((_a2 = unref(workorderInfo)) == null ? void 0 : _a2.statusReply) === 1 ? "\u5DF2\u56DE\u590D" : "\u672A\u56DE\u590D"), 1)
                              ];
                            }),
                            _: 1
                          }, 8, ["type"])
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_descriptions_item, { label: "\u64CD\u4F5C:" }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      var _a, _b, _c, _d;
                      if (_push4) {
                        _push4(ssrRenderComponent(_component_el_button, {
                          disabled: ((_a = unref(workorderInfo)) == null ? void 0 : _a.statusOut) === 1,
                          type: ((_b = unref(workorderInfo)) == null ? void 0 : _b.statusOut) === 1 ? "danger" : "success",
                          onClick: setWorkorderSolvedH
                        }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(` \u8BBE\u7F6E\u5DE5\u5355\u4E3A\u5DF2\u89E3\u51B3 `);
                            } else {
                              return [
                                createTextVNode(" \u8BBE\u7F6E\u5DE5\u5355\u4E3A\u5DF2\u89E3\u51B3 ")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                      } else {
                        return [
                          createVNode(_component_el_button, {
                            disabled: ((_c = unref(workorderInfo)) == null ? void 0 : _c.statusOut) === 1,
                            type: ((_d = unref(workorderInfo)) == null ? void 0 : _d.statusOut) === 1 ? "danger" : "success",
                            onClick: setWorkorderSolvedH
                          }, {
                            default: withCtx(() => [
                              createTextVNode(" \u8BBE\u7F6E\u5DE5\u5355\u4E3A\u5DF2\u89E3\u51B3 ")
                            ]),
                            _: 1
                          }, 8, ["disabled", "type"])
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_descriptions_item, { label: "\u6807\u9898:" }, {
                      default: withCtx(() => {
                        var _a;
                        return [
                          createTextVNode(toDisplayString((_a = unref(workorderInfo)) == null ? void 0 : _a.title), 1)
                        ];
                      }),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "\u5DE5\u5355\u7F16\u53F7:" }, {
                      default: withCtx(() => {
                        var _a;
                        return [
                          createTextVNode(toDisplayString((_a = unref(workorderInfo)) == null ? void 0 : _a.id), 1)
                        ];
                      }),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "\u5206\u7C7B:" }, {
                      default: withCtx(() => {
                        var _a;
                        return [
                          createTextVNode(toDisplayString((_a = unref(workorderInfo)) == null ? void 0 : _a.productName), 1)
                        ];
                      }),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "\u521B\u5EFA\u65F6\u95F4:" }, {
                      default: withCtx(() => {
                        var _a;
                        return [
                          createTextVNode(toDisplayString(formatDate((_a = unref(workorderInfo)) == null ? void 0 : _a.orderCreateTime)), 1)
                        ];
                      }),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "\u56DE\u590D\u72B6\u6001:" }, {
                      default: withCtx(() => {
                        var _a;
                        return [
                          createVNode(_component_el_tag, {
                            size: "small",
                            type: ((_a = unref(workorderInfo)) == null ? void 0 : _a.statusReply) === 1 ? "success" : "danger"
                          }, {
                            default: withCtx(() => {
                              var _a2;
                              return [
                                createTextVNode(toDisplayString(((_a2 = unref(workorderInfo)) == null ? void 0 : _a2.statusReply) === 1 ? "\u5DF2\u56DE\u590D" : "\u672A\u56DE\u590D"), 1)
                              ];
                            }),
                            _: 1
                          }, 8, ["type"])
                        ];
                      }),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "\u64CD\u4F5C:" }, {
                      default: withCtx(() => {
                        var _a, _b;
                        return [
                          createVNode(_component_el_button, {
                            disabled: ((_a = unref(workorderInfo)) == null ? void 0 : _a.statusOut) === 1,
                            type: ((_b = unref(workorderInfo)) == null ? void 0 : _b.statusOut) === 1 ? "danger" : "success",
                            onClick: setWorkorderSolvedH
                          }, {
                            default: withCtx(() => [
                              createTextVNode(" \u8BBE\u7F6E\u5DE5\u5355\u4E3A\u5DF2\u89E3\u51B3 ")
                            ]),
                            _: 1
                          }, 8, ["disabled", "type"])
                        ];
                      }),
                      _: 1
                    })
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "card-header" }, [
                createVNode(_component_el_descriptions, null, {
                  default: withCtx(() => [
                    createVNode(_component_el_descriptions_item, { label: "\u6807\u9898:" }, {
                      default: withCtx(() => {
                        var _a;
                        return [
                          createTextVNode(toDisplayString((_a = unref(workorderInfo)) == null ? void 0 : _a.title), 1)
                        ];
                      }),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "\u5DE5\u5355\u7F16\u53F7:" }, {
                      default: withCtx(() => {
                        var _a;
                        return [
                          createTextVNode(toDisplayString((_a = unref(workorderInfo)) == null ? void 0 : _a.id), 1)
                        ];
                      }),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "\u5206\u7C7B:" }, {
                      default: withCtx(() => {
                        var _a;
                        return [
                          createTextVNode(toDisplayString((_a = unref(workorderInfo)) == null ? void 0 : _a.productName), 1)
                        ];
                      }),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "\u521B\u5EFA\u65F6\u95F4:" }, {
                      default: withCtx(() => {
                        var _a;
                        return [
                          createTextVNode(toDisplayString(formatDate((_a = unref(workorderInfo)) == null ? void 0 : _a.orderCreateTime)), 1)
                        ];
                      }),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "\u56DE\u590D\u72B6\u6001:" }, {
                      default: withCtx(() => {
                        var _a;
                        return [
                          createVNode(_component_el_tag, {
                            size: "small",
                            type: ((_a = unref(workorderInfo)) == null ? void 0 : _a.statusReply) === 1 ? "success" : "danger"
                          }, {
                            default: withCtx(() => {
                              var _a2;
                              return [
                                createTextVNode(toDisplayString(((_a2 = unref(workorderInfo)) == null ? void 0 : _a2.statusReply) === 1 ? "\u5DF2\u56DE\u590D" : "\u672A\u56DE\u590D"), 1)
                              ];
                            }),
                            _: 1
                          }, 8, ["type"])
                        ];
                      }),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "\u64CD\u4F5C:" }, {
                      default: withCtx(() => {
                        var _a, _b;
                        return [
                          createVNode(_component_el_button, {
                            disabled: ((_a = unref(workorderInfo)) == null ? void 0 : _a.statusOut) === 1,
                            type: ((_b = unref(workorderInfo)) == null ? void 0 : _b.statusOut) === 1 ? "danger" : "success",
                            onClick: setWorkorderSolvedH
                          }, {
                            default: withCtx(() => [
                              createTextVNode(" \u8BBE\u7F6E\u5DE5\u5355\u4E3A\u5DF2\u89E3\u51B3 ")
                            ]),
                            _: 1
                          }, 8, ["disabled", "type"])
                        ];
                      }),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ])
            ];
          }
        }),
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b, _c, _d;
          if (_push2) {
            _push2(`<div class="w-full flex justify-end items-center gap-x-4" data-v-d90c9e36${_scopeId}>`);
            _push2(ssrRenderComponent(_component_el_input, {
              rows: 2,
              type: "textarea",
              resize: "none",
              modelValue: ipt.value,
              "onUpdate:modelValue": ($event) => ipt.value = $event,
              class: "w-[80%]",
              placeholder: "\u8BF7\u8F93\u5165\u60A8\u60F3\u54A8\u8BE2\u7684\u95EE\u9898!",
              onKeyup: keydownH,
              disabled: ((_a = props.row) == null ? void 0 : _a.statusOut) === 1
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_button, {
              onClick: keydownH,
              type: "primary",
              size: "large",
              disabled: ((_b = props.row) == null ? void 0 : _b.statusOut) === 1
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                var _a2, _b2;
                if (_push3) {
                  if (ipt.value.length !== 0) {
                    _push3(`<div class="flex items-center gap-x-3" data-v-d90c9e36${_scopeId2}>`);
                    _push3(ssrRenderComponent(_component_Icon, {
                      class: "text-xl",
                      name: "mdi:send"
                    }, null, _parent3, _scopeId2));
                    _push3(`<span data-v-d90c9e36${_scopeId2}>\u53D1\u9001</span></div>`);
                  } else {
                    _push3(ssrRenderComponent(_component_el_upload, {
                      class: "upload-demo",
                      action: "#",
                      "http-request": handleUpload,
                      "show-file-list": false,
                      accept: ".jpg,.jpeg,.png,.gif,.webp",
                      disabled: ((_a2 = props.row) == null ? void 0 : _a2.statusOut) === 1
                    }, {
                      default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                        var _a3, _b3;
                        if (_push4) {
                          _push4(ssrRenderComponent(_component_el_button, {
                            type: "primary",
                            disabled: ((_a3 = props.row) == null ? void 0 : _a3.statusOut) === 1
                          }, {
                            default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                              if (_push5) {
                                _push5(ssrRenderComponent(_component_Icon, {
                                  class: "text-2xl",
                                  name: "mdi:attachment"
                                }, null, _parent5, _scopeId4));
                              } else {
                                return [
                                  createVNode(_component_Icon, {
                                    class: "text-2xl",
                                    name: "mdi:attachment"
                                  })
                                ];
                              }
                            }),
                            _: 1
                          }, _parent4, _scopeId3));
                        } else {
                          return [
                            createVNode(_component_el_button, {
                              type: "primary",
                              disabled: ((_b3 = props.row) == null ? void 0 : _b3.statusOut) === 1
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_Icon, {
                                  class: "text-2xl",
                                  name: "mdi:attachment"
                                })
                              ]),
                              _: 1
                            }, 8, ["disabled"])
                          ];
                        }
                      }),
                      _: 1
                    }, _parent3, _scopeId2));
                  }
                } else {
                  return [
                    ipt.value.length !== 0 ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "flex items-center gap-x-3"
                    }, [
                      createVNode(_component_Icon, {
                        class: "text-xl",
                        name: "mdi:send"
                      }),
                      createVNode("span", null, "\u53D1\u9001")
                    ])) : (openBlock(), createBlock(_component_el_upload, {
                      key: 1,
                      class: "upload-demo",
                      action: "#",
                      "http-request": handleUpload,
                      "show-file-list": false,
                      accept: ".jpg,.jpeg,.png,.gif,.webp",
                      disabled: ((_b2 = props.row) == null ? void 0 : _b2.statusOut) === 1
                    }, {
                      default: withCtx(() => {
                        var _a3;
                        return [
                          createVNode(_component_el_button, {
                            type: "primary",
                            disabled: ((_a3 = props.row) == null ? void 0 : _a3.statusOut) === 1
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_Icon, {
                                class: "text-2xl",
                                name: "mdi:attachment"
                              })
                            ]),
                            _: 1
                          }, 8, ["disabled"])
                        ];
                      }),
                      _: 1
                    }, 8, ["disabled"]))
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "w-full flex justify-end items-center gap-x-4" }, [
                createVNode(_component_el_input, {
                  rows: 2,
                  type: "textarea",
                  resize: "none",
                  modelValue: ipt.value,
                  "onUpdate:modelValue": ($event) => ipt.value = $event,
                  class: "w-[80%]",
                  placeholder: "\u8BF7\u8F93\u5165\u60A8\u60F3\u54A8\u8BE2\u7684\u95EE\u9898!",
                  onKeyup: withKeys(keydownH, ["enter"]),
                  disabled: ((_c = props.row) == null ? void 0 : _c.statusOut) === 1
                }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"]),
                createVNode(_component_el_button, {
                  onClick: keydownH,
                  type: "primary",
                  size: "large",
                  disabled: ((_d = props.row) == null ? void 0 : _d.statusOut) === 1
                }, {
                  default: withCtx(() => {
                    var _a2;
                    return [
                      ipt.value.length !== 0 ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "flex items-center gap-x-3"
                      }, [
                        createVNode(_component_Icon, {
                          class: "text-xl",
                          name: "mdi:send"
                        }),
                        createVNode("span", null, "\u53D1\u9001")
                      ])) : (openBlock(), createBlock(_component_el_upload, {
                        key: 1,
                        class: "upload-demo",
                        action: "#",
                        "http-request": handleUpload,
                        "show-file-list": false,
                        accept: ".jpg,.jpeg,.png,.gif,.webp",
                        disabled: ((_a2 = props.row) == null ? void 0 : _a2.statusOut) === 1
                      }, {
                        default: withCtx(() => {
                          var _a3;
                          return [
                            createVNode(_component_el_button, {
                              type: "primary",
                              disabled: ((_a3 = props.row) == null ? void 0 : _a3.statusOut) === 1
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_Icon, {
                                  class: "text-2xl",
                                  name: "mdi:attachment"
                                })
                              ]),
                              _: 1
                            }, 8, ["disabled"])
                          ];
                        }),
                        _: 1
                      }, 8, ["disabled"]))
                    ];
                  }),
                  _: 1
                }, 8, ["disabled"])
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="w-[750px]" data-v-d90c9e36${_scopeId}>`);
            _push2(ssrRenderComponent(_component_el_scrollbar, {
              ref_key: "wrapRef",
              ref: wrapRef,
              height: "250px"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<!--[-->`);
                  ssrRenderList(unref(messages), (message2, index) => {
                    _push3(`<div class="${ssrRenderClass(["message", message2.sender === "me" ? "right" : "left"])}" data-v-d90c9e36${_scopeId2}><div class="message-content" data-v-d90c9e36${_scopeId2}><p class="text-[11px] mb-[10px] flex items-center gap-x-2" data-v-d90c9e36${_scopeId2}>`);
                    _push3(ssrRenderComponent(_component_Icon, {
                      name: "mdi-clock",
                      class: ["text-[15px]", message2.sender === "me" ? "text-[#fff]" : "text-gray"]
                    }, null, _parent3, _scopeId2));
                    _push3(`<span data-v-d90c9e36${_scopeId2}>${ssrInterpolate(message2.time || "...")}</span></p>`);
                    if (isImageUrl(message2.text)) {
                      _push3(ssrRenderComponent(_component_el_image, {
                        src: message2.text,
                        class: "bg-white rounded cursor-pointer",
                        style: { "max-width": "200px", "max-height": "150px" },
                        "preview-src-list": [message2.text],
                        fit: "contain",
                        "hide-on-click-modal": ""
                      }, {
                        error: withCtx((_3, _push4, _parent4, _scopeId3) => {
                          if (_push4) {
                            _push4(`<div class="text-xs" data-v-d90c9e36${_scopeId3}>\u56FE\u7247\u52A0\u8F7D\u5931\u8D25</div>`);
                          } else {
                            return [
                              createVNode("div", { class: "text-xs" }, "\u56FE\u7247\u52A0\u8F7D\u5931\u8D25")
                            ];
                          }
                        }),
                        _: 2
                      }, _parent3, _scopeId2));
                    } else {
                      _push3(`<!--[-->${ssrInterpolate(message2.text)}<!--]-->`);
                    }
                    _push3(`</div></div>`);
                  });
                  _push3(`<!--]-->`);
                } else {
                  return [
                    (openBlock(true), createBlock(Fragment, null, renderList(unref(messages), (message2, index) => {
                      return openBlock(), createBlock("div", {
                        key: index,
                        class: ["message", message2.sender === "me" ? "right" : "left"]
                      }, [
                        createVNode("div", { class: "message-content" }, [
                          createVNode("p", { class: "text-[11px] mb-[10px] flex items-center gap-x-2" }, [
                            createVNode(_component_Icon, {
                              name: "mdi-clock",
                              class: ["text-[15px]", message2.sender === "me" ? "text-[#fff]" : "text-gray"]
                            }, null, 8, ["class"]),
                            createVNode("span", null, toDisplayString(message2.time || "..."), 1)
                          ]),
                          isImageUrl(message2.text) ? (openBlock(), createBlock(_component_el_image, {
                            key: 0,
                            src: message2.text,
                            class: "bg-white rounded cursor-pointer",
                            style: { "max-width": "200px", "max-height": "150px" },
                            "preview-src-list": [message2.text],
                            fit: "contain",
                            "hide-on-click-modal": ""
                          }, {
                            error: withCtx(() => [
                              createVNode("div", { class: "text-xs" }, "\u56FE\u7247\u52A0\u8F7D\u5931\u8D25")
                            ]),
                            _: 2
                          }, 1032, ["src", "preview-src-list"])) : (openBlock(), createBlock(Fragment, { key: 1 }, [
                            createTextVNode(toDisplayString(message2.text), 1)
                          ], 64))
                        ])
                      ], 2);
                    }), 128))
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "w-[750px]" }, [
                createVNode(_component_el_scrollbar, {
                  ref_key: "wrapRef",
                  ref: wrapRef,
                  height: "250px"
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createBlock(Fragment, null, renderList(unref(messages), (message2, index) => {
                      return openBlock(), createBlock("div", {
                        key: index,
                        class: ["message", message2.sender === "me" ? "right" : "left"]
                      }, [
                        createVNode("div", { class: "message-content" }, [
                          createVNode("p", { class: "text-[11px] mb-[10px] flex items-center gap-x-2" }, [
                            createVNode(_component_Icon, {
                              name: "mdi-clock",
                              class: ["text-[15px]", message2.sender === "me" ? "text-[#fff]" : "text-gray"]
                            }, null, 8, ["class"]),
                            createVNode("span", null, toDisplayString(message2.time || "..."), 1)
                          ]),
                          isImageUrl(message2.text) ? (openBlock(), createBlock(_component_el_image, {
                            key: 0,
                            src: message2.text,
                            class: "bg-white rounded cursor-pointer",
                            style: { "max-width": "200px", "max-height": "150px" },
                            "preview-src-list": [message2.text],
                            fit: "contain",
                            "hide-on-click-modal": ""
                          }, {
                            error: withCtx(() => [
                              createVNode("div", { class: "text-xs" }, "\u56FE\u7247\u52A0\u8F7D\u5931\u8D25")
                            ]),
                            _: 2
                          }, 1032, ["src", "preview-src-list"])) : (openBlock(), createBlock(Fragment, { key: 1 }, [
                            createTextVNode(toDisplayString(message2.text), 1)
                          ], 64))
                        ])
                      ], 2);
                    }), 128))
                  ]),
                  _: 1
                }, 512)
              ])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/service-template/template1-modules/module/msg-dialog.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const MsgDialog = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-d90c9e36"]]);

export { MsgDialog as default };
//# sourceMappingURL=msg-dialog-DMnLMgBU.mjs.map
