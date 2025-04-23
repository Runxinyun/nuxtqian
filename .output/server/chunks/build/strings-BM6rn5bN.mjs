import { an as capitalize_1 } from './server.mjs';

const escapeStringRegexp = (string = "") => string.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
const capitalize = (str) => capitalize_1(str);

export { capitalize as c, escapeStringRegexp as e };
//# sourceMappingURL=strings-BM6rn5bN.mjs.map
