import { x as isArray } from './index-CPOvDPCB.mjs';

function castArray() {
  if (!arguments.length) {
    return [];
  }
  var value = arguments[0];
  return isArray(value) ? value : [value];
}

export { castArray as c };
//# sourceMappingURL=castArray-D42e20gL.mjs.map
