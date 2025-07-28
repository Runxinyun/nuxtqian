import { useSSRContext, defineComponent, ref, mergeProps } from 'vue';
import { ssrRenderAttrs, ssrRenderStyle, ssrInterpolate, ssrRenderAttr } from 'vue/server-renderer';
import { u as useLocaleRouter } from './usePush-D6aSaMm8.mjs';
import { K as _export_sfc } from './server.mjs';

const img = "data:image/svg+xml,%3csvg%20t='1745917108671'%20class='icon'%20viewBox='0%200%201221%201024'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20p-id='2643'%20width='200'%20height='200'%3e%3cpath%20d='M1204.814491%20122.670376l-104.202498-9.819364a18.026592%2018.026592%200%200%201-14.655767-11.138382L1048.290907%2011.139994a17.880035%2017.880035%200%200%200-33.122032%200l-37.079088%2090.572636a17.586919%2017.586919%200%200%201-14.655767%2011.138382l-104.349055%209.819364a18.026592%2018.026592%200%200%200-10.112479%2031.363339l78.554907%2069.028659a17.733477%2017.733477%200%200%201%205.715749%2017.58692L908.91457%20337.084236a18.026592%2018.026592%200%200%200%2026.673495%2019.638727l86.908693-51.002067a17.586919%2017.586919%200%200%201%2018.173151%200L1128.751064%20357.162636A18.026592%2018.026592%200%200%200%201154.69177%20337.084236l-23.302668-96.874615a17.733477%2017.733477%200%200%201%205.715749-17.58692l78.554907-69.028659a18.319708%2018.319708%200%200%200-10.845267-31.363339z'%20fill='%23FED150'%20p-id='2644'%3e%3c/path%3e%3cpath%20d='M928.699854%20224.674509l4.250173-17.147247a18.026592%2018.026592%200%200%200-5.715749-17.000689l-74.451293-66.097505a18.026592%2018.026592%200%200%200-4.103614%2029.311532l78.554907%2069.028659a14.655766%2014.655766%200%200%201%201.465576%201.90525zM1211.263028%20124.575625L1137.104851%20190.526573a18.026592%2018.026592%200%200%200-5.715749%2017.733478l4.103614%2017.293804%201.612135-1.758692%2078.554907-69.028659a18.319708%2018.319708%200%200%200-4.39673-30.190879zM1150.588155%20320.376662a17.880035%2017.880035%200%200%201-22.56988%203.663942L1040.816466%20272.89198a18.319708%2018.319708%200%200%200-18.17315%200l-86.908694%2051.148624a17.733477%2017.733477%200%200%201-22.423322-3.810499L908.91457%20337.084236a18.026592%2018.026592%200%200%200%2026.673495%2019.638727l86.908693-51.002067a17.586919%2017.586919%200%200%201%2018.173151%200L1128.751064%20357.162636A18.026592%2018.026592%200%200%200%201154.69177%20337.084236z'%20fill='%23FED150'%20opacity='.5'%20p-id='2645'%3e%3c/path%3e%3cpath%20d='M869.490559%20544.463328a42.501722%2042.501722%200%200%200-25.06136-73.278831L601.143479%20448.321502a42.208607%2042.208607%200%200%201-34.880724-25.794149l-86.762136-211.043034a41.622376%2041.622376%200%200%200-77.235888%200l-86.469021%20211.043034a41.182703%2041.182703%200%200%201-34.734166%2025.794149L37.922382%20471.331055a41.915491%2041.915491%200%200%200-23.595784%2073.278831l183.050521%20161.213429a42.062049%2042.062049%200%200%201%2013.336747%2041.182703L155.608185%20971.97203a42.062049%2042.062049%200%200%200%2061.993891%2046.019106l190.524961-112.116612c71.227024-56.4247%2069.468332-125.160244%2056.717816-147.583566-14.655766-25.354476-34.294493-36.199743-52.760759-26.673495s-19.638727%2018.319708-19.638727%2018.319708a34.734166%2034.734166%200%201%201%2034.294493%2060.381757s-40.303357%2025.06136-67.416524-22.862995%2018.612823-83.39131%2028.432186-88.813944a83.537868%2083.537868%200%200%201%20112.995958%2039.424011c27.845956%2049.096817%2016.414458%20112.995958-28.432187%20166.489505l193.163%20113.435631a41.915491%2041.915491%200%200%200%2061.993891-46.019106l-54.372893-225.552243a41.915491%2041.915491%200%200%201%2013.19019-41.182703z'%20fill='%23FED150'%20p-id='2646'%3e%3c/path%3e%3cpath%20d='M205.43779%20713.590871l5.276076-24.768245a41.768934%2041.768934%200%200%200-13.336747-41.036146L14.912829%20487.012725A8.295164%208.295164%200%200%201%2011.542003%20483.641898%2042.355164%2042.355164%200%200%200%2014.912829%20544.463328l183.05052%20161.213429a43.967299%2043.967299%200%200%201%207.474441%207.914114zM871.542366%20484.81436l-2.051807%202.198365-183.197078%20161.213428a41.768934%2041.768934%200%200%200-13.19019%2041.036146l6.008864%2024.621687a42.64828%2042.64828%200%200%201%207.181326-8.353787l183.197078-161.213428a42.355164%2042.355164%200%200%200%202.051807-59.502411zM460.887796%20840.802922a41.622376%2041.622376%200%200%200-40.596473%200.732788l-202.689247%20119.15138a41.622376%2041.622376%200%200%201-55.985027-13.19019l-6.008864%2024.47513a42.062049%2042.062049%200%200%200%2061.993891%2046.019106l190.524961-112.116612a173.524272%20173.524272%200%200%200%2052.760759-65.071602zM727.476184%20971.97203l-5.862307-24.328572a41.622376%2041.622376%200%200%201-56.131584%2013.043632l-166.049832-97.607403a203.275478%20203.275478%200%200%201-27.113168%2041.475818l193.163%20113.435631a41.915491%2041.915491%200%200%200%2061.993891-46.019106z'%20fill='%23FED150'%20opacity='.5'%20p-id='2647'%3e%3c/path%3e%3c/svg%3e";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "AppBanner",
  __ssrInlineRender: true,
  props: {
    title: {
      type: String,
      default: ""
    },
    des: {
      type: String,
      default: ""
    },
    img: {
      type: String,
      default: "https://cache.yisu.com/www/images/cloud-server-banner.png"
    },
    btnText: {
      type: String,
      default: ""
    }
  },
  setup(__props) {
    useLocaleRouter();
    const props = __props;
    const cloudServerIntro = ref({
      features: [
        { icon: "https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Cloudflare-Dark.svg" },
        { icon: "https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Firebase-Dark.svg" },
        { icon: "https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Azure-Dark.svg" }
      ],
      dataCenterIcon: img,
      cloudIcon: img
    });
    useLocaleRouter();
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "hero-section relative overflow-hidden text-black py-16 md:py-20" }, _attrs))} data-v-8a96bdb8><div class="hero-bg absolute inset-0 bg-no-repeat bg-left-center bg-[70%]" style="${ssrRenderStyle({ backgroundImage: `url('${props.img}')` })}" data-v-8a96bdb8><div class="bg-overlay absolute inset-0" data-v-8a96bdb8></div></div><div class="hero-content relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-10 lg:gap-24" data-v-8a96bdb8><div class="hero-left flex-1 text-left md:text-left" data-v-8a96bdb8><div class="hero-header mb-8" data-v-8a96bdb8><div class="title-group mb-4" data-v-8a96bdb8><h1 class="hero-title text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight" data-v-8a96bdb8>${ssrInterpolate(_ctx.$t(__props.title))}</h1></div></div><p class="text-base sm:text-lg leading-relaxed mb-8 max-w-xl" data-v-8a96bdb8>${ssrInterpolate(_ctx.$t(__props.des))}</p>`);
      if (props.btnText) {
        _push(`<p data-v-8a96bdb8><button class="primary-button flex items-center justify-center gap-2 px-8 py-4 text-blue-800 font-semibold rounded-xl shadow-md hover:bg-gray-100 hover:shadow-lg transition-all duration-300" data-v-8a96bdb8>${ssrInterpolate(_ctx.$t(props.btnText))} <span class="button-icon text-lg transition-transform duration-300 group-hover:translate-x-1" data-v-8a96bdb8>\u2192</span></button></p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="hero-right relative w-full max-w-md aspect-[4/3] mx-auto hidden md:block" data-v-8a96bdb8><div class="server-illustration relative w-full max-w-xs h-80 mx-auto flex items-center justify-center" data-v-8a96bdb8><div class="data-center absolute top-1/5 right-1/5" data-v-8a96bdb8><img${ssrRenderAttr("src", cloudServerIntro.value.dataCenterIcon)}${ssrRenderAttr("alt", _ctx.$t("cloudServerIntroFeature1Alt"))}${ssrRenderAttr("aria-label", _ctx.$t("cloudServerIntroFeature1Alt"))} class="data-center-icon w-1/4 max-w-24 brightness-0 invert animate-[float_6s_ease-in-out_infinite]" data-v-8a96bdb8></div><div class="pulse-ring absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 border-2 border-blue-500/50 rounded-full animate-[pulse_2s_ease-out_infinite]" data-v-8a96bdb8></div><div class="cloud-computing absolute bottom-1/5 left-1/5" data-v-8a96bdb8><img${ssrRenderAttr("src", cloudServerIntro.value.cloudIcon)}${ssrRenderAttr("alt", _ctx.$t("cloudServerIntroFeature2Alt"))}${ssrRenderAttr("aria-label", _ctx.$t("cloudServerIntroFeature2Alt"))} class="cloud-icon w-1/4 max-w-24 brightness-0 invert animate-[float_7s_ease-in-out_infinite_reverse]" data-v-8a96bdb8></div><div class="data-flow absolute inset-0 bg-gradient-to-br from-transparent via-blue-500/30 to-transparent animate-[dataFlow_2s_linear_infinite]" data-v-8a96bdb8></div></div></div></div></section>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AppBanner.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_1 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-8a96bdb8"]]);

export { __nuxt_component_1 as _ };
//# sourceMappingURL=AppBanner-9D5GSgIY.mjs.map
