import { K as _export_sfc, b as useI18n, P as useApiFetch, N as ElButton, _ as __nuxt_component_1, O as ElDivider } from './server.mjs';
import { E as ElTable, a as ElTableColumn } from './el-table-column-BDhzkfhJ.mjs';
import { E as ElPagination } from './el-pagination-BG96-KAY.mjs';
import { useSSRContext, defineComponent, ref, reactive, mergeProps, withCtx, createVNode, createTextVNode, toDisplayString, h } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
import AddPort from './addPort-BdwlJIls.mjs';
import { useRouter, useRoute } from 'vue-router';
import { s as serverStore } from './index-D1I6WsGo.mjs';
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
import '@iconify/utils/lib/css/icon';
import './index-DkhcRogv.mjs';
import './_Uint8Array-C7FRi0l3.mjs';
import './_initCloneObject-VMQKJv05.mjs';
import './_baseIteratee-CYvBussD.mjs';
import './isEqual-Chh7Ecs0.mjs';
import './debounce-B3ndU3Ve.mjs';
import './el-checkbox-COXGXPYE.mjs';
import './event-BZTOGHfp.mjs';
import './index-BznHALL9.mjs';
import './el-select-F_8TRCGe.mjs';
import './index-D9ANNrrG.mjs';
import './strings-DNtGygIW.mjs';
import './castArray-Dfo_ADyP.mjs';
import './index-BiEK2N6p.mjs';
import './typescript-D6L75muK.mjs';
import './el-input-P0VW8b29.mjs';
import './index-DCTrhFOz.mjs';
import './el-card-81zYSk7P.mjs';
import './el-form-item-BL7sXyDO.mjs';
import './_baseClone-CkAo-7x7.mjs';
import './resetPws-BJa3CQ6O.mjs';
import './el-alert-tuGJPufR.mjs';
import './generatePassword-BUC7CnQp.mjs';
import './reinstall-server-Do1gX7Io.mjs';
import './el-skeleton-item-BR-sps0Z.mjs';
import './cpu-DNRIZfk1.mjs';
import './el-input-number-CrYp_QVz.mjs';
import './index-BX8I2q4p.mjs';
import './transferDialog-COhnhrYB.mjs';
import './usePush-D6aSaMm8.mjs';
import './useSM2Encrypt-Q0Lfle1K.mjs';
import 'sm-crypto';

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
        confirmButtonText: t("m9.confirm_1"),
        cancelButtonText: t("m9.confirm_1"),
        message: h(AddPort),
        beforeClose: async (action, instance, done) => {
          var _a, _b, _c, _d;
          if (action === "confirm") {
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
            console.log(rs);
            if (rs) {
              instance.confirmButtonLoading = true;
              instance.confirmButtonText = "Loading...";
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
                (_d = (void 0).$message) == null ? void 0 : _d.success(t("m9.add_success"));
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
        confirmButtonText: t("m9.confirm_5"),
        cancelButtonText: t("m9.cancel_2"),
        type: "warning",
        beforeClose: async (action, instance, done) => {
          var _a;
          if (action === "confirm") {
            instance.confirmButtonLoading = true;
            instance.confirmButtonText = "Loading...";
            const { data: res } = await useApiFetch("/member/cloud/port/delete", {
              method: "post",
              body: [
                {
                  id: row.id
                }
              ]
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
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "m7box p-4 bg-white rounded-lg shadow" }, _attrs))} data-v-94dca1bf><div class="mb-4" data-v-94dca1bf>`);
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
                  _push3(`<span data-v-94dca1bf${_scopeId2}>${ssrInterpolate(scope.row.serverId || "\u6682\u65E0\u6570\u636E")}</span>`);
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
                  _push3(`<span data-v-94dca1bf${_scopeId2}>${ssrInterpolate(scope.row.serverName || "\u6682\u65E0\u6570\u636E")}</span>`);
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
                  _push3(`<span data-v-94dca1bf${_scopeId2}>${ssrInterpolate(scope.row.portName || "\u6682\u65E0\u6570\u636E")}</span>`);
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
                  _push3(`<span data-v-94dca1bf${_scopeId2}>${ssrInterpolate(scope.row.publicPort || "\u6682\u65E0\u6570\u636E")}</span>`);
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
                  _push3(`<span data-v-94dca1bf${_scopeId2}>${ssrInterpolate(scope.row.privatePort || "\u6682\u65E0\u6570\u636E")}</span>`);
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
                  _push3(`<span data-v-94dca1bf${_scopeId2}>${ssrInterpolate(scope.row.publicIp || "\u6682\u65E0\u6570\u636E")}</span>`);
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
                  _push3(`<span data-v-94dca1bf${_scopeId2}>${ssrInterpolate(scope.row.privateIp || "\u6682\u65E0\u6570\u636E")}</span>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m9.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const m9 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-94dca1bf"]]);

export { m9 as default };
//# sourceMappingURL=m9-BwUGTEI9.mjs.map
