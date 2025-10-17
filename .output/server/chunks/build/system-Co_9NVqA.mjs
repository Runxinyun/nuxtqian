import { K as _export_sfc, P as useApiFetch, O as ElDivider, N as ElButton, _ as __nuxt_component_1 } from './server.mjs';
import { useSSRContext, defineComponent, ref, computed, watch, withCtx, createTextVNode, unref, createVNode, toDisplayString } from 'vue';
import { ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderClass } from 'vue/server-renderer';
import { i as independentStore } from './index-U4o0UuBT.mjs';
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
import './index-BX8I2q4p.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "system",
  __ssrInlineRender: true,
  setup(__props) {
    const independent = independentStore();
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
    ref([]);
    const setActive = async (selectedIndex, arr, type) => {
      var _a;
      {
        console.log("\u6839\u636E\u64CD\u4F5C\u7CFB\u7EDF\u7C7B\u578B\u83B7\u53D6\u64CD\u4F5C\u7CFB\u7EDF\u7248\u672C\u6570\u636E");
        const firstActiveId = (_a = independent.selectGroups[1].options.find((item) => item.active === true)) == null ? void 0 : _a.id;
        console.log(firstActiveId, "activeIds666666");
        getOsVersion(arr[selectedIndex].id, firstActiveId);
      }
      arr.forEach((item, index) => {
        item.active = index === selectedIndex;
      });
    };
    const getIcon = computed(() => {
      const activeType = independent.osTypes.find((item) => item.active);
      return (activeType == null ? void 0 : activeType.icon) || "";
    });
    const init = async () => {
      const { data: res } = await useApiFetch(`/member/independent/os/class/osTypeList`, {
        params: { current: 1, size: 999 }
      });
      if (res.code === 200) {
        console.log(res, "\u521D\u59CB\u5316\u64CD\u4F5C\u7CFB\u7EDF");
        if (res.data.length === 0) {
          independent.osTypes = [];
        } else {
          independent.osTypes = res.data.map((item, index) => {
            var _a;
            if (index === 0) {
              console.log(22222222);
              if (independent.selectGroups[1].options.length > 0) {
                console.log(8888888);
                const firstActiveId = (_a = independent.selectGroups[1].options.find((item2) => item2.active === true)) == null ? void 0 : _a.id;
                console.log(firstActiveId, "activeIds666666");
                getOsVersion(item.id, firstActiveId);
                return { name: item.osClassName, icon: iconMap[item.osClassName], active: true, id: item.id };
              }
            } else {
              return { name: item.osClassName, icon: iconMap[item.osClassName], active: false, id: item.id };
            }
          });
        }
      }
    };
    watch(
      () => independent.selectGroups[1].options,
      (newValue) => {
        if (newValue.length > 0) {
          init();
        }
      },
      { immediate: true }
    );
    const getOsVersion = async (id, lineId) => {
      const { data: res } = await useApiFetch(`/member/independent/os/version/osList/${id}/${lineId}`);
      if (res.code === 200) {
        console.log(res, "\u521D\u59CB\u5316\u64CD\u4F5C\u7CFB\u7EDF\u7248\u672C");
        if (res.data.length === 0) {
          independent.osVersions = [];
        } else {
          independent.osVersions = res.data.map((item, index) => {
            if (index === 0) {
              return { name: item.osName, active: true, id: item.id };
            } else {
              return { name: item.osName, active: false, id: item.id };
            }
          });
        }
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_divider = ElDivider;
      const _component_el_button = ElButton;
      const _component_Icon = __nuxt_component_1;
      _push(`<!--[--><section class="os-select p-6 bg-white rounded-xl shadow-sm" data-v-b1e684a3><h2 class="section-title text-2xl font-bold text-[#1e293b] mb-6 animate-fade-in-up" data-v-b1e684a3>\u9009\u62E9\u64CD\u4F5C\u7CFB\u7EDF</h2><div class="os-container mt-5" data-v-b1e684a3>`);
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
      _push(`<div class="os-types flex flex-col sm:flex-row gap-4 mb-6 pb-5 border-b border-[#e2e8f0]" data-v-b1e684a3><!--[-->`);
      ssrRenderList(unref(independent).osTypes, (osType, index) => {
        _push(ssrRenderComponent(_component_el_button, {
          key: index,
          onClick: ($event) => setActive(index, unref(independent).osTypes),
          class: [
            osType.active ? "isactive" : "",
            "min-h-[39px]",
            "os-type-btn flex items-center gap-3 px-6 py-3 border border-[#e2e8f0] bg-white text-[#64748b] rounded-lg transition-all"
          ],
          plain: true
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<span class="flex items-center gap-x-1" data-v-b1e684a3${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: osType.icon,
                alt: "",
                class: "os-type-icon w-6 h-6"
              }, null, _parent2, _scopeId));
              _push2(`<span data-v-b1e684a3${_scopeId}>${ssrInterpolate(osType.name)}</span></span>`);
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
      _push(`<div class="os-versions grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" data-v-b1e684a3><!--[-->`);
      ssrRenderList(unref(independent).osVersions, (version, index) => {
        _push(`<div class="${ssrRenderClass([
          version.active ? "isactive" : "",
          "version-card flex items-center gap-4 p-4 border border-[#e2e8f0] bg-white rounded-lg cursor-pointer transition-all",
          "hover:-translate-y-0.5 hover:border-[#0066ff] hover:shadow-md"
        ])}" data-v-b1e684a3>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: getIcon.value,
          alt: "",
          class: "version-icon w-9 h-9"
        }, null, _parent));
        _push(`<div class="version-info flex flex-col gap-1" data-v-b1e684a3><span class="version-name text-sm font-medium text-[#1e293b]" data-v-b1e684a3>${ssrInterpolate(version.name)}</span><span class="version-arch text-xs text-[#64748b]" data-v-b1e684a3>${ssrInterpolate(version.arch)}</span></div></div>`);
      });
      _push(`<!--]--></div></div></section><section class="login-select p-6 bg-white rounded-xl shadow-sm" data-v-b1e684a3><h2 class="section-title text-2xl font-bold text-[#1e293b] mb-6 animate-fade-in-up" data-v-b1e684a3>\u767B\u5F55\u65B9\u5F0F</h2><div class="login-container mt-6" data-v-b1e684a3><div class="login-row flex flex-col md:flex-row gap-10" data-v-b1e684a3><div class="row-label min-w-[80px] text-sm text-[#475569] font-medium pt-6" data-v-b1e684a3>\u5BC6\u7801\u8BBE\u7F6E</div><div class="login-content flex-1" data-v-b1e684a3><div class="password-card p-6 bg-gradient-to-br from-[#f8fafc] to-white border border-[#e2e8f0]/80 rounded-xl shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md hover:border-[#0066ff]/10" data-v-b1e684a3><div class="password-header flex items-center gap-3 mb-3" data-v-b1e684a3><div class="status-dot w-2 h-2 rounded-full bg-[#0066ff] shadow-[0_0_0_4px_rgba(0,102,255,0.1)]" data-v-b1e684a3></div><span class="status-text text-sm font-medium text-[#1e293b]" data-v-b1e684a3>\u5DF2\u542F\u7528\u81EA\u52A8\u751F\u6210\u5BC6\u7801</span></div><div class="password-desc relative pl-5 text-sm text-[#64748b] before:content-[&#39;&#39;] before:absolute before:left-0.5 before:top-2 before:w-0.5 before:h-[calc(100%-1rem)] before:bg-gradient-to-b before:from-[#0066ff] before:to-[rgba(0,102,255,0.1)] before:rounded" data-v-b1e684a3> \u7CFB\u7EDF\u5C06\u751F\u6210\u7B26\u5408\u5B89\u5168\u6807\u51C6\u7684\u5F3A\u5BC6\u7801\uFF0C\u5E76\u901A\u8FC7\u7AD9\u5185\u4FE1\u53D1\u9001 </div></div></div></div></div></section><!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/dedicatedCloudServer-buy-template/template1-modules/system.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const MySystem = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-b1e684a3"]]);

export { MySystem as default };
//# sourceMappingURL=system-Co_9NVqA.mjs.map
