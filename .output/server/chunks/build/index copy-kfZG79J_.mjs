import { defineComponent, createVNode, resolveDynamicComponent, unref, useSSRContext } from 'vue';
import { ssrRenderVNode } from 'vue/server-renderer';
import { a as appStore, u as useDynamicPageComponent } from './useDynamicComponent-DSWZnDcK.mjs';
import 'pinia';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index copy",
  __ssrInlineRender: true,
  setup(__props) {
    appStore();
    const { component } = useDynamicPageComponent("index");
    return (_ctx, _push, _parent, _attrs) => {
      ssrRenderVNode(_push, createVNode(resolveDynamicComponent(unref(component)), _attrs, null), _parent);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/index copy.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index copy-kfZG79J_.mjs.map
