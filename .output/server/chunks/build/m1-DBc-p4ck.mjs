import { y as _export_sfc, u as useI18n, G as useRouter, bm as useRoute, _ as __nuxt_component_1, D as ElButton, F as ElDivider } from './server.mjs';
import { useSSRContext, defineComponent, getCurrentInstance, computed, ref, mergeProps, unref, withCtx, createVNode, toDisplayString } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderClass, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
import { u as useClipboard } from './index-Bp0dWy3m.mjs';
import { s as serverStore } from './dedserver-BezBdBLz.mjs';
import { f as useDateFormat } from './index-BX8I2q4p.mjs';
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
import './resetPws-BLGueWdJ.mjs';
import './el-alert-BZKsBzd9.mjs';
import './el-form-item-p0IUjTQA.mjs';
import './castArray-Dfo_ADyP.mjs';
import './_baseClone-iKitIS8B.mjs';
import './_Uint8Array-9OQ_FCfF.mjs';
import './_initCloneObject-M93z6wyh.mjs';
import './el-input-BDawRh-5.mjs';
import './typescript-D6L75muK.mjs';
import './event-BZTOGHfp.mjs';
import './index-DC2extKb.mjs';
import './index-BiEK2N6p.mjs';
import './generatePassword-BUC7CnQp.mjs';
import './reinstall-server-BvQypkN2.mjs';
import './el-select-CXfjs7l_.mjs';
import './index-CR_4ooXs.mjs';
import './index-OKUqUaE7.mjs';
import './strings-By01yGM7.mjs';
import './isEqual-Doakmqur.mjs';
import './debounce-BfhlLB9G.mjs';
import './_baseIteratee-C7vAfVX4.mjs';
import './index-KDfpkI7s.mjs';
import './renewal-dialog-z3O3kxWX.mjs';
import './el-card-DCwHGh_Q.mjs';
import './el-skeleton-item-YLhrjY2K.mjs';
import './index--KU1UoEn.mjs';
import './resetPws-D7KED_LQ.mjs';
import './reinstall-server-BemJI7Vj.mjs';
import './cpu-BNK-Gq1w.mjs';
import './el-input-number-CXoVk8b4.mjs';
import './home-BDLrOydd.mjs';
import './transferDialog-DVsP8ia_.mjs';
import './usePush-CgyVZNpp.mjs';
import './useSM2Encrypt-Q0Lfle1K.mjs';
import 'sm-crypto';
import './transferDialog-CcudjxSV.mjs';
import './el-slider-ZIgedw4T.mjs';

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
      var _a2;
      var _a;
      const status = (_a = server.serverDetail) == null ? void 0 : _a.serverStatus;
      const statusMap = {
        CREATING: {
          label: "\u521B\u5EFA\u4E2D",
          icon: "mdi:progress-wrench",
          color: "text-amber-500"
        },
        STARTING: {
          label: "\u542F\u52A8\u4E2D",
          icon: "mdi:play-circle-outline",
          color: "text-sky-500"
        },
        RUNNING: {
          label: "\u8FD0\u884C\u4E2D",
          icon: "mdi:server",
          color: "text-green-600"
        },
        STOPPING: {
          label: "\u5173\u673A\u4E2D",
          icon: "mdi:progress-close",
          color: "text-orange-500"
        },
        STOP: {
          label: "\u5DF2\u5173\u673A",
          icon: "mdi:power",
          color: "text-red-400"
        },
        LOCKING: {
          label: "\u9501\u5B9A\u4E2D",
          icon: "mdi:lock-clock",
          color: "text-gray-400"
        },
        LOCKED: {
          label: "\u9501\u5B9A",
          icon: "mdi:lock",
          color: "text-gray-500"
        },
        UNLOCKING: {
          label: "\u89E3\u9501\u4E2D",
          icon: "mdi:lock-open-variant-outline",
          color: "text-gray-400"
        },
        UNLOCK: {
          label: "\u5DF2\u89E3\u9501",
          icon: "mdi:lock-open-variant",
          color: "text-emerald-500"
        },
        REINSTALLING: {
          label: "\u7CFB\u7EDF\u91CD\u88C5\u4E2D",
          icon: "mdi:desktop-classic",
          color: "text-yellow-400"
        },
        REBUILDING: {
          label: "\u91CD\u5EFA\u4E2D",
          icon: "tabler-refresh-dot",
          color: "text-blue-500"
        },
        DELETING: {
          label: "\u5220\u9664\u4E2D",
          icon: "mdi:delete",
          color: "text-red-500"
        },
        UPGRADE: {
          label: "\u5347\u7EA7\u4E2D",
          icon: "mdi:progress-wrench",
          color: "text-amber-400"
        },
        REBOOTING: {
          label: "\u91CD\u542F\u4E2D",
          icon: "mdi:restart",
          color: "text-purple-500"
        },
        POWERING: {
          label: "\u65AD\u7535\u4E2D",
          icon: "mdi:flash-alert",
          color: "text-orange-500"
        },
        POWER: {
          label: "\u5DF2\u65AD\u7535",
          icon: "mdi:flash-off",
          color: "text-gray-700"
        },
        DISCONNECTING: {
          label: "\u65AD\u7F51\u4E2D",
          icon: "mdi:lan-disconnect",
          color: "text-red-500"
        },
        DISCONNECT: {
          label: "\u5DF2\u65AD\u7F51",
          icon: "mdi:lan-disconnect",
          color: "text-red-600"
        },
        CONNECTING: {
          label: "\u65AD\u7F51\u6062\u590D\u4E2D",
          icon: "mdi:lan-connect",
          color: "text-emerald-500"
        },
        CONNECT: {
          label: "\u65AD\u7F51\u6062\u590D",
          icon: "mdi:lan-check",
          color: "text-sky-500"
        },
        UNKNOWN: {
          label: "\u672A\u77E5\u72B6\u6001",
          icon: "mdi:help-circle-outline",
          color: "text-gray-400"
        },
        DEFAULT: {
          label: "\u5F02\u5E38",
          icon: "mdi:alert-circle",
          color: "text-red-600"
        }
      };
      return (_a2 = statusMap[status]) != null ? _a2 : {
        label: "\u5F02\u5E38",
        icon: "tabler:alert-circle",
        color: "text-red-600"
      };
    });
    const actions = ref([
      { label: "\u5F00\u673A", icon: "mdi:power", type: "default", color: "#1e40af" },
      { label: "\u5173\u673A", icon: "mdi:power-off", type: "default", color: "#1e40af" },
      { label: "\u91CD\u542F", icon: "mdi:restart", type: "default", color: "#1e40af" },
      { label: "\u65AD\u5F00\u7535\u6E90", icon: "mdi:power-plug-off", type: "default", color: "#1e40af" },
      { label: "\u91CD\u8BBE\u5BC6\u7801", icon: "mdi:lock-reset", type: "default", color: "#1e40af" },
      // { label: 'VNC连接', icon: 'mdi:monitor', type: 'default', color: '#1e40af' },
      { label: "\u91CD\u88C5\u7CFB\u7EDF", icon: "mdi:reload", type: "default", color: "#1e40af" },
      { label: "\u540C\u6B65", icon: "mdi:sync", type: "default", color: "#1e40af" },
      { label: "\u7EED\u8D39", icon: "mdi:currency-usd", type: "default", color: "#1e40af" },
      { label: "\u5347\u7EA7", icon: "mdi:arrow-up-bold", type: "default", color: "#1e40af" },
      { label: "Plus\u8FC7\u6237", icon: "mdi-transfer", type: "default", color: "#1e40af" }
    ]);
    const stateRules = {
      \u6B63\u5E38: {
        // 所有 “xxx中” 统一只有【同步】
        \u521B\u5EFA\u4E2D: ["\u540C\u6B65"],
        \u542F\u52A8\u4E2D: ["\u540C\u6B65"],
        \u5173\u673A\u4E2D: ["\u540C\u6B65"],
        \u7CFB\u7EDF\u91CD\u88C5\u4E2D: ["\u540C\u6B65"],
        \u91CD\u5EFA\u4E2D: ["\u540C\u6B65"],
        \u5347\u7EA7\u4E2D: ["\u540C\u6B65"],
        \u9501\u5B9A\u4E2D: ["\u540C\u6B65"],
        \u89E3\u9501\u4E2D: ["\u540C\u6B65"],
        \u5220\u9664\u4E2D: ["\u540C\u6B65"],
        \u91CD\u542F\u4E2D: ["\u540C\u6B65"],
        \u65AD\u7535\u4E2D: ["\u540C\u6B65"],
        \u65AD\u7F51\u4E2D: ["\u540C\u6B65"],
        \u65AD\u7F51\u6062\u590D\u4E2D: ["\u540C\u6B65"],
        // 非 “中” 状态，保留原来逻辑
        \u5DF2\u5173\u673A: ["\u5F00\u673A", "\u91CD\u88C5\u7CFB\u7EDF", "\u91CD\u8BBE\u5BC6\u7801", "\u540C\u6B65", "\u7EED\u8D39", "\u5347\u7EA7"],
        \u5DF2\u65AD\u7535: ["\u5F00\u673A", "\u91CD\u88C5\u7CFB\u7EDF", "\u91CD\u8BBE\u5BC6\u7801", "\u540C\u6B65", "\u7EED\u8D39", "\u5347\u7EA7"],
        \u9501\u5B9A: ["\u540C\u6B65"],
        \u8FD0\u884C\u4E2D: ["\u5F00\u673A", "\u5173\u673A", "\u91CD\u8BBE\u5BC6\u7801", "\u91CD\u542F", "VNC\u8FDE\u63A5", "\u91CD\u88C5\u7CFB\u7EDF", "\u65AD\u5F00\u7535\u6E90", "\u540C\u6B65", "\u7EED\u8D39", "\u5347\u7EA7", "Plus\u8FC7\u6237"]
      },
      \u8FC7\u671F: {
        \u5DF2\u5173\u673A: ["\u7EED\u8D39", "\u540C\u6B65"]
        // 如果以后有 “xxx中” 的过期状态，同样只给 ['同步'] 就行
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
      var _a, _b, _c, _d;
      if (server.serverDetail) {
        return [
          {
            label: t("server_main.hostname"),
            value: ((_a = server.serverDetail) == null ? void 0 : _a.serverName) || "\u6682\u65E0\u6570\u636E",
            icon: "mdi:desktop-classic"
          },
          { label: t("server_main.region"), value: ((_b = server.serverDetail) == null ? void 0 : _b.regionName) || "\u6682\u65E0\u6570\u636E", icon: "mdi:map-marker" },
          { label: t("server_main.network_line"), value: ((_c = server.serverDetail) == null ? void 0 : _c.lineName) || "\u6682\u65E0\u6570\u636E", icon: "mdi:network" },
          {
            label: t("server_main.operating_system"),
            value: ((_d = server.serverDetail) == null ? void 0 : _d.systemName) || "\u6682\u65E0\u6570\u636E",
            icon: "mdi:windows"
          },
          {
            label: "\u4E3B\u673A\u72B6\u6001",
            value: (() => {
              var _a2;
              const s = (_a2 = server.serverDetail) == null ? void 0 : _a2.serverStatus;
              if (!s)
                return "\u6682\u65E0\u6570\u636E";
              switch (s) {
                case "CREATING":
                  return "\u521B\u5EFA\u4E2D";
                case "STARTING":
                  return "\u542F\u52A8\u4E2D";
                case "RUNNING":
                  return "\u8FD0\u884C\u4E2D";
                case "STOPPING":
                  return "\u5173\u673A\u4E2D";
                case "STOP":
                  return "\u5DF2\u5173\u673A";
                case "LOCKING":
                  return "\u9501\u5B9A\u4E2D";
                case "LOCKED":
                  return "\u9501\u5B9A";
                case "UNLOCKING":
                  return "\u89E3\u9501\u4E2D";
                case "UNLOCK":
                  return "\u5DF2\u89E3\u9501";
                case "REINSTALLING":
                  return "\u7CFB\u7EDF\u91CD\u88C5\u4E2D";
                case "REBUILDING":
                  return "\u91CD\u5EFA\u4E2D";
                case "DELETING":
                  return "\u5220\u9664\u4E2D";
                case "UPGRADE":
                  return "\u5347\u7EA7\u4E2D";
                case "REBOOTING":
                  return "\u91CD\u542F\u4E2D";
                case "POWERING":
                  return "\u65AD\u7535\u4E2D";
                case "POWER":
                  return "\u5DF2\u65AD\u7535";
                case "DISCONNECTING":
                  return "\u65AD\u7F51\u4E2D";
                case "DISCONNECT":
                  return "\u5DF2\u65AD\u7F51";
                case "CONNECTING":
                  return "\u65AD\u7F51\u6062\u590D\u4E2D";
                case "CONNECT":
                  return "\u65AD\u7F51\u6062\u590D";
                case "UNKNOWN":
                  return "\u672A\u77E5\u72B6\u6001";
                default:
                  return "\u5F02\u5E38";
              }
            })(),
            icon: (() => {
              var _a2;
              const s = (_a2 = server.serverDetail) == null ? void 0 : _a2.serverStatus;
              if (!s)
                return "mdi:shield-check";
              switch (s) {
                case "CREATING":
                  return "mdi:progress-wrench";
                case "STARTING":
                  return "mdi:play-circle-outline";
                case "RUNNING":
                  return "mdi:server";
                case "STOPPING":
                  return "mdi:progress-close";
                case "STOP":
                  return "mdi:power";
                case "LOCKING":
                  return "mdi:lock-clock";
                case "LOCKED":
                  return "mdi:lock";
                case "UNLOCKING":
                  return "mdi:lock-open-variant-outline";
                case "UNLOCK":
                  return "mdi:lock-open-variant";
                case "REINSTALLING":
                  return "mdi:desktop-classic";
                case "REBUILDING":
                  return "tabler-refresh-dot";
                case "DELETING":
                  return "mdi:delete";
                case "UPGRADE":
                  return "mdi:progress-wrench";
                case "REBOOTING":
                  return "mdi:restart";
                case "POWERING":
                  return "mdi:flash-alert";
                case "POWER":
                  return "mdi:flash-off";
                case "DISCONNECTING":
                  return "mdi:lan-disconnect";
                case "DISCONNECT":
                  return "mdi:lan-disconnect";
                case "CONNECTING":
                  return "mdi:lan-connect";
                case "CONNECT":
                  return "mdi:lan-check";
                case "UNKNOWN":
                  return "mdi:help-circle-outline";
                default:
                  return "mdi:alert-circle";
              }
            })()
          }
        ];
      }
      return [];
    });
    const configInfo = computed(() => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o;
      if (server.serverDetail) {
        let str = "";
        if ((_a = server.serverDetail) == null ? void 0 : _a.disksInfo) {
          str = `${(_b = server.serverDetail) == null ? void 0 : _b.disksInfo.split(":")[1]}G ${(_c = server.serverDetail) == null ? void 0 : _c.disksInfo.split(":")[2]}*${(_d = server.serverDetail) == null ? void 0 : _d.disksInfo.split(":")[0]}`;
        } else {
          str = "-";
        }
        return [
          {
            label: "CPU\u4FE1\u606F",
            value: ((_e = server.serverDetail) == null ? void 0 : _e.cpuInfo) ? `${(_f = server.serverDetail) == null ? void 0 : _f.cpuInfo}` : "\u6682\u65E0\u6570\u636E",
            icon: "mdi:cpu-64-bit"
          },
          {
            label: "\u5B9E\u9645\u5185\u5B58",
            value: ((_g = server.serverDetail) == null ? void 0 : _g.ramInfo) ? `${(_h = server.serverDetail) == null ? void 0 : _h.ramInfo}G` : "\u6682\u65E0\u6570\u636E",
            icon: "mdi:memory"
          },
          {
            label: "\u5B9E\u9645\u5E26\u5BBD",
            value: ((_i = server.serverDetail) == null ? void 0 : _i.bandwidth) ? `${(_j = server.serverDetail) == null ? void 0 : _j.bandwidth}M` : "\u6682\u65E0\u6570\u636E",
            icon: "mdi:speedometer"
          },
          {
            label: "\u9632\u5FA1\u5CF0\u503C",
            value: `${(_k = server.serverDetail) == null ? void 0 : _k.defense}GB`,
            icon: "mdi:shield"
          },
          {
            label: "\u786C\u76D8\u4FE1\u606F",
            value: str,
            icon: "mdi:harddisk"
          },
          { label: "\u8FDC\u7A0B\u5730\u5740", value: ((_l = server.serverDetail) == null ? void 0 : _l.serverIp) || "\u6682\u65E0\u6570\u636E", icon: "mdi:ip" },
          { label: "\u8FDC\u7A0B\u7AEF\u53E3", value: ((_m = server.serverDetail) == null ? void 0 : _m.port) || "\u6682\u65E0\u6570\u636E", icon: "mdi:door" },
          {
            label: "\u7528\u6237\u540D",
            value: ((_n = server.serverDetail) == null ? void 0 : _n.systemUserName) || "\u6682\u65E0\u6570\u636E",
            icon: "mdi:account"
          },
          {
            label: "\u7CFB\u7EDF\u5BC6\u7801",
            value: ((_o = server.serverDetail) == null ? void 0 : _o.systemPassword) || "\u6682\u65E0\u6570\u636E",
            icon: "mdi:key"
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
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "server-overview bg-white px-3 py-4 md:p-6 rounded-lg shadow-lg" }, _attrs))} data-v-2d40de6b><div class="mb-6" data-v-2d40de6b><div class="flex items-center space-x-1" data-v-2d40de6b>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: (_a = serverStatusData.value) == null ? void 0 : _a.icon,
        class: ["text-3xl", (_b = serverStatusData.value) == null ? void 0 : _b.color]
      }, null, _parent));
      _push(`<div data-v-2d40de6b><span class="text-lg font-medium text-gray-600" data-v-2d40de6b><span class="${ssrRenderClass((_c = serverStatusData.value) == null ? void 0 : _c.color)}" data-v-2d40de6b>${ssrInterpolate(_ctx.$t("server_main.status"))}\uFF1A${ssrInterpolate((_d = serverStatusData.value) == null ? void 0 : _d.label)}</span></span></div></div></div><div class="mb-6" data-v-2d40de6b><div class="flex flex-wrap gap-4" data-v-2d40de6b><!--[-->`);
      ssrRenderList(buttonStatuses.value, (action, index) => {
        _push(ssrRenderComponent(_component_el_button, {
          key: index,
          color: action.color,
          size: "small",
          disabled: action.disabled,
          class: ["action-btn flex items-center justify-center px-3 py-2 rounded-md border text-sm font-normal transition-colors duration-200", {
            "power-btn": ["\u5F00\u673A", "\u5173\u673A", "\u91CD\u542F", "\u65AD\u5F00\u7535\u6E90"].includes(action.label),
            "manage-btn": ["\u91CD\u8BBE\u5BC6\u7801", "\u91CD\u88C5\u7CFB\u7EDF", "\u540C\u6B65"].includes(action.label),
            "billing-btn": ["\u7EED\u8D39"].includes(action.label)
          }],
          onClick: ($event) => unref(server).btnClick(action.label, unref(route).query.id, unref(appContext))
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_Icon, {
                name: action.icon,
                class: "mr-1 text-[18px]"
              }, null, _parent2, _scopeId));
              _push2(`<span data-v-2d40de6b${_scopeId}>${ssrInterpolate(action.label)}</span>`);
            } else {
              return [
                createVNode(_component_Icon, {
                  name: action.icon,
                  class: "mr-1 text-[18px]"
                }, null, 8, ["name"]),
                createVNode("span", null, toDisplayString(action.label), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></div></div>`);
      _push(ssrRenderComponent(_component_el_divider, null, null, _parent));
      _push(`<div class="grid grid-cols-1 md:grid-cols-3 gap-6" data-v-2d40de6b><div class="info-section" data-v-2d40de6b><h2 class="section-title" data-v-2d40de6b>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "mdi:information-outline",
        class: "mr-2"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("server_main.basic_info"))}</h2><ul class="space-y-2" data-v-2d40de6b><!--[-->`);
      ssrRenderList(basicInfo.value, (item, index) => {
        _push(`<li data-v-2d40de6b>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: item.icon,
          class: "mr-2 text-blue-500"
        }, null, _parent));
        _push(` ${ssrInterpolate(item.label)}: ${ssrInterpolate(item.value)}</li>`);
      });
      _push(`<!--]--></ul></div><div class="info-section" data-v-2d40de6b><h2 class="section-title" data-v-2d40de6b>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "mdi:cog",
        class: "mr-2"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("server_main.config_info"))}</h2><ul class="space-y-2" data-v-2d40de6b><!--[-->`);
      ssrRenderList(configInfo.value, (item, index) => {
        _push(`<li class="flex items-center" data-v-2d40de6b>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: item.icon,
          class: "mr-2 text-green-500"
        }, null, _parent));
        _push(`<span data-v-2d40de6b>${ssrInterpolate(item.label)}: ${ssrInterpolate(item.value)}</span>`);
        if (item.label === "\u8FDC\u7A0B\u5730\u5740" || item.label === "\u8FDC\u7A0B\u5BC6\u7801") {
          _push(`<button class="ml-2 p-1 text-green-500 hover:text-green-700 focus:outline-none" title="\u590D\u5236" data-v-2d40de6b>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "mdi:content-copy",
            class: "w-4 h-4"
          }, null, _parent));
          _push(`</button>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</li>`);
      });
      _push(`<!--]--></ul></div><div class="info-section" data-v-2d40de6b><h2 class="section-title" data-v-2d40de6b>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "mdi:file-document-outline",
        class: "mr-2"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("server_main.other_info"))}</h2><ul class="space-y-2" data-v-2d40de6b><!--[-->`);
      ssrRenderList(otherInfo.value, (item, index) => {
        _push(`<li data-v-2d40de6b>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m1.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const m1 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-2d40de6b"]]);

export { m1 as default };
//# sourceMappingURL=m1-DBc-p4ck.mjs.map
