import { E as ElDivider } from './el-divider-rqPm_q6D.mjs';
import { E as ElButton } from './index-PNCOgS_o.mjs';
import __nuxt_component_1 from './index-DWIXlG0p.mjs';
import { _ as _export_sfc, aC as useApiFetch } from './server.mjs';
import { useSSRContext, defineComponent, ref, computed, watch, watchEffect, withCtx, createTextVNode, createVNode, toDisplayString, unref } from 'vue';
import { ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderClass } from 'vue/server-renderer';
import { s as serverBuyStore } from './index-D6cf7FkO.mjs';
import './plugin-vue_export-helper-BqDg8bah.mjs';
import './index-BHfNRVO3.mjs';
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
import 'vue-router';
import 'dayjs';
import 'dayjs/plugin/updateLocale.js';
import 'dayjs/plugin/relativeTime.js';
import 'dayjs/plugin/utc.js';
import 'pinia';
import './usePush-DCu1BBaX.mjs';
import './index-BLFCOvlJ.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "system",
  __ssrInlineRender: true,
  setup(__props) {
    const serverBuy = serverBuyStore();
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
    const osTypes = ref([]);
    const osVersions = ref([]);
    const setActive = async (selectedIndex, arr, type) => {
      console.log(type);
      {
        osTypes.value.forEach((item, index) => {
          item.active = index === selectedIndex;
          serverBuy.userServerConf.os = item.name;
        });
        await getOsVersion(osTypes.value[selectedIndex].id);
        osVersions.value[0].active = true;
        console.log(osTypes.value, "MM");
        serverBuy.collectConfig.systemVersionId = osTypes.value[selectedIndex].id;
        serverBuy.userServerConf.os = osTypes.value[selectedIndex].name;
        console.log(serverBuy.userServerConf, "zxzxzx");
      }
    };
    const getOsPage = async () => {
      const { data: res } = await useApiFetch("/member/os/class/page", {
        params: {
          current: 1,
          size: 999999
        }
      });
      if (res.code === 200) {
        if (res.data.records.length === 0) {
          osTypes.value = [];
        } else {
          osTypes.value = res.data.records.map((item) => {
            return { name: item.osClassName, icon: iconMap[item.osClassName], active: false, id: item.id };
          });
          console.log(osTypes.value, "osTypes.value");
        }
      }
    };
    const getOsVersion = async (id) => {
      const { data: res } = await useApiFetch("/member/os/version/page", {
        params: {
          osClassId: id,
          current: 1,
          size: 999999,
          availableId: serverBuy.collectConfig.availableId
        }
      });
      if (res.code === 200) {
        if (res.data.records.length === 0) {
          osVersions.value = [];
        } else {
          osVersions.value = res.data.records.map((item) => {
            return { name: item.osName, active: false, id: item.id };
          });
        }
      }
    };
    const getIcon = computed(() => {
      if (osTypes.value.length !== 0) {
        const rs = osTypes.value.find((item) => item.active);
        console.log(rs);
        return rs.icon;
      } else {
        return "";
      }
    });
    const init = async () => {
      await getOsPage();
      if (osTypes.value.length !== 0) {
        osTypes.value[0].active = true;
        osTypes.value.forEach((item) => {
          if (item.active) {
            serverBuy.collectConfig.systemVersionId = item.id;
            serverBuy.userServerConf.os = item.name;
          }
        });
        await getOsVersion(osTypes.value[0].id);
        if (osVersions.value.length !== 0) {
          osVersions.value[0].active = true;
          console.log("KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK");
          osVersions.value.forEach((item) => {
            if (item.active) {
              serverBuy.collectConfig.systemClassId = item.id;
              serverBuy.userServerConf.version = item.name;
            }
          });
        }
      }
    };
    watch(() => osVersions.value, () => {
      console.log(osVersions.value, "NNNNNNNNNNNN");
      osVersions.value.forEach((item) => {
        if (item.active) {
          serverBuy.collectConfig.systemClassId = item.id;
          serverBuy.userServerConf.version = item.name;
          console.log("PPPPPPPPPPPPPPPPPPPPPPPPPP");
        }
      });
    }, { deep: true });
    watchEffect(() => {
      init();
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_divider = ElDivider;
      const _component_el_button = ElButton;
      const _component_Icon = __nuxt_component_1;
      _push(`<!--[--><section class="os-select p-6 bg-white rounded-xl shadow-sm" data-v-33c51433><h2 class="section-title text-2xl font-bold text-[#1e293b] mb-6 animate-fade-in-up" data-v-33c51433>\u9009\u62E9\u64CD\u4F5C\u7CFB\u7EDF</h2><div class="os-container mt-5" data-v-33c51433>`);
      _push(ssrRenderComponent(_component_el_divider, { "content-position": "left" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`\u64CD\u4F5C\u7CFB\u7EDF`);
          } else {
            return [
              createTextVNode("\u64CD\u4F5C\u7CFB\u7EDF")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="os-types flex flex-col sm:flex-row gap-4 mb-6 pb-5 border-b border-[#e2e8f0]" data-v-33c51433><!--[-->`);
      ssrRenderList(osTypes.value, (osType, index) => {
        _push(ssrRenderComponent(_component_el_button, {
          key: index,
          onClick: ($event) => setActive(index, osTypes.value, "os"),
          class: [
            osType.active ? "isactive" : "",
            "min-h-[39px]",
            "os-type-btn flex items-center gap-3 px-6 py-3 border border-[#e2e8f0] bg-white text-[#64748b] rounded-lg transition-all"
          ],
          plain: true
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<span class="flex items-center gap-x-1" data-v-33c51433${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: osType.icon,
                alt: "",
                class: "os-type-icon w-6 h-6"
              }, null, _parent2, _scopeId));
              _push2(`<span data-v-33c51433${_scopeId}>${ssrInterpolate(osType.name)}</span></span>`);
            } else {
              return [
                createVNode("span", { class: "flex items-center gap-x-1" }, [
                  createVNode(_component_Icon, {
                    name: osType.icon,
                    alt: "",
                    class: "os-type-icon w-6 h-6"
                  }, null, 8, ["name"]),
                  createVNode("span", null, toDisplayString(osType.name), 1)
                ])
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></div>`);
      _push(ssrRenderComponent(_component_el_divider, { "content-position": "left" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`\u64CD\u4F5C\u7CFB\u7EDF\u7248\u672C`);
          } else {
            return [
              createTextVNode("\u64CD\u4F5C\u7CFB\u7EDF\u7248\u672C")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="os-versions grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" data-v-33c51433><!--[-->`);
      ssrRenderList(osVersions.value, (version, index) => {
        _push(`<div class="${ssrRenderClass([
          version.active ? "isactive" : "",
          "version-card flex items-center gap-4 p-4 border border-[#e2e8f0] bg-white rounded-lg cursor-pointer transition-all",
          "hover:-translate-y-0.5 hover:border-[#0066ff] hover:shadow-md"
        ])}" data-v-33c51433>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: unref(getIcon),
          alt: "",
          class: "version-icon w-9 h-9"
        }, null, _parent));
        _push(`<div class="version-info flex flex-col gap-1" data-v-33c51433><span class="version-name text-sm font-medium text-[#1e293b]" data-v-33c51433>${ssrInterpolate(version.name)}</span><span class="version-arch text-xs text-[#64748b]" data-v-33c51433>${ssrInterpolate(version.arch)}</span></div></div>`);
      });
      _push(`<!--]--></div></div></section><section class="login-select p-6 bg-white rounded-xl shadow-sm" data-v-33c51433><h2 class="section-title text-2xl font-bold text-[#1e293b] mb-6 animate-fade-in-up" data-v-33c51433>\u767B\u5F55\u65B9\u5F0F</h2><div class="login-container mt-6" data-v-33c51433><div class="login-row flex flex-col md:flex-row gap-10" data-v-33c51433><div class="row-label min-w-[80px] text-sm text-[#475569] font-medium pt-6" data-v-33c51433>\u5BC6\u7801\u8BBE\u7F6E</div><div class="login-content flex-1" data-v-33c51433><div class="password-card p-6 bg-gradient-to-br from-[#f8fafc] to-white border border-[#e2e8f0]/80 rounded-xl shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md hover:border-[#0066ff]/10" data-v-33c51433><div class="password-header flex items-center gap-3 mb-3" data-v-33c51433><div class="status-dot w-2 h-2 rounded-full bg-[#0066ff] shadow-[0_0_0_4px_rgba(0,102,255,0.1)]" data-v-33c51433></div><span class="status-text text-sm font-medium text-[#1e293b]" data-v-33c51433>\u5DF2\u542F\u7528\u81EA\u52A8\u751F\u6210\u5BC6\u7801</span></div><div class="password-desc relative pl-5 text-sm text-[#64748b] before:content-[&#39;&#39;] before:absolute before:left-0.5 before:top-2 before:w-0.5 before:h-[calc(100%-1rem)] before:bg-gradient-to-b before:from-[#0066ff] before:to-[rgba(0,102,255,0.1)] before:rounded" data-v-33c51433> \u7CFB\u7EDF\u5C06\u751F\u6210\u7B26\u5408\u5B89\u5168\u6807\u51C6\u7684\u5F3A\u5BC6\u7801\uFF0C\u5E76\u901A\u8FC7\u7AD9\u5185\u4FE1\u53D1\u9001 </div></div></div></div></div></section><!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/cloud-server-buy-template/template1-modules/system.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const System = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-33c51433"]]);

export { System as default };
//# sourceMappingURL=system-C40N3d36.mjs.map
