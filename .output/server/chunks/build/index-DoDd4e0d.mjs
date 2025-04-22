import { watch, unref } from 'vue';

const useDeprecated = ({ from, replacement, scope, version, ref, type = "API" }, condition) => {
  watch(() => unref(condition), (val) => {
  }, {
    immediate: true
  });
};

export { useDeprecated as u };
//# sourceMappingURL=index-DoDd4e0d.mjs.map
