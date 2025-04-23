import { E as ElButton } from './index-PNCOgS_o.mjs';
import __nuxt_component_1 from './index-DWIXlG0p.mjs';
import { E as ElTable, a as ElTableColumn } from './el-table-column-BT-N5X0Q.mjs';
import { E as ElDivider } from './el-divider-rqPm_q6D.mjs';
import { E as ElPagination } from './el-pagination-kqJD0a1s.mjs';
import { _ as _export_sfc, aH as useI18n, aC as useApiFetch } from './server.mjs';
import { useSSRContext, defineComponent, ref, reactive, mergeProps, withCtx, createVNode, createTextVNode, toDisplayString, h } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
import AddPort from './addPort-D9BCaJUB.mjs';
import { useRouter, useRoute } from 'vue-router';
import { s as serverStore } from './index-DvrloNAW.mjs';
import './index-BHfNRVO3.mjs';
import './plugin-vue_export-helper-BqDg8bah.mjs';
import './index-dH96lBgG.mjs';
import './use-form-common-props-CC3LSvq9.mjs';
import './constants-BXBCHRH4.mjs';
import './icon-CuxPGMYe.mjs';
import '@iconify/utils/lib/css/icon';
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
import 'pinia';
import './index-Czm_4dsy.mjs';
import './index-5xE9ffd3.mjs';
import './el-popper-CQsfiySM.mjs';
import './aria-DJRDfGoO.mjs';
import './_Uint8Array-Dgs1Eo5m.mjs';
import './_initCloneObject-DE465wtn.mjs';
import './_baseIteratee-BGwjWxGZ.mjs';
import './isEqual-CLX_Tx8i.mjs';
import './debounce-C3sYCFTN.mjs';
import './el-checkbox-eQDujLsw.mjs';
import './event-BZTOGHfp.mjs';
import './index-Ljao8dGX.mjs';
import './el-select-BPQlIxTt.mjs';
import './index-CC9P-XPQ.mjs';
import './strings-BM6rn5bN.mjs';
import './castArray-B4NqdzRs.mjs';
import './index-DIc9CGeI.mjs';
import './typescript-D6L75muK.mjs';
import './el-input-BNDntKw0.mjs';
import './el-card-DzSmXEvp.mjs';
import './el-form-item-QT6sCr7_.mjs';
import './_baseClone--WFQqzi1.mjs';
import './resetPws-BkIYj8pb.mjs';
import './el-alert-CTUTBHzw.mjs';
import './generatePassword-BWJR7zgd.mjs';
import './reinstall-server-CY4mk_AJ.mjs';
import './el-input-number-BCoJU65e.mjs';
import './index-BLFCOvlJ.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "m9",
  __ssrInlineRender: true,
  setup(__props) {
    const server = serverStore();
    const { t } = useI18n();
    useRouter();
    const route = useRoute();
    const tableData = ref([]);
    const pageObj = reactive({
      currentPage: 1,
      pageSize: 12,
      total: 100
    });
    const headerClass = () => "bg-gray-50 text-gray-700";
    const getPortPageH = async () => {
      const { data: res } = await useApiFetch("/member/cloud/port/page", {
        params: {
          serverId: route.query.id,
          current: pageObj.currentPage,
          size: pageObj.pageSize
        }
      });
      if (res.code === 200) {
        tableData.value = res.data.records;
        pageObj.total = res.data.total;
        console.log(res, "\u5206\u9875\u6570\u636E");
      }
    };
    getPortPageH();
    const handleAddPort = () => {
      (void 0).$messagebox({
        title: t("m9.confirm_add_port_mapping"),
        confirmButtonText: t("m9.tip_1"),
        cancelButtonText: t("m9.confirm_1"),
        message: h(AddPort),
        beforeClose: async (action, instance, done) => {
          var _a, _b, _c, _d;
          if (action === "confirm") {
            instance.confirmButtonLoading = true;
            instance.confirmButtonText = "Loading...";
            const rs = await new Promise((resolve, reject) => {
              instance.message.component.exposed.formRef.value.validate((valid, fields) => {
                var _a2;
                if (valid) {
                  resolve(true);
                } else {
                  (_a2 = (void 0).$message) == null ? void 0 : _a2.error(t("m9.cancel_1"));
                  resolve(false);
                }
              });
            });
            if (rs) {
              console.log(instance.message.component.exposed);
              const { data: res } = await useApiFetch("/member/cloud/port/add", {
                method: "post",
                body: {
                  portName: instance.message.component.exposed.form.serviceName,
                  serverId: route.query.id,
                  serverName: (_a = server.serverDetail) == null ? void 0 : _a.hostName,
                  publicIp: (_b = server.serverDetail) == null ? void 0 : _b.publicIp,
                  privateIp: (_c = server.serverDetail) == null ? void 0 : _c.privateIp,
                  // publicPort: 0,
                  privatePort: instance.message.component.exposed.form.privatePort
                }
              });
              console.log(res, "KKKK");
              if (res.code === 200) {
                (_d = (void 0).$message) == null ? void 0 : _d.success(t("m9.check_form_validity"));
                instance.confirmButtonText = t("m9.add_success");
                instance.confirmButtonLoading = false;
                done();
                getPortPageH();
              } else {
                instance.confirmButtonText = t("m9.confirm_2");
                instance.confirmButtonLoading = false;
                return false;
              }
            } else {
              instance.confirmButtonText = t("m9.confirm_3");
              instance.confirmButtonLoading = false;
              return false;
            }
          } else {
            done();
          }
        }
      });
    };
    const handleDelete = (row) => {
      (void 0).$messagebox.confirm(t("m9.confirm_4"), t("m9.confirm_delete_port"), {
        confirmButtonText: t("m9.tip_2"),
        cancelButtonText: t("m9.confirm_5"),
        type: "warning",
        beforeClose: async (action, instance, done) => {
          var _a;
          if (action === "confirm") {
            instance.confirmButtonLoading = true;
            instance.confirmButtonText = "Loading...";
            const { data: res } = await useApiFetch("/member/cloud/port/delete", {
              method: "post",
              body: {
                id: row.id
              }
            });
            if (res.code === 200) {
              (_a = (void 0).$message) == null ? void 0 : _a.success(t("m9.cancel_2"));
              instance.confirmButtonText = t("m9.delete_success");
              instance.confirmButtonLoading = false;
              done();
              getPortPageH();
            } else {
              instance.confirmButtonText = t("m9.confirm_6");
              instance.confirmButtonLoading = false;
              return false;
            }
          } else {
            done();
          }
        }
      });
    };
    const handleSizeChange = (val) => {
      pageObj.pageSize = val;
      console.log(`${val} items per page`);
      getPortPageH();
    };
    const handleCurrentChange = (val) => {
      pageObj.currentPage = val;
      console.log(`current page: ${val}`);
      getPortPageH();
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_button = ElButton;
      const _component_Icon = __nuxt_component_1;
      const _component_el_table = ElTable;
      const _component_el_table_column = ElTableColumn;
      const _component_el_divider = ElDivider;
      const _component_el_pagination = ElPagination;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "m7box p-4 bg-white rounded-lg shadow" }, _attrs))} data-v-4a0b27f8><div class="mb-4" data-v-4a0b27f8>`);
      _push(ssrRenderComponent(_component_el_button, {
        type: "primary",
        class: "px-4 py-2",
        onClick: handleAddPort
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "mdi:plus",
              class: "text-xl mr-2"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(_ctx.$t("m9.add_port_mapping"))}`);
          } else {
            return [
              createVNode(_component_Icon, {
                name: "mdi:plus",
                class: "text-xl mr-2"
              }),
              createTextVNode(" " + toDisplayString(_ctx.$t("m9.add_port_mapping")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
      _push(ssrRenderComponent(_component_el_table, {
        data: tableData.value,
        border: "",
        stripe: "",
        class: "w-full",
        "header-cell-class-name": headerClass
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_table_column, {
              label: _ctx.$t("m9.server_id"),
              prop: "serverId",
              width: "180"
            }, {
              default: withCtx((scope, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span data-v-4a0b27f8${_scopeId2}>${ssrInterpolate(scope.row.serverId || "\u6682\u65E0\u6570\u636E")}</span>`);
                } else {
                  return [
                    createVNode("span", null, toDisplayString(scope.row.serverId || "\u6682\u65E0\u6570\u636E"), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              label: _ctx.$t("m9.server_name"),
              prop: "serverName"
            }, {
              default: withCtx((scope, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span data-v-4a0b27f8${_scopeId2}>${ssrInterpolate(scope.row.serverName || "\u6682\u65E0\u6570\u636E")}</span>`);
                } else {
                  return [
                    createVNode("span", null, toDisplayString(scope.row.serverName || "\u6682\u65E0\u6570\u636E"), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              label: _ctx.$t("m9.port_name"),
              prop: "portName"
            }, {
              default: withCtx((scope, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span data-v-4a0b27f8${_scopeId2}>${ssrInterpolate(scope.row.portName || "\u6682\u65E0\u6570\u636E")}</span>`);
                } else {
                  return [
                    createVNode("span", null, toDisplayString(scope.row.portName || "\u6682\u65E0\u6570\u636E"), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              label: _ctx.$t("m9.external_port"),
              prop: "publicPort"
            }, {
              default: withCtx((scope, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span data-v-4a0b27f8${_scopeId2}>${ssrInterpolate(scope.row.publicPort || "\u6682\u65E0\u6570\u636E")}</span>`);
                } else {
                  return [
                    createVNode("span", null, toDisplayString(scope.row.publicPort || "\u6682\u65E0\u6570\u636E"), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              label: _ctx.$t("m9.internal_port"),
              prop: "privatePort"
            }, {
              default: withCtx((scope, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span data-v-4a0b27f8${_scopeId2}>${ssrInterpolate(scope.row.privatePort || "\u6682\u65E0\u6570\u636E")}</span>`);
                } else {
                  return [
                    createVNode("span", null, toDisplayString(scope.row.privatePort || "\u6682\u65E0\u6570\u636E"), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              label: _ctx.$t("m9.external_ip"),
              prop: "publicIp"
            }, {
              default: withCtx((scope, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span data-v-4a0b27f8${_scopeId2}>${ssrInterpolate(scope.row.publicIp || "\u6682\u65E0\u6570\u636E")}</span>`);
                } else {
                  return [
                    createVNode("span", null, toDisplayString(scope.row.publicIp || "\u6682\u65E0\u6570\u636E"), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              label: _ctx.$t("m9.internal_ip"),
              prop: "privateIp"
            }, {
              default: withCtx((scope, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span data-v-4a0b27f8${_scopeId2}>${ssrInterpolate(scope.row.privateIp || "\u6682\u65E0\u6570\u636E")}</span>`);
                } else {
                  return [
                    createVNode("span", null, toDisplayString(scope.row.privateIp || "\u6682\u65E0\u6570\u636E"), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              label: _ctx.$t("m9.operation"),
              fixed: "right"
            }, {
              default: withCtx((scope, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_button, {
                    type: "danger",
                    size: "small",
                    onClick: ($event) => handleDelete(scope.row)
                  }, {
                    default: withCtx((_2, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`${ssrInterpolate(_ctx.$t("m9.delete"))}`);
                      } else {
                        return [
                          createTextVNode(toDisplayString(_ctx.$t("m9.delete")), 1)
                        ];
                      }
                    }),
                    _: 2
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_button, {
                      type: "danger",
                      size: "small",
                      onClick: ($event) => handleDelete(scope.row)
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(_ctx.$t("m9.delete")), 1)
                      ]),
                      _: 2
                    }, 1032, ["onClick"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_el_table_column, {
                label: _ctx.$t("m9.server_id"),
                prop: "serverId",
                width: "180"
              }, {
                default: withCtx((scope) => [
                  createVNode("span", null, toDisplayString(scope.row.serverId || "\u6682\u65E0\u6570\u636E"), 1)
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                label: _ctx.$t("m9.server_name"),
                prop: "serverName"
              }, {
                default: withCtx((scope) => [
                  createVNode("span", null, toDisplayString(scope.row.serverName || "\u6682\u65E0\u6570\u636E"), 1)
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                label: _ctx.$t("m9.port_name"),
                prop: "portName"
              }, {
                default: withCtx((scope) => [
                  createVNode("span", null, toDisplayString(scope.row.portName || "\u6682\u65E0\u6570\u636E"), 1)
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                label: _ctx.$t("m9.external_port"),
                prop: "publicPort"
              }, {
                default: withCtx((scope) => [
                  createVNode("span", null, toDisplayString(scope.row.publicPort || "\u6682\u65E0\u6570\u636E"), 1)
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                label: _ctx.$t("m9.internal_port"),
                prop: "privatePort"
              }, {
                default: withCtx((scope) => [
                  createVNode("span", null, toDisplayString(scope.row.privatePort || "\u6682\u65E0\u6570\u636E"), 1)
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                label: _ctx.$t("m9.external_ip"),
                prop: "publicIp"
              }, {
                default: withCtx((scope) => [
                  createVNode("span", null, toDisplayString(scope.row.publicIp || "\u6682\u65E0\u6570\u636E"), 1)
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                label: _ctx.$t("m9.internal_ip"),
                prop: "privateIp"
              }, {
                default: withCtx((scope) => [
                  createVNode("span", null, toDisplayString(scope.row.privateIp || "\u6682\u65E0\u6570\u636E"), 1)
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                label: _ctx.$t("m9.operation"),
                fixed: "right"
              }, {
                default: withCtx((scope) => [
                  createVNode(_component_el_button, {
                    type: "danger",
                    size: "small",
                    onClick: ($event) => handleDelete(scope.row)
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(_ctx.$t("m9.delete")), 1)
                    ]),
                    _: 2
                  }, 1032, ["onClick"])
                ]),
                _: 1
              }, 8, ["label"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_el_divider, { class: "my-4" }, null, _parent));
      _push(ssrRenderComponent(_component_el_pagination, {
        "current-page": pageObj.currentPage,
        "onUpdate:currentPage": ($event) => pageObj.currentPage = $event,
        "page-size": pageObj.pageSize,
        "onUpdate:pageSize": ($event) => pageObj.pageSize = $event,
        "page-sizes": [12, 24, 36, 48],
        layout: "total, sizes, prev, pager, next, jumper",
        total: pageObj.total,
        class: "flex justify-end",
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/server-admin-template/template1-modules/server-admin-index-modules/m9.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const m9 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-4a0b27f8"]]);

export { m9 as default };
//# sourceMappingURL=m9-xrHsDogW.mjs.map
