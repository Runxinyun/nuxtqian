import { defineComponent, computed, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrRenderClass, ssrInterpolate } from 'vue/server-renderer';
import { b as useI18n } from './server.mjs';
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

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "order-top",
  __ssrInlineRender: true,
  props: {
    detail: {
      type: Object,
      default: {}
    },
    orderTypeMap: {
      type: Object,
      default: {}
    },
    payStatusValue: {
      type: String,
      default: ""
    }
  },
  setup(__props) {
    const { t } = useI18n();
    const props = __props;
    const payStatusStyle = computed(() => {
      if (props.detail.orderStatus === 0) {
        return "text-yellow-500";
      } else if (props.detail.orderStatus === -1) {
        return "text-gray-500";
      } else if (props.detail.orderStatus === 1) {
        return "text-green-500";
      } else if (props.detail.orderStatus === -2) {
        return "text-blue-500";
      } else if (props.detail.orderStatus === -3) {
        return "text-orange-500";
      } else {
        return "text-red-500";
      }
    });
    const orderInfo = computed(() => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i;
      if (props.detail) {
        if (((_a = props.detail) == null ? void 0 : _a.orderStatus) === 0) {
          return [
            {
              label: t("order_detail.order_number"),
              value: (_b = props.detail) == null ? void 0 : _b.orderNo,
              icon: "mdi:numeric",
              iconColor: "text-blue-500"
            },
            {
              label: t("order_detail.create_time"),
              value: useDateFormat((_c = props.detail) == null ? void 0 : _c.createTime, "YYYY-MM-DD HH:mm:ss"),
              icon: "mdi:calendar-clock",
              iconColor: "text-blue-500"
            },
            {
              label: t("order_detail.order_type"),
              value: props.orderTypeMap[(_d = props.detail) == null ? void 0 : _d.orderType],
              icon: "mdi:tag-outline",
              iconColor: "text-blue-500"
            },
            {
              label: t("order_detail.payment_status"),
              value: props.payStatusValue,
              icon: "mdi:cash-check",
              iconColor: "text-blue-500",
              valueClass: payStatusStyle.value
            }
          ];
        } else {
          return [
            {
              label: t("order_detail.order_number"),
              value: (_e = props.detail) == null ? void 0 : _e.orderNo,
              icon: "mdi:numeric",
              iconColor: "text-blue-500"
            },
            {
              label: t("order_detail.create_time"),
              value: useDateFormat((_f = props.detail) == null ? void 0 : _f.createTime, "YYYY-MM-DD HH:mm:ss"),
              icon: "mdi:calendar-clock",
              iconColor: "text-blue-500"
            },
            {
              label: t("order_detail.order_type"),
              value: props.orderTypeMap[(_g = props.detail) == null ? void 0 : _g.orderType],
              icon: "mdi:tag-outline",
              iconColor: "text-blue-500"
            },
            {
              label: t("order_detail.payment_time"),
              value: ((_h = props.detail) == null ? void 0 : _h.payTime) ? useDateFormat((_i = props.detail) == null ? void 0 : _i.payTime, "YYYY-MM-DD HH:mm:ss") : "------",
              icon: "mdi:clock-check-outline",
              iconColor: "text-blue-500"
            },
            {
              label: t("order_detail.payment_status"),
              value: props.payStatusValue,
              icon: "mdi:cash-check",
              iconColor: "text-blue-500",
              valueClass: payStatusStyle.value
            }
          ];
        }
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 !text-sm" }, _attrs))}><!--[-->`);
      ssrRenderList(unref(orderInfo), (item, index) => {
        _push(`<div class="${ssrRenderClass([[
          item.valueClass || "text-gray-800",
          item.label === unref(t)("order_detail.order_number") && props.payStatusValue === "\u5DF2\u652F\u4ED8" ? "md:col-span-2" : ""
        ], "flex items-center text-gray-700"])}"><span>${ssrInterpolate(item.label)}:</span><span class="ml-1">${ssrInterpolate(item.value)}</span></div>`);
      });
      _push(`<!--]--></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/orderDetail-template/template1-modules/templete1-modules/order-top.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=order-top--do5l9Nj.mjs.map
