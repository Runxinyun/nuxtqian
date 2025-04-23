import { E as ElButton } from './index-PNCOgS_o.mjs';
import __nuxt_component_1 from './index-DWIXlG0p.mjs';
import { E as ElInput } from './el-input-BNDntKw0.mjs';
import { E as ElDivider } from './el-divider-rqPm_q6D.mjs';
import { E as ElTable, a as ElTableColumn } from './el-table-column-BT-N5X0Q.mjs';
import { E as ElTooltip } from './el-popper-CQsfiySM.mjs';
import { E as ElTag } from './index-CC9P-XPQ.mjs';
import { E as ElDropdown, a as ElDropdownMenu, b as ElDropdownItem } from './el-dropdown-item-C7TyXQEj.mjs';
import { E as ElPagination } from './el-pagination-kqJD0a1s.mjs';
import { v as vLoading } from './el-loading-Z5t0Cbst.mjs';
import { _ as _export_sfc, a as useRouter, aB as useRoute, aC as useApiFetch } from './server.mjs';
import { useSSRContext, defineComponent, getCurrentInstance, reactive, watch, ref, computed, mergeProps, unref, withCtx, createVNode, toDisplayString, createTextVNode, openBlock, createBlock, Fragment, renderList } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrGetDirectiveProps, ssrRenderStyle, ssrRenderList } from 'vue/server-renderer';
import { s as serverStore } from './index-DvrloNAW.mjs';
import { u as useLocaleRouter } from './usePush-DCu1BBaX.mjs';
import { u as useDateFormat, a as useDebounceFn } from './index-BLFCOvlJ.mjs';
import './index-BHfNRVO3.mjs';
import './plugin-vue_export-helper-BqDg8bah.mjs';
import './index-dH96lBgG.mjs';
import './use-form-common-props-CC3LSvq9.mjs';
import './constants-BXBCHRH4.mjs';
import './icon-CuxPGMYe.mjs';
import '@iconify/utils/lib/css/icon';
import './index-5xE9ffd3.mjs';
import './typescript-D6L75muK.mjs';
import './event-BZTOGHfp.mjs';
import './index-DIc9CGeI.mjs';
import './index-Czm_4dsy.mjs';
import './_Uint8Array-Dgs1Eo5m.mjs';
import './_initCloneObject-DE465wtn.mjs';
import './_baseIteratee-BGwjWxGZ.mjs';
import './isEqual-CLX_Tx8i.mjs';
import './debounce-C3sYCFTN.mjs';
import './el-checkbox-eQDujLsw.mjs';
import './index-Ljao8dGX.mjs';
import './aria-DJRDfGoO.mjs';
import './castArray-B4NqdzRs.mjs';
import './el-select-BPQlIxTt.mjs';
import './strings-BM6rn5bN.mjs';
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
import './resetPws-BkIYj8pb.mjs';
import './el-alert-CTUTBHzw.mjs';
import './el-form-item-QT6sCr7_.mjs';
import './_baseClone--WFQqzi1.mjs';
import './generatePassword-BWJR7zgd.mjs';
import './reinstall-server-CY4mk_AJ.mjs';
import './el-card-DzSmXEvp.mjs';
import './el-input-number-BCoJU65e.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "server-table",
  __ssrInlineRender: true,
  props: {
    activeName: {
      type: String,
      default: "1"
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
      const { data: res } = await useApiFetch("/member/cloud/server/page", {
        params: {
          current: pageData.currentPage,
          size: pageData.pageSize,
          ...pageData.searchKey ? { searchKey: pageData.searchKey } : {},
          businessStatus: props.activeName === "1" ? 1 : -2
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
          const icon = iconMap[item.osClass] || "fa-globe";
          return {
            cpu: item.cpu,
            ram: item.ram,
            bandwidth: item.bandwidth,
            hardDisks: item.hardDisks,
            lineId: item.lineId,
            defense: item.defense,
            orderNo: item.orderNo,
            id: item.id,
            shareIp: item.shareIp,
            hostname: item.hostName || "\u6682\u65E0\u6570\u636E",
            ...item.shareIp === 1 ? { ip: item.masterIp || "\u6682\u65E0\u6570\u636E" } : { ip: item.publicIp || "\u6682\u65E0\u6570\u636E" },
            lineName: item.lineName || "\u6682\u65E0\u6570\u636E",
            system: {
              icon,
              name: item.osClass
            },
            config: { cpu: item.cpu, ram: item.ram, bandwidth: item.bandwidth, hardDisks: item.hardDisks },
            memberNo: item.memberNo || "\u6682\u65E0\u6570\u636E",
            buyTime: item.buyTime ? useDateFormat(item.buyTime, "YYYY-MM-DD HH:mm:ss") : "\u6682\u65E0\u6570\u636E",
            endTime: item.endTime ? useDateFormat(item.endTime, "YYYY-MM-DD HH:mm:ss") : "\u6682\u65E0\u6570\u636E",
            businessStatus: item.businessStatus === 1 ? { t: "\u6B63\u5E38", type: "success" } : item.businessStatus === -1 ? { t: "\u8FC7\u671F", type: "warning" } : item.businessStatus === -2 ? { t: "\u5220\u9664", type: "danger" } : { t: "\u672A\u77E5\u72B6\u6001", type: "danger" },
            // 创建中 运行中 关机 锁定
            serverStatus: () => {
              if (item.serverStatus === "CREATING") {
                return {
                  t: "\u521B\u5EFA\u4E2D",
                  icon: "mdi:progress-wrench",
                  // 图标表示创建或构建中的状态
                  color: "#FFA500"
                  // 橙色，代表进度中或进行中
                };
              } else if (item.serverStatus === "RUNNING") {
                return {
                  t: "\u8FD0\u884C\u4E2D",
                  icon: "mdi:server",
                  // 图标表示正常运行的服务器
                  color: "#1AC45D"
                  // 绿色，代表健康状态和正常运行
                };
              } else if (item.serverStatus === "STOP") {
                return {
                  t: "\u5DF2\u5173\u673A",
                  icon: "mdi:progress-close",
                  // 图标表示关机过程中的操作
                  color: "#FF6347"
                  // 番茄红，表示关机过程
                };
              } else if (item.serverStatus === "LOCKED") {
                return {
                  t: "\u9501\u5B9A",
                  icon: "mdi:lock",
                  // 锁图标表示锁定状态
                  color: "#808080"
                  // 灰色，表示不可用或受限制状态
                };
              } else if (item.serverStatus === "REINSTALLING") {
                return {
                  t: "\u7CFB\u7EDF\u91CD\u88C5\u4E2D",
                  icon: "mdi:desktop-classic",
                  // 表示系统相关操作的图标
                  color: "#FFD700"
                  // 金色，表示正在进行重大系统更改
                };
              } else if (item.serverStatus === "REBUILDING") {
                return {
                  t: "\u91CD\u5EFA\u4E2D",
                  icon: "tabler-refresh-dot",
                  // 锁图标表示锁定状态
                  color: "#007bff"
                  // 灰色，表示不可用或受限制状态
                };
              } else if (item.serverStatus === "DELETING") {
                return {
                  t: "\u5220\u9664\u4E2D",
                  icon: "mdi-delete",
                  // 表示系统相关操作的图标
                  color: "#dc3545"
                  // 金色，表示正在进行重大系统更改
                };
              } else if (item.serverStatus === "UPGRADE") {
                return {
                  t: "\u5347\u7EA7\u4E2D",
                  icon: "mdi-progress-wrench",
                  // 表示系统相关操作的图标
                  color: "#ffc107"
                  // 金色，表示正在进行重大系统更改
                };
              } else {
                return {
                  t: "\u5F02\u5E38",
                  icon: "mdi:alert-circle",
                  // 警告图标表示异常状态
                  color: "#FF0000"
                  // 红色，代表错误或异常情况
                };
              }
            },
            osClass: item.osClass || "\u6682\u65E0\u6570\u636E"
          };
        });
      }
    };
    initTableData();
    watch(
      () => props.activeName,
      () => {
        initTableData();
      },
      { immediate: false }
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
      { label: "\u91CD\u8BBE\u5BC6\u7801", value: "\u91CD\u8BBE\u5BC6\u7801", icon: "mdi:lock-reset" },
      { label: "\u91CD\u542F", value: "\u91CD\u542F", icon: "mdi:restart" },
      { label: "VNC\u8FDE\u63A5", value: "VNC\u8FDE\u63A5", icon: "mdi:monitor-eye" },
      { label: "\u91CD\u88C5\u7CFB\u7EDF", value: "\u91CD\u88C5\u7CFB\u7EDF", icon: "mdi:desktop-classic" },
      { label: "\u65AD\u5F00\u7535\u6E90", value: "\u65AD\u5F00\u7535\u6E90", icon: "mdi:power-plug-off" },
      { label: "\u540C\u6B65", value: "\u540C\u6B65", icon: "mdi:sync" },
      { label: "\u7EED\u8D39", value: "\u7EED\u8D39", icon: "mdi:wallet-plus-outline" },
      { label: "\u5347\u7EA7", value: "\u5347\u7EA7", icon: "mdi:arrow-up-bold-circle-outline" }
    ]);
    const handleManage = (row) => {
      myPush(`/console/server-admin?id=${row.id}&shareIp=${row.shareIp}&lineId=${row.lineId}`);
    };
    const debouncedFn = useDebounceFn(() => {
      initTableData();
    }, 1e3);
    const inputH = () => {
      debouncedFn();
    };
    const stateRules = {
      \u6B63\u5E38: {
        \u7CFB\u7EDF\u91CD\u88C5\u4E2D: ["\u540C\u6B65"],
        \u91CD\u5EFA\u4E2D: ["\u540C\u6B65"],
        \u521B\u5EFA\u4E2D: ["\u540C\u6B65"],
        \u5DF2\u5173\u673A: ["\u5F00\u673A", "\u91CD\u88C5\u7CFB\u7EDF", "\u91CD\u8BBE\u5BC6\u7801", "\u540C\u6B65", "\u7EED\u8D39", "\u5347\u7EA7"],
        \u9501\u5B9A: ["\u540C\u6B65"],
        \u5347\u7EA7\u4E2D: ["\u540C\u6B65"],
        \u8FD0\u884C\u4E2D: ["\u5F00\u673A", "\u5173\u673A", "\u91CD\u8BBE\u5BC6\u7801", "\u91CD\u542F", "VNC\u8FDE\u63A5", "\u91CD\u88C5\u7CFB\u7EDF", "\u65AD\u5F00\u7535\u6E90", "\u540C\u6B65", "\u7EED\u8D39", "\u5347\u7EA7"]
      },
      \u8FC7\u671F: {
        \u5DF2\u5173\u673A: ["\u7EED\u8D39", "\u540C\u6B65"]
      }
    };
    function computeButtonStatus(businessStatus, runStatus) {
      var _a;
      console.log(businessStatus, runStatus);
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
      console.log(row);
      await myPush(`/console/cloud-console?id=${row.id}&shareIp=${row.shareIp}&lineId=${row.lineId}`);
      await server.getServerDetail(route.query.id);
      await server.btnClick(value, route.query.id, appContext);
      initTableData();
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_button = ElButton;
      const _component_Icon = __nuxt_component_1;
      const _component_el_input = ElInput;
      const _component_el_divider = ElDivider;
      const _component_el_table = ElTable;
      const _component_el_table_column = ElTableColumn;
      const _component_el_tooltip = ElTooltip;
      const _component_el_tag = ElTag;
      const _component_el_dropdown = ElDropdown;
      const _component_el_dropdown_menu = ElDropdownMenu;
      const _component_el_dropdown_item = ElDropdownItem;
      const _component_el_pagination = ElPagination;
      const _directive_loading = vLoading;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "server-table-container" }, _attrs))} data-v-c3a1919b><div class="table-top" data-v-c3a1919b><div class="top-left" data-v-c3a1919b>`);
      _push(ssrRenderComponent(_component_el_button, {
        class: "!bg-gradient-to-br !min-h-[36px] !from-[#409eff] !to-[#67c23a] !border-none !transition-all !duration-300 hover:!translate-y-0.5 hover:!shadow-[0_4px_12px_rgba(0,0,0,0.15)] !text-white !rounded-full !px-4 !py-2 !flex !items-center",
        onClick: ($event) => unref(myPush)("/products/cloud-server-buy")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="!flex !items-center" data-v-c3a1919b${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "mdi:plus",
              class: "!mr-1 !text-xl"
            }, null, _parent2, _scopeId));
            _push2(`<span class="hidden md:!block" data-v-c3a1919b${_scopeId}>${ssrInterpolate(_ctx.$t("server_list.create_server"))}</span></div>`);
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
      _push(`</div><div class="top-right" data-v-c3a1919b>`);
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
      _push(`<div class="table-main" data-v-c3a1919b>`);
      _push(ssrRenderComponent(_component_el_table, mergeProps({
        data: unref(pageData).data,
        class: "custom-table !max-w-[94vw] md:!max-w-[80vw]",
        stripe: ""
      }, ssrGetDirectiveProps(_ctx, _directive_loading, unref(pageData).loading)), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "hostname",
              label: _ctx.$t("server_list.hostname"),
              "min-width": "120px"
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "ip",
              label: "IP"
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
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
              prop: "config",
              label: _ctx.$t("server_list.configuration")
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<ul data-v-c3a1919b${_scopeId2}><li style="${ssrRenderStyle({ "color": "var(--el-menu-active-color)" })}" class="text-[13px]" data-v-c3a1919b${_scopeId2}>${ssrInterpolate(_ctx.$t("server_list.specifications"))}: ${ssrInterpolate(row.cpu || "------")}\u6838 ${ssrInterpolate(row.ram || "------")}G </li><li style="${ssrRenderStyle({ "color": "var(--el-menu-active-color)" })}" class="text-[13px]" data-v-c3a1919b${_scopeId2}>${ssrInterpolate(_ctx.$t("server_list.bandwidth"))}: ${ssrInterpolate(row.bandwidth || "------")}Mbps </li><li style="${ssrRenderStyle({ "color": "var(--el-menu-active-color)" })}" class="text-[13px]" data-v-c3a1919b${_scopeId2}>${ssrInterpolate(_ctx.$t("server_list.data_disk"))}: ${ssrInterpolate(row.hardDisks || "------")}G </li></ul>`);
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
              prop: "buyTime",
              label: _ctx.$t("server_list.purchase_time")
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "endTime",
              label: _ctx.$t("server_list.expiration_time")
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              label: _ctx.$t("server_list.business_status")
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_tag, {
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
                    createVNode(_component_el_tag, {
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
              label: _ctx.$t("server_list.running_status")
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span style="${ssrRenderStyle({ color: row.serverStatus().color })}" class="status-text" data-v-c3a1919b${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: row.serverStatus().icon,
                    class: "mr-1 text-xl"
                  }, null, _parent3, _scopeId2));
                  _push3(` ${ssrInterpolate(row.serverStatus().t)}</span>`);
                } else {
                  return [
                    createVNode("span", {
                      style: { color: row.serverStatus().color },
                      class: "status-text"
                    }, [
                      createVNode(_component_Icon, {
                        name: row.serverStatus().icon,
                        class: "mr-1 text-xl"
                      }, null, 8, ["name"]),
                      createTextVNode(" " + toDisplayString(row.serverStatus().t), 1)
                    ], 4)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              label: _ctx.$t("server_list.operation"),
              width: "180",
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
                  _push3(ssrRenderComponent(_component_el_dropdown, { trigger: "click" }, {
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
                    createVNode(_component_el_dropdown, { trigger: "click" }, {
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
            return [
              createVNode(_component_el_table_column, {
                prop: "hostname",
                label: _ctx.$t("server_list.hostname"),
                "min-width": "120px"
              }, null, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "ip",
                label: "IP"
              }),
              createVNode(_component_el_table_column, {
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
                prop: "buyTime",
                label: _ctx.$t("server_list.purchase_time")
              }, null, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "endTime",
                label: _ctx.$t("server_list.expiration_time")
              }, null, 8, ["label"]),
              createVNode(_component_el_table_column, {
                label: _ctx.$t("server_list.business_status")
              }, {
                default: withCtx(({ row }) => [
                  createVNode(_component_el_tag, {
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
                label: _ctx.$t("server_list.running_status")
              }, {
                default: withCtx(({ row }) => [
                  createVNode("span", {
                    style: { color: row.serverStatus().color },
                    class: "status-text"
                  }, [
                    createVNode(_component_Icon, {
                      name: row.serverStatus().icon,
                      class: "mr-1 text-xl"
                    }, null, 8, ["name"]),
                    createTextVNode(" " + toDisplayString(row.serverStatus().t), 1)
                  ], 4)
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                label: _ctx.$t("server_list.operation"),
                width: "180",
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
                  createVNode(_component_el_dropdown, { trigger: "click" }, {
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
              }, 8, ["label"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
      _push(ssrRenderComponent(_component_el_divider, { class: "!my-4" }, null, _parent));
      _push(ssrRenderComponent(_component_el_pagination, {
        "current-page": unref(pageData).currentPage,
        "onUpdate:currentPage": ($event) => unref(pageData).currentPage = $event,
        size: "small",
        "pager-count": 3,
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
const serverTable = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-c3a1919b"]]);

export { serverTable as default };
//# sourceMappingURL=server-table-Y0XzbbLp.mjs.map
