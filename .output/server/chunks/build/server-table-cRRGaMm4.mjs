import { y as _export_sfc, F as useRouter, bl as useRoute, Q as useApiFetch, C as ElButton, _ as __nuxt_component_1, D as ElDivider, bm as ElPopover, l as ElTooltip } from './server.mjs';
import { E as ElInput } from './el-input-BhZ6fvEk.mjs';
import { E as ElTable, a as ElTableColumn } from './el-table-column-BkyaW7XL.mjs';
import { E as ElDropdown, a as ElDropdownMenu, b as ElDropdownItem } from './el-dropdown-item-CwKKJ10s.mjs';
import { E as ElPagination } from './el-pagination-Ca6Fhfem.mjs';
import { v as vLoading } from './el-loading-_xCUhUvg.mjs';
import { useSSRContext, defineComponent, getCurrentInstance, reactive, watch, ref, computed, mergeProps, unref, withCtx, createVNode, toDisplayString, openBlock, createBlock, createTextVNode, Fragment, renderList, createCommentVNode, h } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrGetDirectiveProps, ssrRenderStyle, ssrRenderList } from 'vue/server-renderer';
import { s as serverStore } from './index-C8DEtvyR.mjs';
import AddRemarkDialog from './addRemarkDialog-DF7Ok64C.mjs';
import { u as useLocaleRouter } from './usePush-D2ZoWtcI.mjs';
import { e as useDebounceFn, f as useDateFormat } from './index-BX8I2q4p.mjs';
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
import './typescript-D6L75muK.mjs';
import './event-BZTOGHfp.mjs';
import './index-DCTrhFOz.mjs';
import './index-BiEK2N6p.mjs';
import './index-C6zJH-Jw.mjs';
import './_Uint8Array-C7FRi0l3.mjs';
import './_initCloneObject-VMQKJv05.mjs';
import './_baseIteratee-CYvBussD.mjs';
import './isEqual-Chh7Ecs0.mjs';
import './debounce-B3ndU3Ve.mjs';
import './el-checkbox-DsqPyu9T.mjs';
import './index-BIIfFMRH.mjs';
import './castArray-Dfo_ADyP.mjs';
import './el-select-DOniwxXs.mjs';
import './index-CGPBKP_C.mjs';
import './strings-DNtGygIW.mjs';
import './resetPws-CwwH8DLJ.mjs';
import './el-alert-DV2HWZyZ.mjs';
import './el-form-item-C2ZU9JBm.mjs';
import './_baseClone-CkAo-7x7.mjs';
import './generatePassword-BUC7CnQp.mjs';
import './reinstall-server-CY8DaOLP.mjs';
import './el-card-94GB1wDY.mjs';
import './el-skeleton-item-Kle7dqbB.mjs';
import './cpu-BNK-Gq1w.mjs';
import './el-input-number-71Vz3fBY.mjs';
import './transferDialog-DGU8hSin.mjs';
import './useSM2Encrypt-Q0Lfle1K.mjs';
import 'sm-crypto';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "server-table",
  __ssrInlineRender: true,
  props: {
    activeName: {
      type: Number,
      default: 1
    }
  },
  setup(__props) {
    const { myPush } = useLocaleRouter();
    const { appContext } = getCurrentInstance();
    const server = serverStore();
    useRouter();
    const route = useRoute();
    const props = __props;
    const pageData = reactive({
      currentPage: 1,
      pageSize: 12,
      searchKey: "",
      data: [],
      loading: false,
      total: 0
    });
    const initTableData = async () => {
      pageData.loading = true;
      const { data: res } = await useApiFetch("/cloud/server/page", {
        params: {
          current: pageData.currentPage,
          size: pageData.pageSize,
          ...pageData.searchKey ? { searchKey: pageData.searchKey } : {},
          businessStatus: props.activeName
        }
      });
      pageData.loading = false;
      if (res.code === 200) {
        console.log(res, "res");
        pageData.total = res.data.total;
        const iconMap = {
          windows: "devicon:windows8",
          // Windows
          macos: "logos:apple",
          // macOS
          ubuntu: "logos:ubuntu",
          // Ubuntu
          debian: "logos:debian",
          // Debian
          fedora: "logos:fedora",
          // Fedora
          redhat: "logos:redhat",
          // Red Hat
          centos: "logos:centos-icon",
          // CentOS
          arch: "logos:archlinux",
          // Arch Linux
          android: "devicon:android",
          // Android
          ios: "logos:apple",
          // iOS
          chromeos: "simple-icons:googlechrome",
          // Chrome OS
          opensuse: "logos:opensuse",
          // openSUSE
          manjaro: "logos:manjaro",
          // Manjaro
          linuxmint: "logos:linux-mint",
          // Linux Mint
          kali: "simple-icons:kalilinux",
          // Kali Linux
          alpine: "simple-icons:alpinelinux",
          // Alpine Linux
          oraclelinux: "logos:oracle",
          // Oracle Linux
          raspbian: "logos:raspberry-pi",
          // Raspbian
          solaris: "logos:solarwinds",
          // Solaris (尝试使用 logos 库中的 sun 图标)
          freebsd: "logos:freebsd"
          // FreeBSD
        };
        pageData.data = res.data.records.map((item) => {
          console.log(item, "item");
          const icon = iconMap[item.systemClass] || "fa-globe";
          return {
            availableId: item.availableId,
            cpu: item.cpu,
            ram: item.ram,
            bandwidth: item.bandwidth,
            hardDisks: Array.isArray(item.dataDisks) ? item.dataDisks[0] : "0",
            lineId: item.lineId,
            defense: item.defense,
            orderNo: item.orderNo,
            remark: item.memberRemark,
            id: item.id,
            shareIp: item.shareIp,
            hostname: item.hostName || "\u6682\u65E0\u6570\u636E",
            port: item.port || "\u6682\u65E0\u6570\u636E",
            ...item.shareIp === 1 ? { ip: item.masterIp || "\u6682\u65E0\u6570\u636E" } : { ip: item.publicIp || "\u6682\u65E0\u6570\u636E" },
            lineName: item.lineName || "\u6682\u65E0\u6570\u636E",
            system: {
              icon,
              name: item.systemName
            },
            config: {
              cpu: item.cpu,
              ram: item.ram,
              bandwidth: item.bandwidth,
              hardDisks: Array.isArray(item.dataDisks) ? item.dataDisks[0] : "0"
            },
            memberNo: item.memberNo || "\u6682\u65E0\u6570\u636E",
            buyTime: item.buyTime ? useDateFormat(item.buyTime, "YYYY-MM-DD HH:mm:ss") : "\u6682\u65E0\u6570\u636E",
            endTime: item.endTime ? useDateFormat(item.endTime, "YYYY-MM-DD HH:mm:ss") : "\u6682\u65E0\u6570\u636E",
            businessStatus: item.businessStatus === 1 ? { t: "\u6B63\u5E38", type: "success" } : item.businessStatus === -1 ? { t: "\u8FC7\u671F", type: "warning" } : item.businessStatus === -2 ? { t: "\u5220\u9664", type: "danger" } : { t: "\u672A\u77E5\u72B6\u6001", type: "danger" },
            // 创建中 运行中 关机 锁定
            // 创建中 运行中 关机 锁定 等状态的图标（使用 mdi 系列，Iconify 稳定可用）
            serverStatus: () => {
              switch (item.serverStatus) {
                case "CREATING":
                  return {
                    t: "\u521B\u5EFA\u4E2D",
                    icon: "mdi:progress-wrench",
                    color: "#FFA500"
                  };
                case "STARTING":
                  return {
                    t: "\u542F\u52A8\u4E2D",
                    icon: "mdi:play-circle-outline",
                    color: "#17a2b8"
                  };
                case "RUNNING":
                  return {
                    t: "\u8FD0\u884C\u4E2D",
                    icon: "mdi:server",
                    color: "#1AC45D"
                  };
                case "STOPPING":
                  return {
                    t: "\u5173\u673A\u4E2D",
                    icon: "mdi:progress-close",
                    color: "#FF8C00"
                  };
                case "STOP":
                  return {
                    t: "\u5DF2\u5173\u673A",
                    icon: "mdi:power",
                    color: "#FF6347"
                  };
                case "LOCKING":
                  return {
                    t: "\u9501\u5B9A\u4E2D",
                    icon: "mdi:lock-clock",
                    color: "#A9A9A9"
                  };
                case "LOCKED":
                  return {
                    t: "\u9501\u5B9A",
                    icon: "mdi:lock",
                    color: "#808080"
                  };
                case "UNLOCKING":
                  return {
                    t: "\u89E3\u9501\u4E2D",
                    icon: "mdi:lock-open-variant-outline",
                    color: "#6c757d"
                  };
                case "UNLOCK":
                  return {
                    t: "\u5DF2\u89E3\u9501",
                    icon: "mdi:lock-open-variant",
                    color: "#20c997"
                  };
                case "REINSTALLING":
                  return {
                    t: "\u7CFB\u7EDF\u91CD\u88C5\u4E2D",
                    icon: "mdi:desktop-classic",
                    color: "#FFD700"
                  };
                case "REBUILDING":
                  return {
                    t: "\u91CD\u5EFA\u4E2D",
                    icon: "tabler-refresh-dot",
                    color: "#007bff"
                  };
                case "DELETING":
                  return {
                    t: "\u5220\u9664\u4E2D",
                    icon: "mdi-delete",
                    color: "#dc3545"
                  };
                case "UPGRADE":
                  return {
                    t: "\u5347\u7EA7\u4E2D",
                    icon: "mdi:progress-wrench",
                    color: "#ffc107"
                  };
                case "REBOOTING":
                  return {
                    t: "\u91CD\u542F\u4E2D",
                    icon: "mdi:restart",
                    color: "#6f42c1"
                  };
                case "POWERING":
                  return {
                    t: "\u65AD\u7535\u4E2D",
                    icon: "mdi:flash-alert",
                    color: "#fd7e14"
                  };
                case "POWER":
                  return {
                    t: "\u5DF2\u65AD\u7535",
                    icon: "mdi:flash-off",
                    color: "#343a40"
                  };
                case "DISCONNECTING":
                  return {
                    t: "\u65AD\u7F51\u4E2D",
                    icon: "mdi:lan-disconnect",
                    color: "#ff4757"
                  };
                case "DISCONNECT":
                  return {
                    t: "\u5DF2\u65AD\u7F51",
                    icon: "mdi:lan-disconnect",
                    color: "#e74c3c"
                  };
                case "CONNECTING":
                  return {
                    t: "\u65AD\u7F51\u6062\u590D\u4E2D",
                    icon: "mdi:lan-connect",
                    color: "#00b894"
                  };
                case "CONNECT":
                  return {
                    t: "\u65AD\u7F51\u6062\u590D",
                    icon: "mdi:lan-check",
                    color: "#1e90ff"
                  };
                case "UNKNOWN":
                  return {
                    t: "\u672A\u77E5\u72B6\u6001",
                    icon: "mdi:help-circle-outline",
                    color: "#adb5bd"
                  };
                default:
                  return {
                    t: "\u5F02\u5E38",
                    icon: "mdi:alert-circle",
                    color: "#FF0000"
                  };
              }
            },
            osClass: item.osClass || "\u6682\u65E0\u6570\u636E"
          };
        });
      }
    };
    watch(
      () => props.activeName,
      () => {
        console.log(props.activeName);
        initTableData();
      },
      { immediate: true }
      // 不立即执行，仅在 activeName 变化时触发
    );
    const handleSizeChange = (val) => {
      console.log(`${val} items per page`);
      pageData.pageSize = val;
      initTableData();
    };
    const handleCurrentChange = (val) => {
      console.log(`current page: ${val}`);
      pageData.currentPage = val;
      initTableData();
    };
    const dropdownData = ref([
      { label: "\u5F00\u673A", value: "\u5F00\u673A", icon: "mdi:power" },
      { label: "\u5173\u673A", value: "\u5173\u673A", icon: "mdi:power-off" },
      { label: "\u91CD\u542F", value: "\u91CD\u542F", icon: "mdi:restart" },
      { label: "\u65AD\u5F00\u7535\u6E90", value: "\u65AD\u5F00\u7535\u6E90", icon: "mdi:power-plug-off" },
      { label: "\u540C\u6B65", value: "\u540C\u6B65", icon: "mdi:sync" },
      { label: "\u7EED\u8D39", value: "\u7EED\u8D39", icon: "mdi:wallet-plus-outline" },
      { label: "Plus\u8FC7\u6237", value: "Plus\u8FC7\u6237", icon: "mdi-transfer" }
    ]);
    const handleManage = (row) => {
      myPush(
        `/console/server-admin?id=${row.id}&shareIp=${row.shareIp}&lineId=${row.lineId}&availableId=${row.availableId}`
      );
    };
    const debouncedFn = useDebounceFn(() => {
      initTableData();
    }, 1e3);
    const inputH = () => {
      debouncedFn();
    };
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
      console.log(businessStatus, runStatus, "/////");
      const enabledButtons = ((_a = stateRules[businessStatus]) == null ? void 0 : _a[runStatus]) || [];
      console.log(enabledButtons, "enabledButtons");
      return dropdownData.value.map((btn) => ({
        ...btn,
        disabled: !enabledButtons.includes(btn.value)
        // 不在启用列表则禁用
      }));
    }
    const openDropdown = (row) => {
      console.log(computeButtonStatus(row.businessStatus.t, row.serverStatus().t), "\u6700\u7EC8\u6570\u636E");
      dropdownData.value = computeButtonStatus(row.businessStatus.t, row.serverStatus().t);
    };
    const buttonStatuses = computed(() => dropdownData.value);
    const HandleClickBtn = async (value, row) => {
      console.log(row, "buttonStatusesbuttonStatuses");
      await myPush(
        `/console/cloud-console?id=${row.id}&shareIp=${row.shareIp}&lineId=${row.lineId}&availableId=${row.availableId}`
      );
      await server.getServerDetail(route.query.id);
      await server.btnClick(value, route.query.id, appContext);
      initTableData();
    };
    const handleEditRemark = (row) => {
      (void 0).$messagebox({
        title: "\u63D0\u793A",
        message: h(AddRemarkDialog, { remark: row.remark }),
        showCancelButton: true,
        showConfirmButton: true,
        cancelButtonText: "\u53D6\u6D88",
        confirmButtonText: "\u786E\u8BA4",
        customClass: "message-box-custom-class0",
        beforeClose: async (action, instance, done) => {
          if (action === "confirm") {
            instance.confirmButtonLoading = true;
            instance.confirmButtonText = "Loading...";
            const { data: res } = await useApiFetch("/cloud/server/editRemark", {
              method: "post",
              body: {
                id: row.id,
                memberRemark: instance.message.component.exposed.model.remark
              }
            });
            if (res.code === 200) {
              (void 0).$message.success("\u4FEE\u6539\u5907\u6CE8\u6210\u529F");
              initTableData();
              done();
            }
            instance.confirmButtonText = "\u786E\u8BA4";
            instance.confirmButtonLoading = false;
          } else {
            done();
          }
        }
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_button = ElButton;
      const _component_Icon = __nuxt_component_1;
      const _component_el_input = ElInput;
      const _component_el_divider = ElDivider;
      const _component_el_table = ElTable;
      const _component_el_table_column = ElTableColumn;
      const _component_el_popover = ElPopover;
      const _component_el_tooltip = ElTooltip;
      const _component_el_dropdown = ElDropdown;
      const _component_el_dropdown_menu = ElDropdownMenu;
      const _component_el_dropdown_item = ElDropdownItem;
      const _component_el_pagination = ElPagination;
      const _directive_loading = vLoading;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "server-table-container" }, _attrs))} data-v-011b50e9><div class="table-top pr-4" data-v-011b50e9><div class="top-left" data-v-011b50e9>`);
      _push(ssrRenderComponent(_component_el_button, {
        class: "!bg-gradient-to-br !min-h-[36px] !from-[#409eff] !to-[#67c23a] !border-none !transition-all !duration-300 hover:!translate-y-0.5 hover:!shadow-[0_4px_12px_rgba(0,0,0,0.15)] !text-white !rounded-full !px-4 !py-2 !flex !items-center",
        onClick: ($event) => unref(myPush)("/products/cloud-server-buy")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="!flex !items-center" data-v-011b50e9${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "mdi:plus",
              class: "!mr-1 !text-xl"
            }, null, _parent2, _scopeId));
            _push2(`<span class="hidden md:!block" data-v-011b50e9${_scopeId}>${ssrInterpolate(_ctx.$t("server_list.create_server"))}</span></div>`);
          } else {
            return [
              createVNode("div", { class: "!flex !items-center" }, [
                createVNode(_component_Icon, {
                  name: "mdi:plus",
                  class: "!mr-1 !text-xl"
                }),
                createVNode("span", { class: "hidden md:!block" }, toDisplayString(_ctx.$t("server_list.create_server")), 1)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="top-right" data-v-011b50e9>`);
      _push(ssrRenderComponent(_component_el_input, {
        modelValue: unref(pageData).searchKey,
        "onUpdate:modelValue": ($event) => unref(pageData).searchKey = $event,
        onInput: inputH,
        placeholder: _ctx.$t("server_list.search_hostname_ip"),
        clearable: "",
        class: "search-input md:w-[300px]"
      }, {
        prefix: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "mdi:magnify",
              class: "search-icon"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_Icon, {
                name: "mdi:magnify",
                class: "search-icon"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div>`);
      _push(ssrRenderComponent(_component_el_divider, { class: "!my-4" }, null, _parent));
      _push(ssrRenderComponent(_component_el_table, mergeProps({
        data: unref(pageData).data,
        stripe: ""
      }, ssrGetDirectiveProps(_ctx, _directive_loading, unref(pageData).loading)), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_table_column, {
              "min-width": "150px",
              prop: "hostname",
              label: _ctx.$t("server_list.hostname")
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "remark",
              label: "\u5907\u6CE8",
              "min-width": "120px"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="remark-wrapper flex items-center gap-2" data-v-011b50e9${_scopeId2}>`);
                  if (row.remark) {
                    _push3(ssrRenderComponent(_component_el_popover, {
                      placement: "top",
                      trigger: "hover",
                      content: row.remark,
                      "popper-class": "NPopoverdefault"
                    }, {
                      reference: withCtx((_2, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`<div class="remark-content" data-v-011b50e9${_scopeId3}>${ssrInterpolate(row.remark || "\u6682\u65E0\u6570\u636E")}</div>`);
                        } else {
                          return [
                            createVNode("div", { class: "remark-content" }, toDisplayString(row.remark || "\u6682\u65E0\u6570\u636E"), 1)
                          ];
                        }
                      }),
                      _: 2
                    }, _parent3, _scopeId2));
                  } else {
                    _push3(`<span data-v-011b50e9${_scopeId2}>\u6682\u65E0\u6570\u636E</span>`);
                  }
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "twemoji:writing-hand",
                    class: "!mr-1 !text-xl cursor-pointer",
                    onClick: ($event) => handleEditRemark(row)
                  }, null, _parent3, _scopeId2));
                  _push3(`</div>`);
                } else {
                  return [
                    createVNode("div", { class: "remark-wrapper flex items-center gap-2" }, [
                      row.remark ? (openBlock(), createBlock(_component_el_popover, {
                        key: 0,
                        placement: "top",
                        trigger: "hover",
                        content: row.remark,
                        "popper-class": "NPopoverdefault"
                      }, {
                        reference: withCtx(() => [
                          createVNode("div", { class: "remark-content" }, toDisplayString(row.remark || "\u6682\u65E0\u6570\u636E"), 1)
                        ]),
                        _: 2
                      }, 1032, ["content"])) : (openBlock(), createBlock("span", { key: 1 }, "\u6682\u65E0\u6570\u636E")),
                      createVNode(_component_Icon, {
                        name: "twemoji:writing-hand",
                        class: "!mr-1 !text-xl cursor-pointer",
                        onClick: ($event) => handleEditRemark(row)
                      }, null, 8, ["onClick"])
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              "min-width": "120px",
              prop: "ip",
              label: "IP"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span class="text-primary-500" data-v-011b50e9${_scopeId2}>${ssrInterpolate(row.ip || "------")}</span>`);
                } else {
                  return [
                    createVNode("span", { class: "text-primary-500" }, toDisplayString(row.ip || "------"), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              "min-width": "80px",
              prop: "port",
              label: "\u8FDC\u7A0B\u7AEF\u53E3"
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              "min-width": "110px",
              prop: "lineName",
              label: _ctx.$t("server_list.cloud_line_name")
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "system",
              label: _ctx.$t("server_list.system")
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_tooltip, {
                    content: row.system.name,
                    placement: "right"
                  }, {
                    default: withCtx((_2, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_component_el_button, { circle: "" }, {
                          default: withCtx((_3, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(ssrRenderComponent(_component_Icon, {
                                name: row.system.icon,
                                style: { "font-size": "23px" }
                              }, null, _parent5, _scopeId4));
                            } else {
                              return [
                                createVNode(_component_Icon, {
                                  name: row.system.icon,
                                  style: { "font-size": "23px" }
                                }, null, 8, ["name"])
                              ];
                            }
                          }),
                          _: 2
                        }, _parent4, _scopeId3));
                      } else {
                        return [
                          createVNode(_component_el_button, { circle: "" }, {
                            default: withCtx(() => [
                              createVNode(_component_Icon, {
                                name: row.system.icon,
                                style: { "font-size": "23px" }
                              }, null, 8, ["name"])
                            ]),
                            _: 2
                          }, 1024)
                        ];
                      }
                    }),
                    _: 2
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_tooltip, {
                      content: row.system.name,
                      placement: "right"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_button, { circle: "" }, {
                          default: withCtx(() => [
                            createVNode(_component_Icon, {
                              name: row.system.icon,
                              style: { "font-size": "23px" }
                            }, null, 8, ["name"])
                          ]),
                          _: 2
                        }, 1024)
                      ]),
                      _: 2
                    }, 1032, ["content"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              "min-width": "150px",
              prop: "config",
              label: _ctx.$t("server_list.configuration")
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<ul data-v-011b50e9${_scopeId2}><li style="${ssrRenderStyle({ "color": "var(--el-menu-active-color)" })}" class="text-[13px]" data-v-011b50e9${_scopeId2}>${ssrInterpolate(_ctx.$t("server_list.specifications"))}: ${ssrInterpolate(row.cpu || "------")}\u6838 ${ssrInterpolate(row.ram || "------")}G </li><li style="${ssrRenderStyle({ "color": "var(--el-menu-active-color)" })}" class="text-[13px]" data-v-011b50e9${_scopeId2}>${ssrInterpolate(_ctx.$t("server_list.bandwidth"))}: ${ssrInterpolate(row.bandwidth || "------")}Mbps </li><li style="${ssrRenderStyle({ "color": "var(--el-menu-active-color)" })}" class="text-[13px]" data-v-011b50e9${_scopeId2}>${ssrInterpolate(_ctx.$t("server_list.data_disk"))}: ${ssrInterpolate(row.hardDisks || "------")}G </li></ul>`);
                } else {
                  return [
                    createVNode("ul", null, [
                      createVNode("li", {
                        style: { "color": "var(--el-menu-active-color)" },
                        class: "text-[13px]"
                      }, toDisplayString(_ctx.$t("server_list.specifications")) + ": " + toDisplayString(row.cpu || "------") + "\u6838 " + toDisplayString(row.ram || "------") + "G ", 1),
                      createVNode("li", {
                        style: { "color": "var(--el-menu-active-color)" },
                        class: "text-[13px]"
                      }, toDisplayString(_ctx.$t("server_list.bandwidth")) + ": " + toDisplayString(row.bandwidth || "------") + "Mbps ", 1),
                      createVNode("li", {
                        style: { "color": "var(--el-menu-active-color)" },
                        class: "text-[13px]"
                      }, toDisplayString(_ctx.$t("server_list.data_disk")) + ": " + toDisplayString(row.hardDisks || "------") + "G ", 1)
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              "min-width": "180px",
              prop: "buyTime",
              label: _ctx.$t("server_list.purchase_time")
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              "min-width": "180px",
              prop: "endTime",
              label: _ctx.$t("server_list.expiration_time")
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              "min-width": "90px",
              fixed: "right",
              label: _ctx.$t("server_list.business_status")
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_button, {
                    text: "",
                    type: row.businessStatus.type
                  }, {
                    default: withCtx((_2, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`${ssrInterpolate(row.businessStatus.t)}`);
                      } else {
                        return [
                          createTextVNode(toDisplayString(row.businessStatus.t), 1)
                        ];
                      }
                    }),
                    _: 2
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_button, {
                      text: "",
                      type: row.businessStatus.type
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(row.businessStatus.t), 1)
                      ]),
                      _: 2
                    }, 1032, ["type"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              "min-width": "90px",
              fixed: "right",
              label: _ctx.$t("server_list.running_status")
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span style="${ssrRenderStyle({ color: row.serverStatus().color })}" class="flex items-center gap-1" data-v-011b50e9${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: row.serverStatus().icon,
                    class: "text-xl"
                  }, null, _parent3, _scopeId2));
                  _push3(`<span data-v-011b50e9${_scopeId2}>${ssrInterpolate(row.serverStatus().t)}</span></span>`);
                } else {
                  return [
                    createVNode("span", {
                      style: { color: row.serverStatus().color },
                      class: "flex items-center gap-1"
                    }, [
                      createVNode(_component_Icon, {
                        name: row.serverStatus().icon,
                        class: "text-xl"
                      }, null, 8, ["name"]),
                      createVNode("span", null, toDisplayString(row.serverStatus().t), 1)
                    ], 4)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            if (props.activeName !== -2) {
              _push2(ssrRenderComponent(_component_el_table_column, {
                label: _ctx.$t("server_list.operation"),
                width: "120",
                fixed: "right"
              }, {
                default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(_component_el_button, {
                      type: "text",
                      onClick: ($event) => handleManage(row)
                    }, {
                      default: withCtx((_2, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`${ssrInterpolate(_ctx.$t("server_list.management"))}`);
                        } else {
                          return [
                            createTextVNode(toDisplayString(_ctx.$t("server_list.management")), 1)
                          ];
                        }
                      }),
                      _: 2
                    }, _parent3, _scopeId2));
                    _push3(ssrRenderComponent(_component_el_dropdown, {
                      trigger: "click",
                      style: { "z-index": "999999" }
                    }, {
                      dropdown: withCtx((_2, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(ssrRenderComponent(_component_el_dropdown_menu, null, {
                            default: withCtx((_3, _push5, _parent5, _scopeId4) => {
                              if (_push5) {
                                _push5(`<!--[-->`);
                                ssrRenderList(buttonStatuses.value, (item, index) => {
                                  _push5(ssrRenderComponent(_component_el_dropdown_item, {
                                    key: index,
                                    disabled: item.disabled,
                                    onClick: ($event) => HandleClickBtn(item.value, row)
                                  }, {
                                    default: withCtx((_4, _push6, _parent6, _scopeId5) => {
                                      if (_push6) {
                                        _push6(ssrRenderComponent(_component_Icon, {
                                          name: item.icon,
                                          class: "mr-1"
                                        }, null, _parent6, _scopeId5));
                                        _push6(` ${ssrInterpolate(item.label)}`);
                                      } else {
                                        return [
                                          createVNode(_component_Icon, {
                                            name: item.icon,
                                            class: "mr-1"
                                          }, null, 8, ["name"]),
                                          createTextVNode(" " + toDisplayString(item.label), 1)
                                        ];
                                      }
                                    }),
                                    _: 2
                                  }, _parent5, _scopeId4));
                                });
                                _push5(`<!--]-->`);
                              } else {
                                return [
                                  (openBlock(true), createBlock(Fragment, null, renderList(buttonStatuses.value, (item, index) => {
                                    return openBlock(), createBlock(_component_el_dropdown_item, {
                                      key: index,
                                      disabled: item.disabled,
                                      onClick: ($event) => HandleClickBtn(item.value, row)
                                    }, {
                                      default: withCtx(() => [
                                        createVNode(_component_Icon, {
                                          name: item.icon,
                                          class: "mr-1"
                                        }, null, 8, ["name"]),
                                        createTextVNode(" " + toDisplayString(item.label), 1)
                                      ]),
                                      _: 2
                                    }, 1032, ["disabled", "onClick"]);
                                  }), 128))
                                ];
                              }
                            }),
                            _: 2
                          }, _parent4, _scopeId3));
                        } else {
                          return [
                            createVNode(_component_el_dropdown_menu, null, {
                              default: withCtx(() => [
                                (openBlock(true), createBlock(Fragment, null, renderList(buttonStatuses.value, (item, index) => {
                                  return openBlock(), createBlock(_component_el_dropdown_item, {
                                    key: index,
                                    disabled: item.disabled,
                                    onClick: ($event) => HandleClickBtn(item.value, row)
                                  }, {
                                    default: withCtx(() => [
                                      createVNode(_component_Icon, {
                                        name: item.icon,
                                        class: "mr-1"
                                      }, null, 8, ["name"]),
                                      createTextVNode(" " + toDisplayString(item.label), 1)
                                    ]),
                                    _: 2
                                  }, 1032, ["disabled", "onClick"]);
                                }), 128))
                              ]),
                              _: 2
                            }, 1024)
                          ];
                        }
                      }),
                      default: withCtx((_2, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(ssrRenderComponent(_component_el_button, {
                            type: "text",
                            onClick: ($event) => openDropdown(row)
                          }, {
                            default: withCtx((_3, _push5, _parent5, _scopeId4) => {
                              if (_push5) {
                                _push5(`${ssrInterpolate(_ctx.$t("server_list.more"))} `);
                                _push5(ssrRenderComponent(_component_Icon, {
                                  name: "mdi:chevron-down",
                                  class: "ml-1"
                                }, null, _parent5, _scopeId4));
                              } else {
                                return [
                                  createTextVNode(toDisplayString(_ctx.$t("server_list.more")) + " ", 1),
                                  createVNode(_component_Icon, {
                                    name: "mdi:chevron-down",
                                    class: "ml-1"
                                  })
                                ];
                              }
                            }),
                            _: 2
                          }, _parent4, _scopeId3));
                        } else {
                          return [
                            createVNode(_component_el_button, {
                              type: "text",
                              onClick: ($event) => openDropdown(row)
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(_ctx.$t("server_list.more")) + " ", 1),
                                createVNode(_component_Icon, {
                                  name: "mdi:chevron-down",
                                  class: "ml-1"
                                })
                              ]),
                              _: 2
                            }, 1032, ["onClick"])
                          ];
                        }
                      }),
                      _: 2
                    }, _parent3, _scopeId2));
                  } else {
                    return [
                      createVNode(_component_el_button, {
                        type: "text",
                        onClick: ($event) => handleManage(row)
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(_ctx.$t("server_list.management")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      createVNode(_component_el_dropdown, {
                        trigger: "click",
                        style: { "z-index": "999999" }
                      }, {
                        dropdown: withCtx(() => [
                          createVNode(_component_el_dropdown_menu, null, {
                            default: withCtx(() => [
                              (openBlock(true), createBlock(Fragment, null, renderList(buttonStatuses.value, (item, index) => {
                                return openBlock(), createBlock(_component_el_dropdown_item, {
                                  key: index,
                                  disabled: item.disabled,
                                  onClick: ($event) => HandleClickBtn(item.value, row)
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_Icon, {
                                      name: item.icon,
                                      class: "mr-1"
                                    }, null, 8, ["name"]),
                                    createTextVNode(" " + toDisplayString(item.label), 1)
                                  ]),
                                  _: 2
                                }, 1032, ["disabled", "onClick"]);
                              }), 128))
                            ]),
                            _: 2
                          }, 1024)
                        ]),
                        default: withCtx(() => [
                          createVNode(_component_el_button, {
                            type: "text",
                            onClick: ($event) => openDropdown(row)
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("server_list.more")) + " ", 1),
                              createVNode(_component_Icon, {
                                name: "mdi:chevron-down",
                                class: "ml-1"
                              })
                            ]),
                            _: 2
                          }, 1032, ["onClick"])
                        ]),
                        _: 2
                      }, 1024)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createVNode(_component_el_table_column, {
                "min-width": "150px",
                prop: "hostname",
                label: _ctx.$t("server_list.hostname")
              }, null, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "remark",
                label: "\u5907\u6CE8",
                "min-width": "120px"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("div", { class: "remark-wrapper flex items-center gap-2" }, [
                    row.remark ? (openBlock(), createBlock(_component_el_popover, {
                      key: 0,
                      placement: "top",
                      trigger: "hover",
                      content: row.remark,
                      "popper-class": "NPopoverdefault"
                    }, {
                      reference: withCtx(() => [
                        createVNode("div", { class: "remark-content" }, toDisplayString(row.remark || "\u6682\u65E0\u6570\u636E"), 1)
                      ]),
                      _: 2
                    }, 1032, ["content"])) : (openBlock(), createBlock("span", { key: 1 }, "\u6682\u65E0\u6570\u636E")),
                    createVNode(_component_Icon, {
                      name: "twemoji:writing-hand",
                      class: "!mr-1 !text-xl cursor-pointer",
                      onClick: ($event) => handleEditRemark(row)
                    }, null, 8, ["onClick"])
                  ])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                "min-width": "120px",
                prop: "ip",
                label: "IP"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("span", { class: "text-primary-500" }, toDisplayString(row.ip || "------"), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                "min-width": "80px",
                prop: "port",
                label: "\u8FDC\u7A0B\u7AEF\u53E3"
              }),
              createVNode(_component_el_table_column, {
                "min-width": "110px",
                prop: "lineName",
                label: _ctx.$t("server_list.cloud_line_name")
              }, null, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "system",
                label: _ctx.$t("server_list.system")
              }, {
                default: withCtx(({ row }) => [
                  createVNode(_component_el_tooltip, {
                    content: row.system.name,
                    placement: "right"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_button, { circle: "" }, {
                        default: withCtx(() => [
                          createVNode(_component_Icon, {
                            name: row.system.icon,
                            style: { "font-size": "23px" }
                          }, null, 8, ["name"])
                        ]),
                        _: 2
                      }, 1024)
                    ]),
                    _: 2
                  }, 1032, ["content"])
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                "min-width": "150px",
                prop: "config",
                label: _ctx.$t("server_list.configuration")
              }, {
                default: withCtx(({ row }) => [
                  createVNode("ul", null, [
                    createVNode("li", {
                      style: { "color": "var(--el-menu-active-color)" },
                      class: "text-[13px]"
                    }, toDisplayString(_ctx.$t("server_list.specifications")) + ": " + toDisplayString(row.cpu || "------") + "\u6838 " + toDisplayString(row.ram || "------") + "G ", 1),
                    createVNode("li", {
                      style: { "color": "var(--el-menu-active-color)" },
                      class: "text-[13px]"
                    }, toDisplayString(_ctx.$t("server_list.bandwidth")) + ": " + toDisplayString(row.bandwidth || "------") + "Mbps ", 1),
                    createVNode("li", {
                      style: { "color": "var(--el-menu-active-color)" },
                      class: "text-[13px]"
                    }, toDisplayString(_ctx.$t("server_list.data_disk")) + ": " + toDisplayString(row.hardDisks || "------") + "G ", 1)
                  ])
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                "min-width": "180px",
                prop: "buyTime",
                label: _ctx.$t("server_list.purchase_time")
              }, null, 8, ["label"]),
              createVNode(_component_el_table_column, {
                "min-width": "180px",
                prop: "endTime",
                label: _ctx.$t("server_list.expiration_time")
              }, null, 8, ["label"]),
              createVNode(_component_el_table_column, {
                "min-width": "90px",
                fixed: "right",
                label: _ctx.$t("server_list.business_status")
              }, {
                default: withCtx(({ row }) => [
                  createVNode(_component_el_button, {
                    text: "",
                    type: row.businessStatus.type
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(row.businessStatus.t), 1)
                    ]),
                    _: 2
                  }, 1032, ["type"])
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                "min-width": "90px",
                fixed: "right",
                label: _ctx.$t("server_list.running_status")
              }, {
                default: withCtx(({ row }) => [
                  createVNode("span", {
                    style: { color: row.serverStatus().color },
                    class: "flex items-center gap-1"
                  }, [
                    createVNode(_component_Icon, {
                      name: row.serverStatus().icon,
                      class: "text-xl"
                    }, null, 8, ["name"]),
                    createVNode("span", null, toDisplayString(row.serverStatus().t), 1)
                  ], 4)
                ]),
                _: 1
              }, 8, ["label"]),
              props.activeName !== -2 ? (openBlock(), createBlock(_component_el_table_column, {
                key: 0,
                label: _ctx.$t("server_list.operation"),
                width: "120",
                fixed: "right"
              }, {
                default: withCtx(({ row }) => [
                  createVNode(_component_el_button, {
                    type: "text",
                    onClick: ($event) => handleManage(row)
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(_ctx.$t("server_list.management")), 1)
                    ]),
                    _: 2
                  }, 1032, ["onClick"]),
                  createVNode(_component_el_dropdown, {
                    trigger: "click",
                    style: { "z-index": "999999" }
                  }, {
                    dropdown: withCtx(() => [
                      createVNode(_component_el_dropdown_menu, null, {
                        default: withCtx(() => [
                          (openBlock(true), createBlock(Fragment, null, renderList(buttonStatuses.value, (item, index) => {
                            return openBlock(), createBlock(_component_el_dropdown_item, {
                              key: index,
                              disabled: item.disabled,
                              onClick: ($event) => HandleClickBtn(item.value, row)
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_Icon, {
                                  name: item.icon,
                                  class: "mr-1"
                                }, null, 8, ["name"]),
                                createTextVNode(" " + toDisplayString(item.label), 1)
                              ]),
                              _: 2
                            }, 1032, ["disabled", "onClick"]);
                          }), 128))
                        ]),
                        _: 2
                      }, 1024)
                    ]),
                    default: withCtx(() => [
                      createVNode(_component_el_button, {
                        type: "text",
                        onClick: ($event) => openDropdown(row)
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(_ctx.$t("server_list.more")) + " ", 1),
                          createVNode(_component_Icon, {
                            name: "mdi:chevron-down",
                            class: "ml-1"
                          })
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 2
                  }, 1024)
                ]),
                _: 1
              }, 8, ["label"])) : createCommentVNode("", true)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_el_divider, { class: "!my-4" }, null, _parent));
      _push(ssrRenderComponent(_component_el_pagination, {
        "current-page": unref(pageData).currentPage,
        "onUpdate:currentPage": ($event) => unref(pageData).currentPage = $event,
        "page-size": unref(pageData).pageSize,
        "onUpdate:pageSize": ($event) => unref(pageData).pageSize = $event,
        "page-sizes": [12, 24, 36, 48],
        layout: "total, sizes, prev, pager, next",
        total: unref(pageData).total,
        onSizeChange: handleSizeChange,
        onCurrentChange: handleCurrentChange
      }, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/cloudConsole-template/template1-modules/server-table.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const serverTable = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-011b50e9"]]);

export { serverTable as default };
//# sourceMappingURL=server-table-cRRGaMm4.mjs.map
