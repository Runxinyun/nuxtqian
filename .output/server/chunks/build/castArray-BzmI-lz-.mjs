import { a8 as isArray } from './server.mjs';

function castArray() {
  if (!arguments.length) {
    return [];
  }
  var value = arguments[0];
  return isArray(value) ? value : [value];
}

export { castArray as c };
//# sourceMappingURL=castArray-BzmI-lz-.mjs.map
