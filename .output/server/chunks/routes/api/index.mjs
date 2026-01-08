import process from 'node:process';globalThis._importMeta_=globalThis._importMeta_||{url:"file:///_entry.js",env:process.env};import ft, { Server as Server$1 } from 'node:http';
import Qa, { Server } from 'node:https';
import { promises, existsSync } from 'node:fs';
import { dirname as dirname$1, resolve as resolve$2, join } from 'node:path';
import { toValue } from 'vue';
import { fileURLToPath } from 'node:url';
import { getIcons } from '@iconify/utils';
import { createConsola as createConsola$1 } from 'consola/core';

const suspectProtoRx = /"(?:_|\\u0{2}5[Ff]){2}(?:p|\\u0{2}70)(?:r|\\u0{2}72)(?:o|\\u0{2}6[Ff])(?:t|\\u0{2}74)(?:o|\\u0{2}6[Ff])(?:_|\\u0{2}5[Ff]){2}"\s*:/;
const suspectConstructorRx = /"(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)"\s*:/;
const JsonSigRx = /^\s*["[{]|^\s*-?\d{1,16}(\.\d{1,17})?([Ee][+-]?\d+)?\s*$/;
function jsonParseTransform(key, value) {
  if (key === "__proto__" || key === "constructor" && value && typeof value === "object" && "prototype" in value) {
    warnKeyDropped(key);
    return;
  }
  return value;
}
function warnKeyDropped(key) {
  console.warn(`[destr] Dropping "${key}" key to prevent prototype pollution.`);
}
function destr(value, options = {}) {
  if (typeof value !== "string") {
    return value;
  }
  if (value[0] === '"' && value[value.length - 1] === '"' && value.indexOf("\\") === -1) {
    return value.slice(1, -1);
  }
  const _value = value.trim();
  if (_value.length <= 9) {
    switch (_value.toLowerCase()) {
      case "true": {
        return true;
      }
      case "false": {
        return false;
      }
      case "undefined": {
        return void 0;
      }
      case "null": {
        return null;
      }
      case "nan": {
        return Number.NaN;
      }
      case "infinity": {
        return Number.POSITIVE_INFINITY;
      }
      case "-infinity": {
        return Number.NEGATIVE_INFINITY;
      }
    }
  }
  if (!JsonSigRx.test(value)) {
    if (options.strict) {
      throw new SyntaxError("[destr] Invalid JSON");
    }
    return value;
  }
  try {
    if (suspectProtoRx.test(value) || suspectConstructorRx.test(value)) {
      if (options.strict) {
        throw new Error("[destr] Possible prototype pollution");
      }
      return JSON.parse(value, jsonParseTransform);
    }
    return JSON.parse(value);
  } catch (error) {
    if (options.strict) {
      throw error;
    }
    return value;
  }
}

const HASH_RE = /#/g;
const AMPERSAND_RE = /&/g;
const SLASH_RE = /\//g;
const EQUAL_RE = /=/g;
const IM_RE = /\?/g;
const PLUS_RE = /\+/g;
const ENC_CARET_RE = /%5e/gi;
const ENC_BACKTICK_RE = /%60/gi;
const ENC_PIPE_RE = /%7c/gi;
const ENC_SPACE_RE = /%20/gi;
const ENC_SLASH_RE = /%2f/gi;
const ENC_ENC_SLASH_RE = /%252f/gi;
function encode(text) {
  return encodeURI("" + text).replace(ENC_PIPE_RE, "|");
}
function encodeQueryValue(input) {
  return encode(typeof input === "string" ? input : JSON.stringify(input)).replace(PLUS_RE, "%2B").replace(ENC_SPACE_RE, "+").replace(HASH_RE, "%23").replace(AMPERSAND_RE, "%26").replace(ENC_BACKTICK_RE, "`").replace(ENC_CARET_RE, "^").replace(SLASH_RE, "%2F");
}
function encodeQueryKey(text) {
  return encodeQueryValue(text).replace(EQUAL_RE, "%3D");
}
function encodePath(text) {
  return encode(text).replace(HASH_RE, "%23").replace(IM_RE, "%3F").replace(ENC_ENC_SLASH_RE, "%2F").replace(AMPERSAND_RE, "%26").replace(PLUS_RE, "%2B");
}
function decode$1(text = "") {
  try {
    return decodeURIComponent("" + text);
  } catch {
    return "" + text;
  }
}
function decodePath(text) {
  return decode$1(text.replace(ENC_SLASH_RE, "%252F"));
}
function decodeQueryKey(text) {
  return decode$1(text.replace(PLUS_RE, " "));
}
function decodeQueryValue(text) {
  return decode$1(text.replace(PLUS_RE, " "));
}

function parseQuery(parametersString = "") {
  const object = {};
  if (parametersString[0] === "?") {
    parametersString = parametersString.slice(1);
  }
  for (const parameter of parametersString.split("&")) {
    const s = parameter.match(/([^=]+)=?(.*)/) || [];
    if (s.length < 2) {
      continue;
    }
    const key = decodeQueryKey(s[1]);
    if (key === "__proto__" || key === "constructor") {
      continue;
    }
    const value = decodeQueryValue(s[2] || "");
    if (object[key] === void 0) {
      object[key] = value;
    } else if (Array.isArray(object[key])) {
      object[key].push(value);
    } else {
      object[key] = [object[key], value];
    }
  }
  return object;
}
function encodeQueryItem(key, value) {
  if (typeof value === "number" || typeof value === "boolean") {
    value = String(value);
  }
  if (!value) {
    return encodeQueryKey(key);
  }
  if (Array.isArray(value)) {
    return value.map((_value) => `${encodeQueryKey(key)}=${encodeQueryValue(_value)}`).join("&");
  }
  return `${encodeQueryKey(key)}=${encodeQueryValue(value)}`;
}
function stringifyQuery(query) {
  return Object.keys(query).filter((k) => query[k] !== void 0).map((k) => encodeQueryItem(k, query[k])).filter(Boolean).join("&");
}

const PROTOCOL_STRICT_REGEX = /^[\s\w\0+.-]{2,}:([/\\]{1,2})/;
const PROTOCOL_REGEX = /^[\s\w\0+.-]{2,}:([/\\]{2})?/;
const PROTOCOL_RELATIVE_REGEX = /^([/\\]\s*){2,}[^/\\]/;
const JOIN_LEADING_SLASH_RE = /^\.?\//;
function hasProtocol(inputString, opts = {}) {
  if (typeof opts === "boolean") {
    opts = { acceptRelative: opts };
  }
  if (opts.strict) {
    return PROTOCOL_STRICT_REGEX.test(inputString);
  }
  return PROTOCOL_REGEX.test(inputString) || (opts.acceptRelative ? PROTOCOL_RELATIVE_REGEX.test(inputString) : false);
}
function hasTrailingSlash(input = "", respectQueryAndFragment) {
  {
    return input.endsWith("/");
  }
}
function withoutTrailingSlash(input = "", respectQueryAndFragment) {
  {
    return (hasTrailingSlash(input) ? input.slice(0, -1) : input) || "/";
  }
}
function withTrailingSlash(input = "", respectQueryAndFragment) {
  {
    return input.endsWith("/") ? input : input + "/";
  }
}
function hasLeadingSlash(input = "") {
  return input.startsWith("/");
}
function withoutLeadingSlash(input = "") {
  return (hasLeadingSlash(input) ? input.slice(1) : input) || "/";
}
function withLeadingSlash(input = "") {
  return hasLeadingSlash(input) ? input : "/" + input;
}
function withBase(input, base) {
  if (isEmptyURL(base) || hasProtocol(input)) {
    return input;
  }
  const _base = withoutTrailingSlash(base);
  if (input.startsWith(_base)) {
    return input;
  }
  return joinURL(_base, input);
}
function withoutBase(input, base) {
  if (isEmptyURL(base)) {
    return input;
  }
  const _base = withoutTrailingSlash(base);
  if (!input.startsWith(_base)) {
    return input;
  }
  const trimmed = input.slice(_base.length);
  return trimmed[0] === "/" ? trimmed : "/" + trimmed;
}
function withQuery(input, query) {
  const parsed = parseURL(input);
  const mergedQuery = { ...parseQuery(parsed.search), ...query };
  parsed.search = stringifyQuery(mergedQuery);
  return stringifyParsedURL(parsed);
}
function getQuery$2(input) {
  return parseQuery(parseURL(input).search);
}
function isEmptyURL(url) {
  return !url || url === "/";
}
function isNonEmptyURL(url) {
  return url && url !== "/";
}
function joinURL(base, ...input) {
  let url = base || "";
  for (const segment of input.filter((url2) => isNonEmptyURL(url2))) {
    if (url) {
      const _segment = segment.replace(JOIN_LEADING_SLASH_RE, "");
      url = withTrailingSlash(url) + _segment;
    } else {
      url = segment;
    }
  }
  return url;
}
function joinRelativeURL(..._input) {
  const JOIN_SEGMENT_SPLIT_RE = /\/(?!\/)/;
  const input = _input.filter(Boolean);
  const segments = [];
  let segmentsDepth = 0;
  for (const i of input) {
    if (!i || i === "/") {
      continue;
    }
    for (const [sindex, s] of i.split(JOIN_SEGMENT_SPLIT_RE).entries()) {
      if (!s || s === ".") {
        continue;
      }
      if (s === "..") {
        if (segments.length === 1 && hasProtocol(segments[0])) {
          continue;
        }
        segments.pop();
        segmentsDepth--;
        continue;
      }
      if (sindex === 1 && segments[segments.length - 1]?.endsWith(":/")) {
        segments[segments.length - 1] += "/" + s;
        continue;
      }
      segments.push(s);
      segmentsDepth++;
    }
  }
  let url = segments.join("/");
  if (segmentsDepth >= 0) {
    if (input[0]?.startsWith("/") && !url.startsWith("/")) {
      url = "/" + url;
    } else if (input[0]?.startsWith("./") && !url.startsWith("./")) {
      url = "./" + url;
    }
  } else {
    url = "../".repeat(-1 * segmentsDepth) + url;
  }
  if (input[input.length - 1]?.endsWith("/") && !url.endsWith("/")) {
    url += "/";
  }
  return url;
}
function withHttps(input) {
  return withProtocol(input, "https://");
}
function withProtocol(input, protocol) {
  let match = input.match(PROTOCOL_REGEX);
  if (!match) {
    match = input.match(/^\/{2,}/);
  }
  if (!match) {
    return protocol + input;
  }
  return protocol + input.slice(match[0].length);
}

const protocolRelative = Symbol.for("ufo:protocolRelative");
function parseURL(input = "", defaultProto) {
  const _specialProtoMatch = input.match(
    /^[\s\0]*(blob:|data:|javascript:|vbscript:)(.*)/i
  );
  if (_specialProtoMatch) {
    const [, _proto, _pathname = ""] = _specialProtoMatch;
    return {
      protocol: _proto.toLowerCase(),
      pathname: _pathname,
      href: _proto + _pathname,
      auth: "",
      host: "",
      search: "",
      hash: ""
    };
  }
  if (!hasProtocol(input, { acceptRelative: true })) {
    return defaultProto ? parseURL(defaultProto + input) : parsePath(input);
  }
  const [, protocol = "", auth, hostAndPath = ""] = input.replace(/\\/g, "/").match(/^[\s\0]*([\w+.-]{2,}:)?\/\/([^/@]+@)?(.*)/) || [];
  let [, host = "", path = ""] = hostAndPath.match(/([^#/?]*)(.*)?/) || [];
  if (protocol === "file:") {
    path = path.replace(/\/(?=[A-Za-z]:)/, "");
  }
  const { pathname, search, hash } = parsePath(path);
  return {
    protocol: protocol.toLowerCase(),
    auth: auth ? auth.slice(0, Math.max(0, auth.length - 1)) : "",
    host,
    pathname,
    search,
    hash,
    [protocolRelative]: !protocol
  };
}
function parsePath(input = "") {
  const [pathname = "", search = "", hash = ""] = (input.match(/([^#?]*)(\?[^#]*)?(#.*)?/) || []).splice(1);
  return {
    pathname,
    search,
    hash
  };
}
function stringifyParsedURL(parsed) {
  const pathname = parsed.pathname || "";
  const search = parsed.search ? (parsed.search.startsWith("?") ? "" : "?") + parsed.search : "";
  const hash = parsed.hash || "";
  const auth = parsed.auth ? parsed.auth + "@" : "";
  const host = parsed.host || "";
  const proto = parsed.protocol || parsed[protocolRelative] ? (parsed.protocol || "") + "//" : "";
  return proto + auth + host + pathname + search + hash;
}

function parse(str, options) {
  if (typeof str !== "string") {
    throw new TypeError("argument str must be a string");
  }
  const obj = {};
  const opt = {};
  const dec = opt.decode || decode;
  let index = 0;
  while (index < str.length) {
    const eqIdx = str.indexOf("=", index);
    if (eqIdx === -1) {
      break;
    }
    let endIdx = str.indexOf(";", index);
    if (endIdx === -1) {
      endIdx = str.length;
    } else if (endIdx < eqIdx) {
      index = str.lastIndexOf(";", eqIdx - 1) + 1;
      continue;
    }
    const key = str.slice(index, eqIdx).trim();
    if (opt?.filter && !opt?.filter(key)) {
      index = endIdx + 1;
      continue;
    }
    if (void 0 === obj[key]) {
      let val = str.slice(eqIdx + 1, endIdx).trim();
      if (val.codePointAt(0) === 34) {
        val = val.slice(1, -1);
      }
      obj[key] = tryDecode(val, dec);
    }
    index = endIdx + 1;
  }
  return obj;
}
function decode(str) {
  return str.includes("%") ? decodeURIComponent(str) : str;
}
function tryDecode(str, decode2) {
  try {
    return decode2(str);
  } catch {
    return str;
  }
}

const fieldContentRegExp = /^[\u0009\u0020-\u007E\u0080-\u00FF]+$/;
function serialize(name, value, options) {
  const opt = options || {};
  const enc = opt.encode || encodeURIComponent;
  if (typeof enc !== "function") {
    throw new TypeError("option encode is invalid");
  }
  if (!fieldContentRegExp.test(name)) {
    throw new TypeError("argument name is invalid");
  }
  const encodedValue = enc(value);
  if (encodedValue && !fieldContentRegExp.test(encodedValue)) {
    throw new TypeError("argument val is invalid");
  }
  let str = name + "=" + encodedValue;
  if (void 0 !== opt.maxAge && opt.maxAge !== null) {
    const maxAge = opt.maxAge - 0;
    if (Number.isNaN(maxAge) || !Number.isFinite(maxAge)) {
      throw new TypeError("option maxAge is invalid");
    }
    str += "; Max-Age=" + Math.floor(maxAge);
  }
  if (opt.domain) {
    if (!fieldContentRegExp.test(opt.domain)) {
      throw new TypeError("option domain is invalid");
    }
    str += "; Domain=" + opt.domain;
  }
  if (opt.path) {
    if (!fieldContentRegExp.test(opt.path)) {
      throw new TypeError("option path is invalid");
    }
    str += "; Path=" + opt.path;
  }
  if (opt.expires) {
    if (!isDate(opt.expires) || Number.isNaN(opt.expires.valueOf())) {
      throw new TypeError("option expires is invalid");
    }
    str += "; Expires=" + opt.expires.toUTCString();
  }
  if (opt.httpOnly) {
    str += "; HttpOnly";
  }
  if (opt.secure) {
    str += "; Secure";
  }
  if (opt.priority) {
    const priority = typeof opt.priority === "string" ? opt.priority.toLowerCase() : opt.priority;
    switch (priority) {
      case "low": {
        str += "; Priority=Low";
        break;
      }
      case "medium": {
        str += "; Priority=Medium";
        break;
      }
      case "high": {
        str += "; Priority=High";
        break;
      }
      default: {
        throw new TypeError("option priority is invalid");
      }
    }
  }
  if (opt.sameSite) {
    const sameSite = typeof opt.sameSite === "string" ? opt.sameSite.toLowerCase() : opt.sameSite;
    switch (sameSite) {
      case true: {
        str += "; SameSite=Strict";
        break;
      }
      case "lax": {
        str += "; SameSite=Lax";
        break;
      }
      case "strict": {
        str += "; SameSite=Strict";
        break;
      }
      case "none": {
        str += "; SameSite=None";
        break;
      }
      default: {
        throw new TypeError("option sameSite is invalid");
      }
    }
  }
  if (opt.partitioned) {
    str += "; Partitioned";
  }
  return str;
}
function isDate(val) {
  return Object.prototype.toString.call(val) === "[object Date]" || val instanceof Date;
}

const defaults = Object.freeze({
  ignoreUnknown: false,
  respectType: false,
  respectFunctionNames: false,
  respectFunctionProperties: false,
  unorderedObjects: true,
  unorderedArrays: false,
  unorderedSets: false,
  excludeKeys: void 0,
  excludeValues: void 0,
  replacer: void 0
});
function objectHash(object, options) {
  if (options) {
    options = { ...defaults, ...options };
  } else {
    options = defaults;
  }
  const hasher = createHasher(options);
  hasher.dispatch(object);
  return hasher.toString();
}
const defaultPrototypesKeys = Object.freeze([
  "prototype",
  "__proto__",
  "constructor"
]);
function createHasher(options) {
  let buff = "";
  let context = /* @__PURE__ */ new Map();
  const write = (str) => {
    buff += str;
  };
  return {
    toString() {
      return buff;
    },
    getContext() {
      return context;
    },
    dispatch(value) {
      if (options.replacer) {
        value = options.replacer(value);
      }
      const type = value === null ? "null" : typeof value;
      return this[type](value);
    },
    object(object) {
      if (object && typeof object.toJSON === "function") {
        return this.object(object.toJSON());
      }
      const objString = Object.prototype.toString.call(object);
      let objType = "";
      const objectLength = objString.length;
      if (objectLength < 10) {
        objType = "unknown:[" + objString + "]";
      } else {
        objType = objString.slice(8, objectLength - 1);
      }
      objType = objType.toLowerCase();
      let objectNumber = null;
      if ((objectNumber = context.get(object)) === void 0) {
        context.set(object, context.size);
      } else {
        return this.dispatch("[CIRCULAR:" + objectNumber + "]");
      }
      if (typeof Buffer !== "undefined" && Buffer.isBuffer && Buffer.isBuffer(object)) {
        write("buffer:");
        return write(object.toString("utf8"));
      }
      if (objType !== "object" && objType !== "function" && objType !== "asyncfunction") {
        if (this[objType]) {
          this[objType](object);
        } else if (!options.ignoreUnknown) {
          this.unkown(object, objType);
        }
      } else {
        let keys = Object.keys(object);
        if (options.unorderedObjects) {
          keys = keys.sort();
        }
        let extraKeys = [];
        if (options.respectType !== false && !isNativeFunction(object)) {
          extraKeys = defaultPrototypesKeys;
        }
        if (options.excludeKeys) {
          keys = keys.filter((key) => {
            return !options.excludeKeys(key);
          });
          extraKeys = extraKeys.filter((key) => {
            return !options.excludeKeys(key);
          });
        }
        write("object:" + (keys.length + extraKeys.length) + ":");
        const dispatchForKey = (key) => {
          this.dispatch(key);
          write(":");
          if (!options.excludeValues) {
            this.dispatch(object[key]);
          }
          write(",");
        };
        for (const key of keys) {
          dispatchForKey(key);
        }
        for (const key of extraKeys) {
          dispatchForKey(key);
        }
      }
    },
    array(arr, unordered) {
      unordered = unordered === void 0 ? options.unorderedArrays !== false : unordered;
      write("array:" + arr.length + ":");
      if (!unordered || arr.length <= 1) {
        for (const entry of arr) {
          this.dispatch(entry);
        }
        return;
      }
      const contextAdditions = /* @__PURE__ */ new Map();
      const entries = arr.map((entry) => {
        const hasher = createHasher(options);
        hasher.dispatch(entry);
        for (const [key, value] of hasher.getContext()) {
          contextAdditions.set(key, value);
        }
        return hasher.toString();
      });
      context = contextAdditions;
      entries.sort();
      return this.array(entries, false);
    },
    date(date) {
      return write("date:" + date.toJSON());
    },
    symbol(sym) {
      return write("symbol:" + sym.toString());
    },
    unkown(value, type) {
      write(type);
      if (!value) {
        return;
      }
      write(":");
      if (value && typeof value.entries === "function") {
        return this.array(
          Array.from(value.entries()),
          true
          /* ordered */
        );
      }
    },
    error(err) {
      return write("error:" + err.toString());
    },
    boolean(bool) {
      return write("bool:" + bool);
    },
    string(string) {
      write("string:" + string.length + ":");
      write(string);
    },
    function(fn) {
      write("fn:");
      if (isNativeFunction(fn)) {
        this.dispatch("[native]");
      } else {
        this.dispatch(fn.toString());
      }
      if (options.respectFunctionNames !== false) {
        this.dispatch("function-name:" + String(fn.name));
      }
      if (options.respectFunctionProperties) {
        this.object(fn);
      }
    },
    number(number) {
      return write("number:" + number);
    },
    xml(xml) {
      return write("xml:" + xml.toString());
    },
    null() {
      return write("Null");
    },
    undefined() {
      return write("Undefined");
    },
    regexp(regex) {
      return write("regex:" + regex.toString());
    },
    uint8array(arr) {
      write("uint8array:");
      return this.dispatch(Array.prototype.slice.call(arr));
    },
    uint8clampedarray(arr) {
      write("uint8clampedarray:");
      return this.dispatch(Array.prototype.slice.call(arr));
    },
    int8array(arr) {
      write("int8array:");
      return this.dispatch(Array.prototype.slice.call(arr));
    },
    uint16array(arr) {
      write("uint16array:");
      return this.dispatch(Array.prototype.slice.call(arr));
    },
    int16array(arr) {
      write("int16array:");
      return this.dispatch(Array.prototype.slice.call(arr));
    },
    uint32array(arr) {
      write("uint32array:");
      return this.dispatch(Array.prototype.slice.call(arr));
    },
    int32array(arr) {
      write("int32array:");
      return this.dispatch(Array.prototype.slice.call(arr));
    },
    float32array(arr) {
      write("float32array:");
      return this.dispatch(Array.prototype.slice.call(arr));
    },
    float64array(arr) {
      write("float64array:");
      return this.dispatch(Array.prototype.slice.call(arr));
    },
    arraybuffer(arr) {
      write("arraybuffer:");
      return this.dispatch(new Uint8Array(arr));
    },
    url(url) {
      return write("url:" + url.toString());
    },
    map(map) {
      write("map:");
      const arr = [...map];
      return this.array(arr, options.unorderedSets !== false);
    },
    set(set) {
      write("set:");
      const arr = [...set];
      return this.array(arr, options.unorderedSets !== false);
    },
    file(file) {
      write("file:");
      return this.dispatch([file.name, file.size, file.type, file.lastModfied]);
    },
    blob() {
      if (options.ignoreUnknown) {
        return write("[blob]");
      }
      throw new Error(
        'Hashing Blob objects is currently not supported\nUse "options.replacer" or "options.ignoreUnknown"\n'
      );
    },
    domwindow() {
      return write("domwindow");
    },
    bigint(number) {
      return write("bigint:" + number.toString());
    },
    /* Node.js standard native objects */
    process() {
      return write("process");
    },
    timer() {
      return write("timer");
    },
    pipe() {
      return write("pipe");
    },
    tcp() {
      return write("tcp");
    },
    udp() {
      return write("udp");
    },
    tty() {
      return write("tty");
    },
    statwatcher() {
      return write("statwatcher");
    },
    securecontext() {
      return write("securecontext");
    },
    connection() {
      return write("connection");
    },
    zlib() {
      return write("zlib");
    },
    context() {
      return write("context");
    },
    nodescript() {
      return write("nodescript");
    },
    httpparser() {
      return write("httpparser");
    },
    dataview() {
      return write("dataview");
    },
    signal() {
      return write("signal");
    },
    fsevent() {
      return write("fsevent");
    },
    tlswrap() {
      return write("tlswrap");
    }
  };
}
const nativeFunc = "[native code] }";
const nativeFuncLength = nativeFunc.length;
function isNativeFunction(f) {
  if (typeof f !== "function") {
    return false;
  }
  return Function.prototype.toString.call(f).slice(-nativeFuncLength) === nativeFunc;
}

var __defProp$1 = Object.defineProperty;
var __defNormalProp$1 = (obj, key, value) => key in obj ? __defProp$1(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField$1 = (obj, key, value) => {
  __defNormalProp$1(obj, typeof key !== "symbol" ? key + "" : key, value);
  return value;
};
class WordArray {
  constructor(words, sigBytes) {
    __publicField$1(this, "words");
    __publicField$1(this, "sigBytes");
    words = this.words = words || [];
    this.sigBytes = sigBytes === void 0 ? words.length * 4 : sigBytes;
  }
  toString(encoder) {
    return (encoder || Hex).stringify(this);
  }
  concat(wordArray) {
    this.clamp();
    if (this.sigBytes % 4) {
      for (let i = 0; i < wordArray.sigBytes; i++) {
        const thatByte = wordArray.words[i >>> 2] >>> 24 - i % 4 * 8 & 255;
        this.words[this.sigBytes + i >>> 2] |= thatByte << 24 - (this.sigBytes + i) % 4 * 8;
      }
    } else {
      for (let j = 0; j < wordArray.sigBytes; j += 4) {
        this.words[this.sigBytes + j >>> 2] = wordArray.words[j >>> 2];
      }
    }
    this.sigBytes += wordArray.sigBytes;
    return this;
  }
  clamp() {
    this.words[this.sigBytes >>> 2] &= 4294967295 << 32 - this.sigBytes % 4 * 8;
    this.words.length = Math.ceil(this.sigBytes / 4);
  }
  clone() {
    return new WordArray([...this.words]);
  }
}
const Hex = {
  stringify(wordArray) {
    const hexChars = [];
    for (let i = 0; i < wordArray.sigBytes; i++) {
      const bite = wordArray.words[i >>> 2] >>> 24 - i % 4 * 8 & 255;
      hexChars.push((bite >>> 4).toString(16), (bite & 15).toString(16));
    }
    return hexChars.join("");
  }
};
const Base64 = {
  stringify(wordArray) {
    const keyStr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    const base64Chars = [];
    for (let i = 0; i < wordArray.sigBytes; i += 3) {
      const byte1 = wordArray.words[i >>> 2] >>> 24 - i % 4 * 8 & 255;
      const byte2 = wordArray.words[i + 1 >>> 2] >>> 24 - (i + 1) % 4 * 8 & 255;
      const byte3 = wordArray.words[i + 2 >>> 2] >>> 24 - (i + 2) % 4 * 8 & 255;
      const triplet = byte1 << 16 | byte2 << 8 | byte3;
      for (let j = 0; j < 4 && i * 8 + j * 6 < wordArray.sigBytes * 8; j++) {
        base64Chars.push(keyStr.charAt(triplet >>> 6 * (3 - j) & 63));
      }
    }
    return base64Chars.join("");
  }
};
const Latin1 = {
  parse(latin1Str) {
    const latin1StrLength = latin1Str.length;
    const words = [];
    for (let i = 0; i < latin1StrLength; i++) {
      words[i >>> 2] |= (latin1Str.charCodeAt(i) & 255) << 24 - i % 4 * 8;
    }
    return new WordArray(words, latin1StrLength);
  }
};
const Utf8 = {
  parse(utf8Str) {
    return Latin1.parse(unescape(encodeURIComponent(utf8Str)));
  }
};
class BufferedBlockAlgorithm {
  constructor() {
    __publicField$1(this, "_data", new WordArray());
    __publicField$1(this, "_nDataBytes", 0);
    __publicField$1(this, "_minBufferSize", 0);
    __publicField$1(this, "blockSize", 512 / 32);
  }
  reset() {
    this._data = new WordArray();
    this._nDataBytes = 0;
  }
  _append(data) {
    if (typeof data === "string") {
      data = Utf8.parse(data);
    }
    this._data.concat(data);
    this._nDataBytes += data.sigBytes;
  }
  _doProcessBlock(_dataWords, _offset) {
  }
  _process(doFlush) {
    let processedWords;
    let nBlocksReady = this._data.sigBytes / (this.blockSize * 4);
    if (doFlush) {
      nBlocksReady = Math.ceil(nBlocksReady);
    } else {
      nBlocksReady = Math.max((nBlocksReady | 0) - this._minBufferSize, 0);
    }
    const nWordsReady = nBlocksReady * this.blockSize;
    const nBytesReady = Math.min(nWordsReady * 4, this._data.sigBytes);
    if (nWordsReady) {
      for (let offset = 0; offset < nWordsReady; offset += this.blockSize) {
        this._doProcessBlock(this._data.words, offset);
      }
      processedWords = this._data.words.splice(0, nWordsReady);
      this._data.sigBytes -= nBytesReady;
    }
    return new WordArray(processedWords, nBytesReady);
  }
}
class Hasher extends BufferedBlockAlgorithm {
  update(messageUpdate) {
    this._append(messageUpdate);
    this._process();
    return this;
  }
  finalize(messageUpdate) {
    if (messageUpdate) {
      this._append(messageUpdate);
    }
  }
}

var __defProp$3 = Object.defineProperty;
var __defNormalProp$3 = (obj, key, value) => key in obj ? __defProp$3(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField$3 = (obj, key, value) => {
  __defNormalProp$3(obj, key + "" , value);
  return value;
};
const H = [
  1779033703,
  -1150833019,
  1013904242,
  -1521486534,
  1359893119,
  -1694144372,
  528734635,
  1541459225
];
const K = [
  1116352408,
  1899447441,
  -1245643825,
  -373957723,
  961987163,
  1508970993,
  -1841331548,
  -1424204075,
  -670586216,
  310598401,
  607225278,
  1426881987,
  1925078388,
  -2132889090,
  -1680079193,
  -1046744716,
  -459576895,
  -272742522,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  -1740746414,
  -1473132947,
  -1341970488,
  -1084653625,
  -958395405,
  -710438585,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  -2117940946,
  -1838011259,
  -1564481375,
  -1474664885,
  -1035236496,
  -949202525,
  -778901479,
  -694614492,
  -200395387,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  -2067236844,
  -1933114872,
  -1866530822,
  -1538233109,
  -1090935817,
  -965641998
];
const W = [];
class SHA256 extends Hasher {
  constructor() {
    super(...arguments);
    __publicField$3(this, "_hash", new WordArray([...H]));
  }
  /**
   * Resets the internal state of the hash object to initial values.
   */
  reset() {
    super.reset();
    this._hash = new WordArray([...H]);
  }
  _doProcessBlock(M, offset) {
    const H2 = this._hash.words;
    let a = H2[0];
    let b = H2[1];
    let c = H2[2];
    let d = H2[3];
    let e = H2[4];
    let f = H2[5];
    let g = H2[6];
    let h = H2[7];
    for (let i = 0; i < 64; i++) {
      if (i < 16) {
        W[i] = M[offset + i] | 0;
      } else {
        const gamma0x = W[i - 15];
        const gamma0 = (gamma0x << 25 | gamma0x >>> 7) ^ (gamma0x << 14 | gamma0x >>> 18) ^ gamma0x >>> 3;
        const gamma1x = W[i - 2];
        const gamma1 = (gamma1x << 15 | gamma1x >>> 17) ^ (gamma1x << 13 | gamma1x >>> 19) ^ gamma1x >>> 10;
        W[i] = gamma0 + W[i - 7] + gamma1 + W[i - 16];
      }
      const ch = e & f ^ ~e & g;
      const maj = a & b ^ a & c ^ b & c;
      const sigma0 = (a << 30 | a >>> 2) ^ (a << 19 | a >>> 13) ^ (a << 10 | a >>> 22);
      const sigma1 = (e << 26 | e >>> 6) ^ (e << 21 | e >>> 11) ^ (e << 7 | e >>> 25);
      const t1 = h + sigma1 + ch + K[i] + W[i];
      const t2 = sigma0 + maj;
      h = g;
      g = f;
      f = e;
      e = d + t1 | 0;
      d = c;
      c = b;
      b = a;
      a = t1 + t2 | 0;
    }
    H2[0] = H2[0] + a | 0;
    H2[1] = H2[1] + b | 0;
    H2[2] = H2[2] + c | 0;
    H2[3] = H2[3] + d | 0;
    H2[4] = H2[4] + e | 0;
    H2[5] = H2[5] + f | 0;
    H2[6] = H2[6] + g | 0;
    H2[7] = H2[7] + h | 0;
  }
  /**
   * Finishes the hash calculation and returns the hash as a WordArray.
   *
   * @param {string} messageUpdate - Additional message content to include in the hash.
   * @returns {WordArray} The finalised hash as a WordArray.
   */
  finalize(messageUpdate) {
    super.finalize(messageUpdate);
    const nBitsTotal = this._nDataBytes * 8;
    const nBitsLeft = this._data.sigBytes * 8;
    this._data.words[nBitsLeft >>> 5] |= 128 << 24 - nBitsLeft % 32;
    this._data.words[(nBitsLeft + 64 >>> 9 << 4) + 14] = Math.floor(
      nBitsTotal / 4294967296
    );
    this._data.words[(nBitsLeft + 64 >>> 9 << 4) + 15] = nBitsTotal;
    this._data.sigBytes = this._data.words.length * 4;
    this._process();
    return this._hash;
  }
}
function sha256base64(message) {
  return new SHA256().finalize(message).toString(Base64);
}

function hash(object, options = {}) {
  const hashed = typeof object === "string" ? object : objectHash(object, options);
  return sha256base64(hashed).slice(0, 10);
}

const NODE_TYPES = {
  NORMAL: 0,
  WILDCARD: 1,
  PLACEHOLDER: 2
};

function createRouter$1(options = {}) {
  const ctx = {
    options,
    rootNode: createRadixNode(),
    staticRoutesMap: {}
  };
  const normalizeTrailingSlash = (p) => options.strictTrailingSlash ? p : p.replace(/\/$/, "") || "/";
  if (options.routes) {
    for (const path in options.routes) {
      insert(ctx, normalizeTrailingSlash(path), options.routes[path]);
    }
  }
  return {
    ctx,
    lookup: (path) => lookup(ctx, normalizeTrailingSlash(path)),
    insert: (path, data) => insert(ctx, normalizeTrailingSlash(path), data),
    remove: (path) => remove(ctx, normalizeTrailingSlash(path))
  };
}
function lookup(ctx, path) {
  const staticPathNode = ctx.staticRoutesMap[path];
  if (staticPathNode) {
    return staticPathNode.data;
  }
  const sections = path.split("/");
  const params = {};
  let paramsFound = false;
  let wildcardNode = null;
  let node = ctx.rootNode;
  let wildCardParam = null;
  for (let i = 0; i < sections.length; i++) {
    const section = sections[i];
    if (node.wildcardChildNode !== null) {
      wildcardNode = node.wildcardChildNode;
      wildCardParam = sections.slice(i).join("/");
    }
    const nextNode = node.children.get(section);
    if (nextNode === void 0) {
      if (node && node.placeholderChildren.length > 1) {
        const remaining = sections.length - i;
        node = node.placeholderChildren.find((c) => c.maxDepth === remaining) || null;
      } else {
        node = node.placeholderChildren[0] || null;
      }
      if (!node) {
        break;
      }
      if (node.paramName) {
        params[node.paramName] = section;
      }
      paramsFound = true;
    } else {
      node = nextNode;
    }
  }
  if ((node === null || node.data === null) && wildcardNode !== null) {
    node = wildcardNode;
    params[node.paramName || "_"] = wildCardParam;
    paramsFound = true;
  }
  if (!node) {
    return null;
  }
  if (paramsFound) {
    return {
      ...node.data,
      params: paramsFound ? params : void 0
    };
  }
  return node.data;
}
function insert(ctx, path, data) {
  let isStaticRoute = true;
  const sections = path.split("/");
  let node = ctx.rootNode;
  let _unnamedPlaceholderCtr = 0;
  const matchedNodes = [node];
  for (const section of sections) {
    let childNode;
    if (childNode = node.children.get(section)) {
      node = childNode;
    } else {
      const type = getNodeType(section);
      childNode = createRadixNode({ type, parent: node });
      node.children.set(section, childNode);
      if (type === NODE_TYPES.PLACEHOLDER) {
        childNode.paramName = section === "*" ? `_${_unnamedPlaceholderCtr++}` : section.slice(1);
        node.placeholderChildren.push(childNode);
        isStaticRoute = false;
      } else if (type === NODE_TYPES.WILDCARD) {
        node.wildcardChildNode = childNode;
        childNode.paramName = section.slice(
          3
          /* "**:" */
        ) || "_";
        isStaticRoute = false;
      }
      matchedNodes.push(childNode);
      node = childNode;
    }
  }
  for (const [depth, node2] of matchedNodes.entries()) {
    node2.maxDepth = Math.max(matchedNodes.length - depth, node2.maxDepth || 0);
  }
  node.data = data;
  if (isStaticRoute === true) {
    ctx.staticRoutesMap[path] = node;
  }
  return node;
}
function remove(ctx, path) {
  let success = false;
  const sections = path.split("/");
  let node = ctx.rootNode;
  for (const section of sections) {
    node = node.children.get(section);
    if (!node) {
      return success;
    }
  }
  if (node.data) {
    const lastSection = sections.at(-1) || "";
    node.data = null;
    if (Object.keys(node.children).length === 0 && node.parent) {
      node.parent.children.delete(lastSection);
      node.parent.wildcardChildNode = null;
      node.parent.placeholderChildren = [];
    }
    success = true;
  }
  return success;
}
function createRadixNode(options = {}) {
  return {
    type: options.type || NODE_TYPES.NORMAL,
    maxDepth: 0,
    parent: options.parent || null,
    children: /* @__PURE__ */ new Map(),
    data: options.data || null,
    paramName: options.paramName || null,
    wildcardChildNode: null,
    placeholderChildren: []
  };
}
function getNodeType(str) {
  if (str.startsWith("**")) {
    return NODE_TYPES.WILDCARD;
  }
  if (str[0] === ":" || str === "*") {
    return NODE_TYPES.PLACEHOLDER;
  }
  return NODE_TYPES.NORMAL;
}

function toRouteMatcher(router) {
  const table = _routerNodeToTable("", router.ctx.rootNode);
  return _createMatcher(table, router.ctx.options.strictTrailingSlash);
}
function _createMatcher(table, strictTrailingSlash) {
  return {
    ctx: { table },
    matchAll: (path) => _matchRoutes(path, table, strictTrailingSlash)
  };
}
function _createRouteTable() {
  return {
    static: /* @__PURE__ */ new Map(),
    wildcard: /* @__PURE__ */ new Map(),
    dynamic: /* @__PURE__ */ new Map()
  };
}
function _matchRoutes(path, table, strictTrailingSlash) {
  if (strictTrailingSlash !== true && path.endsWith("/")) {
    path = path.slice(0, -1) || "/";
  }
  const matches = [];
  for (const [key, value] of _sortRoutesMap(table.wildcard)) {
    if (path === key || path.startsWith(key + "/")) {
      matches.push(value);
    }
  }
  for (const [key, value] of _sortRoutesMap(table.dynamic)) {
    if (path.startsWith(key + "/")) {
      const subPath = "/" + path.slice(key.length).split("/").splice(2).join("/");
      matches.push(..._matchRoutes(subPath, value));
    }
  }
  const staticMatch = table.static.get(path);
  if (staticMatch) {
    matches.push(staticMatch);
  }
  return matches.filter(Boolean);
}
function _sortRoutesMap(m) {
  return [...m.entries()].sort((a, b) => a[0].length - b[0].length);
}
function _routerNodeToTable(initialPath, initialNode) {
  const table = _createRouteTable();
  function _addNode(path, node) {
    if (path) {
      if (node.type === NODE_TYPES.NORMAL && !(path.includes("*") || path.includes(":"))) {
        if (node.data) {
          table.static.set(path, node.data);
        }
      } else if (node.type === NODE_TYPES.WILDCARD) {
        table.wildcard.set(path.replace("/**", ""), node.data);
      } else if (node.type === NODE_TYPES.PLACEHOLDER) {
        const subTable = _routerNodeToTable("", node);
        if (node.data) {
          subTable.static.set("/", node.data);
        }
        table.dynamic.set(path.replace(/\/\*|\/:\w+/, ""), subTable);
        return;
      }
    }
    for (const [childPath, child] of node.children.entries()) {
      _addNode(`${path}/${childPath}`.replace("//", "/"), child);
    }
  }
  _addNode(initialPath, initialNode);
  return table;
}

function isPlainObject(value) {
  if (value === null || typeof value !== "object") {
    return false;
  }
  const prototype = Object.getPrototypeOf(value);
  if (prototype !== null && prototype !== Object.prototype && Object.getPrototypeOf(prototype) !== null) {
    return false;
  }
  if (Symbol.iterator in value) {
    return false;
  }
  if (Symbol.toStringTag in value) {
    return Object.prototype.toString.call(value) === "[object Module]";
  }
  return true;
}

function _defu(baseObject, defaults, namespace = ".", merger) {
  if (!isPlainObject(defaults)) {
    return _defu(baseObject, {}, namespace, merger);
  }
  const object = Object.assign({}, defaults);
  for (const key in baseObject) {
    if (key === "__proto__" || key === "constructor") {
      continue;
    }
    const value = baseObject[key];
    if (value === null || value === void 0) {
      continue;
    }
    if (merger && merger(object, key, value, namespace)) {
      continue;
    }
    if (Array.isArray(value) && Array.isArray(object[key])) {
      object[key] = [...value, ...object[key]];
    } else if (isPlainObject(value) && isPlainObject(object[key])) {
      object[key] = _defu(
        value,
        object[key],
        (namespace ? `${namespace}.` : "") + key.toString(),
        merger
      );
    } else {
      object[key] = value;
    }
  }
  return object;
}
function createDefu(merger) {
  return (...arguments_) => (
    // eslint-disable-next-line unicorn/no-array-reduce
    arguments_.reduce((p, c) => _defu(p, c, "", merger), {})
  );
}
const defu = createDefu();
const defuFn = createDefu((object, key, currentValue) => {
  if (object[key] !== void 0 && typeof currentValue === "function") {
    object[key] = currentValue(object[key]);
    return true;
  }
});

function rawHeaders(headers) {
  const rawHeaders2 = [];
  for (const key in headers) {
    if (Array.isArray(headers[key])) {
      for (const h of headers[key]) {
        rawHeaders2.push(key, h);
      }
    } else {
      rawHeaders2.push(key, headers[key]);
    }
  }
  return rawHeaders2;
}
function mergeFns(...functions) {
  return function(...args) {
    for (const fn of functions) {
      fn(...args);
    }
  };
}
function createNotImplementedError(name) {
  throw new Error(`[unenv] ${name} is not implemented yet!`);
}

let defaultMaxListeners = 10;
let EventEmitter$1 = class EventEmitter {
  __unenv__ = true;
  _events = /* @__PURE__ */ Object.create(null);
  _maxListeners;
  static get defaultMaxListeners() {
    return defaultMaxListeners;
  }
  static set defaultMaxListeners(arg) {
    if (typeof arg !== "number" || arg < 0 || Number.isNaN(arg)) {
      throw new RangeError(
        'The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' + arg + "."
      );
    }
    defaultMaxListeners = arg;
  }
  setMaxListeners(n) {
    if (typeof n !== "number" || n < 0 || Number.isNaN(n)) {
      throw new RangeError(
        'The value of "n" is out of range. It must be a non-negative number. Received ' + n + "."
      );
    }
    this._maxListeners = n;
    return this;
  }
  getMaxListeners() {
    return _getMaxListeners(this);
  }
  emit(type, ...args) {
    if (!this._events[type] || this._events[type].length === 0) {
      return false;
    }
    if (type === "error") {
      let er;
      if (args.length > 0) {
        er = args[0];
      }
      if (er instanceof Error) {
        throw er;
      }
      const err = new Error(
        "Unhandled error." + (er ? " (" + er.message + ")" : "")
      );
      err.context = er;
      throw err;
    }
    for (const _listener of this._events[type]) {
      (_listener.listener || _listener).apply(this, args);
    }
    return true;
  }
  addListener(type, listener) {
    return _addListener(this, type, listener, false);
  }
  on(type, listener) {
    return _addListener(this, type, listener, false);
  }
  prependListener(type, listener) {
    return _addListener(this, type, listener, true);
  }
  once(type, listener) {
    return this.on(type, _wrapOnce(this, type, listener));
  }
  prependOnceListener(type, listener) {
    return this.prependListener(type, _wrapOnce(this, type, listener));
  }
  removeListener(type, listener) {
    return _removeListener(this, type, listener);
  }
  off(type, listener) {
    return this.removeListener(type, listener);
  }
  removeAllListeners(type) {
    return _removeAllListeners(this, type);
  }
  listeners(type) {
    return _listeners(this, type, true);
  }
  rawListeners(type) {
    return _listeners(this, type, false);
  }
  listenerCount(type) {
    return this.rawListeners(type).length;
  }
  eventNames() {
    return Object.keys(this._events);
  }
};
function _addListener(target, type, listener, prepend) {
  _checkListener(listener);
  if (target._events.newListener !== void 0) {
    target.emit("newListener", type, listener.listener || listener);
  }
  if (!target._events[type]) {
    target._events[type] = [];
  }
  if (prepend) {
    target._events[type].unshift(listener);
  } else {
    target._events[type].push(listener);
  }
  const maxListeners = _getMaxListeners(target);
  if (maxListeners > 0 && target._events[type].length > maxListeners && !target._events[type].warned) {
    target._events[type].warned = true;
    const warning = new Error(
      `[unenv] Possible EventEmitter memory leak detected. ${target._events[type].length} ${type} listeners added. Use emitter.setMaxListeners() to increase limit`
    );
    warning.name = "MaxListenersExceededWarning";
    warning.emitter = target;
    warning.type = type;
    warning.count = target._events[type]?.length;
    console.warn(warning);
  }
  return target;
}
function _removeListener(target, type, listener) {
  _checkListener(listener);
  if (!target._events[type] || target._events[type].length === 0) {
    return target;
  }
  const lenBeforeFilter = target._events[type].length;
  target._events[type] = target._events[type].filter((fn) => fn !== listener);
  if (lenBeforeFilter === target._events[type].length) {
    return target;
  }
  if (target._events.removeListener) {
    target.emit("removeListener", type, listener.listener || listener);
  }
  if (target._events[type].length === 0) {
    delete target._events[type];
  }
  return target;
}
function _removeAllListeners(target, type) {
  if (!target._events[type] || target._events[type].length === 0) {
    return target;
  }
  if (target._events.removeListener) {
    for (const _listener of target._events[type]) {
      target.emit("removeListener", type, _listener.listener || _listener);
    }
  }
  delete target._events[type];
  return target;
}
function _wrapOnce(target, type, listener) {
  let fired = false;
  const wrapper = (...args) => {
    if (fired) {
      return;
    }
    target.removeListener(type, wrapper);
    fired = true;
    return args.length === 0 ? listener.call(target) : listener.apply(target, args);
  };
  wrapper.listener = listener;
  return wrapper;
}
function _getMaxListeners(target) {
  return target._maxListeners ?? EventEmitter$1.defaultMaxListeners;
}
function _listeners(target, type, unwrap) {
  let listeners = target._events[type];
  if (typeof listeners === "function") {
    listeners = [listeners];
  }
  return unwrap ? listeners.map((l) => l.listener || l) : listeners;
}
function _checkListener(listener) {
  if (typeof listener !== "function") {
    throw new TypeError(
      'The "listener" argument must be of type Function. Received type ' + typeof listener
    );
  }
}

const EventEmitter = globalThis.EventEmitter || EventEmitter$1;

class _Readable extends EventEmitter {
  __unenv__ = true;
  readableEncoding = null;
  readableEnded = true;
  readableFlowing = false;
  readableHighWaterMark = 0;
  readableLength = 0;
  readableObjectMode = false;
  readableAborted = false;
  readableDidRead = false;
  closed = false;
  errored = null;
  readable = false;
  destroyed = false;
  static from(_iterable, options) {
    return new _Readable(options);
  }
  constructor(_opts) {
    super();
  }
  _read(_size) {
  }
  read(_size) {
  }
  setEncoding(_encoding) {
    return this;
  }
  pause() {
    return this;
  }
  resume() {
    return this;
  }
  isPaused() {
    return true;
  }
  unpipe(_destination) {
    return this;
  }
  unshift(_chunk, _encoding) {
  }
  wrap(_oldStream) {
    return this;
  }
  push(_chunk, _encoding) {
    return false;
  }
  _destroy(_error, _callback) {
    this.removeAllListeners();
  }
  destroy(error) {
    this.destroyed = true;
    this._destroy(error);
    return this;
  }
  pipe(_destenition, _options) {
    return {};
  }
  compose(stream, options) {
    throw new Error("[unenv] Method not implemented.");
  }
  [Symbol.asyncDispose]() {
    this.destroy();
    return Promise.resolve();
  }
  // eslint-disable-next-line require-yield
  async *[Symbol.asyncIterator]() {
    throw createNotImplementedError("Readable.asyncIterator");
  }
  iterator(options) {
    throw createNotImplementedError("Readable.iterator");
  }
  map(fn, options) {
    throw createNotImplementedError("Readable.map");
  }
  filter(fn, options) {
    throw createNotImplementedError("Readable.filter");
  }
  forEach(fn, options) {
    throw createNotImplementedError("Readable.forEach");
  }
  reduce(fn, initialValue, options) {
    throw createNotImplementedError("Readable.reduce");
  }
  find(fn, options) {
    throw createNotImplementedError("Readable.find");
  }
  findIndex(fn, options) {
    throw createNotImplementedError("Readable.findIndex");
  }
  some(fn, options) {
    throw createNotImplementedError("Readable.some");
  }
  toArray(options) {
    throw createNotImplementedError("Readable.toArray");
  }
  every(fn, options) {
    throw createNotImplementedError("Readable.every");
  }
  flatMap(fn, options) {
    throw createNotImplementedError("Readable.flatMap");
  }
  drop(limit, options) {
    throw createNotImplementedError("Readable.drop");
  }
  take(limit, options) {
    throw createNotImplementedError("Readable.take");
  }
  asIndexedPairs(options) {
    throw createNotImplementedError("Readable.asIndexedPairs");
  }
}
const Readable = globalThis.Readable || _Readable;

class _Writable extends EventEmitter {
  __unenv__ = true;
  writable = true;
  writableEnded = false;
  writableFinished = false;
  writableHighWaterMark = 0;
  writableLength = 0;
  writableObjectMode = false;
  writableCorked = 0;
  closed = false;
  errored = null;
  writableNeedDrain = false;
  destroyed = false;
  _data;
  _encoding = "utf-8";
  constructor(_opts) {
    super();
  }
  pipe(_destenition, _options) {
    return {};
  }
  _write(chunk, encoding, callback) {
    if (this.writableEnded) {
      if (callback) {
        callback();
      }
      return;
    }
    if (this._data === void 0) {
      this._data = chunk;
    } else {
      const a = typeof this._data === "string" ? Buffer.from(this._data, this._encoding || encoding || "utf8") : this._data;
      const b = typeof chunk === "string" ? Buffer.from(chunk, encoding || this._encoding || "utf8") : chunk;
      this._data = Buffer.concat([a, b]);
    }
    this._encoding = encoding;
    if (callback) {
      callback();
    }
  }
  _writev(_chunks, _callback) {
  }
  _destroy(_error, _callback) {
  }
  _final(_callback) {
  }
  write(chunk, arg2, arg3) {
    const encoding = typeof arg2 === "string" ? this._encoding : "utf-8";
    const cb = typeof arg2 === "function" ? arg2 : typeof arg3 === "function" ? arg3 : void 0;
    this._write(chunk, encoding, cb);
    return true;
  }
  setDefaultEncoding(_encoding) {
    return this;
  }
  end(arg1, arg2, arg3) {
    const callback = typeof arg1 === "function" ? arg1 : typeof arg2 === "function" ? arg2 : typeof arg3 === "function" ? arg3 : void 0;
    if (this.writableEnded) {
      if (callback) {
        callback();
      }
      return this;
    }
    const data = arg1 === callback ? void 0 : arg1;
    if (data) {
      const encoding = arg2 === callback ? void 0 : arg2;
      this.write(data, encoding, callback);
    }
    this.writableEnded = true;
    this.writableFinished = true;
    this.emit("close");
    this.emit("finish");
    return this;
  }
  cork() {
  }
  uncork() {
  }
  destroy(_error) {
    this.destroyed = true;
    delete this._data;
    this.removeAllListeners();
    return this;
  }
  compose(stream, options) {
    throw new Error("[h3] Method not implemented.");
  }
}
const Writable = globalThis.Writable || _Writable;

const __Duplex = class {
  allowHalfOpen = true;
  _destroy;
  constructor(readable = new Readable(), writable = new Writable()) {
    Object.assign(this, readable);
    Object.assign(this, writable);
    this._destroy = mergeFns(readable._destroy, writable._destroy);
  }
};
function getDuplex() {
  Object.assign(__Duplex.prototype, Readable.prototype);
  Object.assign(__Duplex.prototype, Writable.prototype);
  return __Duplex;
}
const _Duplex = /* @__PURE__ */ getDuplex();
const Duplex = globalThis.Duplex || _Duplex;

class Socket extends Duplex {
  __unenv__ = true;
  bufferSize = 0;
  bytesRead = 0;
  bytesWritten = 0;
  connecting = false;
  destroyed = false;
  pending = false;
  localAddress = "";
  localPort = 0;
  remoteAddress = "";
  remoteFamily = "";
  remotePort = 0;
  autoSelectFamilyAttemptedAddresses = [];
  readyState = "readOnly";
  constructor(_options) {
    super();
  }
  write(_buffer, _arg1, _arg2) {
    return false;
  }
  connect(_arg1, _arg2, _arg3) {
    return this;
  }
  end(_arg1, _arg2, _arg3) {
    return this;
  }
  setEncoding(_encoding) {
    return this;
  }
  pause() {
    return this;
  }
  resume() {
    return this;
  }
  setTimeout(_timeout, _callback) {
    return this;
  }
  setNoDelay(_noDelay) {
    return this;
  }
  setKeepAlive(_enable, _initialDelay) {
    return this;
  }
  address() {
    return {};
  }
  unref() {
    return this;
  }
  ref() {
    return this;
  }
  destroySoon() {
    this.destroy();
  }
  resetAndDestroy() {
    const err = new Error("ERR_SOCKET_CLOSED");
    err.code = "ERR_SOCKET_CLOSED";
    this.destroy(err);
    return this;
  }
}

class IncomingMessage extends Readable {
  __unenv__ = {};
  aborted = false;
  httpVersion = "1.1";
  httpVersionMajor = 1;
  httpVersionMinor = 1;
  complete = true;
  connection;
  socket;
  headers = {};
  trailers = {};
  method = "GET";
  url = "/";
  statusCode = 200;
  statusMessage = "";
  closed = false;
  errored = null;
  readable = false;
  constructor(socket) {
    super();
    this.socket = this.connection = socket || new Socket();
  }
  get rawHeaders() {
    return rawHeaders(this.headers);
  }
  get rawTrailers() {
    return [];
  }
  setTimeout(_msecs, _callback) {
    return this;
  }
  get headersDistinct() {
    return _distinct(this.headers);
  }
  get trailersDistinct() {
    return _distinct(this.trailers);
  }
}
function _distinct(obj) {
  const d = {};
  for (const [key, value] of Object.entries(obj)) {
    if (key) {
      d[key] = (Array.isArray(value) ? value : [value]).filter(
        Boolean
      );
    }
  }
  return d;
}

class ServerResponse extends Writable {
  __unenv__ = true;
  statusCode = 200;
  statusMessage = "";
  upgrading = false;
  chunkedEncoding = false;
  shouldKeepAlive = false;
  useChunkedEncodingByDefault = false;
  sendDate = false;
  finished = false;
  headersSent = false;
  strictContentLength = false;
  connection = null;
  socket = null;
  req;
  _headers = {};
  constructor(req) {
    super();
    this.req = req;
  }
  assignSocket(socket) {
    socket._httpMessage = this;
    this.socket = socket;
    this.connection = socket;
    this.emit("socket", socket);
    this._flush();
  }
  _flush() {
    this.flushHeaders();
  }
  detachSocket(_socket) {
  }
  writeContinue(_callback) {
  }
  writeHead(statusCode, arg1, arg2) {
    if (statusCode) {
      this.statusCode = statusCode;
    }
    if (typeof arg1 === "string") {
      this.statusMessage = arg1;
      arg1 = void 0;
    }
    const headers = arg2 || arg1;
    if (headers) {
      if (Array.isArray(headers)) ; else {
        for (const key in headers) {
          this.setHeader(key, headers[key]);
        }
      }
    }
    this.headersSent = true;
    return this;
  }
  writeProcessing() {
  }
  setTimeout(_msecs, _callback) {
    return this;
  }
  appendHeader(name, value) {
    name = name.toLowerCase();
    const current = this._headers[name];
    const all = [
      ...Array.isArray(current) ? current : [current],
      ...Array.isArray(value) ? value : [value]
    ].filter(Boolean);
    this._headers[name] = all.length > 1 ? all : all[0];
    return this;
  }
  setHeader(name, value) {
    this._headers[name.toLowerCase()] = value;
    return this;
  }
  getHeader(name) {
    return this._headers[name.toLowerCase()];
  }
  getHeaders() {
    return this._headers;
  }
  getHeaderNames() {
    return Object.keys(this._headers);
  }
  hasHeader(name) {
    return name.toLowerCase() in this._headers;
  }
  removeHeader(name) {
    delete this._headers[name.toLowerCase()];
  }
  addTrailers(_headers) {
  }
  flushHeaders() {
  }
  writeEarlyHints(_headers, cb) {
    if (typeof cb === "function") {
      cb();
    }
  }
}

function hasProp$1(obj, prop) {
  try {
    return prop in obj;
  } catch {
    return false;
  }
}

var __defProp$2 = Object.defineProperty;
var __defNormalProp$2 = (obj, key, value) => key in obj ? __defProp$2(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField$2 = (obj, key, value) => {
  __defNormalProp$2(obj, typeof key !== "symbol" ? key + "" : key, value);
  return value;
};
let H3Error$1 = class H3Error extends Error {
  constructor(message, opts = {}) {
    super(message, opts);
    __publicField$2(this, "statusCode", 500);
    __publicField$2(this, "fatal", false);
    __publicField$2(this, "unhandled", false);
    __publicField$2(this, "statusMessage");
    __publicField$2(this, "data");
    __publicField$2(this, "cause");
    if (opts.cause && !this.cause) {
      this.cause = opts.cause;
    }
  }
  toJSON() {
    const obj = {
      message: this.message,
      statusCode: sanitizeStatusCode$1(this.statusCode, 500)
    };
    if (this.statusMessage) {
      obj.statusMessage = sanitizeStatusMessage$1(this.statusMessage);
    }
    if (this.data !== void 0) {
      obj.data = this.data;
    }
    return obj;
  }
};
__publicField$2(H3Error$1, "__h3_error__", true);
function createError$2(input) {
  if (typeof input === "string") {
    return new H3Error$1(input);
  }
  if (isError$1(input)) {
    return input;
  }
  const err = new H3Error$1(input.message ?? input.statusMessage ?? "", {
    cause: input.cause || input
  });
  if (hasProp$1(input, "stack")) {
    try {
      Object.defineProperty(err, "stack", {
        get() {
          return input.stack;
        }
      });
    } catch {
      try {
        err.stack = input.stack;
      } catch {
      }
    }
  }
  if (input.data) {
    err.data = input.data;
  }
  if (input.statusCode) {
    err.statusCode = sanitizeStatusCode$1(input.statusCode, err.statusCode);
  } else if (input.status) {
    err.statusCode = sanitizeStatusCode$1(input.status, err.statusCode);
  }
  if (input.statusMessage) {
    err.statusMessage = input.statusMessage;
  } else if (input.statusText) {
    err.statusMessage = input.statusText;
  }
  if (err.statusMessage) {
    const originalMessage = err.statusMessage;
    const sanitizedMessage = sanitizeStatusMessage$1(err.statusMessage);
    if (sanitizedMessage !== originalMessage) {
      console.warn(
        "[h3] Please prefer using `message` for longer error messages instead of `statusMessage`. In the future, `statusMessage` will be sanitized by default."
      );
    }
  }
  if (input.fatal !== void 0) {
    err.fatal = input.fatal;
  }
  if (input.unhandled !== void 0) {
    err.unhandled = input.unhandled;
  }
  return err;
}
function sendError(event, error, debug) {
  if (event.handled) {
    return;
  }
  const h3Error = isError$1(error) ? error : createError$2(error);
  const responseBody = {
    statusCode: h3Error.statusCode,
    statusMessage: h3Error.statusMessage,
    stack: [],
    data: h3Error.data
  };
  if (debug) {
    responseBody.stack = (h3Error.stack || "").split("\n").map((l) => l.trim());
  }
  if (event.handled) {
    return;
  }
  const _code = Number.parseInt(h3Error.statusCode);
  setResponseStatus(event, _code, h3Error.statusMessage);
  event.node.res.setHeader("content-type", MIMES$1.json);
  event.node.res.end(JSON.stringify(responseBody, void 0, 2));
}
function isError$1(input) {
  return input?.constructor?.__h3_error__ === true;
}

function getQuery$1(event) {
  return getQuery$2(event.path || "");
}
function isMethod(event, expected, allowHead) {
  if (typeof expected === "string") {
    if (event.method === expected) {
      return true;
    }
  } else if (expected.includes(event.method)) {
    return true;
  }
  return false;
}
function assertMethod(event, expected, allowHead) {
  if (!isMethod(event, expected)) {
    throw createError$2({
      statusCode: 405,
      statusMessage: "HTTP method is not allowed."
    });
  }
}
function getRequestHeaders$1(event) {
  const _headers = {};
  for (const key in event.node.req.headers) {
    const val = event.node.req.headers[key];
    _headers[key] = Array.isArray(val) ? val.filter(Boolean).join(", ") : val;
  }
  return _headers;
}
function getRequestHeader$1(event, name) {
  const headers = getRequestHeaders$1(event);
  const value = headers[name.toLowerCase()];
  return value;
}
const getHeader$1 = getRequestHeader$1;
function getRequestHost$1(event, opts = {}) {
  if (opts.xForwardedHost) {
    const xForwardedHost = event.node.req.headers["x-forwarded-host"];
    if (xForwardedHost) {
      return xForwardedHost;
    }
  }
  return event.node.req.headers.host || "localhost";
}
function getRequestProtocol$1(event, opts = {}) {
  if (opts.xForwardedProto !== false && event.node.req.headers["x-forwarded-proto"] === "https") {
    return "https";
  }
  return event.node.req.connection?.encrypted ? "https" : "http";
}
function getRequestURL(event, opts = {}) {
  const host = getRequestHost$1(event, opts);
  const protocol = getRequestProtocol$1(event, opts);
  const path = (event.node.req.originalUrl || event.path).replace(
    /^[/\\]+/g,
    "/"
  );
  return new URL(path, `${protocol}://${host}`);
}

const RawBodySymbol = Symbol.for("h3RawBody");
const PayloadMethods$1 = ["PATCH", "POST", "PUT", "DELETE"];
function readRawBody(event, encoding = "utf8") {
  assertMethod(event, PayloadMethods$1);
  const _rawBody = event._requestBody || event.web?.request?.body || event.node.req[RawBodySymbol] || event.node.req.rawBody || event.node.req.body;
  if (_rawBody) {
    const promise2 = Promise.resolve(_rawBody).then((_resolved) => {
      if (Buffer.isBuffer(_resolved)) {
        return _resolved;
      }
      if (typeof _resolved.pipeTo === "function") {
        return new Promise((resolve, reject) => {
          const chunks = [];
          _resolved.pipeTo(
            new WritableStream({
              write(chunk) {
                chunks.push(chunk);
              },
              close() {
                resolve(Buffer.concat(chunks));
              },
              abort(reason) {
                reject(reason);
              }
            })
          ).catch(reject);
        });
      } else if (typeof _resolved.pipe === "function") {
        return new Promise((resolve, reject) => {
          const chunks = [];
          _resolved.on("data", (chunk) => {
            chunks.push(chunk);
          }).on("end", () => {
            resolve(Buffer.concat(chunks));
          }).on("error", reject);
        });
      }
      if (_resolved.constructor === Object) {
        return Buffer.from(JSON.stringify(_resolved));
      }
      if (_resolved instanceof URLSearchParams) {
        return Buffer.from(_resolved.toString());
      }
      return Buffer.from(_resolved);
    });
    return encoding ? promise2.then((buff) => buff.toString(encoding)) : promise2;
  }
  if (!Number.parseInt(event.node.req.headers["content-length"] || "") && !String(event.node.req.headers["transfer-encoding"] ?? "").split(",").map((e) => e.trim()).filter(Boolean).includes("chunked")) {
    return Promise.resolve(void 0);
  }
  const promise = event.node.req[RawBodySymbol] = new Promise(
    (resolve, reject) => {
      const bodyData = [];
      event.node.req.on("error", (err) => {
        reject(err);
      }).on("data", (chunk) => {
        bodyData.push(chunk);
      }).on("end", () => {
        resolve(Buffer.concat(bodyData));
      });
    }
  );
  const result = encoding ? promise.then((buff) => buff.toString(encoding)) : promise;
  return result;
}
function getRequestWebStream(event) {
  if (!PayloadMethods$1.includes(event.method)) {
    return;
  }
  const bodyStream = event.web?.request?.body || event._requestBody;
  if (bodyStream) {
    return bodyStream;
  }
  const _hasRawBody = RawBodySymbol in event.node.req || "rawBody" in event.node.req || "body" in event.node.req || "__unenv__" in event.node.req;
  if (_hasRawBody) {
    return new ReadableStream({
      async start(controller) {
        const _rawBody = await readRawBody(event, false);
        if (_rawBody) {
          controller.enqueue(_rawBody);
        }
        controller.close();
      }
    });
  }
  return new ReadableStream({
    start: (controller) => {
      event.node.req.on("data", (chunk) => {
        controller.enqueue(chunk);
      });
      event.node.req.on("end", () => {
        controller.close();
      });
      event.node.req.on("error", (err) => {
        controller.error(err);
      });
    }
  });
}

function handleCacheHeaders(event, opts) {
  const cacheControls = ["public", ...opts.cacheControls || []];
  let cacheMatched = false;
  if (opts.maxAge !== void 0) {
    cacheControls.push(`max-age=${+opts.maxAge}`, `s-maxage=${+opts.maxAge}`);
  }
  if (opts.modifiedTime) {
    const modifiedTime = new Date(opts.modifiedTime);
    const ifModifiedSince = event.node.req.headers["if-modified-since"];
    event.node.res.setHeader("last-modified", modifiedTime.toUTCString());
    if (ifModifiedSince && new Date(ifModifiedSince) >= opts.modifiedTime) {
      cacheMatched = true;
    }
  }
  if (opts.etag) {
    event.node.res.setHeader("etag", opts.etag);
    const ifNonMatch = event.node.req.headers["if-none-match"];
    if (ifNonMatch === opts.etag) {
      cacheMatched = true;
    }
  }
  event.node.res.setHeader("cache-control", cacheControls.join(", "));
  if (cacheMatched) {
    event.node.res.statusCode = 304;
    if (!event.handled) {
      event.node.res.end();
    }
    return true;
  }
  return false;
}

const MIMES$1 = {
  html: "text/html",
  json: "application/json"
};

const DISALLOWED_STATUS_CHARS$1 = /[^\u0009\u0020-\u007E]/g;
function sanitizeStatusMessage$1(statusMessage = "") {
  return statusMessage.replace(DISALLOWED_STATUS_CHARS$1, "");
}
function sanitizeStatusCode$1(statusCode, defaultStatusCode = 200) {
  if (!statusCode) {
    return defaultStatusCode;
  }
  if (typeof statusCode === "string") {
    statusCode = Number.parseInt(statusCode, 10);
  }
  if (statusCode < 100 || statusCode > 999) {
    return defaultStatusCode;
  }
  return statusCode;
}

function parseCookies(event) {
  return parse(event.node.req.headers.cookie || "");
}
function getCookie(event, name) {
  return parseCookies(event)[name];
}
function setCookie(event, name, value, serializeOptions) {
  serializeOptions = { path: "/", ...serializeOptions };
  const cookieStr = serialize(name, value, serializeOptions);
  let setCookies = event.node.res.getHeader("set-cookie");
  if (!Array.isArray(setCookies)) {
    setCookies = [setCookies];
  }
  const _optionsHash = objectHash(serializeOptions);
  setCookies = setCookies.filter((cookieValue) => {
    return cookieValue && _optionsHash !== objectHash(parse(cookieValue));
  });
  event.node.res.setHeader("set-cookie", [...setCookies, cookieStr]);
}
function deleteCookie(event, name, serializeOptions) {
  setCookie(event, name, "", {
    ...serializeOptions,
    maxAge: 0
  });
}
function splitCookiesString(cookiesString) {
  if (Array.isArray(cookiesString)) {
    return cookiesString.flatMap((c) => splitCookiesString(c));
  }
  if (typeof cookiesString !== "string") {
    return [];
  }
  const cookiesStrings = [];
  let pos = 0;
  let start;
  let ch;
  let lastComma;
  let nextStart;
  let cookiesSeparatorFound;
  const skipWhitespace = () => {
    while (pos < cookiesString.length && /\s/.test(cookiesString.charAt(pos))) {
      pos += 1;
    }
    return pos < cookiesString.length;
  };
  const notSpecialChar = () => {
    ch = cookiesString.charAt(pos);
    return ch !== "=" && ch !== ";" && ch !== ",";
  };
  while (pos < cookiesString.length) {
    start = pos;
    cookiesSeparatorFound = false;
    while (skipWhitespace()) {
      ch = cookiesString.charAt(pos);
      if (ch === ",") {
        lastComma = pos;
        pos += 1;
        skipWhitespace();
        nextStart = pos;
        while (pos < cookiesString.length && notSpecialChar()) {
          pos += 1;
        }
        if (pos < cookiesString.length && cookiesString.charAt(pos) === "=") {
          cookiesSeparatorFound = true;
          pos = nextStart;
          cookiesStrings.push(cookiesString.slice(start, lastComma));
          start = pos;
        } else {
          pos = lastComma + 1;
        }
      } else {
        pos += 1;
      }
    }
    if (!cookiesSeparatorFound || pos >= cookiesString.length) {
      cookiesStrings.push(cookiesString.slice(start));
    }
  }
  return cookiesStrings;
}

const defer$1 = typeof setImmediate === "undefined" ? (fn) => fn() : setImmediate;
function send$1(event, data, type) {
  if (type) {
    defaultContentType$1(event, type);
  }
  return new Promise((resolve) => {
    defer$1(() => {
      if (!event.handled) {
        event.node.res.end(data);
      }
      resolve();
    });
  });
}
function sendNoContent(event, code) {
  if (event.handled) {
    return;
  }
  if (!code && event.node.res.statusCode !== 200) {
    code = event.node.res.statusCode;
  }
  const _code = sanitizeStatusCode$1(code, 204);
  if (_code === 204) {
    event.node.res.removeHeader("content-length");
  }
  event.node.res.writeHead(_code);
  event.node.res.end();
}
function setResponseStatus(event, code, text) {
  if (code) {
    event.node.res.statusCode = sanitizeStatusCode$1(
      code,
      event.node.res.statusCode
    );
  }
  if (text) {
    event.node.res.statusMessage = sanitizeStatusMessage$1(text);
  }
}
function getResponseStatus(event) {
  return event.node.res.statusCode;
}
function getResponseStatusText(event) {
  return event.node.res.statusMessage;
}
function defaultContentType$1(event, type) {
  if (type && event.node.res.statusCode !== 304 && !event.node.res.getHeader("content-type")) {
    event.node.res.setHeader("content-type", type);
  }
}
function sendRedirect$1(event, location, code = 302) {
  event.node.res.statusCode = sanitizeStatusCode$1(
    code,
    event.node.res.statusCode
  );
  event.node.res.setHeader("location", location);
  const encodedLoc = location.replace(/"/g, "%22");
  const html = `<!DOCTYPE html><html><head><meta http-equiv="refresh" content="0; url=${encodedLoc}"></head></html>`;
  return send$1(event, html, MIMES$1.html);
}
function getResponseHeader(event, name) {
  return event.node.res.getHeader(name);
}
function setResponseHeaders(event, headers) {
  for (const [name, value] of Object.entries(headers)) {
    event.node.res.setHeader(
      name,
      value
    );
  }
}
const setHeaders = setResponseHeaders;
function setResponseHeader$1(event, name, value) {
  event.node.res.setHeader(name, value);
}
const setHeader$1 = setResponseHeader$1;
function removeResponseHeader(event, name) {
  return event.node.res.removeHeader(name);
}
function isStream(data) {
  if (!data || typeof data !== "object") {
    return false;
  }
  if (typeof data.pipe === "function") {
    if (typeof data._read === "function") {
      return true;
    }
    if (typeof data.abort === "function") {
      return true;
    }
  }
  if (typeof data.pipeTo === "function") {
    return true;
  }
  return false;
}
function isWebResponse(data) {
  return typeof Response !== "undefined" && data instanceof Response;
}
function sendStream(event, stream) {
  if (!stream || typeof stream !== "object") {
    throw new Error("[h3] Invalid stream provided.");
  }
  event.node.res._data = stream;
  if (!event.node.res.socket) {
    event._handled = true;
    return Promise.resolve();
  }
  if (hasProp$1(stream, "pipeTo") && typeof stream.pipeTo === "function") {
    return stream.pipeTo(
      new WritableStream({
        write(chunk) {
          event.node.res.write(chunk);
        }
      })
    ).then(() => {
      event.node.res.end();
    });
  }
  if (hasProp$1(stream, "pipe") && typeof stream.pipe === "function") {
    return new Promise((resolve, reject) => {
      stream.pipe(event.node.res);
      if (stream.on) {
        stream.on("end", () => {
          event.node.res.end();
          resolve();
        });
        stream.on("error", (error) => {
          reject(error);
        });
      }
      event.node.res.on("close", () => {
        if (stream.abort) {
          stream.abort();
        }
      });
    });
  }
  throw new Error("[h3] Invalid or incompatible stream provided.");
}
function sendWebResponse(event, response) {
  for (const [key, value] of response.headers) {
    if (key === "set-cookie") {
      event.node.res.appendHeader(key, splitCookiesString(value));
    } else {
      event.node.res.setHeader(key, value);
    }
  }
  if (response.status) {
    event.node.res.statusCode = sanitizeStatusCode$1(
      response.status,
      event.node.res.statusCode
    );
  }
  if (response.statusText) {
    event.node.res.statusMessage = sanitizeStatusMessage$1(response.statusText);
  }
  if (response.redirected) {
    event.node.res.setHeader("location", response.url);
  }
  if (!response.body) {
    event.node.res.end();
    return;
  }
  return sendStream(event, response.body);
}

const PayloadMethods = /* @__PURE__ */ new Set(["PATCH", "POST", "PUT", "DELETE"]);
const ignoredHeaders = /* @__PURE__ */ new Set([
  "transfer-encoding",
  "connection",
  "keep-alive",
  "upgrade",
  "expect",
  "host",
  "accept"
]);
async function proxyRequest(event, target, opts = {}) {
  let body;
  let duplex;
  if (PayloadMethods.has(event.method)) {
    if (opts.streamRequest) {
      body = getRequestWebStream(event);
      duplex = "half";
    } else {
      body = await readRawBody(event, false).catch(() => void 0);
    }
  }
  const method = opts.fetchOptions?.method || event.method;
  const fetchHeaders = mergeHeaders$1(
    getProxyRequestHeaders(event),
    opts.fetchOptions?.headers,
    opts.headers
  );
  return sendProxy(event, target, {
    ...opts,
    fetchOptions: {
      method,
      body,
      duplex,
      ...opts.fetchOptions,
      headers: fetchHeaders
    }
  });
}
async function sendProxy(event, target, opts = {}) {
  let response;
  try {
    response = await _getFetch(opts.fetch)(target, {
      headers: opts.headers,
      ignoreResponseError: true,
      // make $ofetch.raw transparent
      ...opts.fetchOptions
    });
  } catch (error) {
    throw createError$2({
      status: 502,
      statusMessage: "Bad Gateway",
      cause: error
    });
  }
  event.node.res.statusCode = sanitizeStatusCode$1(
    response.status,
    event.node.res.statusCode
  );
  event.node.res.statusMessage = sanitizeStatusMessage$1(response.statusText);
  const cookies = [];
  for (const [key, value] of response.headers.entries()) {
    if (key === "content-encoding") {
      continue;
    }
    if (key === "content-length") {
      continue;
    }
    if (key === "set-cookie") {
      cookies.push(...splitCookiesString(value));
      continue;
    }
    event.node.res.setHeader(key, value);
  }
  if (cookies.length > 0) {
    event.node.res.setHeader(
      "set-cookie",
      cookies.map((cookie) => {
        if (opts.cookieDomainRewrite) {
          cookie = rewriteCookieProperty(
            cookie,
            opts.cookieDomainRewrite,
            "domain"
          );
        }
        if (opts.cookiePathRewrite) {
          cookie = rewriteCookieProperty(
            cookie,
            opts.cookiePathRewrite,
            "path"
          );
        }
        return cookie;
      })
    );
  }
  if (opts.onResponse) {
    await opts.onResponse(event, response);
  }
  if (response._data !== void 0) {
    return response._data;
  }
  if (event.handled) {
    return;
  }
  if (opts.sendStream === false) {
    const data = new Uint8Array(await response.arrayBuffer());
    return event.node.res.end(data);
  }
  if (response.body) {
    for await (const chunk of response.body) {
      event.node.res.write(chunk);
    }
  }
  return event.node.res.end();
}
function getProxyRequestHeaders(event) {
  const headers = /* @__PURE__ */ Object.create(null);
  const reqHeaders = getRequestHeaders$1(event);
  for (const name in reqHeaders) {
    if (!ignoredHeaders.has(name)) {
      headers[name] = reqHeaders[name];
    }
  }
  return headers;
}
function fetchWithEvent(event, req, init, options) {
  return _getFetch(options?.fetch)(req, {
    ...init,
    context: init?.context || event.context,
    headers: {
      ...getProxyRequestHeaders(event),
      ...init?.headers
    }
  });
}
function _getFetch(_fetch) {
  if (_fetch) {
    return _fetch;
  }
  if (globalThis.fetch) {
    return globalThis.fetch;
  }
  throw new Error(
    "fetch is not available. Try importing `node-fetch-native/polyfill` for Node.js."
  );
}
function rewriteCookieProperty(header, map, property) {
  const _map = typeof map === "string" ? { "*": map } : map;
  return header.replace(
    new RegExp(`(;\\s*${property}=)([^;]+)`, "gi"),
    (match, prefix, previousValue) => {
      let newValue;
      if (previousValue in _map) {
        newValue = _map[previousValue];
      } else if ("*" in _map) {
        newValue = _map["*"];
      } else {
        return match;
      }
      return newValue ? prefix + newValue : "";
    }
  );
}
function mergeHeaders$1(defaults, ...inputs) {
  const _inputs = inputs.filter(Boolean);
  if (_inputs.length === 0) {
    return defaults;
  }
  const merged = new Headers(defaults);
  for (const input of _inputs) {
    for (const [key, value] of Object.entries(input)) {
      if (value !== void 0) {
        merged.set(key, value);
      }
    }
  }
  return merged;
}

var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => {
  __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
  return value;
};
class H3Event {
  constructor(req, res) {
    __publicField(this, "__is_event__", true);
    // Context
    __publicField(this, "node");
    // Node
    __publicField(this, "web");
    // Web
    __publicField(this, "context", {});
    // Shared
    // Request
    __publicField(this, "_method");
    __publicField(this, "_path");
    __publicField(this, "_headers");
    __publicField(this, "_requestBody");
    // Response
    __publicField(this, "_handled", false);
    // Hooks
    __publicField(this, "_onBeforeResponseCalled");
    __publicField(this, "_onAfterResponseCalled");
    this.node = { req, res };
  }
  // --- Request ---
  get method() {
    if (!this._method) {
      this._method = (this.node.req.method || "GET").toUpperCase();
    }
    return this._method;
  }
  get path() {
    return this._path || this.node.req.url || "/";
  }
  get headers() {
    if (!this._headers) {
      this._headers = _normalizeNodeHeaders(this.node.req.headers);
    }
    return this._headers;
  }
  // --- Respoonse ---
  get handled() {
    return this._handled || this.node.res.writableEnded || this.node.res.headersSent;
  }
  respondWith(response) {
    return Promise.resolve(response).then(
      (_response) => sendWebResponse(this, _response)
    );
  }
  // --- Utils ---
  toString() {
    return `[${this.method}] ${this.path}`;
  }
  toJSON() {
    return this.toString();
  }
  // --- Deprecated ---
  /** @deprecated Please use `event.node.req` instead. */
  get req() {
    return this.node.req;
  }
  /** @deprecated Please use `event.node.res` instead. */
  get res() {
    return this.node.res;
  }
}
function isEvent(input) {
  return hasProp$1(input, "__is_event__");
}
function createEvent(req, res) {
  return new H3Event(req, res);
}
function _normalizeNodeHeaders(nodeHeaders) {
  const headers = new Headers();
  for (const [name, value] of Object.entries(nodeHeaders)) {
    if (Array.isArray(value)) {
      for (const item of value) {
        headers.append(name, item);
      }
    } else if (value) {
      headers.set(name, value);
    }
  }
  return headers;
}

function defineEventHandler$1(handler) {
  if (typeof handler === "function") {
    handler.__is_handler__ = true;
    return handler;
  }
  const _hooks = {
    onRequest: _normalizeArray$1(handler.onRequest),
    onBeforeResponse: _normalizeArray$1(handler.onBeforeResponse)
  };
  const _handler = (event) => {
    return _callHandler$1(event, handler.handler, _hooks);
  };
  _handler.__is_handler__ = true;
  _handler.__resolve__ = handler.handler.__resolve__;
  _handler.__websocket__ = handler.websocket;
  return _handler;
}
function _normalizeArray$1(input) {
  return input ? Array.isArray(input) ? input : [input] : void 0;
}
async function _callHandler$1(event, handler, hooks) {
  if (hooks.onRequest) {
    for (const hook of hooks.onRequest) {
      await hook(event);
      if (event.handled) {
        return;
      }
    }
  }
  const body = await handler(event);
  const response = { body };
  if (hooks.onBeforeResponse) {
    for (const hook of hooks.onBeforeResponse) {
      await hook(event, response);
    }
  }
  return response.body;
}
const eventHandler$1 = defineEventHandler$1;
function isEventHandler(input) {
  return hasProp$1(input, "__is_handler__");
}
function toEventHandler(input, _, _route) {
  if (!isEventHandler(input)) {
    console.warn(
      "[h3] Implicit event handler conversion is deprecated. Use `eventHandler()` or `fromNodeMiddleware()` to define event handlers.",
      _route && _route !== "/" ? `
     Route: ${_route}` : "",
      `
     Handler: ${input}`
    );
  }
  return input;
}
function defineLazyEventHandler(factory) {
  let _promise;
  let _resolved;
  const resolveHandler = () => {
    if (_resolved) {
      return Promise.resolve(_resolved);
    }
    if (!_promise) {
      _promise = Promise.resolve(factory()).then((r) => {
        const handler2 = r.default || r;
        if (typeof handler2 !== "function") {
          throw new TypeError(
            "Invalid lazy handler result. It should be a function:",
            handler2
          );
        }
        _resolved = { handler: toEventHandler(r.default || r) };
        return _resolved;
      });
    }
    return _promise;
  };
  const handler = eventHandler$1((event) => {
    if (_resolved) {
      return _resolved.handler(event);
    }
    return resolveHandler().then((r) => r.handler(event));
  });
  handler.__resolve__ = resolveHandler;
  return handler;
}
const lazyEventHandler = defineLazyEventHandler;

function createApp(options = {}) {
  const stack = [];
  const handler = createAppEventHandler(stack, options);
  const resolve = createResolver(stack);
  handler.__resolve__ = resolve;
  const getWebsocket = cachedFn(() => websocketOptions(resolve, options));
  const app = {
    // @ts-expect-error
    use: (arg1, arg2, arg3) => use(app, arg1, arg2, arg3),
    resolve,
    handler,
    stack,
    options,
    get websocket() {
      return getWebsocket();
    }
  };
  return app;
}
function use(app, arg1, arg2, arg3) {
  if (Array.isArray(arg1)) {
    for (const i of arg1) {
      use(app, i, arg2, arg3);
    }
  } else if (Array.isArray(arg2)) {
    for (const i of arg2) {
      use(app, arg1, i, arg3);
    }
  } else if (typeof arg1 === "string") {
    app.stack.push(
      normalizeLayer({ ...arg3, route: arg1, handler: arg2 })
    );
  } else if (typeof arg1 === "function") {
    app.stack.push(normalizeLayer({ ...arg2, handler: arg1 }));
  } else {
    app.stack.push(normalizeLayer({ ...arg1 }));
  }
  return app;
}
function createAppEventHandler(stack, options) {
  const spacing = options.debug ? 2 : void 0;
  return eventHandler$1(async (event) => {
    event.node.req.originalUrl = event.node.req.originalUrl || event.node.req.url || "/";
    const _reqPath = event._path || event.node.req.url || "/";
    let _layerPath;
    if (options.onRequest) {
      await options.onRequest(event);
    }
    for (const layer of stack) {
      if (layer.route.length > 1) {
        if (!_reqPath.startsWith(layer.route)) {
          continue;
        }
        _layerPath = _reqPath.slice(layer.route.length) || "/";
      } else {
        _layerPath = _reqPath;
      }
      if (layer.match && !layer.match(_layerPath, event)) {
        continue;
      }
      event._path = _layerPath;
      event.node.req.url = _layerPath;
      const val = await layer.handler(event);
      const _body = val === void 0 ? void 0 : await val;
      if (_body !== void 0) {
        const _response = { body: _body };
        if (options.onBeforeResponse) {
          event._onBeforeResponseCalled = true;
          await options.onBeforeResponse(event, _response);
        }
        await handleHandlerResponse(event, _response.body, spacing);
        if (options.onAfterResponse) {
          event._onAfterResponseCalled = true;
          await options.onAfterResponse(event, _response);
        }
        return;
      }
      if (event.handled) {
        if (options.onAfterResponse) {
          event._onAfterResponseCalled = true;
          await options.onAfterResponse(event, void 0);
        }
        return;
      }
    }
    if (!event.handled) {
      throw createError$2({
        statusCode: 404,
        statusMessage: `Cannot find any path matching ${event.path || "/"}.`
      });
    }
    if (options.onAfterResponse) {
      event._onAfterResponseCalled = true;
      await options.onAfterResponse(event, void 0);
    }
  });
}
function createResolver(stack) {
  return async (path) => {
    let _layerPath;
    for (const layer of stack) {
      if (layer.route === "/" && !layer.handler.__resolve__) {
        continue;
      }
      if (!path.startsWith(layer.route)) {
        continue;
      }
      _layerPath = path.slice(layer.route.length) || "/";
      if (layer.match && !layer.match(_layerPath, void 0)) {
        continue;
      }
      let res = { route: layer.route, handler: layer.handler };
      if (res.handler.__resolve__) {
        const _res = await res.handler.__resolve__(_layerPath);
        if (!_res) {
          continue;
        }
        res = {
          ...res,
          ..._res,
          route: joinURL(res.route || "/", _res.route || "/")
        };
      }
      return res;
    }
  };
}
function normalizeLayer(input) {
  let handler = input.handler;
  if (handler.handler) {
    handler = handler.handler;
  }
  if (input.lazy) {
    handler = lazyEventHandler(handler);
  } else if (!isEventHandler(handler)) {
    handler = toEventHandler(handler, void 0, input.route);
  }
  return {
    route: withoutTrailingSlash(input.route),
    match: input.match,
    handler
  };
}
function handleHandlerResponse(event, val, jsonSpace) {
  if (val === null) {
    return sendNoContent(event);
  }
  if (val) {
    if (isWebResponse(val)) {
      return sendWebResponse(event, val);
    }
    if (isStream(val)) {
      return sendStream(event, val);
    }
    if (val.buffer) {
      return send$1(event, val);
    }
    if (val.arrayBuffer && typeof val.arrayBuffer === "function") {
      return val.arrayBuffer().then((arrayBuffer) => {
        return send$1(event, Buffer.from(arrayBuffer), val.type);
      });
    }
    if (val instanceof Error) {
      throw createError$2(val);
    }
    if (typeof val.end === "function") {
      return true;
    }
  }
  const valType = typeof val;
  if (valType === "string") {
    return send$1(event, val, MIMES$1.html);
  }
  if (valType === "object" || valType === "boolean" || valType === "number") {
    return send$1(event, JSON.stringify(val, void 0, jsonSpace), MIMES$1.json);
  }
  if (valType === "bigint") {
    return send$1(event, val.toString(), MIMES$1.json);
  }
  throw createError$2({
    statusCode: 500,
    statusMessage: `[h3] Cannot send ${valType} as response.`
  });
}
function cachedFn(fn) {
  let cache;
  return () => {
    if (!cache) {
      cache = fn();
    }
    return cache;
  };
}
function websocketOptions(evResolver, appOptions) {
  return {
    ...appOptions.websocket,
    async resolve(info) {
      const url = info.request?.url || info.url || "/";
      const { pathname } = typeof url === "string" ? parseURL(url) : url;
      const resolved = await evResolver(pathname);
      return resolved?.handler?.__websocket__ || {};
    }
  };
}

const RouterMethods = [
  "connect",
  "delete",
  "get",
  "head",
  "options",
  "post",
  "put",
  "trace",
  "patch"
];
function createRouter(opts = {}) {
  const _router = createRouter$1({});
  const routes = {};
  let _matcher;
  const router = {};
  const addRoute = (path, handler, method) => {
    let route = routes[path];
    if (!route) {
      routes[path] = route = { path, handlers: {} };
      _router.insert(path, route);
    }
    if (Array.isArray(method)) {
      for (const m of method) {
        addRoute(path, handler, m);
      }
    } else {
      route.handlers[method] = toEventHandler(handler, void 0, path);
    }
    return router;
  };
  router.use = router.add = (path, handler, method) => addRoute(path, handler, method || "all");
  for (const method of RouterMethods) {
    router[method] = (path, handle) => router.add(path, handle, method);
  }
  const matchHandler = (path = "/", method = "get") => {
    const qIndex = path.indexOf("?");
    if (qIndex !== -1) {
      path = path.slice(0, Math.max(0, qIndex));
    }
    const matched = _router.lookup(path);
    if (!matched || !matched.handlers) {
      return {
        error: createError$2({
          statusCode: 404,
          name: "Not Found",
          statusMessage: `Cannot find any route matching ${path || "/"}.`
        })
      };
    }
    let handler = matched.handlers[method] || matched.handlers.all;
    if (!handler) {
      if (!_matcher) {
        _matcher = toRouteMatcher(_router);
      }
      const _matches = _matcher.matchAll(path).reverse();
      for (const _match of _matches) {
        if (_match.handlers[method]) {
          handler = _match.handlers[method];
          matched.handlers[method] = matched.handlers[method] || handler;
          break;
        }
        if (_match.handlers.all) {
          handler = _match.handlers.all;
          matched.handlers.all = matched.handlers.all || handler;
          break;
        }
      }
    }
    if (!handler) {
      return {
        error: createError$2({
          statusCode: 405,
          name: "Method Not Allowed",
          statusMessage: `Method ${method} is not allowed on this route.`
        })
      };
    }
    return { matched, handler };
  };
  const isPreemptive = opts.preemptive || opts.preemtive;
  router.handler = eventHandler$1((event) => {
    const match = matchHandler(
      event.path,
      event.method.toLowerCase()
    );
    if ("error" in match) {
      if (isPreemptive) {
        throw match.error;
      } else {
        return;
      }
    }
    event.context.matchedRoute = match.matched;
    const params = match.matched.params || {};
    event.context.params = params;
    return Promise.resolve(match.handler(event)).then((res) => {
      if (res === void 0 && isPreemptive) {
        return null;
      }
      return res;
    });
  });
  router.handler.__resolve__ = async (path) => {
    path = withLeadingSlash(path);
    const match = matchHandler(path);
    if ("error" in match) {
      return;
    }
    let res = {
      route: match.matched.path,
      handler: match.handler
    };
    if (match.handler.__resolve__) {
      const _res = await match.handler.__resolve__(path);
      if (!_res) {
        return;
      }
      res = { ...res, ..._res };
    }
    return res;
  };
  return router;
}
function toNodeListener(app) {
  const toNodeHandle = async function(req, res) {
    const event = createEvent(req, res);
    try {
      await app.handler(event);
    } catch (_error) {
      const error = createError$2(_error);
      if (!isError$1(_error)) {
        error.unhandled = true;
      }
      setResponseStatus(event, error.statusCode, error.statusMessage);
      if (app.options.onError) {
        await app.options.onError(error, event);
      }
      if (event.handled) {
        return;
      }
      if (error.unhandled || error.fatal) {
        console.error("[h3]", error.fatal ? "[fatal]" : "[unhandled]", error);
      }
      if (app.options.onBeforeResponse && !event._onBeforeResponseCalled) {
        await app.options.onBeforeResponse(event, { body: error });
      }
      await sendError(event, error, !!app.options.debug);
      if (app.options.onAfterResponse && !event._onAfterResponseCalled) {
        await app.options.onAfterResponse(event, { body: error });
      }
    }
  };
  return toNodeHandle;
}

const s=globalThis.Headers,i=globalThis.AbortController,l=globalThis.fetch||(()=>{throw new Error("[node-fetch-native] Failed to fetch: `globalThis.fetch` is not available!")});

class FetchError extends Error {
  constructor(message, opts) {
    super(message, opts);
    this.name = "FetchError";
    if (opts?.cause && !this.cause) {
      this.cause = opts.cause;
    }
  }
}
function createFetchError(ctx) {
  const errorMessage = ctx.error?.message || ctx.error?.toString() || "";
  const method = ctx.request?.method || ctx.options?.method || "GET";
  const url = ctx.request?.url || String(ctx.request) || "/";
  const requestStr = `[${method}] ${JSON.stringify(url)}`;
  const statusStr = ctx.response ? `${ctx.response.status} ${ctx.response.statusText}` : "<no response>";
  const message = `${requestStr}: ${statusStr}${errorMessage ? ` ${errorMessage}` : ""}`;
  const fetchError = new FetchError(
    message,
    ctx.error ? { cause: ctx.error } : void 0
  );
  for (const key of ["request", "options", "response"]) {
    Object.defineProperty(fetchError, key, {
      get() {
        return ctx[key];
      }
    });
  }
  for (const [key, refKey] of [
    ["data", "_data"],
    ["status", "status"],
    ["statusCode", "status"],
    ["statusText", "statusText"],
    ["statusMessage", "statusText"]
  ]) {
    Object.defineProperty(fetchError, key, {
      get() {
        return ctx.response && ctx.response[refKey];
      }
    });
  }
  return fetchError;
}

const payloadMethods = new Set(
  Object.freeze(["PATCH", "POST", "PUT", "DELETE"])
);
function isPayloadMethod(method = "GET") {
  return payloadMethods.has(method.toUpperCase());
}
function isJSONSerializable(value) {
  if (value === void 0) {
    return false;
  }
  const t = typeof value;
  if (t === "string" || t === "number" || t === "boolean" || t === null) {
    return true;
  }
  if (t !== "object") {
    return false;
  }
  if (Array.isArray(value)) {
    return true;
  }
  if (value.buffer) {
    return false;
  }
  return value.constructor && value.constructor.name === "Object" || typeof value.toJSON === "function";
}
const textTypes = /* @__PURE__ */ new Set([
  "image/svg",
  "application/xml",
  "application/xhtml",
  "application/html"
]);
const JSON_RE = /^application\/(?:[\w!#$%&*.^`~-]*\+)?json(;.+)?$/i;
function detectResponseType(_contentType = "") {
  if (!_contentType) {
    return "json";
  }
  const contentType = _contentType.split(";").shift() || "";
  if (JSON_RE.test(contentType)) {
    return "json";
  }
  if (textTypes.has(contentType) || contentType.startsWith("text/")) {
    return "text";
  }
  return "blob";
}
function resolveFetchOptions(request, input, defaults, Headers) {
  const headers = mergeHeaders(
    input?.headers ?? request?.headers,
    defaults?.headers,
    Headers
  );
  let query;
  if (defaults?.query || defaults?.params || input?.params || input?.query) {
    query = {
      ...defaults?.params,
      ...defaults?.query,
      ...input?.params,
      ...input?.query
    };
  }
  return {
    ...defaults,
    ...input,
    query,
    params: query,
    headers
  };
}
function mergeHeaders(input, defaults, Headers) {
  if (!defaults) {
    return new Headers(input);
  }
  const headers = new Headers(defaults);
  if (input) {
    for (const [key, value] of Symbol.iterator in input || Array.isArray(input) ? input : new Headers(input)) {
      headers.set(key, value);
    }
  }
  return headers;
}
async function callHooks(context, hooks) {
  if (hooks) {
    if (Array.isArray(hooks)) {
      for (const hook of hooks) {
        await hook(context);
      }
    } else {
      await hooks(context);
    }
  }
}

const retryStatusCodes = /* @__PURE__ */ new Set([
  408,
  // Request Timeout
  409,
  // Conflict
  425,
  // Too Early (Experimental)
  429,
  // Too Many Requests
  500,
  // Internal Server Error
  502,
  // Bad Gateway
  503,
  // Service Unavailable
  504
  // Gateway Timeout
]);
const nullBodyResponses$1 = /* @__PURE__ */ new Set([101, 204, 205, 304]);
function createFetch$1(globalOptions = {}) {
  const {
    fetch = globalThis.fetch,
    Headers = globalThis.Headers,
    AbortController = globalThis.AbortController
  } = globalOptions;
  async function onError(context) {
    const isAbort = context.error && context.error.name === "AbortError" && !context.options.timeout || false;
    if (context.options.retry !== false && !isAbort) {
      let retries;
      if (typeof context.options.retry === "number") {
        retries = context.options.retry;
      } else {
        retries = isPayloadMethod(context.options.method) ? 0 : 1;
      }
      const responseCode = context.response && context.response.status || 500;
      if (retries > 0 && (Array.isArray(context.options.retryStatusCodes) ? context.options.retryStatusCodes.includes(responseCode) : retryStatusCodes.has(responseCode))) {
        const retryDelay = typeof context.options.retryDelay === "function" ? context.options.retryDelay(context) : context.options.retryDelay || 0;
        if (retryDelay > 0) {
          await new Promise((resolve) => setTimeout(resolve, retryDelay));
        }
        return $fetchRaw(context.request, {
          ...context.options,
          retry: retries - 1
        });
      }
    }
    const error = createFetchError(context);
    if (Error.captureStackTrace) {
      Error.captureStackTrace(error, $fetchRaw);
    }
    throw error;
  }
  const $fetchRaw = async function $fetchRaw2(_request, _options = {}) {
    const context = {
      request: _request,
      options: resolveFetchOptions(
        _request,
        _options,
        globalOptions.defaults,
        Headers
      ),
      response: void 0,
      error: void 0
    };
    if (context.options.method) {
      context.options.method = context.options.method.toUpperCase();
    }
    if (context.options.onRequest) {
      await callHooks(context, context.options.onRequest);
    }
    if (typeof context.request === "string") {
      if (context.options.baseURL) {
        context.request = withBase(context.request, context.options.baseURL);
      }
      if (context.options.query) {
        context.request = withQuery(context.request, context.options.query);
        delete context.options.query;
      }
      if ("query" in context.options) {
        delete context.options.query;
      }
      if ("params" in context.options) {
        delete context.options.params;
      }
    }
    if (context.options.body && isPayloadMethod(context.options.method)) {
      if (isJSONSerializable(context.options.body)) {
        context.options.body = typeof context.options.body === "string" ? context.options.body : JSON.stringify(context.options.body);
        context.options.headers = new Headers(context.options.headers || {});
        if (!context.options.headers.has("content-type")) {
          context.options.headers.set("content-type", "application/json");
        }
        if (!context.options.headers.has("accept")) {
          context.options.headers.set("accept", "application/json");
        }
      } else if (
        // ReadableStream Body
        "pipeTo" in context.options.body && typeof context.options.body.pipeTo === "function" || // Node.js Stream Body
        typeof context.options.body.pipe === "function"
      ) {
        if (!("duplex" in context.options)) {
          context.options.duplex = "half";
        }
      }
    }
    let abortTimeout;
    if (!context.options.signal && context.options.timeout) {
      const controller = new AbortController();
      abortTimeout = setTimeout(() => {
        const error = new Error(
          "[TimeoutError]: The operation was aborted due to timeout"
        );
        error.name = "TimeoutError";
        error.code = 23;
        controller.abort(error);
      }, context.options.timeout);
      context.options.signal = controller.signal;
    }
    try {
      context.response = await fetch(
        context.request,
        context.options
      );
    } catch (error) {
      context.error = error;
      if (context.options.onRequestError) {
        await callHooks(
          context,
          context.options.onRequestError
        );
      }
      return await onError(context);
    } finally {
      if (abortTimeout) {
        clearTimeout(abortTimeout);
      }
    }
    const hasBody = (context.response.body || // https://github.com/unjs/ofetch/issues/324
    // https://github.com/unjs/ofetch/issues/294
    // https://github.com/JakeChampion/fetch/issues/1454
    context.response._bodyInit) && !nullBodyResponses$1.has(context.response.status) && context.options.method !== "HEAD";
    if (hasBody) {
      const responseType = (context.options.parseResponse ? "json" : context.options.responseType) || detectResponseType(context.response.headers.get("content-type") || "");
      switch (responseType) {
        case "json": {
          const data = await context.response.text();
          const parseFunction = context.options.parseResponse || destr;
          context.response._data = parseFunction(data);
          break;
        }
        case "stream": {
          context.response._data = context.response.body || context.response._bodyInit;
          break;
        }
        default: {
          context.response._data = await context.response[responseType]();
        }
      }
    }
    if (context.options.onResponse) {
      await callHooks(
        context,
        context.options.onResponse
      );
    }
    if (!context.options.ignoreResponseError && context.response.status >= 400 && context.response.status < 600) {
      if (context.options.onResponseError) {
        await callHooks(
          context,
          context.options.onResponseError
        );
      }
      return await onError(context);
    }
    return context.response;
  };
  const $fetch = async function $fetch2(request, options) {
    const r = await $fetchRaw(request, options);
    return r._data;
  };
  $fetch.raw = $fetchRaw;
  $fetch.native = (...args) => fetch(...args);
  $fetch.create = (defaultOptions = {}, customGlobalOptions = {}) => createFetch$1({
    ...globalOptions,
    ...customGlobalOptions,
    defaults: {
      ...globalOptions.defaults,
      ...customGlobalOptions.defaults,
      ...defaultOptions
    }
  });
  return $fetch;
}

function createNodeFetch() {
  const useKeepAlive = JSON.parse(process.env.FETCH_KEEP_ALIVE || "false");
  if (!useKeepAlive) {
    return l;
  }
  const agentOptions = { keepAlive: true };
  const httpAgent = new ft.Agent(agentOptions);
  const httpsAgent = new Qa.Agent(agentOptions);
  const nodeFetchOptions = {
    agent(parsedURL) {
      return parsedURL.protocol === "http:" ? httpAgent : httpsAgent;
    }
  };
  return function nodeFetchWithKeepAlive(input, init) {
    return l(input, { ...nodeFetchOptions, ...init });
  };
}
const fetch$1 = globalThis.fetch ? (...args) => globalThis.fetch(...args) : createNodeFetch();
const Headers$1 = globalThis.Headers || s;
const AbortController$1 = globalThis.AbortController || i;
createFetch$1({ fetch: fetch$1, Headers: Headers$1, AbortController: AbortController$1 });

const nullBodyResponses = /* @__PURE__ */ new Set([101, 204, 205, 304]);
function createCall(handle) {
  return function callHandle(context) {
    const req = new IncomingMessage();
    const res = new ServerResponse(req);
    req.url = context.url || "/";
    req.method = context.method || "GET";
    req.headers = {};
    if (context.headers) {
      const headerEntries = typeof context.headers.entries === "function" ? context.headers.entries() : Object.entries(context.headers);
      for (const [name, value] of headerEntries) {
        if (!value) {
          continue;
        }
        req.headers[name.toLowerCase()] = value;
      }
    }
    req.headers.host = req.headers.host || context.host || "localhost";
    req.connection.encrypted = // @ts-ignore
    req.connection.encrypted || context.protocol === "https";
    req.body = context.body || null;
    req.__unenv__ = context.context;
    return handle(req, res).then(() => {
      let body = res._data;
      if (nullBodyResponses.has(res.statusCode) || req.method.toUpperCase() === "HEAD") {
        body = null;
        delete res._headers["content-length"];
      }
      const r = {
        body,
        headers: res._headers,
        status: res.statusCode,
        statusText: res.statusMessage
      };
      req.destroy();
      res.destroy();
      return r;
    });
  };
}

function createFetch(call, _fetch = global.fetch) {
  return async function ufetch(input, init) {
    const url = input.toString();
    if (!url.startsWith("/")) {
      return _fetch(url, init);
    }
    try {
      const r = await call({ url, ...init });
      return new Response(r.body, {
        status: r.status,
        statusText: r.statusText,
        headers: Object.fromEntries(
          Object.entries(r.headers).map(([name, value]) => [
            name,
            Array.isArray(value) ? value.join(",") : String(value) || ""
          ])
        )
      });
    } catch (error) {
      return new Response(error.toString(), {
        status: Number.parseInt(error.statusCode || error.code) || 500,
        statusText: error.statusText
      });
    }
  };
}

function flatHooks(configHooks, hooks = {}, parentName) {
  for (const key in configHooks) {
    const subHook = configHooks[key];
    const name = parentName ? `${parentName}:${key}` : key;
    if (typeof subHook === "object" && subHook !== null) {
      flatHooks(subHook, hooks, name);
    } else if (typeof subHook === "function") {
      hooks[name] = subHook;
    }
  }
  return hooks;
}
const defaultTask = { run: (function_) => function_() };
const _createTask = () => defaultTask;
const createTask = typeof console.createTask !== "undefined" ? console.createTask : _createTask;
function serialTaskCaller(hooks, args) {
  const name = args.shift();
  const task = createTask(name);
  return hooks.reduce(
    (promise, hookFunction) => promise.then(() => task.run(() => hookFunction(...args))),
    Promise.resolve()
  );
}
function parallelTaskCaller(hooks, args) {
  const name = args.shift();
  const task = createTask(name);
  return Promise.all(hooks.map((hook) => task.run(() => hook(...args))));
}
function callEachWith(callbacks, arg0) {
  for (const callback of [...callbacks]) {
    callback(arg0);
  }
}

class Hookable {
  constructor() {
    this._hooks = {};
    this._before = void 0;
    this._after = void 0;
    this._deprecatedMessages = void 0;
    this._deprecatedHooks = {};
    this.hook = this.hook.bind(this);
    this.callHook = this.callHook.bind(this);
    this.callHookWith = this.callHookWith.bind(this);
  }
  hook(name, function_, options = {}) {
    if (!name || typeof function_ !== "function") {
      return () => {
      };
    }
    const originalName = name;
    let dep;
    while (this._deprecatedHooks[name]) {
      dep = this._deprecatedHooks[name];
      name = dep.to;
    }
    if (dep && !options.allowDeprecated) {
      let message = dep.message;
      if (!message) {
        message = `${originalName} hook has been deprecated` + (dep.to ? `, please use ${dep.to}` : "");
      }
      if (!this._deprecatedMessages) {
        this._deprecatedMessages = /* @__PURE__ */ new Set();
      }
      if (!this._deprecatedMessages.has(message)) {
        console.warn(message);
        this._deprecatedMessages.add(message);
      }
    }
    if (!function_.name) {
      try {
        Object.defineProperty(function_, "name", {
          get: () => "_" + name.replace(/\W+/g, "_") + "_hook_cb",
          configurable: true
        });
      } catch {
      }
    }
    this._hooks[name] = this._hooks[name] || [];
    this._hooks[name].push(function_);
    return () => {
      if (function_) {
        this.removeHook(name, function_);
        function_ = void 0;
      }
    };
  }
  hookOnce(name, function_) {
    let _unreg;
    let _function = (...arguments_) => {
      if (typeof _unreg === "function") {
        _unreg();
      }
      _unreg = void 0;
      _function = void 0;
      return function_(...arguments_);
    };
    _unreg = this.hook(name, _function);
    return _unreg;
  }
  removeHook(name, function_) {
    if (this._hooks[name]) {
      const index = this._hooks[name].indexOf(function_);
      if (index !== -1) {
        this._hooks[name].splice(index, 1);
      }
      if (this._hooks[name].length === 0) {
        delete this._hooks[name];
      }
    }
  }
  deprecateHook(name, deprecated) {
    this._deprecatedHooks[name] = typeof deprecated === "string" ? { to: deprecated } : deprecated;
    const _hooks = this._hooks[name] || [];
    delete this._hooks[name];
    for (const hook of _hooks) {
      this.hook(name, hook);
    }
  }
  deprecateHooks(deprecatedHooks) {
    Object.assign(this._deprecatedHooks, deprecatedHooks);
    for (const name in deprecatedHooks) {
      this.deprecateHook(name, deprecatedHooks[name]);
    }
  }
  addHooks(configHooks) {
    const hooks = flatHooks(configHooks);
    const removeFns = Object.keys(hooks).map(
      (key) => this.hook(key, hooks[key])
    );
    return () => {
      for (const unreg of removeFns.splice(0, removeFns.length)) {
        unreg();
      }
    };
  }
  removeHooks(configHooks) {
    const hooks = flatHooks(configHooks);
    for (const key in hooks) {
      this.removeHook(key, hooks[key]);
    }
  }
  removeAllHooks() {
    for (const key in this._hooks) {
      delete this._hooks[key];
    }
  }
  callHook(name, ...arguments_) {
    arguments_.unshift(name);
    return this.callHookWith(serialTaskCaller, name, ...arguments_);
  }
  callHookParallel(name, ...arguments_) {
    arguments_.unshift(name);
    return this.callHookWith(parallelTaskCaller, name, ...arguments_);
  }
  callHookWith(caller, name, ...arguments_) {
    const event = this._before || this._after ? { name, args: arguments_, context: {} } : void 0;
    if (this._before) {
      callEachWith(this._before, event);
    }
    const result = caller(
      name in this._hooks ? [...this._hooks[name]] : [],
      arguments_
    );
    if (result instanceof Promise) {
      return result.finally(() => {
        if (this._after && event) {
          callEachWith(this._after, event);
        }
      });
    }
    if (this._after && event) {
      callEachWith(this._after, event);
    }
    return result;
  }
  beforeEach(function_) {
    this._before = this._before || [];
    this._before.push(function_);
    return () => {
      if (this._before !== void 0) {
        const index = this._before.indexOf(function_);
        if (index !== -1) {
          this._before.splice(index, 1);
        }
      }
    };
  }
  afterEach(function_) {
    this._after = this._after || [];
    this._after.push(function_);
    return () => {
      if (this._after !== void 0) {
        const index = this._after.indexOf(function_);
        if (index !== -1) {
          this._after.splice(index, 1);
        }
      }
    };
  }
}
function createHooks() {
  return new Hookable();
}

function klona(x) {
	if (typeof x !== 'object') return x;

	var k, tmp, str=Object.prototype.toString.call(x);

	if (str === '[object Object]') {
		if (x.constructor !== Object && typeof x.constructor === 'function') {
			tmp = new x.constructor();
			for (k in x) {
				if (x.hasOwnProperty(k) && tmp[k] !== x[k]) {
					tmp[k] = klona(x[k]);
				}
			}
		} else {
			tmp = {}; // null
			for (k in x) {
				if (k === '__proto__') {
					Object.defineProperty(tmp, k, {
						value: klona(x[k]),
						configurable: true,
						enumerable: true,
						writable: true,
					});
				} else {
					tmp[k] = klona(x[k]);
				}
			}
		}
		return tmp;
	}

	if (str === '[object Array]') {
		k = x.length;
		for (tmp=Array(k); k--;) {
			tmp[k] = klona(x[k]);
		}
		return tmp;
	}

	if (str === '[object Set]') {
		tmp = new Set;
		x.forEach(function (val) {
			tmp.add(klona(val));
		});
		return tmp;
	}

	if (str === '[object Map]') {
		tmp = new Map;
		x.forEach(function (val, key) {
			tmp.set(klona(key), klona(val));
		});
		return tmp;
	}

	if (str === '[object Date]') {
		return new Date(+x);
	}

	if (str === '[object RegExp]') {
		tmp = new RegExp(x.source, x.flags);
		tmp.lastIndex = x.lastIndex;
		return tmp;
	}

	if (str === '[object DataView]') {
		return new x.constructor( klona(x.buffer) );
	}

	if (str === '[object ArrayBuffer]') {
		return x.slice(0);
	}

	// ArrayBuffer.isView(x)
	// ~> `new` bcuz `Buffer.slice` => ref
	if (str.slice(-6) === 'Array]') {
		return new x.constructor(x);
	}

	return x;
}

const NUMBER_CHAR_RE = /\d/;
const STR_SPLITTERS = ["-", "_", "/", "."];
function isUppercase(char = "") {
  if (NUMBER_CHAR_RE.test(char)) {
    return void 0;
  }
  return char !== char.toLowerCase();
}
function splitByCase(str, separators) {
  const splitters = STR_SPLITTERS;
  const parts = [];
  if (!str || typeof str !== "string") {
    return parts;
  }
  let buff = "";
  let previousUpper;
  let previousSplitter;
  for (const char of str) {
    const isSplitter = splitters.includes(char);
    if (isSplitter === true) {
      parts.push(buff);
      buff = "";
      previousUpper = void 0;
      continue;
    }
    const isUpper = isUppercase(char);
    if (previousSplitter === false) {
      if (previousUpper === false && isUpper === true) {
        parts.push(buff);
        buff = char;
        previousUpper = isUpper;
        continue;
      }
      if (previousUpper === true && isUpper === false && buff.length > 1) {
        const lastChar = buff.at(-1);
        parts.push(buff.slice(0, Math.max(0, buff.length - 1)));
        buff = lastChar + char;
        previousUpper = isUpper;
        continue;
      }
    }
    buff += char;
    previousUpper = isUpper;
    previousSplitter = isSplitter;
  }
  parts.push(buff);
  return parts;
}
function kebabCase(str, joiner) {
  return str ? (Array.isArray(str) ? str : splitByCase(str)).map((p) => p.toLowerCase()).join(joiner) : "";
}
function snakeCase(str) {
  return kebabCase(str || "", "_");
}

function getEnv(key, opts) {
  const envKey = snakeCase(key).toUpperCase();
  return destr(
    process.env[opts.prefix + envKey] ?? process.env[opts.altPrefix + envKey]
  );
}
function _isObject(input) {
  return typeof input === "object" && !Array.isArray(input);
}
function applyEnv(obj, opts, parentKey = "") {
  for (const key in obj) {
    const subKey = parentKey ? `${parentKey}_${key}` : key;
    const envValue = getEnv(subKey, opts);
    if (_isObject(obj[key])) {
      if (_isObject(envValue)) {
        obj[key] = { ...obj[key], ...envValue };
        applyEnv(obj[key], opts, subKey);
      } else if (envValue === void 0) {
        applyEnv(obj[key], opts, subKey);
      } else {
        obj[key] = envValue ?? obj[key];
      }
    } else {
      obj[key] = envValue ?? obj[key];
    }
    if (opts.envExpansion && typeof obj[key] === "string") {
      obj[key] = _expandFromEnv(obj[key]);
    }
  }
  return obj;
}
const envExpandRx = /{{(.*?)}}/g;
function _expandFromEnv(value) {
  return value.replace(envExpandRx, (match, key) => {
    return process.env[key] || match;
  });
}

const inlineAppConfig = {
  "nuxt": {},
  "icon": {
    "provider": "server",
    "class": "",
    "aliases": {},
    "iconifyApiEndpoint": "https://api.iconify.design",
    "localApiEndpoint": "/api/_nuxt_icon",
    "fallbackToApi": true,
    "cssSelectorPrefix": "i-",
    "cssWherePseudo": true,
    "mode": "css",
    "attrs": {
      "aria-hidden": true
    },
    "collections": [
      "academicons",
      "akar-icons",
      "ant-design",
      "arcticons",
      "basil",
      "bi",
      "bitcoin-icons",
      "bpmn",
      "brandico",
      "bx",
      "bxl",
      "bxs",
      "bytesize",
      "carbon",
      "catppuccin",
      "cbi",
      "charm",
      "ci",
      "cib",
      "cif",
      "cil",
      "circle-flags",
      "circum",
      "clarity",
      "codicon",
      "covid",
      "cryptocurrency",
      "cryptocurrency-color",
      "dashicons",
      "devicon",
      "devicon-plain",
      "ei",
      "el",
      "emojione",
      "emojione-monotone",
      "emojione-v1",
      "entypo",
      "entypo-social",
      "eos-icons",
      "ep",
      "et",
      "eva",
      "f7",
      "fa",
      "fa-brands",
      "fa-regular",
      "fa-solid",
      "fa6-brands",
      "fa6-regular",
      "fa6-solid",
      "fad",
      "fe",
      "feather",
      "file-icons",
      "flag",
      "flagpack",
      "flat-color-icons",
      "flat-ui",
      "flowbite",
      "fluent",
      "fluent-emoji",
      "fluent-emoji-flat",
      "fluent-emoji-high-contrast",
      "fluent-mdl2",
      "fontelico",
      "fontisto",
      "formkit",
      "foundation",
      "fxemoji",
      "gala",
      "game-icons",
      "geo",
      "gg",
      "gis",
      "gravity-ui",
      "gridicons",
      "grommet-icons",
      "guidance",
      "healthicons",
      "heroicons",
      "heroicons-outline",
      "heroicons-solid",
      "hugeicons",
      "humbleicons",
      "ic",
      "icomoon-free",
      "icon-park",
      "icon-park-outline",
      "icon-park-solid",
      "icon-park-twotone",
      "iconamoon",
      "iconoir",
      "icons8",
      "il",
      "ion",
      "iwwa",
      "jam",
      "la",
      "lets-icons",
      "line-md",
      "logos",
      "ls",
      "lucide",
      "lucide-lab",
      "mage",
      "majesticons",
      "maki",
      "map",
      "marketeq",
      "material-symbols",
      "material-symbols-light",
      "mdi",
      "mdi-light",
      "medical-icon",
      "memory",
      "meteocons",
      "mi",
      "mingcute",
      "mono-icons",
      "mynaui",
      "nimbus",
      "nonicons",
      "noto",
      "noto-v1",
      "octicon",
      "oi",
      "ooui",
      "openmoji",
      "oui",
      "pajamas",
      "pepicons",
      "pepicons-pencil",
      "pepicons-pop",
      "pepicons-print",
      "ph",
      "pixelarticons",
      "prime",
      "ps",
      "quill",
      "radix-icons",
      "raphael",
      "ri",
      "rivet-icons",
      "si-glyph",
      "simple-icons",
      "simple-line-icons",
      "skill-icons",
      "solar",
      "streamline",
      "streamline-emojis",
      "subway",
      "svg-spinners",
      "system-uicons",
      "tabler",
      "tdesign",
      "teenyicons",
      "token",
      "token-branded",
      "topcoat",
      "twemoji",
      "typcn",
      "uil",
      "uim",
      "uis",
      "uit",
      "uiw",
      "unjs",
      "vaadin",
      "vs",
      "vscode-icons",
      "websymbol",
      "weui",
      "whh",
      "wi",
      "wpf",
      "zmdi",
      "zondicons"
    ],
    "fetchTimeout": 1500
  }
};



const appConfig = defuFn(inlineAppConfig);

const _inlineRuntimeConfig = {
  "app": {
    "baseURL": "/",
    "buildId": "6cb77d02-3aef-41f2-bd16-9a08366e70b6",
    "buildAssetsDir": "/_nuxt/",
    "cdnURL": ""
  },
  "nitro": {
    "envPrefix": "NUXT_",
    "routeRules": {
      "/__nuxt_error": {
        "cache": false
      },
      "/console/**": {
        "ssr": false
      },
      "/sitemap.xml": {
        "redirect": {
          "to": "/sitemap_index.xml",
          "statusCode": 307
        }
      },
      "/sitemap_index.xml": {},
      "/__sitemap__/zh-CN.xml": {},
      "/__sitemap__/zh-TW.xml": {},
      "/__sitemap__/en-US.xml": {},
      "/_nuxt/builds/meta/**": {
        "headers": {
          "cache-control": "public, max-age=31536000, immutable"
        }
      },
      "/_nuxt/builds/**": {
        "headers": {
          "cache-control": "public, max-age=1, immutable"
        }
      },
      "/_nuxt/**": {
        "headers": {
          "cache-control": "public, max-age=31536000, immutable"
        }
      }
    }
  },
  "public": {
    "i18n": {
      "baseUrl": "",
      "defaultLocale": "zh",
      "defaultDirection": "ltr",
      "strategy": "prefix_except_default",
      "lazy": false,
      "rootRedirect": "",
      "routesNameSeparator": "___",
      "defaultLocaleRouteNameSuffix": "default",
      "skipSettingLocaleOnNavigate": false,
      "differentDomains": false,
      "trailingSlash": false,
      "locales": [
        {
          "code": "zh",
          "iso": "zh-CN"
        },
        {
          "code": "zh-TW",
          "iso": "zh-TW"
        },
        {
          "code": "en",
          "iso": "en-US"
        }
      ],
      "detectBrowserLanguage": {
        "alwaysRedirect": false,
        "cookieCrossOrigin": false,
        "cookieDomain": "",
        "cookieKey": "i18n_lang",
        "cookieSecure": false,
        "fallbackLocale": "",
        "redirectOn": "root",
        "useCookie": true
      },
      "experimental": {
        "localeDetector": "",
        "switchLocalePathLinkSSR": false,
        "autoImportTranslationFunctions": false,
        "typedPages": true,
        "typedOptionsAndMessages": false,
        "generatedLocaleFilePathFormat": "absolute",
        "alternateLinkCanonicalQueries": false
      },
      "multiDomainLocales": false
    },
    "device": {
      "defaultUserAgent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_13_2) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/64.0.3282.39 Safari/537.36",
      "enabled": true,
      "refreshOnResize": false
    }
  },
  "icon": {
    "serverKnownCssClasses": []
  },
  "sitemap": {
    "isI18nMapped": true,
    "sitemapName": "sitemap.xml",
    "isMultiSitemap": true,
    "excludeAppSources": [],
    "cacheMaxAgeSeconds": 600,
    "autoLastmod": true,
    "defaultSitemapsChunkSize": 1000,
    "minify": false,
    "sortEntries": true,
    "debug": false,
    "discoverImages": true,
    "discoverVideos": true,
    "sitemapsPathPrefix": "/__sitemap__/",
    "isNuxtContentDocumentDriven": false,
    "xsl": false,
    "xslTips": true,
    "xslColumns": [
      {
        "label": "URL",
        "width": "50%"
      },
      {
        "label": "Images",
        "width": "25%",
        "select": "count(image:image)"
      },
      {
        "label": "Last Updated",
        "width": "25%",
        "select": "concat(substring(sitemap:lastmod,0,11),concat(' ', substring(sitemap:lastmod,12,5)),concat(' ', substring(sitemap:lastmod,20,6)))"
      }
    ],
    "credits": true,
    "version": "7.4.7",
    "sitemaps": {
      "index": {
        "sitemapName": "index",
        "_route": "sitemap_index.xml",
        "sitemaps": [],
        "include": [],
        "exclude": []
      },
      "zh-CN": {
        "include": [
          "/**",
          "/zh-TW/**",
          "/en/**"
        ],
        "exclude": [
          "/console/**",
          "/zh-TW/console/**",
          "/en/console/**",
          "/_**",
          "/_nuxt/**"
        ],
        "includeAppSources": true,
        "sitemapName": "zh-CN",
        "_route": "/__sitemap__/zh-CN.xml"
      },
      "zh-TW": {
        "include": [
          "/**",
          "/zh-TW/**",
          "/en/**"
        ],
        "exclude": [
          "/console/**",
          "/zh-TW/console/**",
          "/en/console/**",
          "/_**",
          "/_nuxt/**"
        ],
        "includeAppSources": true,
        "sitemapName": "zh-TW",
        "_route": "/__sitemap__/zh-TW.xml"
      },
      "en-US": {
        "include": [
          "/**",
          "/zh-TW/**",
          "/en/**"
        ],
        "exclude": [
          "/console/**",
          "/zh-TW/console/**",
          "/en/console/**",
          "/_**",
          "/_nuxt/**"
        ],
        "includeAppSources": true,
        "sitemapName": "en-US",
        "_route": "/__sitemap__/en-US.xml"
      }
    },
    "autoI18n": {
      "differentDomains": false,
      "defaultLocale": "zh",
      "locales": [
        {
          "code": "zh",
          "iso": "zh-CN",
          "language": "zh-CN",
          "_hreflang": "zh-CN",
          "_sitemap": "zh-CN"
        },
        {
          "code": "zh-TW",
          "iso": "zh-TW",
          "language": "zh-TW",
          "_hreflang": "zh-TW",
          "_sitemap": "zh-TW"
        },
        {
          "code": "en",
          "iso": "en-US",
          "language": "en-US",
          "_hreflang": "en-US",
          "_sitemap": "en-US"
        }
      ],
      "strategy": "prefix_except_default",
      "pages": {}
    }
  },
  "nuxt-site-config": {
    "stack": [
      {
        "_context": "system",
        "_priority": -15,
        "name": "mynuxt",
        "env": "production"
      },
      {
        "_context": "package.json",
        "_priority": -10,
        "name": "nuxt-app"
      },
      {
        "_priority": -3,
        "_context": "nuxt-site-config:config",
        "url": "https://www.runxinyun.com",
        "name": "润信云"
      },
      {
        "_context": "@nuxtjs/i18n",
        "defaultLocale": "zh-CN"
      }
    ],
    "version": "3.2.11",
    "debug": false,
    "multiTenancy": []
  }
};
const envOptions = {
  prefix: "NITRO_",
  altPrefix: _inlineRuntimeConfig.nitro.envPrefix ?? process.env.NITRO_ENV_PREFIX ?? "_",
  envExpansion: _inlineRuntimeConfig.nitro.envExpansion ?? process.env.NITRO_ENV_EXPANSION ?? false
};
const _sharedRuntimeConfig = _deepFreeze(
  applyEnv(klona(_inlineRuntimeConfig), envOptions)
);
function useRuntimeConfig(event) {
  if (!event) {
    return _sharedRuntimeConfig;
  }
  if (event.context.nitro.runtimeConfig) {
    return event.context.nitro.runtimeConfig;
  }
  const runtimeConfig = klona(_inlineRuntimeConfig);
  applyEnv(runtimeConfig, envOptions);
  event.context.nitro.runtimeConfig = runtimeConfig;
  return runtimeConfig;
}
const _sharedAppConfig = _deepFreeze(klona(appConfig));
function useAppConfig(event) {
  {
    return _sharedAppConfig;
  }
}
function _deepFreeze(object) {
  const propNames = Object.getOwnPropertyNames(object);
  for (const name of propNames) {
    const value = object[name];
    if (value && typeof value === "object") {
      _deepFreeze(value);
    }
  }
  return Object.freeze(object);
}
new Proxy(/* @__PURE__ */ Object.create(null), {
  get: (_, prop) => {
    console.warn(
      "Please use `useRuntimeConfig()` instead of accessing config directly."
    );
    const runtimeConfig = useRuntimeConfig();
    if (prop in runtimeConfig) {
      return runtimeConfig[prop];
    }
    return void 0;
  }
});

function wrapToPromise(value) {
  if (!value || typeof value.then !== "function") {
    return Promise.resolve(value);
  }
  return value;
}
function asyncCall(function_, ...arguments_) {
  try {
    return wrapToPromise(function_(...arguments_));
  } catch (error) {
    return Promise.reject(error);
  }
}
function isPrimitive$1(value) {
  const type = typeof value;
  return value === null || type !== "object" && type !== "function";
}
function isPureObject(value) {
  const proto = Object.getPrototypeOf(value);
  return !proto || proto.isPrototypeOf(Object);
}
function stringify(value) {
  if (isPrimitive$1(value)) {
    return String(value);
  }
  if (isPureObject(value) || Array.isArray(value)) {
    return JSON.stringify(value);
  }
  if (typeof value.toJSON === "function") {
    return stringify(value.toJSON());
  }
  throw new Error("[unstorage] Cannot stringify value!");
}
function checkBufferSupport() {
  if (typeof Buffer === "undefined") {
    throw new TypeError("[unstorage] Buffer is not supported!");
  }
}
const BASE64_PREFIX = "base64:";
function serializeRaw(value) {
  if (typeof value === "string") {
    return value;
  }
  checkBufferSupport();
  const base64 = Buffer.from(value).toString("base64");
  return BASE64_PREFIX + base64;
}
function deserializeRaw(value) {
  if (typeof value !== "string") {
    return value;
  }
  if (!value.startsWith(BASE64_PREFIX)) {
    return value;
  }
  checkBufferSupport();
  return Buffer.from(value.slice(BASE64_PREFIX.length), "base64");
}

const storageKeyProperties = [
  "hasItem",
  "getItem",
  "getItemRaw",
  "setItem",
  "setItemRaw",
  "removeItem",
  "getMeta",
  "setMeta",
  "removeMeta",
  "getKeys",
  "clear",
  "mount",
  "unmount"
];
function prefixStorage(storage, base) {
  base = normalizeBaseKey(base);
  if (!base) {
    return storage;
  }
  const nsStorage = { ...storage };
  for (const property of storageKeyProperties) {
    nsStorage[property] = (key = "", ...args) => (
      // @ts-ignore
      storage[property](base + key, ...args)
    );
  }
  nsStorage.getKeys = (key = "", ...arguments_) => storage.getKeys(base + key, ...arguments_).then((keys) => keys.map((key2) => key2.slice(base.length)));
  return nsStorage;
}
function normalizeKey$1(key) {
  if (!key) {
    return "";
  }
  return key.split("?")[0].replace(/[/\\]/g, ":").replace(/:+/g, ":").replace(/^:|:$/g, "");
}
function joinKeys(...keys) {
  return normalizeKey$1(keys.join(":"));
}
function normalizeBaseKey(base) {
  base = normalizeKey$1(base);
  return base ? base + ":" : "";
}

function defineDriver$1(factory) {
  return factory;
}

const DRIVER_NAME$1 = "memory";
const memory = defineDriver$1(() => {
  const data = /* @__PURE__ */ new Map();
  return {
    name: DRIVER_NAME$1,
    getInstance: () => data,
    hasItem(key) {
      return data.has(key);
    },
    getItem(key) {
      return data.get(key) ?? null;
    },
    getItemRaw(key) {
      return data.get(key) ?? null;
    },
    setItem(key, value) {
      data.set(key, value);
    },
    setItemRaw(key, value) {
      data.set(key, value);
    },
    removeItem(key) {
      data.delete(key);
    },
    getKeys() {
      return [...data.keys()];
    },
    clear() {
      data.clear();
    },
    dispose() {
      data.clear();
    }
  };
});

function createStorage(options = {}) {
  const context = {
    mounts: { "": options.driver || memory() },
    mountpoints: [""],
    watching: false,
    watchListeners: [],
    unwatch: {}
  };
  const getMount = (key) => {
    for (const base of context.mountpoints) {
      if (key.startsWith(base)) {
        return {
          base,
          relativeKey: key.slice(base.length),
          driver: context.mounts[base]
        };
      }
    }
    return {
      base: "",
      relativeKey: key,
      driver: context.mounts[""]
    };
  };
  const getMounts = (base, includeParent) => {
    return context.mountpoints.filter(
      (mountpoint) => mountpoint.startsWith(base) || includeParent && base.startsWith(mountpoint)
    ).map((mountpoint) => ({
      relativeBase: base.length > mountpoint.length ? base.slice(mountpoint.length) : void 0,
      mountpoint,
      driver: context.mounts[mountpoint]
    }));
  };
  const onChange = (event, key) => {
    if (!context.watching) {
      return;
    }
    key = normalizeKey$1(key);
    for (const listener of context.watchListeners) {
      listener(event, key);
    }
  };
  const startWatch = async () => {
    if (context.watching) {
      return;
    }
    context.watching = true;
    for (const mountpoint in context.mounts) {
      context.unwatch[mountpoint] = await watch(
        context.mounts[mountpoint],
        onChange,
        mountpoint
      );
    }
  };
  const stopWatch = async () => {
    if (!context.watching) {
      return;
    }
    for (const mountpoint in context.unwatch) {
      await context.unwatch[mountpoint]();
    }
    context.unwatch = {};
    context.watching = false;
  };
  const runBatch = (items, commonOptions, cb) => {
    const batches = /* @__PURE__ */ new Map();
    const getBatch = (mount) => {
      let batch = batches.get(mount.base);
      if (!batch) {
        batch = {
          driver: mount.driver,
          base: mount.base,
          items: []
        };
        batches.set(mount.base, batch);
      }
      return batch;
    };
    for (const item of items) {
      const isStringItem = typeof item === "string";
      const key = normalizeKey$1(isStringItem ? item : item.key);
      const value = isStringItem ? void 0 : item.value;
      const options2 = isStringItem || !item.options ? commonOptions : { ...commonOptions, ...item.options };
      const mount = getMount(key);
      getBatch(mount).items.push({
        key,
        value,
        relativeKey: mount.relativeKey,
        options: options2
      });
    }
    return Promise.all([...batches.values()].map((batch) => cb(batch))).then(
      (r) => r.flat()
    );
  };
  const storage = {
    // Item
    hasItem(key, opts = {}) {
      key = normalizeKey$1(key);
      const { relativeKey, driver } = getMount(key);
      return asyncCall(driver.hasItem, relativeKey, opts);
    },
    getItem(key, opts = {}) {
      key = normalizeKey$1(key);
      const { relativeKey, driver } = getMount(key);
      return asyncCall(driver.getItem, relativeKey, opts).then(
        (value) => destr(value)
      );
    },
    getItems(items, commonOptions) {
      return runBatch(items, commonOptions, (batch) => {
        if (batch.driver.getItems) {
          return asyncCall(
            batch.driver.getItems,
            batch.items.map((item) => ({
              key: item.relativeKey,
              options: item.options
            })),
            commonOptions
          ).then(
            (r) => r.map((item) => ({
              key: joinKeys(batch.base, item.key),
              value: destr(item.value)
            }))
          );
        }
        return Promise.all(
          batch.items.map((item) => {
            return asyncCall(
              batch.driver.getItem,
              item.relativeKey,
              item.options
            ).then((value) => ({
              key: item.key,
              value: destr(value)
            }));
          })
        );
      });
    },
    getItemRaw(key, opts = {}) {
      key = normalizeKey$1(key);
      const { relativeKey, driver } = getMount(key);
      if (driver.getItemRaw) {
        return asyncCall(driver.getItemRaw, relativeKey, opts);
      }
      return asyncCall(driver.getItem, relativeKey, opts).then(
        (value) => deserializeRaw(value)
      );
    },
    async setItem(key, value, opts = {}) {
      if (value === void 0) {
        return storage.removeItem(key);
      }
      key = normalizeKey$1(key);
      const { relativeKey, driver } = getMount(key);
      if (!driver.setItem) {
        return;
      }
      await asyncCall(driver.setItem, relativeKey, stringify(value), opts);
      if (!driver.watch) {
        onChange("update", key);
      }
    },
    async setItems(items, commonOptions) {
      await runBatch(items, commonOptions, async (batch) => {
        if (batch.driver.setItems) {
          return asyncCall(
            batch.driver.setItems,
            batch.items.map((item) => ({
              key: item.relativeKey,
              value: stringify(item.value),
              options: item.options
            })),
            commonOptions
          );
        }
        if (!batch.driver.setItem) {
          return;
        }
        await Promise.all(
          batch.items.map((item) => {
            return asyncCall(
              batch.driver.setItem,
              item.relativeKey,
              stringify(item.value),
              item.options
            );
          })
        );
      });
    },
    async setItemRaw(key, value, opts = {}) {
      if (value === void 0) {
        return storage.removeItem(key, opts);
      }
      key = normalizeKey$1(key);
      const { relativeKey, driver } = getMount(key);
      if (driver.setItemRaw) {
        await asyncCall(driver.setItemRaw, relativeKey, value, opts);
      } else if (driver.setItem) {
        await asyncCall(driver.setItem, relativeKey, serializeRaw(value), opts);
      } else {
        return;
      }
      if (!driver.watch) {
        onChange("update", key);
      }
    },
    async removeItem(key, opts = {}) {
      if (typeof opts === "boolean") {
        opts = { removeMeta: opts };
      }
      key = normalizeKey$1(key);
      const { relativeKey, driver } = getMount(key);
      if (!driver.removeItem) {
        return;
      }
      await asyncCall(driver.removeItem, relativeKey, opts);
      if (opts.removeMeta || opts.removeMata) {
        await asyncCall(driver.removeItem, relativeKey + "$", opts);
      }
      if (!driver.watch) {
        onChange("remove", key);
      }
    },
    // Meta
    async getMeta(key, opts = {}) {
      if (typeof opts === "boolean") {
        opts = { nativeOnly: opts };
      }
      key = normalizeKey$1(key);
      const { relativeKey, driver } = getMount(key);
      const meta = /* @__PURE__ */ Object.create(null);
      if (driver.getMeta) {
        Object.assign(meta, await asyncCall(driver.getMeta, relativeKey, opts));
      }
      if (!opts.nativeOnly) {
        const value = await asyncCall(
          driver.getItem,
          relativeKey + "$",
          opts
        ).then((value_) => destr(value_));
        if (value && typeof value === "object") {
          if (typeof value.atime === "string") {
            value.atime = new Date(value.atime);
          }
          if (typeof value.mtime === "string") {
            value.mtime = new Date(value.mtime);
          }
          Object.assign(meta, value);
        }
      }
      return meta;
    },
    setMeta(key, value, opts = {}) {
      return this.setItem(key + "$", value, opts);
    },
    removeMeta(key, opts = {}) {
      return this.removeItem(key + "$", opts);
    },
    // Keys
    async getKeys(base, opts = {}) {
      base = normalizeBaseKey(base);
      const mounts = getMounts(base, true);
      let maskedMounts = [];
      const allKeys = [];
      for (const mount of mounts) {
        const rawKeys = await asyncCall(
          mount.driver.getKeys,
          mount.relativeBase,
          opts
        );
        for (const key of rawKeys) {
          const fullKey = mount.mountpoint + normalizeKey$1(key);
          if (!maskedMounts.some((p) => fullKey.startsWith(p))) {
            allKeys.push(fullKey);
          }
        }
        maskedMounts = [
          mount.mountpoint,
          ...maskedMounts.filter((p) => !p.startsWith(mount.mountpoint))
        ];
      }
      return base ? allKeys.filter(
        (key) => key.startsWith(base) && key[key.length - 1] !== "$"
      ) : allKeys.filter((key) => key[key.length - 1] !== "$");
    },
    // Utils
    async clear(base, opts = {}) {
      base = normalizeBaseKey(base);
      await Promise.all(
        getMounts(base, false).map(async (m) => {
          if (m.driver.clear) {
            return asyncCall(m.driver.clear, m.relativeBase, opts);
          }
          if (m.driver.removeItem) {
            const keys = await m.driver.getKeys(m.relativeBase || "", opts);
            return Promise.all(
              keys.map((key) => m.driver.removeItem(key, opts))
            );
          }
        })
      );
    },
    async dispose() {
      await Promise.all(
        Object.values(context.mounts).map((driver) => dispose(driver))
      );
    },
    async watch(callback) {
      await startWatch();
      context.watchListeners.push(callback);
      return async () => {
        context.watchListeners = context.watchListeners.filter(
          (listener) => listener !== callback
        );
        if (context.watchListeners.length === 0) {
          await stopWatch();
        }
      };
    },
    async unwatch() {
      context.watchListeners = [];
      await stopWatch();
    },
    // Mount
    mount(base, driver) {
      base = normalizeBaseKey(base);
      if (base && context.mounts[base]) {
        throw new Error(`already mounted at ${base}`);
      }
      if (base) {
        context.mountpoints.push(base);
        context.mountpoints.sort((a, b) => b.length - a.length);
      }
      context.mounts[base] = driver;
      if (context.watching) {
        Promise.resolve(watch(driver, onChange, base)).then((unwatcher) => {
          context.unwatch[base] = unwatcher;
        }).catch(console.error);
      }
      return storage;
    },
    async unmount(base, _dispose = true) {
      base = normalizeBaseKey(base);
      if (!base || !context.mounts[base]) {
        return;
      }
      if (context.watching && base in context.unwatch) {
        context.unwatch[base]();
        delete context.unwatch[base];
      }
      if (_dispose) {
        await dispose(context.mounts[base]);
      }
      context.mountpoints = context.mountpoints.filter((key) => key !== base);
      delete context.mounts[base];
    },
    getMount(key = "") {
      key = normalizeKey$1(key) + ":";
      const m = getMount(key);
      return {
        driver: m.driver,
        base: m.base
      };
    },
    getMounts(base = "", opts = {}) {
      base = normalizeKey$1(base);
      const mounts = getMounts(base, opts.parents);
      return mounts.map((m) => ({
        driver: m.driver,
        base: m.mountpoint
      }));
    },
    // Aliases
    keys: (base, opts = {}) => storage.getKeys(base, opts),
    get: (key, opts = {}) => storage.getItem(key, opts),
    set: (key, value, opts = {}) => storage.setItem(key, value, opts),
    has: (key, opts = {}) => storage.hasItem(key, opts),
    del: (key, opts = {}) => storage.removeItem(key, opts),
    remove: (key, opts = {}) => storage.removeItem(key, opts)
  };
  return storage;
}
function watch(driver, onChange, base) {
  return driver.watch ? driver.watch((event, key) => onChange(event, base + key)) : () => {
  };
}
async function dispose(driver) {
  if (typeof driver.dispose === "function") {
    await asyncCall(driver.dispose);
  }
}

const _assets = {

};

const normalizeKey = function normalizeKey(key) {
  if (!key) {
    return "";
  }
  return key.split("?")[0].replace(/[/\\]/g, ":").replace(/:+/g, ":").replace(/^:|:$/g, "");
};

const assets$1 = {
  getKeys() {
    return Promise.resolve(Object.keys(_assets))
  },
  hasItem (id) {
    id = normalizeKey(id);
    return Promise.resolve(id in _assets)
  },
  getItem (id) {
    id = normalizeKey(id);
    return Promise.resolve(_assets[id] ? _assets[id].import() : null)
  },
  getMeta (id) {
    id = normalizeKey(id);
    return Promise.resolve(_assets[id] ? _assets[id].meta : {})
  }
};

function defineDriver(factory) {
  return factory;
}
function createError$1(driver, message, opts) {
  const err = new Error(`[unstorage] [${driver}] ${message}`, opts);
  return err;
}
function createRequiredError(driver, name) {
  if (Array.isArray(name)) {
    return createError$1(
      driver,
      `Missing some of the required options ${name.map((n) => "`" + n + "`").join(", ")}`
    );
  }
  return createError$1(driver, `Missing required option \`${name}\`.`);
}

function ignoreNotfound(err) {
  return err.code === "ENOENT" || err.code === "EISDIR" ? null : err;
}
function ignoreExists(err) {
  return err.code === "EEXIST" ? null : err;
}
async function writeFile(path, data, encoding) {
  await ensuredir(dirname$1(path));
  return promises.writeFile(path, data, encoding);
}
function readFile(path, encoding) {
  return promises.readFile(path, encoding).catch(ignoreNotfound);
}
function unlink(path) {
  return promises.unlink(path).catch(ignoreNotfound);
}
function readdir(dir) {
  return promises.readdir(dir, { withFileTypes: true }).catch(ignoreNotfound).then((r) => r || []);
}
async function ensuredir(dir) {
  if (existsSync(dir)) {
    return;
  }
  await ensuredir(dirname$1(dir)).catch(ignoreExists);
  await promises.mkdir(dir).catch(ignoreExists);
}
async function readdirRecursive(dir, ignore) {
  if (ignore && ignore(dir)) {
    return [];
  }
  const entries = await readdir(dir);
  const files = [];
  await Promise.all(
    entries.map(async (entry) => {
      const entryPath = resolve$2(dir, entry.name);
      if (entry.isDirectory()) {
        const dirFiles = await readdirRecursive(entryPath, ignore);
        files.push(...dirFiles.map((f) => entry.name + "/" + f));
      } else {
        if (!(ignore && ignore(entry.name))) {
          files.push(entry.name);
        }
      }
    })
  );
  return files;
}
async function rmRecursive(dir) {
  const entries = await readdir(dir);
  await Promise.all(
    entries.map((entry) => {
      const entryPath = resolve$2(dir, entry.name);
      if (entry.isDirectory()) {
        return rmRecursive(entryPath).then(() => promises.rmdir(entryPath));
      } else {
        return promises.unlink(entryPath);
      }
    })
  );
}

const PATH_TRAVERSE_RE = /\.\.:|\.\.$/;
const DRIVER_NAME = "fs-lite";
const unstorage_47drivers_47fs_45lite = defineDriver((opts = {}) => {
  if (!opts.base) {
    throw createRequiredError(DRIVER_NAME, "base");
  }
  opts.base = resolve$2(opts.base);
  const r = (key) => {
    if (PATH_TRAVERSE_RE.test(key)) {
      throw createError$1(
        DRIVER_NAME,
        `Invalid key: ${JSON.stringify(key)}. It should not contain .. segments`
      );
    }
    const resolved = join(opts.base, key.replace(/:/g, "/"));
    return resolved;
  };
  return {
    name: DRIVER_NAME,
    options: opts,
    hasItem(key) {
      return existsSync(r(key));
    },
    getItem(key) {
      return readFile(r(key), "utf8");
    },
    getItemRaw(key) {
      return readFile(r(key));
    },
    async getMeta(key) {
      const { atime, mtime, size, birthtime, ctime } = await promises.stat(r(key)).catch(() => ({}));
      return { atime, mtime, size, birthtime, ctime };
    },
    setItem(key, value) {
      if (opts.readOnly) {
        return;
      }
      return writeFile(r(key), value, "utf8");
    },
    setItemRaw(key, value) {
      if (opts.readOnly) {
        return;
      }
      return writeFile(r(key), value);
    },
    removeItem(key) {
      if (opts.readOnly) {
        return;
      }
      return unlink(r(key));
    },
    getKeys() {
      return readdirRecursive(r("."), opts.ignore);
    },
    async clear() {
      if (opts.readOnly || opts.noClear) {
        return;
      }
      await rmRecursive(r("."));
    }
  };
});

const storage = createStorage({});

storage.mount('/assets', assets$1);

storage.mount('data', unstorage_47drivers_47fs_45lite({"driver":"fsLite","base":"D:\\mydev\\template\\template\\template\\template\\mynuxt\\.data\\kv"}));

function useStorage(base = "") {
  return base ? prefixStorage(storage, base) : storage;
}

const defaultCacheOptions = {
  name: "_",
  base: "/cache",
  swr: true,
  maxAge: 1
};
function defineCachedFunction(fn, opts = {}) {
  opts = { ...defaultCacheOptions, ...opts };
  const pending = {};
  const group = opts.group || "nitro/functions";
  const name = opts.name || fn.name || "_";
  const integrity = opts.integrity || hash([fn, opts]);
  const validate = opts.validate || ((entry) => entry.value !== void 0);
  async function get(key, resolver, shouldInvalidateCache, event) {
    const cacheKey = [opts.base, group, name, key + ".json"].filter(Boolean).join(":").replace(/:\/$/, ":index");
    let entry = await useStorage().getItem(cacheKey) || {};
    if (typeof entry !== "object") {
      entry = {};
      const error = new Error("Malformed data read from cache.");
      console.error("[nitro] [cache]", error);
      useNitroApp().captureError(error, { event, tags: ["cache"] });
    }
    const ttl = (opts.maxAge ?? opts.maxAge ?? 0) * 1e3;
    if (ttl) {
      entry.expires = Date.now() + ttl;
    }
    const expired = shouldInvalidateCache || entry.integrity !== integrity || ttl && Date.now() - (entry.mtime || 0) > ttl || validate(entry) === false;
    const _resolve = async () => {
      const isPending = pending[key];
      if (!isPending) {
        if (entry.value !== void 0 && (opts.staleMaxAge || 0) >= 0 && opts.swr === false) {
          entry.value = void 0;
          entry.integrity = void 0;
          entry.mtime = void 0;
          entry.expires = void 0;
        }
        pending[key] = Promise.resolve(resolver());
      }
      try {
        entry.value = await pending[key];
      } catch (error) {
        if (!isPending) {
          delete pending[key];
        }
        throw error;
      }
      if (!isPending) {
        entry.mtime = Date.now();
        entry.integrity = integrity;
        delete pending[key];
        if (validate(entry) !== false) {
          const promise = useStorage().setItem(cacheKey, entry).catch((error) => {
            console.error(`[nitro] [cache] Cache write error.`, error);
            useNitroApp().captureError(error, { event, tags: ["cache"] });
          });
          if (event && event.waitUntil) {
            event.waitUntil(promise);
          }
        }
      }
    };
    const _resolvePromise = expired ? _resolve() : Promise.resolve();
    if (entry.value === void 0) {
      await _resolvePromise;
    } else if (expired && event && event.waitUntil) {
      event.waitUntil(_resolvePromise);
    }
    if (opts.swr && validate(entry) !== false) {
      _resolvePromise.catch((error) => {
        console.error(`[nitro] [cache] SWR handler error.`, error);
        useNitroApp().captureError(error, { event, tags: ["cache"] });
      });
      return entry;
    }
    return _resolvePromise.then(() => entry);
  }
  return async (...args) => {
    const shouldBypassCache = await opts.shouldBypassCache?.(...args);
    if (shouldBypassCache) {
      return fn(...args);
    }
    const key = await (opts.getKey || getKey)(...args);
    const shouldInvalidateCache = await opts.shouldInvalidateCache?.(...args);
    const entry = await get(
      key,
      () => fn(...args),
      shouldInvalidateCache,
      args[0] && isEvent(args[0]) ? args[0] : void 0
    );
    let value = entry.value;
    if (opts.transform) {
      value = await opts.transform(entry, ...args) || value;
    }
    return value;
  };
}
const cachedFunction = defineCachedFunction;
function getKey(...args) {
  return args.length > 0 ? hash(args, {}) : "";
}
function escapeKey(key) {
  return String(key).replace(/\W/g, "");
}
function defineCachedEventHandler(handler, opts = defaultCacheOptions) {
  const variableHeaderNames = (opts.varies || []).filter(Boolean).map((h) => h.toLowerCase()).sort();
  const _opts = {
    ...opts,
    getKey: async (event) => {
      const customKey = await opts.getKey?.(event);
      if (customKey) {
        return escapeKey(customKey);
      }
      const _path = event.node.req.originalUrl || event.node.req.url || event.path;
      const _pathname = escapeKey(decodeURI(parseURL(_path).pathname)).slice(0, 16) || "index";
      const _hashedPath = `${_pathname}.${hash(_path)}`;
      const _headers = variableHeaderNames.map((header) => [header, event.node.req.headers[header]]).map(([name, value]) => `${escapeKey(name)}.${hash(value)}`);
      return [_hashedPath, ..._headers].join(":");
    },
    validate: (entry) => {
      if (!entry.value) {
        return false;
      }
      if (entry.value.code >= 400) {
        return false;
      }
      if (entry.value.body === void 0) {
        return false;
      }
      if (entry.value.headers.etag === "undefined" || entry.value.headers["last-modified"] === "undefined") {
        return false;
      }
      return true;
    },
    group: opts.group || "nitro/handlers",
    integrity: opts.integrity || hash([handler, opts])
  };
  const _cachedHandler = cachedFunction(
    async (incomingEvent) => {
      const variableHeaders = {};
      for (const header of variableHeaderNames) {
        variableHeaders[header] = incomingEvent.node.req.headers[header];
      }
      const reqProxy = cloneWithProxy(incomingEvent.node.req, {
        headers: variableHeaders
      });
      const resHeaders = {};
      let _resSendBody;
      const resProxy = cloneWithProxy(incomingEvent.node.res, {
        statusCode: 200,
        writableEnded: false,
        writableFinished: false,
        headersSent: false,
        closed: false,
        getHeader(name) {
          return resHeaders[name];
        },
        setHeader(name, value) {
          resHeaders[name] = value;
          return this;
        },
        getHeaderNames() {
          return Object.keys(resHeaders);
        },
        hasHeader(name) {
          return name in resHeaders;
        },
        removeHeader(name) {
          delete resHeaders[name];
        },
        getHeaders() {
          return resHeaders;
        },
        end(chunk, arg2, arg3) {
          if (typeof chunk === "string") {
            _resSendBody = chunk;
          }
          if (typeof arg2 === "function") {
            arg2();
          }
          if (typeof arg3 === "function") {
            arg3();
          }
          return this;
        },
        write(chunk, arg2, arg3) {
          if (typeof chunk === "string") {
            _resSendBody = chunk;
          }
          if (typeof arg2 === "function") {
            arg2();
          }
          if (typeof arg3 === "function") {
            arg3();
          }
          return this;
        },
        writeHead(statusCode, headers2) {
          this.statusCode = statusCode;
          if (headers2) {
            for (const header in headers2) {
              this.setHeader(header, headers2[header]);
            }
          }
          return this;
        }
      });
      const event = createEvent(reqProxy, resProxy);
      event.fetch = (url, fetchOptions) => fetchWithEvent(event, url, fetchOptions, {
        fetch: useNitroApp().localFetch
      });
      event.$fetch = (url, fetchOptions) => fetchWithEvent(event, url, fetchOptions, {
        fetch: globalThis.$fetch
      });
      event.context = incomingEvent.context;
      event.context.cache = {
        options: _opts
      };
      const body = await handler(event) || _resSendBody;
      const headers = event.node.res.getHeaders();
      headers.etag = String(
        headers.Etag || headers.etag || `W/"${hash(body)}"`
      );
      headers["last-modified"] = String(
        headers["Last-Modified"] || headers["last-modified"] || (/* @__PURE__ */ new Date()).toUTCString()
      );
      const cacheControl = [];
      if (opts.swr) {
        if (opts.maxAge) {
          cacheControl.push(`s-maxage=${opts.maxAge}`);
        }
        if (opts.staleMaxAge) {
          cacheControl.push(`stale-while-revalidate=${opts.staleMaxAge}`);
        } else {
          cacheControl.push("stale-while-revalidate");
        }
      } else if (opts.maxAge) {
        cacheControl.push(`max-age=${opts.maxAge}`);
      }
      if (cacheControl.length > 0) {
        headers["cache-control"] = cacheControl.join(", ");
      }
      const cacheEntry = {
        code: event.node.res.statusCode,
        headers,
        body
      };
      return cacheEntry;
    },
    _opts
  );
  return defineEventHandler$1(async (event) => {
    if (opts.headersOnly) {
      if (handleCacheHeaders(event, { maxAge: opts.maxAge })) {
        return;
      }
      return handler(event);
    }
    const response = await _cachedHandler(event);
    if (event.node.res.headersSent || event.node.res.writableEnded) {
      return response.body;
    }
    if (handleCacheHeaders(event, {
      modifiedTime: new Date(response.headers["last-modified"]),
      etag: response.headers.etag,
      maxAge: opts.maxAge
    })) {
      return;
    }
    event.node.res.statusCode = response.code;
    for (const name in response.headers) {
      const value = response.headers[name];
      if (name === "set-cookie") {
        event.node.res.appendHeader(
          name,
          splitCookiesString(value)
        );
      } else {
        event.node.res.setHeader(name, value);
      }
    }
    return response.body;
  });
}
function cloneWithProxy(obj, overrides) {
  return new Proxy(obj, {
    get(target, property, receiver) {
      if (property in overrides) {
        return overrides[property];
      }
      return Reflect.get(target, property, receiver);
    },
    set(target, property, value, receiver) {
      if (property in overrides) {
        overrides[property] = value;
        return true;
      }
      return Reflect.set(target, property, value, receiver);
    }
  });
}
const cachedEventHandler = defineCachedEventHandler;

function hasReqHeader(event, name, includes) {
  const value = getRequestHeader$1(event, name);
  return value && typeof value === "string" && value.toLowerCase().includes(includes);
}
function isJsonRequest(event) {
  if (hasReqHeader(event, "accept", "text/html")) {
    return false;
  }
  return hasReqHeader(event, "accept", "application/json") || hasReqHeader(event, "user-agent", "curl/") || hasReqHeader(event, "user-agent", "httpie/") || hasReqHeader(event, "sec-fetch-mode", "cors") || event.path.startsWith("/api/") || event.path.endsWith(".json");
}
function normalizeError(error) {
  const cwd = typeof process.cwd === "function" ? process.cwd() : "/";
  const stack = (error.stack || "").split("\n").splice(1).filter((line) => line.includes("at ")).map((line) => {
    const text = line.replace(cwd + "/", "./").replace("webpack:/", "").replace("file://", "").trim();
    return {
      text,
      internal: line.includes("node_modules") && !line.includes(".cache") || line.includes("internal") || line.includes("new Promise")
    };
  });
  const statusCode = error.statusCode || 500;
  const statusMessage = error.statusMessage ?? (statusCode === 404 ? "Not Found" : "");
  const message = error.message || error.toString();
  return {
    stack,
    statusCode,
    statusMessage,
    message
  };
}
function _captureError(error, type) {
  console.error(`[nitro] [${type}]`, error);
  useNitroApp().captureError(error, { tags: [type] });
}
function trapUnhandledNodeErrors() {
  process.on(
    "unhandledRejection",
    (error) => _captureError(error, "unhandledRejection")
  );
  process.on(
    "uncaughtException",
    (error) => _captureError(error, "uncaughtException")
  );
}
function joinHeaders(value) {
  return Array.isArray(value) ? value.join(", ") : String(value);
}
function normalizeFetchResponse(response) {
  if (!response.headers.has("set-cookie")) {
    return response;
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: normalizeCookieHeaders(response.headers)
  });
}
function normalizeCookieHeader(header = "") {
  return splitCookiesString(joinHeaders(header));
}
function normalizeCookieHeaders(headers) {
  const outgoingHeaders = new Headers();
  for (const [name, header] of headers) {
    if (name === "set-cookie") {
      for (const cookie of normalizeCookieHeader(header)) {
        outgoingHeaders.append("set-cookie", cookie);
      }
    } else {
      outgoingHeaders.set(name, joinHeaders(header));
    }
  }
  return outgoingHeaders;
}

const config = useRuntimeConfig();
const _routeRulesMatcher = toRouteMatcher(
  createRouter$1({ routes: config.nitro.routeRules })
);
function createRouteRulesHandler(ctx) {
  return eventHandler$1((event) => {
    const routeRules = getRouteRules(event);
    if (routeRules.headers) {
      setHeaders(event, routeRules.headers);
    }
    if (routeRules.redirect) {
      let target = routeRules.redirect.to;
      if (target.endsWith("/**")) {
        let targetPath = event.path;
        const strpBase = routeRules.redirect._redirectStripBase;
        if (strpBase) {
          targetPath = withoutBase(targetPath, strpBase);
        }
        target = joinURL(target.slice(0, -3), targetPath);
      } else if (event.path.includes("?")) {
        const query = getQuery$2(event.path);
        target = withQuery(target, query);
      }
      return sendRedirect$1(event, target, routeRules.redirect.statusCode);
    }
    if (routeRules.proxy) {
      let target = routeRules.proxy.to;
      if (target.endsWith("/**")) {
        let targetPath = event.path;
        const strpBase = routeRules.proxy._proxyStripBase;
        if (strpBase) {
          targetPath = withoutBase(targetPath, strpBase);
        }
        target = joinURL(target.slice(0, -3), targetPath);
      } else if (event.path.includes("?")) {
        const query = getQuery$2(event.path);
        target = withQuery(target, query);
      }
      return proxyRequest(event, target, {
        fetch: ctx.localFetch,
        ...routeRules.proxy
      });
    }
  });
}
function getRouteRules(event) {
  event.context._nitro = event.context._nitro || {};
  if (!event.context._nitro.routeRules) {
    event.context._nitro.routeRules = getRouteRulesForPath(
      withoutBase(event.path.split("?")[0], useRuntimeConfig().app.baseURL)
    );
  }
  return event.context._nitro.routeRules;
}
function getRouteRulesForPath(path) {
  return defu({}, ..._routeRulesMatcher.matchAll(path).reverse());
}

const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ_$";
const unsafeChars = /[<>\b\f\n\r\t\0\u2028\u2029]/g;
const reserved = /^(?:do|if|in|for|int|let|new|try|var|byte|case|char|else|enum|goto|long|this|void|with|await|break|catch|class|const|final|float|short|super|throw|while|yield|delete|double|export|import|native|return|switch|throws|typeof|boolean|default|extends|finally|package|private|abstract|continue|debugger|function|volatile|interface|protected|transient|implements|instanceof|synchronized)$/;
const escaped = {
  "<": "\\u003C",
  ">": "\\u003E",
  "/": "\\u002F",
  "\\": "\\\\",
  "\b": "\\b",
  "\f": "\\f",
  "\n": "\\n",
  "\r": "\\r",
  "	": "\\t",
  "\0": "\\0",
  "\u2028": "\\u2028",
  "\u2029": "\\u2029"
};
const objectProtoOwnPropertyNames = Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function devalue(value) {
  const counts = /* @__PURE__ */ new Map();
  let logNum = 0;
  function log(message) {
    if (logNum < 100) {
      console.warn(message);
      logNum += 1;
    }
  }
  function walk(thing) {
    if (typeof thing === "function") {
      log(`Cannot stringify a function ${thing.name}`);
      return;
    }
    if (counts.has(thing)) {
      counts.set(thing, counts.get(thing) + 1);
      return;
    }
    counts.set(thing, 1);
    if (!isPrimitive(thing)) {
      const type = getType(thing);
      switch (type) {
        case "Number":
        case "String":
        case "Boolean":
        case "Date":
        case "RegExp":
          return;
        case "Array":
          thing.forEach(walk);
          break;
        case "Set":
        case "Map":
          Array.from(thing).forEach(walk);
          break;
        default:
          const proto = Object.getPrototypeOf(thing);
          if (proto !== Object.prototype && proto !== null && Object.getOwnPropertyNames(proto).sort().join("\0") !== objectProtoOwnPropertyNames) {
            if (typeof thing.toJSON !== "function") {
              log(`Cannot stringify arbitrary non-POJOs ${thing.constructor.name}`);
            }
          } else if (Object.getOwnPropertySymbols(thing).length > 0) {
            log(`Cannot stringify POJOs with symbolic keys ${Object.getOwnPropertySymbols(thing).map((symbol) => symbol.toString())}`);
          } else {
            Object.keys(thing).forEach((key) => walk(thing[key]));
          }
      }
    }
  }
  walk(value);
  const names = /* @__PURE__ */ new Map();
  Array.from(counts).filter((entry) => entry[1] > 1).sort((a, b) => b[1] - a[1]).forEach((entry, i) => {
    names.set(entry[0], getName(i));
  });
  function stringify(thing) {
    if (names.has(thing)) {
      return names.get(thing);
    }
    if (isPrimitive(thing)) {
      return stringifyPrimitive(thing);
    }
    const type = getType(thing);
    switch (type) {
      case "Number":
      case "String":
      case "Boolean":
        return `Object(${stringify(thing.valueOf())})`;
      case "RegExp":
        return thing.toString();
      case "Date":
        return `new Date(${thing.getTime()})`;
      case "Array":
        const members = thing.map((v, i) => i in thing ? stringify(v) : "");
        const tail = thing.length === 0 || thing.length - 1 in thing ? "" : ",";
        return `[${members.join(",")}${tail}]`;
      case "Set":
      case "Map":
        return `new ${type}([${Array.from(thing).map(stringify).join(",")}])`;
      default:
        if (thing.toJSON) {
          let json = thing.toJSON();
          if (getType(json) === "String") {
            try {
              json = JSON.parse(json);
            } catch (e) {
            }
          }
          return stringify(json);
        }
        if (Object.getPrototypeOf(thing) === null) {
          if (Object.keys(thing).length === 0) {
            return "Object.create(null)";
          }
          return `Object.create(null,{${Object.keys(thing).map((key) => `${safeKey(key)}:{writable:true,enumerable:true,value:${stringify(thing[key])}}`).join(",")}})`;
        }
        return `{${Object.keys(thing).map((key) => `${safeKey(key)}:${stringify(thing[key])}`).join(",")}}`;
    }
  }
  const str = stringify(value);
  if (names.size) {
    const params = [];
    const statements = [];
    const values = [];
    names.forEach((name, thing) => {
      params.push(name);
      if (isPrimitive(thing)) {
        values.push(stringifyPrimitive(thing));
        return;
      }
      const type = getType(thing);
      switch (type) {
        case "Number":
        case "String":
        case "Boolean":
          values.push(`Object(${stringify(thing.valueOf())})`);
          break;
        case "RegExp":
          values.push(thing.toString());
          break;
        case "Date":
          values.push(`new Date(${thing.getTime()})`);
          break;
        case "Array":
          values.push(`Array(${thing.length})`);
          thing.forEach((v, i) => {
            statements.push(`${name}[${i}]=${stringify(v)}`);
          });
          break;
        case "Set":
          values.push("new Set");
          statements.push(`${name}.${Array.from(thing).map((v) => `add(${stringify(v)})`).join(".")}`);
          break;
        case "Map":
          values.push("new Map");
          statements.push(`${name}.${Array.from(thing).map(([k, v]) => `set(${stringify(k)}, ${stringify(v)})`).join(".")}`);
          break;
        default:
          values.push(Object.getPrototypeOf(thing) === null ? "Object.create(null)" : "{}");
          Object.keys(thing).forEach((key) => {
            statements.push(`${name}${safeProp(key)}=${stringify(thing[key])}`);
          });
      }
    });
    statements.push(`return ${str}`);
    return `(function(${params.join(",")}){${statements.join(";")}}(${values.join(",")}))`;
  } else {
    return str;
  }
}
function getName(num) {
  let name = "";
  do {
    name = chars[num % chars.length] + name;
    num = ~~(num / chars.length) - 1;
  } while (num >= 0);
  return reserved.test(name) ? `${name}0` : name;
}
function isPrimitive(thing) {
  return Object(thing) !== thing;
}
function stringifyPrimitive(thing) {
  if (typeof thing === "string") {
    return stringifyString(thing);
  }
  if (thing === void 0) {
    return "void 0";
  }
  if (thing === 0 && 1 / thing < 0) {
    return "-0";
  }
  const str = String(thing);
  if (typeof thing === "number") {
    return str.replace(/^(-)?0\./, "$1.");
  }
  return str;
}
function getType(thing) {
  return Object.prototype.toString.call(thing).slice(8, -1);
}
function escapeUnsafeChar(c) {
  return escaped[c] || c;
}
function escapeUnsafeChars(str) {
  return str.replace(unsafeChars, escapeUnsafeChar);
}
function safeKey(key) {
  return /^[_$a-zA-Z][_$a-zA-Z0-9]*$/.test(key) ? key : escapeUnsafeChars(JSON.stringify(key));
}
function safeProp(key) {
  return /^[_$a-zA-Z][_$a-zA-Z0-9]*$/.test(key) ? `.${key}` : `[${escapeUnsafeChars(JSON.stringify(key))}]`;
}
function stringifyString(str) {
  let result = '"';
  for (let i = 0; i < str.length; i += 1) {
    const char = str.charAt(i);
    const code = char.charCodeAt(0);
    if (char === '"') {
      result += '\\"';
    } else if (char in escaped) {
      result += escaped[char];
    } else if (code >= 55296 && code <= 57343) {
      const next = str.charCodeAt(i + 1);
      if (code <= 56319 && (next >= 56320 && next <= 57343)) {
        result += char + str[++i];
      } else {
        result += `\\u${code.toString(16).toUpperCase()}`;
      }
    } else {
      result += char;
    }
  }
  result += '"';
  return result;
}

function defineNitroPlugin(def) {
  return def;
}

function normalizeSiteConfig(config) {
  if (typeof config.indexable !== "undefined")
    config.indexable = String(config.indexable) !== "false";
  if (typeof config.trailingSlash !== "undefined" && !config.trailingSlash)
    config.trailingSlash = String(config.trailingSlash) !== "false";
  if (config.url && !hasProtocol(String(config.url), { acceptRelative: true, strict: false }))
    config.url = withHttps(String(config.url));
  const keys = Object.keys(config).sort((a, b) => a.localeCompare(b));
  const newConfig = {};
  for (const k of keys)
    newConfig[k] = config[k];
  return newConfig;
}
function createSiteConfigStack(options) {
  const debug = options?.debug || false;
  const stack = [];
  function push(input) {
    if (!input || typeof input !== "object" || Object.keys(input).length === 0) {
      return () => {
      };
    }
    if (!input._context && debug) {
      let lastFunctionName = new Error("tmp").stack?.split("\n")[2]?.split(" ")[5];
      if (lastFunctionName?.includes("/"))
        lastFunctionName = "anonymous";
      input._context = lastFunctionName;
    }
    const entry = {};
    for (const k in input) {
      const val = input[k];
      if (typeof val !== "undefined" && val !== "")
        entry[k] = val;
    }
    let idx;
    if (Object.keys(entry).filter((k) => !k.startsWith("_")).length > 0)
      idx = stack.push(entry);
    return () => {
      if (typeof idx !== "undefined") {
        stack.splice(idx - 1, 1);
      }
    };
  }
  function get(options2) {
    const siteConfig = {};
    if (options2?.debug)
      siteConfig._context = {};
    siteConfig._priority = {};
    for (const o in stack.sort((a, b) => (a._priority || 0) - (b._priority || 0))) {
      for (const k in stack[o]) {
        const key = k;
        const val = options2?.resolveRefs ? toValue(stack[o][k]) : stack[o][k];
        if (!k.startsWith("_") && typeof val !== "undefined" && val !== "") {
          siteConfig[k] = val;
          if (typeof stack[o]._priority !== "undefined" && stack[o]._priority !== -1) {
            siteConfig._priority[key] = stack[o]._priority;
          }
          if (options2?.debug)
            siteConfig._context[key] = stack[o]._context?.[key] || stack[o]._context || "anonymous";
        }
      }
    }
    return options2?.skipNormalize ? siteConfig : normalizeSiteConfig(siteConfig);
  }
  return {
    stack,
    push,
    get
  };
}

function envSiteConfig(env) {
  return Object.fromEntries(Object.entries(env).filter(([k]) => k.startsWith("NUXT_SITE_") || k.startsWith("NUXT_PUBLIC_SITE_")).map(([k, v]) => [
    k.replace(/^NUXT_(PUBLIC_)?SITE_/, "").split("_").map((s, i) => i === 0 ? s.toLowerCase() : s[0]?.toUpperCase() + s.slice(1).toLowerCase()).join(""),
    v
  ]));
}

const basicReporter = {
  log(logObj) {
    (console[logObj.type] || console.log)(...logObj.args);
  }
};
function createConsola(options = {}) {
  return createConsola$1({
    reporters: [basicReporter],
    ...options
  });
}
const consola = createConsola();
consola.consola = consola;

function getSiteConfig(e, _options) {
  e.context.siteConfig = e.context.siteConfig || createSiteConfigStack();
  const options = defu(_options, useRuntimeConfig(e)["nuxt-site-config"], { debug: false });
  return e.context.siteConfig.get(options);
}

const _A8LddsQTPH = defineNitroPlugin(async (nitroApp) => {
  nitroApp.hooks.hook("render:html", async (ctx, { event }) => {
    const routeOptions = getRouteRules(event);
    const isIsland = process.env.NUXT_COMPONENT_ISLANDS && event.path.startsWith("/__nuxt_island");
    event.path;
    const noSSR = event.context.nuxt?.noSSR || routeOptions.ssr === false && !isIsland || (false);
    if (noSSR) {
      const siteConfig = Object.fromEntries(
        Object.entries(getSiteConfig(event)).map(([k, v]) => [k, toValue(v)])
      );
      ctx.body.push(`<script>window.__NUXT_SITE_CONFIG__=${devalue(siteConfig)}<\/script>`);
    }
  });
});

const plugins = [
  _A8LddsQTPH
];

const errorHandler = (async function errorhandler(error, event) {
  const { stack, statusCode, statusMessage, message } = normalizeError(error);
  const errorObject = {
    url: event.path,
    statusCode,
    statusMessage,
    message,
    stack: "",
    // TODO: check and validate error.data for serialisation into query
    data: error.data
  };
  if (error.unhandled || error.fatal) {
    const tags = [
      "[nuxt]",
      "[request error]",
      error.unhandled && "[unhandled]",
      error.fatal && "[fatal]",
      Number(errorObject.statusCode) !== 200 && `[${errorObject.statusCode}]`
    ].filter(Boolean).join(" ");
    console.error(tags, (error.message || error.toString() || "internal server error") + "\n" + stack.map((l) => "  " + l.text).join("  \n"));
  }
  if (event.handled) {
    return;
  }
  setResponseStatus(event, errorObject.statusCode !== 200 && errorObject.statusCode || 500, errorObject.statusMessage);
  if (isJsonRequest(event)) {
    setResponseHeader$1(event, "Content-Type", "application/json");
    return send$1(event, JSON.stringify(errorObject));
  }
  const reqHeaders = getRequestHeaders$1(event);
  const isRenderingError = event.path.startsWith("/__nuxt_error") || !!reqHeaders["x-nuxt-error"];
  const res = isRenderingError ? null : await useNitroApp().localFetch(
    withQuery(joinURL(useRuntimeConfig(event).app.baseURL, "/__nuxt_error"), errorObject),
    {
      headers: { ...reqHeaders, "x-nuxt-error": "true" },
      redirect: "manual"
    }
  ).catch(() => null);
  if (!res) {
    const { template } = await import('../../_/error-500.mjs');
    if (event.handled) {
      return;
    }
    setResponseHeader$1(event, "Content-Type", "text/html;charset=UTF-8");
    return send$1(event, template(errorObject));
  }
  const html = await res.text();
  if (event.handled) {
    return;
  }
  for (const [header, value] of res.headers.entries()) {
    setResponseHeader$1(event, header, value);
  }
  setResponseStatus(event, res.status && res.status !== 200 ? res.status : void 0, res.statusText);
  return send$1(event, html);
});

const assets = {
  "/favicon-16x16.png": {
    "type": "image/png",
    "etag": "\"53d-Yq4abZ0gX6ZLysTo+Is1hOZLkJs\"",
    "mtime": "2025-12-27T08:08:39.337Z",
    "size": 1341,
    "path": "../public/favicon-16x16.png"
  },
  "/favicon-32x32.png": {
    "type": "image/png",
    "etag": "\"851-seoMbu5D2NlM56YvaH/OHT5A+Z8\"",
    "mtime": "2025-12-27T08:08:39.342Z",
    "size": 2129,
    "path": "../public/favicon-32x32.png"
  },
  "/favicon.ico": {
    "type": "image/vnd.microsoft.icon",
    "etag": "\"1083e-9rlAowwZkyHXq5bUncWwVv+QqR8\"",
    "mtime": "2025-12-27T08:08:39.346Z",
    "size": 67646,
    "path": "../public/favicon.ico"
  },
  "/logo.png": {
    "type": "image/png",
    "etag": "\"16f04-77Z70330063vW8sWmK+eznu/lz0\"",
    "mtime": "2025-12-27T08:08:39.349Z",
    "size": 93956,
    "path": "../public/logo.png"
  },
  "/_nuxt/-mzabsAc.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"129-CuoU6CyuqrHxN2X0SZoPUZQYWEA\"",
    "mtime": "2026-01-08T09:55:35.750Z",
    "size": 297,
    "path": "../public/_nuxt/-mzabsAc.js"
  },
  "/_nuxt/-YZ3zlwu.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"109c-nuXyYlQ9Wjs7kI612dDohhTAnNQ\"",
    "mtime": "2026-01-08T09:55:35.795Z",
    "size": 4252,
    "path": "../public/_nuxt/-YZ3zlwu.js"
  },
  "/_nuxt/0FEefTSS.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:35.481Z",
    "size": 153,
    "path": "../public/_nuxt/0FEefTSS.js"
  },
  "/_nuxt/0iBssvCb.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:37.067Z",
    "size": 153,
    "path": "../public/_nuxt/0iBssvCb.js"
  },
  "/_nuxt/0OvGXbba.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"143d-EuFIW0iP0dxqmiQHpaU2VP4dRjY\"",
    "mtime": "2026-01-08T09:55:36.208Z",
    "size": 5181,
    "path": "../public/_nuxt/0OvGXbba.js"
  },
  "/_nuxt/1bgbZnMo.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"712-Tr9CD6RINeySvhn9VON6fj2qmBc\"",
    "mtime": "2026-01-08T09:55:35.658Z",
    "size": 1810,
    "path": "../public/_nuxt/1bgbZnMo.js"
  },
  "/_nuxt/1j_ADi49.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4b5-weR5B3LgKQrLeyl+UfuOaRzc9Q8\"",
    "mtime": "2026-01-08T09:55:35.911Z",
    "size": 1205,
    "path": "../public/_nuxt/1j_ADi49.js"
  },
  "/_nuxt/3ga-src4.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"f6d-fhqy1DyuIRoUKKDp09kM4JSjAjU\"",
    "mtime": "2026-01-08T09:55:36.834Z",
    "size": 3949,
    "path": "../public/_nuxt/3ga-src4.js"
  },
  "/_nuxt/4jPXUBgE.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"39f-cK8JxF9HrUPPkVg5+MKZSFz/2kA\"",
    "mtime": "2026-01-08T09:55:37.067Z",
    "size": 927,
    "path": "../public/_nuxt/4jPXUBgE.js"
  },
  "/_nuxt/7I9BiV8b.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d56-ucTYs+W9MHli8CuAHIf1pOwZT0s\"",
    "mtime": "2026-01-08T09:55:36.945Z",
    "size": 3414,
    "path": "../public/_nuxt/7I9BiV8b.js"
  },
  "/_nuxt/7OFkjFet.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"de-3fo4qrRe1S2XCOOxn260T6s/ZVU\"",
    "mtime": "2026-01-08T09:55:36.235Z",
    "size": 222,
    "path": "../public/_nuxt/7OFkjFet.js"
  },
  "/_nuxt/7PIJ1RX8.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"18b-gPemCsuXSahrv0JubfkfrUwe6oU\"",
    "mtime": "2026-01-08T09:55:36.209Z",
    "size": 395,
    "path": "../public/_nuxt/7PIJ1RX8.js"
  },
  "/_nuxt/80hV7zyi.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3a1c-3XZuer8RadCeYdurFN/tS9UkAuI\"",
    "mtime": "2026-01-08T09:55:37.223Z",
    "size": 14876,
    "path": "../public/_nuxt/80hV7zyi.js"
  },
  "/_nuxt/8TMaills.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1af1-Uno8U5Vxp20hMq5cWYbBFv+yB7M\"",
    "mtime": "2026-01-08T09:55:36.731Z",
    "size": 6897,
    "path": "../public/_nuxt/8TMaills.js"
  },
  "/_nuxt/9AZKidcH.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"43bf-Wt8LPtBUVC/PhfzQOcyvk4XhI6M\"",
    "mtime": "2026-01-08T09:55:35.905Z",
    "size": 17343,
    "path": "../public/_nuxt/9AZKidcH.js"
  },
  "/_nuxt/addPort.CAWLPRnQ.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"32-na6J5Y1P2GFJTmmkU8wZj1P7BY8\"",
    "mtime": "2026-01-08T09:55:35.152Z",
    "size": 50,
    "path": "../public/_nuxt/addPort.CAWLPRnQ.css"
  },
  "/_nuxt/addPort.CBVncPeQ.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"32-Abq+hr/7iGMkyh9bazgcvKRaGGs\"",
    "mtime": "2026-01-08T09:55:35.000Z",
    "size": 50,
    "path": "../public/_nuxt/addPort.CBVncPeQ.css"
  },
  "/_nuxt/addRemarkDialog.D-Ccfq1t.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"74-olNrZDSrhkn/oHOarRHQ/uQpbAI\"",
    "mtime": "2026-01-08T09:55:34.917Z",
    "size": 116,
    "path": "../public/_nuxt/addRemarkDialog.D-Ccfq1t.css"
  },
  "/_nuxt/addRemarkDialog.DqgzwCOh.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"74-/WfCNPW19eo6fnvRvQlr/3WBaFY\"",
    "mtime": "2026-01-08T09:55:34.911Z",
    "size": 116,
    "path": "../public/_nuxt/addRemarkDialog.DqgzwCOh.css"
  },
  "/_nuxt/ADGx-US7.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"e2e-JqeRSVG3fwyThufNdgu0QQrEwrE\"",
    "mtime": "2026-01-08T09:55:36.690Z",
    "size": 3630,
    "path": "../public/_nuxt/ADGx-US7.js"
  },
  "/_nuxt/advantage-bg.BFCx5uDM.png": {
    "type": "image/png",
    "etag": "\"1a003-hin/pyFn0RuhkYS9oTQAzywZ4XI\"",
    "mtime": "2026-01-08T09:55:34.831Z",
    "size": 106499,
    "path": "../public/_nuxt/advantage-bg.BFCx5uDM.png"
  },
  "/_nuxt/agent-banner.BY0gm_3k.png": {
    "type": "image/png",
    "etag": "\"1e273-H1gN1/y2lgYhKzF/D6Wl2pnEx0g\"",
    "mtime": "2026-01-08T09:55:34.832Z",
    "size": 123507,
    "path": "../public/_nuxt/agent-banner.BY0gm_3k.png"
  },
  "/_nuxt/AKcQHBIb.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"6b-8nz+2sqDm6ry8dQDKrogsprw58k\"",
    "mtime": "2026-01-08T09:55:36.694Z",
    "size": 107,
    "path": "../public/_nuxt/AKcQHBIb.js"
  },
  "/_nuxt/ALIGbM1G.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1437-ACeSlFOYvTk8Vlc9xAYPO7WEknQ\"",
    "mtime": "2026-01-08T09:55:36.325Z",
    "size": 5175,
    "path": "../public/_nuxt/ALIGbM1G.js"
  },
  "/_nuxt/AppBanner.DgsH-kYe.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"99-sGSFzAZeoLV5ueeu795G/irjTXU\"",
    "mtime": "2026-01-08T09:55:34.913Z",
    "size": 153,
    "path": "../public/_nuxt/AppBanner.DgsH-kYe.css"
  },
  "/_nuxt/Asonn0Ve.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5d7-eQZs+JRX+9SJpVw4AP4v02czudM\"",
    "mtime": "2026-01-08T09:55:35.911Z",
    "size": 1495,
    "path": "../public/_nuxt/Asonn0Ve.js"
  },
  "/_nuxt/At1eUkB_.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"989-Rhl0k4FEpuLpQieEk3D/wdUZvAQ\"",
    "mtime": "2026-01-08T09:55:36.460Z",
    "size": 2441,
    "path": "../public/_nuxt/At1eUkB_.js"
  },
  "/_nuxt/aU17ve_H.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"7a-t3hCwO+Ngw5BnLjmpHPCCByDTg4\"",
    "mtime": "2026-01-08T09:55:36.264Z",
    "size": 122,
    "path": "../public/_nuxt/aU17ve_H.js"
  },
  "/_nuxt/Auq-Uf7m.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"7e2-zajUO/Nt9STQlntZQmfz1aZtPDA\"",
    "mtime": "2026-01-08T09:55:37.179Z",
    "size": 2018,
    "path": "../public/_nuxt/Auq-Uf7m.js"
  },
  "/_nuxt/auth-dialog.CJPfzBKs.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"f9-+Ovh0G+h984H2jYzF5Q7V5/VJ3c\"",
    "mtime": "2026-01-08T09:55:35.070Z",
    "size": 249,
    "path": "../public/_nuxt/auth-dialog.CJPfzBKs.css"
  },
  "/_nuxt/auth.DTkM0A4I.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"3f1-nAAtP7yPoQJwmPxAKnBqHBA/vPU\"",
    "mtime": "2026-01-08T09:55:35.224Z",
    "size": 1009,
    "path": "../public/_nuxt/auth.DTkM0A4I.css"
  },
  "/_nuxt/B-gNB7A7.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"164a-P4PjPDvfxsHITrNDFqjzHnQfUYU\"",
    "mtime": "2026-01-08T09:55:36.733Z",
    "size": 5706,
    "path": "../public/_nuxt/B-gNB7A7.js"
  },
  "/_nuxt/B0MxlcGC.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"83-P6IT4/50ukog+jEVNae4ZXwlY/I\"",
    "mtime": "2026-01-08T09:55:35.654Z",
    "size": 131,
    "path": "../public/_nuxt/B0MxlcGC.js"
  },
  "/_nuxt/B5USvvV6.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"df-JdZhkoYyonExRdlGJMnoArm7HCY\"",
    "mtime": "2026-01-08T09:55:36.706Z",
    "size": 223,
    "path": "../public/_nuxt/B5USvvV6.js"
  },
  "/_nuxt/B5w5Tyyc.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:36.728Z",
    "size": 153,
    "path": "../public/_nuxt/B5w5Tyyc.js"
  },
  "/_nuxt/B9BQcoW_.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:36.134Z",
    "size": 153,
    "path": "../public/_nuxt/B9BQcoW_.js"
  },
  "/_nuxt/B9F-ky5E.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1012-hZOdGKg90S23QrXWVWw/K1gvGvU\"",
    "mtime": "2026-01-08T09:55:36.487Z",
    "size": 4114,
    "path": "../public/_nuxt/B9F-ky5E.js"
  },
  "/_nuxt/B9v2RuC5.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"19b-VOYHTxLBdqevgne6aD8RtddN7TM\"",
    "mtime": "2026-01-08T09:55:36.326Z",
    "size": 411,
    "path": "../public/_nuxt/B9v2RuC5.js"
  },
  "/_nuxt/banner-kk-img.62c5443f.85jhT7rD.png": {
    "type": "image/png",
    "etag": "\"fe2c-1IAO+SNQ+/JRVPPCr5g92RMHLHw\"",
    "mtime": "2026-01-08T09:55:34.831Z",
    "size": 65068,
    "path": "../public/_nuxt/banner-kk-img.62c5443f.85jhT7rD.png"
  },
  "/_nuxt/banner.B4py0VVA.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1b9-s/k9yizI+cvyKsx3AY8+6p66xWQ\"",
    "mtime": "2026-01-08T09:55:35.252Z",
    "size": 441,
    "path": "../public/_nuxt/banner.B4py0VVA.css"
  },
  "/_nuxt/banner.BlLIamgv.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"49-BHIHVyand21fM2CLlyppgxND/Ow\"",
    "mtime": "2026-01-08T09:55:35.298Z",
    "size": 73,
    "path": "../public/_nuxt/banner.BlLIamgv.css"
  },
  "/_nuxt/banner.BlrMrY7T.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"49-GCWtbduTpw4uat3BAKE6+JTeBF0\"",
    "mtime": "2026-01-08T09:55:35.364Z",
    "size": 73,
    "path": "../public/_nuxt/banner.BlrMrY7T.css"
  },
  "/_nuxt/banner.BRn2xd1C.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"49-4dKBh4k5MCS0fgsd27qX02IU9vk\"",
    "mtime": "2026-01-08T09:55:35.371Z",
    "size": 73,
    "path": "../public/_nuxt/banner.BRn2xd1C.css"
  },
  "/_nuxt/banner.DgAA7rff.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"49-jJNaiklVxkEwDqt6CRm3YTv5u50\"",
    "mtime": "2026-01-08T09:55:35.300Z",
    "size": 73,
    "path": "../public/_nuxt/banner.DgAA7rff.css"
  },
  "/_nuxt/banner.DKH-V34e.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"49-eiU1p8erYz2VKlQuBhXC551eqLM\"",
    "mtime": "2026-01-08T09:55:35.325Z",
    "size": 73,
    "path": "../public/_nuxt/banner.DKH-V34e.css"
  },
  "/_nuxt/bannerx.fCPpng-e.jpeg": {
    "type": "image/jpeg",
    "etag": "\"26888-T930yU2pbG+6OKPMuYjjBi8d2fo\"",
    "mtime": "2026-01-08T09:55:34.831Z",
    "size": 157832,
    "path": "../public/_nuxt/bannerx.fCPpng-e.jpeg"
  },
  "/_nuxt/BASToVA1.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2ed-MZznWXI2Ae7Jum29Gx+2USqr5u8\"",
    "mtime": "2026-01-08T09:55:35.414Z",
    "size": 749,
    "path": "../public/_nuxt/BASToVA1.js"
  },
  "/_nuxt/BBB5OhwU.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"62b-Z9o0Pel1K6s5OwuwiwMschEW5P4\"",
    "mtime": "2026-01-08T09:55:36.025Z",
    "size": 1579,
    "path": "../public/_nuxt/BBB5OhwU.js"
  },
  "/_nuxt/BbbIOIyZ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"182d-FLIWoXILwetXlx0WGC9dv5a5WjY\"",
    "mtime": "2026-01-08T09:55:36.136Z",
    "size": 6189,
    "path": "../public/_nuxt/BbbIOIyZ.js"
  },
  "/_nuxt/bbtpk0gg.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"14aa-DpJUrLhQYaIf8g0x61YHBu2hrdU\"",
    "mtime": "2026-01-08T09:55:36.073Z",
    "size": 5290,
    "path": "../public/_nuxt/bbtpk0gg.js"
  },
  "/_nuxt/BBvIEY3o.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"7a-SpIjdh6ht/tGBAv+zEgiSLhm9FQ\"",
    "mtime": "2026-01-08T09:55:37.083Z",
    "size": 122,
    "path": "../public/_nuxt/BBvIEY3o.js"
  },
  "/_nuxt/BBwKvWDZ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"62b-Z9o0Pel1K6s5OwuwiwMschEW5P4\"",
    "mtime": "2026-01-08T09:55:36.319Z",
    "size": 1579,
    "path": "../public/_nuxt/BBwKvWDZ.js"
  },
  "/_nuxt/BC5rekAB.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"93-uPyHYy4JMhEeEXF4AZMMMSkKi5w\"",
    "mtime": "2026-01-08T09:55:36.965Z",
    "size": 147,
    "path": "../public/_nuxt/BC5rekAB.js"
  },
  "/_nuxt/BcGaLGAP.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"745d-Of1giY8VK6f1KoFrHUWOc1vYUBU\"",
    "mtime": "2026-01-08T09:55:35.553Z",
    "size": 29789,
    "path": "../public/_nuxt/BcGaLGAP.js"
  },
  "/_nuxt/BEa__gM6.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1d35-+Iaan3w+vH/BDRAD1mXHUftFOMQ\"",
    "mtime": "2026-01-08T09:55:36.489Z",
    "size": 7477,
    "path": "../public/_nuxt/BEa__gM6.js"
  },
  "/_nuxt/BEU36Nrm.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"90-K/ep2GjEEa9qFojpzxF09DaCJ2Q\"",
    "mtime": "2026-01-08T09:55:36.263Z",
    "size": 144,
    "path": "../public/_nuxt/BEU36Nrm.js"
  },
  "/_nuxt/Bf4Etupc.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:36.898Z",
    "size": 153,
    "path": "../public/_nuxt/Bf4Etupc.js"
  },
  "/_nuxt/BFbI_SZV.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"c79-qL3jnEzwyRYgx8PJfboh/bMdqqE\"",
    "mtime": "2026-01-08T09:55:37.184Z",
    "size": 3193,
    "path": "../public/_nuxt/BFbI_SZV.js"
  },
  "/_nuxt/BflNBhFn.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"29b-fUkvpJ3DGcsvvcxtfG+AdcTe5dE\"",
    "mtime": "2026-01-08T09:55:35.418Z",
    "size": 667,
    "path": "../public/_nuxt/BflNBhFn.js"
  },
  "/_nuxt/BF_fFkUI.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"7a-7FbjnFFubnUy0XSQxDTiIgdg1sA\"",
    "mtime": "2026-01-08T09:55:37.080Z",
    "size": 122,
    "path": "../public/_nuxt/BF_fFkUI.js"
  },
  "/_nuxt/BGkkpJj0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"12b4-Z7XC8nnjLvNWOcTNxh1iE7CtuSc\"",
    "mtime": "2026-01-08T09:55:36.176Z",
    "size": 4788,
    "path": "../public/_nuxt/BGkkpJj0.js"
  },
  "/_nuxt/BGWM6cHJ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"572-bzWLFAgybJ9q5j+gXsZtV/m52TE\"",
    "mtime": "2026-01-08T09:55:36.577Z",
    "size": 1394,
    "path": "../public/_nuxt/BGWM6cHJ.js"
  },
  "/_nuxt/BGwm8QCv.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2218-avBKEb3Ef+kHF9v5+KLWoE9Xiv8\"",
    "mtime": "2026-01-08T09:55:35.411Z",
    "size": 8728,
    "path": "../public/_nuxt/BGwm8QCv.js"
  },
  "/_nuxt/Bgyi42Rd.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"45e-wCRXcvDAgpMYS7Tf/2EbrNwvF9s\"",
    "mtime": "2026-01-08T09:55:36.298Z",
    "size": 1118,
    "path": "../public/_nuxt/Bgyi42Rd.js"
  },
  "/_nuxt/BH4aZEl0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:37.132Z",
    "size": 153,
    "path": "../public/_nuxt/BH4aZEl0.js"
  },
  "/_nuxt/BhPPaa6b.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"c8b-hhtNUxg/dWHKwoQxXF+Mm7V5MrU\"",
    "mtime": "2026-01-08T09:55:36.604Z",
    "size": 3211,
    "path": "../public/_nuxt/BhPPaa6b.js"
  },
  "/_nuxt/Bi3NEND-.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"167f-xnGVEsoi+AAX4eBqkwe3V5H6Zgc\"",
    "mtime": "2026-01-08T09:55:36.898Z",
    "size": 5759,
    "path": "../public/_nuxt/Bi3NEND-.js"
  },
  "/_nuxt/BIL56mq5.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1ca-3FkO5JtCRhFxljDUlUpxDbR0XyE\"",
    "mtime": "2026-01-08T09:55:35.561Z",
    "size": 458,
    "path": "../public/_nuxt/BIL56mq5.js"
  },
  "/_nuxt/BIqobMSO.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4ee-FzPFEHRtmu/TmNFK6S7l3WQfBY0\"",
    "mtime": "2026-01-08T09:55:36.681Z",
    "size": 1262,
    "path": "../public/_nuxt/BIqobMSO.js"
  },
  "/_nuxt/BIqU-Z5r.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:36.073Z",
    "size": 153,
    "path": "../public/_nuxt/BIqU-Z5r.js"
  },
  "/_nuxt/BIUUBz5D.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"ca8-sBh44ErBXbsbLzHico+qSgbR1bU\"",
    "mtime": "2026-01-08T09:55:35.552Z",
    "size": 3240,
    "path": "../public/_nuxt/BIUUBz5D.js"
  },
  "/_nuxt/BJDv-oJa.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"187-JrYRRbPmQ1GOVCC+jtC/sThlmJQ\"",
    "mtime": "2026-01-08T09:55:36.174Z",
    "size": 391,
    "path": "../public/_nuxt/BJDv-oJa.js"
  },
  "/_nuxt/BJTaSPGm.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1348-vb7K+6ky5D8Ko4Wg2LqVz0b9JGs\"",
    "mtime": "2026-01-08T09:55:36.449Z",
    "size": 4936,
    "path": "../public/_nuxt/BJTaSPGm.js"
  },
  "/_nuxt/Bjy9TlZx.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1221-zgU0X0hn1f2OizNgUKwlAuyDpPU\"",
    "mtime": "2026-01-08T09:55:36.824Z",
    "size": 4641,
    "path": "../public/_nuxt/Bjy9TlZx.js"
  },
  "/_nuxt/Bk57FMTW.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"94-qAOMVypwWIf1AfN3PGcsLUsB8Cs\"",
    "mtime": "2026-01-08T09:55:36.898Z",
    "size": 148,
    "path": "../public/_nuxt/Bk57FMTW.js"
  },
  "/_nuxt/BKZuoyLG.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:35.444Z",
    "size": 153,
    "path": "../public/_nuxt/BKZuoyLG.js"
  },
  "/_nuxt/Bl7G99Gr.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"90-SsRah5IQnGitMk/wnabGphp6AH8\"",
    "mtime": "2026-01-08T09:55:36.253Z",
    "size": 144,
    "path": "../public/_nuxt/Bl7G99Gr.js"
  },
  "/_nuxt/Bli1XV20.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1f22-F6ixgiBTq7XioZzF9kEa0FWLNpI\"",
    "mtime": "2026-01-08T09:55:36.381Z",
    "size": 7970,
    "path": "../public/_nuxt/Bli1XV20.js"
  },
  "/_nuxt/BLIvfKtM.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"e0-ZsH0F87hmmTfbb1uBah7BdNuzYw\"",
    "mtime": "2026-01-08T09:55:37.176Z",
    "size": 224,
    "path": "../public/_nuxt/BLIvfKtM.js"
  },
  "/_nuxt/Blzg0TdI.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"6d7-/PdYGuYhSmhuoP/Jk/niNzsYAis\"",
    "mtime": "2026-01-08T09:55:36.236Z",
    "size": 1751,
    "path": "../public/_nuxt/Blzg0TdI.js"
  },
  "/_nuxt/BMBupOob.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:36.136Z",
    "size": 153,
    "path": "../public/_nuxt/BMBupOob.js"
  },
  "/_nuxt/Bmf_AvjX.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2b6-ndzkxPHbc4HIzZ5xABmFeGToXSk\"",
    "mtime": "2026-01-08T09:55:36.304Z",
    "size": 694,
    "path": "../public/_nuxt/Bmf_AvjX.js"
  },
  "/_nuxt/BMl70S_U.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d80-CXJCkOmToYLO488TkZWmc29QJJ8\"",
    "mtime": "2026-01-08T09:55:35.752Z",
    "size": 3456,
    "path": "../public/_nuxt/BMl70S_U.js"
  },
  "/_nuxt/BmuBzmls.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"350-sLTR0NDpGas4ywmQlrUC047ljZ0\"",
    "mtime": "2026-01-08T09:55:36.011Z",
    "size": 848,
    "path": "../public/_nuxt/BmuBzmls.js"
  },
  "/_nuxt/BnjMzgh0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"27f5-PwD0oUnTCTPgVRSQ76ZT65aDTJk\"",
    "mtime": "2026-01-08T09:55:36.830Z",
    "size": 10229,
    "path": "../public/_nuxt/BnjMzgh0.js"
  },
  "/_nuxt/BNRa9cOZ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1bd-EIPGq4llNrTDuxVO0/TMqKMb/x0\"",
    "mtime": "2026-01-08T09:55:35.843Z",
    "size": 445,
    "path": "../public/_nuxt/BNRa9cOZ.js"
  },
  "/_nuxt/BNvKe7WE.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"11a8-Iwj7/E3dM3V873yuS6N+is6qxHo\"",
    "mtime": "2026-01-08T09:55:35.794Z",
    "size": 4520,
    "path": "../public/_nuxt/BNvKe7WE.js"
  },
  "/_nuxt/BnwJkjbv.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"18d-cey6sNoW73vXgd1QKsISitoqUv4\"",
    "mtime": "2026-01-08T09:55:36.505Z",
    "size": 397,
    "path": "../public/_nuxt/BnwJkjbv.js"
  },
  "/_nuxt/BolPwvb3.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5d7-eQZs+JRX+9SJpVw4AP4v02czudM\"",
    "mtime": "2026-01-08T09:55:36.262Z",
    "size": 1495,
    "path": "../public/_nuxt/BolPwvb3.js"
  },
  "/_nuxt/BolQnDbP.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:35.440Z",
    "size": 153,
    "path": "../public/_nuxt/BolQnDbP.js"
  },
  "/_nuxt/BOPgC6aw.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"183-HMJ6p2ZOG7KZmZC1M2ttiiLcc7M\"",
    "mtime": "2026-01-08T09:55:36.134Z",
    "size": 387,
    "path": "../public/_nuxt/BOPgC6aw.js"
  },
  "/_nuxt/BoQtej94.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"93-uPyHYy4JMhEeEXF4AZMMMSkKi5w\"",
    "mtime": "2026-01-08T09:55:37.025Z",
    "size": 147,
    "path": "../public/_nuxt/BoQtej94.js"
  },
  "/_nuxt/BpXvkkWL.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"110f-EgJXshEj9NjSh29tBJ95nqAw1rk\"",
    "mtime": "2026-01-08T09:55:36.471Z",
    "size": 4367,
    "path": "../public/_nuxt/BpXvkkWL.js"
  },
  "/_nuxt/BpYcRxNJ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2f0-L56m+uoK+zz0q5cQEYNq1jakt5s\"",
    "mtime": "2026-01-08T09:55:36.793Z",
    "size": 752,
    "path": "../public/_nuxt/BpYcRxNJ.js"
  },
  "/_nuxt/BPZbcSH3.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"45e-Nw6Bseynf4RM7OwY+ih2YYIpT6s\"",
    "mtime": "2026-01-08T09:55:35.948Z",
    "size": 1118,
    "path": "../public/_nuxt/BPZbcSH3.js"
  },
  "/_nuxt/BQcI6phf.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:35.411Z",
    "size": 153,
    "path": "../public/_nuxt/BQcI6phf.js"
  },
  "/_nuxt/BqdkeidW.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"11f33-AacruvW08y+lGQ17BDR1FK/FVco\"",
    "mtime": "2026-01-08T09:55:35.782Z",
    "size": 73523,
    "path": "../public/_nuxt/BqdkeidW.js"
  },
  "/_nuxt/BQeFv7ZM.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"33d-R3FHDelkh7tlSR/XjrNUsIdX3t0\"",
    "mtime": "2026-01-08T09:55:36.896Z",
    "size": 829,
    "path": "../public/_nuxt/BQeFv7ZM.js"
  },
  "/_nuxt/BQ_UFNcF.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:36.786Z",
    "size": 153,
    "path": "../public/_nuxt/BQ_UFNcF.js"
  },
  "/_nuxt/BrnMqjUP.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"646-3QuGdqLzjbsFO5dxybIgiuU0Zyc\"",
    "mtime": "2026-01-08T09:55:36.381Z",
    "size": 1606,
    "path": "../public/_nuxt/BrnMqjUP.js"
  },
  "/_nuxt/BRVg_NKs.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:36.495Z",
    "size": 153,
    "path": "../public/_nuxt/BRVg_NKs.js"
  },
  "/_nuxt/Bs-HFUqS.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"456-Ptshu5/6W8ccStNiONd3F/tShNk\"",
    "mtime": "2026-01-08T09:55:36.804Z",
    "size": 1110,
    "path": "../public/_nuxt/Bs-HFUqS.js"
  },
  "/_nuxt/Bs9iWE65.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1417-cBqURgB1gbcmGx5fOf1RPrYAsmQ\"",
    "mtime": "2026-01-08T09:55:36.949Z",
    "size": 5143,
    "path": "../public/_nuxt/Bs9iWE65.js"
  },
  "/_nuxt/BSi4T0-2.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2b6-D25Ea4EUdhT59+o2zffWWUz299s\"",
    "mtime": "2026-01-08T09:55:36.303Z",
    "size": 694,
    "path": "../public/_nuxt/BSi4T0-2.js"
  },
  "/_nuxt/BsQhiEER.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:36.954Z",
    "size": 153,
    "path": "../public/_nuxt/BsQhiEER.js"
  },
  "/_nuxt/BTHomxO4.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"94-qAOMVypwWIf1AfN3PGcsLUsB8Cs\"",
    "mtime": "2026-01-08T09:55:35.435Z",
    "size": 148,
    "path": "../public/_nuxt/BTHomxO4.js"
  },
  "/_nuxt/BULjgbmi.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"39a-059sEq9x/dQYE6nl+XTOPeIe4AQ\"",
    "mtime": "2026-01-08T09:55:37.134Z",
    "size": 922,
    "path": "../public/_nuxt/BULjgbmi.js"
  },
  "/_nuxt/BvBPVE_9.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1a2f-rIxz8rbs4Ff+/yMysITcVrpWt6w\"",
    "mtime": "2026-01-08T09:55:36.159Z",
    "size": 6703,
    "path": "../public/_nuxt/BvBPVE_9.js"
  },
  "/_nuxt/Bw0pN2oN.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"144b-pn0tCuWNpupvy+t0d8p/7At64ec\"",
    "mtime": "2026-01-08T09:55:37.193Z",
    "size": 5195,
    "path": "../public/_nuxt/Bw0pN2oN.js"
  },
  "/_nuxt/BW70CoT_.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1f27-EJ+wZoykdtDxqWeGWq+DetmFhFQ\"",
    "mtime": "2026-01-08T09:55:36.201Z",
    "size": 7975,
    "path": "../public/_nuxt/BW70CoT_.js"
  },
  "/_nuxt/BWUqctTy.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"bac-CY5kaPD7tsgPh+n+dP7uf7SDX2k\"",
    "mtime": "2026-01-08T09:55:36.324Z",
    "size": 2988,
    "path": "../public/_nuxt/BWUqctTy.js"
  },
  "/_nuxt/Bx9RfdZZ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"146-4z5osOlccIqNnV44zS1rLG8MPhE\"",
    "mtime": "2026-01-08T09:55:36.240Z",
    "size": 326,
    "path": "../public/_nuxt/Bx9RfdZZ.js"
  },
  "/_nuxt/BXdGxABv.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d61b-59kmO3yPosLI59KJ0Yl29WAtL/g\"",
    "mtime": "2026-01-08T09:55:36.097Z",
    "size": 54811,
    "path": "../public/_nuxt/BXdGxABv.js"
  },
  "/_nuxt/BXlUV9yi.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"17f9-jyX0EGhWhzR6wdzCHnYfhVvR8kg\"",
    "mtime": "2026-01-08T09:55:37.023Z",
    "size": 6137,
    "path": "../public/_nuxt/BXlUV9yi.js"
  },
  "/_nuxt/BxPr72Ox.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"58b-Kc2kMl+FkBQ7ceRbwRDrzDRByOU\"",
    "mtime": "2026-01-08T09:55:36.136Z",
    "size": 1419,
    "path": "../public/_nuxt/BxPr72Ox.js"
  },
  "/_nuxt/BxqXgWtJ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"738-pzR7ngYRxc0lGVeVUQHD15BOedg\"",
    "mtime": "2026-01-08T09:55:35.841Z",
    "size": 1848,
    "path": "../public/_nuxt/BxqXgWtJ.js"
  },
  "/_nuxt/ByuaiJ4x.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1f0a-zaRfDIfdiw3JzPzljG3RkbRKctM\"",
    "mtime": "2026-01-08T09:55:36.787Z",
    "size": 7946,
    "path": "../public/_nuxt/ByuaiJ4x.js"
  },
  "/_nuxt/ByyLBcuL.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"acc-VYulfdxC5knFxbXZVeE+55W+/I4\"",
    "mtime": "2026-01-08T09:55:36.541Z",
    "size": 2764,
    "path": "../public/_nuxt/ByyLBcuL.js"
  },
  "/_nuxt/Bzca8ZOs.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"6715-8SnQgYOz/tQ3+EDTAwYTzQQ1+5g\"",
    "mtime": "2026-01-08T09:55:35.704Z",
    "size": 26389,
    "path": "../public/_nuxt/Bzca8ZOs.js"
  },
  "/_nuxt/BZeDnTiF.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"30e8-iDmqeDwsX+D7Rlg9Z8C14SS6xy0\"",
    "mtime": "2026-01-08T09:55:36.596Z",
    "size": 12520,
    "path": "../public/_nuxt/BZeDnTiF.js"
  },
  "/_nuxt/BzNqePDH.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:35.415Z",
    "size": 153,
    "path": "../public/_nuxt/BzNqePDH.js"
  },
  "/_nuxt/B_16L5mP.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5c4-wShZ43sUJvMV379vVNRY5uwQXlo\"",
    "mtime": "2026-01-08T09:55:36.952Z",
    "size": 1476,
    "path": "../public/_nuxt/B_16L5mP.js"
  },
  "/_nuxt/b_LlkvZ-.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2d96-lSroAi7fNDOlKeCuRFGw+sMzHs8\"",
    "mtime": "2026-01-08T09:55:35.793Z",
    "size": 11670,
    "path": "../public/_nuxt/b_LlkvZ-.js"
  },
  "/_nuxt/C-1NQvw3.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"38f1-1+8PhjYq8GDphvvIX0KM7qo3cs4\"",
    "mtime": "2026-01-08T09:55:35.601Z",
    "size": 14577,
    "path": "../public/_nuxt/C-1NQvw3.js"
  },
  "/_nuxt/C0qVvVrd.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:35.432Z",
    "size": 153,
    "path": "../public/_nuxt/C0qVvVrd.js"
  },
  "/_nuxt/C1K6Rz8X.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:36.984Z",
    "size": 153,
    "path": "../public/_nuxt/C1K6Rz8X.js"
  },
  "/_nuxt/C3AtCEta.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"54c-adQyZPusm5dkzAuiePeFDsR+JQY\"",
    "mtime": "2026-01-08T09:55:36.242Z",
    "size": 1356,
    "path": "../public/_nuxt/C3AtCEta.js"
  },
  "/_nuxt/C3EOQRkw.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"341-V1+heVg0gIq7EJH+5cpFiymLmsA\"",
    "mtime": "2026-01-08T09:55:36.598Z",
    "size": 833,
    "path": "../public/_nuxt/C3EOQRkw.js"
  },
  "/_nuxt/C5LgxuZ8.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99a-O/bwbuI9QcCZctVLpfQ5qZbh5qw\"",
    "mtime": "2026-01-08T09:55:35.445Z",
    "size": 2458,
    "path": "../public/_nuxt/C5LgxuZ8.js"
  },
  "/_nuxt/C6L4QwKj.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4ff-6iVvhqbLCZwB7hEgrZhw3zTgR80\"",
    "mtime": "2026-01-08T09:55:37.197Z",
    "size": 1279,
    "path": "../public/_nuxt/C6L4QwKj.js"
  },
  "/_nuxt/C6oLrbEV.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4b5-weR5B3LgKQrLeyl+UfuOaRzc9Q8\"",
    "mtime": "2026-01-08T09:55:36.260Z",
    "size": 1205,
    "path": "../public/_nuxt/C6oLrbEV.js"
  },
  "/_nuxt/C72_qCEL.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2902-iVQ4pZ9foqa8t/fHNgJ8lVmfOeE\"",
    "mtime": "2026-01-08T09:55:36.334Z",
    "size": 10498,
    "path": "../public/_nuxt/C72_qCEL.js"
  },
  "/_nuxt/C7bYmCeR.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1079-B/h2x2k3hvZd0R+RL7GzKZikETM\"",
    "mtime": "2026-01-08T09:55:35.904Z",
    "size": 4217,
    "path": "../public/_nuxt/C7bYmCeR.js"
  },
  "/_nuxt/C7yqSrxD.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"148c-eHjd2jLYSDu1BSf7cDNVKRjPb8M\"",
    "mtime": "2026-01-08T09:55:35.698Z",
    "size": 5260,
    "path": "../public/_nuxt/C7yqSrxD.js"
  },
  "/_nuxt/C9_DBDGa.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"818-h/+D2yACV6NnDQzwB8oHmwiDy24\"",
    "mtime": "2026-01-08T09:55:36.968Z",
    "size": 2072,
    "path": "../public/_nuxt/C9_DBDGa.js"
  },
  "/_nuxt/CBfe4HdX.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"391b-21VcYWEaVAUHQKhUq2Iv8Y7RFQk\"",
    "mtime": "2026-01-08T09:55:35.539Z",
    "size": 14619,
    "path": "../public/_nuxt/CBfe4HdX.js"
  },
  "/_nuxt/CbMrmghq.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"90-nZj7lKARh5gg/Kd5xnadML0P9Po\"",
    "mtime": "2026-01-08T09:55:36.260Z",
    "size": 144,
    "path": "../public/_nuxt/CbMrmghq.js"
  },
  "/_nuxt/CBron9nJ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"206-6KsDkEofkZJWR6icn5ChvEqbspc\"",
    "mtime": "2026-01-08T09:55:36.973Z",
    "size": 518,
    "path": "../public/_nuxt/CBron9nJ.js"
  },
  "/_nuxt/CBxV0t50.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"ca8-gunS0Vl8CCp0AqSfPkY42/jcZ1o\"",
    "mtime": "2026-01-08T09:55:36.037Z",
    "size": 3240,
    "path": "../public/_nuxt/CBxV0t50.js"
  },
  "/_nuxt/CDcMism7.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1f9f-MuydzumAAXH9EuA0NQsjCw0wFY4\"",
    "mtime": "2026-01-08T09:55:36.174Z",
    "size": 8095,
    "path": "../public/_nuxt/CDcMism7.js"
  },
  "/_nuxt/CDfdfSwS.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"7a-+EruigvtuCmJXwGYq5e3tY/2xEs\"",
    "mtime": "2026-01-08T09:55:37.158Z",
    "size": 122,
    "path": "../public/_nuxt/CDfdfSwS.js"
  },
  "/_nuxt/CDsUC7Vv.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"18b-DHedekxgNvG74xRYsa/8OUmoLww\"",
    "mtime": "2026-01-08T09:55:36.448Z",
    "size": 395,
    "path": "../public/_nuxt/CDsUC7Vv.js"
  },
  "/_nuxt/CDV38Dzu.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"613-rbDQEoQuMaXpf9xIX4V77jmcL2E\"",
    "mtime": "2026-01-08T09:55:36.786Z",
    "size": 1555,
    "path": "../public/_nuxt/CDV38Dzu.js"
  },
  "/_nuxt/CdWVlxFY.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"b89-WE6xWGh7a2diSJuPbymCng40n0c\"",
    "mtime": "2026-01-08T09:55:36.634Z",
    "size": 2953,
    "path": "../public/_nuxt/CdWVlxFY.js"
  },
  "/_nuxt/CeEfsgW8.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d9-kVBJf2BZsO6VNCLlbVrhDi1vVoM\"",
    "mtime": "2026-01-08T09:55:36.965Z",
    "size": 217,
    "path": "../public/_nuxt/CeEfsgW8.js"
  },
  "/_nuxt/CErWwbE1.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"8d4-8lsFV5MGf0aKXYgmdf1nGOMEF8s\"",
    "mtime": "2026-01-08T09:55:36.541Z",
    "size": 2260,
    "path": "../public/_nuxt/CErWwbE1.js"
  },
  "/_nuxt/CEwlgzHk.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2a4-BHWcM5pDXyv1TaqCw0X7dTmqw1Y\"",
    "mtime": "2026-01-08T09:55:36.539Z",
    "size": 676,
    "path": "../public/_nuxt/CEwlgzHk.js"
  },
  "/_nuxt/Cex15ubx.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"300-lIkmA5NjoCrv7HO3ZCXRQIGY2w4\"",
    "mtime": "2026-01-08T09:55:37.018Z",
    "size": 768,
    "path": "../public/_nuxt/Cex15ubx.js"
  },
  "/_nuxt/CfONw4wz.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"12a-fnuhrWxLdf60RLRDdV4haaezQ5s\"",
    "mtime": "2026-01-08T09:55:36.781Z",
    "size": 298,
    "path": "../public/_nuxt/CfONw4wz.js"
  },
  "/_nuxt/CfSsA_E0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"296b-rp5viFbvPkZbaJ535gwRYR+iQbo\"",
    "mtime": "2026-01-08T09:55:35.659Z",
    "size": 10603,
    "path": "../public/_nuxt/CfSsA_E0.js"
  },
  "/_nuxt/CFxi-q34.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"92-Aq/2Ja7TYQaspH/UOJVxFn7voic\"",
    "mtime": "2026-01-08T09:55:35.752Z",
    "size": 146,
    "path": "../public/_nuxt/CFxi-q34.js"
  },
  "/_nuxt/Cg1trHNP.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"30a-bnVzegL9US/I+aDPBfLzIXxf8IA\"",
    "mtime": "2026-01-08T09:55:36.273Z",
    "size": 778,
    "path": "../public/_nuxt/Cg1trHNP.js"
  },
  "/_nuxt/Cg6zPvYp.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"317-P5wQf6w425kII8r4eiYCUHS6gGI\"",
    "mtime": "2026-01-08T09:55:36.693Z",
    "size": 791,
    "path": "../public/_nuxt/Cg6zPvYp.js"
  },
  "/_nuxt/CG9L7Tk4.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1033-lHf/RErCyUDjEgKqvzdJWKImyGA\"",
    "mtime": "2026-01-08T09:55:37.080Z",
    "size": 4147,
    "path": "../public/_nuxt/CG9L7Tk4.js"
  },
  "/_nuxt/CgRGoevy.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"19b-qT0aPsJSnxNThtqIq3NC4hgLaso\"",
    "mtime": "2026-01-08T09:55:35.539Z",
    "size": 411,
    "path": "../public/_nuxt/CgRGoevy.js"
  },
  "/_nuxt/CGUP_OW_.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"62a-ykW+j1ofCmDI63LJJeuDJSYE1TQ\"",
    "mtime": "2026-01-08T09:55:36.319Z",
    "size": 1578,
    "path": "../public/_nuxt/CGUP_OW_.js"
  },
  "/_nuxt/CgzdVzUi.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"dda-+Yg7uUFXHNjBrS7m4HW3pafuHSg\"",
    "mtime": "2026-01-08T09:55:36.466Z",
    "size": 3546,
    "path": "../public/_nuxt/CgzdVzUi.js"
  },
  "/_nuxt/Ch250Ht2.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1012-LOZiZE7ExV9CEDZPy6PCZfx+7sA\"",
    "mtime": "2026-01-08T09:55:37.086Z",
    "size": 4114,
    "path": "../public/_nuxt/Ch250Ht2.js"
  },
  "/_nuxt/ChkwkOu0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"7a-AWJ1lKqiHtF81IMp4qyRKMnZSaQ\"",
    "mtime": "2026-01-08T09:55:37.116Z",
    "size": 122,
    "path": "../public/_nuxt/ChkwkOu0.js"
  },
  "/_nuxt/CHl5Xd0a.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"45f-RyNfW+CrgFlnrOK4T95QxztjoWo\"",
    "mtime": "2026-01-08T09:55:36.695Z",
    "size": 1119,
    "path": "../public/_nuxt/CHl5Xd0a.js"
  },
  "/_nuxt/CHQ0iaG5.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a98-WWjcokzwVTQEMggKOeBOUfXn4ms\"",
    "mtime": "2026-01-08T09:55:35.833Z",
    "size": 2712,
    "path": "../public/_nuxt/CHQ0iaG5.js"
  },
  "/_nuxt/Ci0KG6iy.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"69c-aqOdk2DMRJjKkGNEXn8vS4dUOyI\"",
    "mtime": "2026-01-08T09:55:36.321Z",
    "size": 1692,
    "path": "../public/_nuxt/Ci0KG6iy.js"
  },
  "/_nuxt/Ci1ADrjH.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"185-8mneKOMhWNVXconVMRUjb3sUaqY\"",
    "mtime": "2026-01-08T09:55:35.703Z",
    "size": 389,
    "path": "../public/_nuxt/Ci1ADrjH.js"
  },
  "/_nuxt/CifkVwOJ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3a4-k+J7IiVF4HzIrGF+yucjVEv675w\"",
    "mtime": "2026-01-08T09:55:37.080Z",
    "size": 932,
    "path": "../public/_nuxt/CifkVwOJ.js"
  },
  "/_nuxt/Cj-aO9vg.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"bac-5QeF4Sa2Z5XXSfEtRgqAa28FYxg\"",
    "mtime": "2026-01-08T09:55:36.025Z",
    "size": 2988,
    "path": "../public/_nuxt/Cj-aO9vg.js"
  },
  "/_nuxt/CjCdGEHv.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1365-kWRstoptMbDmIAQbdt7SzYFY7os\"",
    "mtime": "2026-01-08T09:55:36.541Z",
    "size": 4965,
    "path": "../public/_nuxt/CjCdGEHv.js"
  },
  "/_nuxt/CjEnmFAx.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:37.024Z",
    "size": 153,
    "path": "../public/_nuxt/CjEnmFAx.js"
  },
  "/_nuxt/Cjg8G-LW.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"599-Sa7tiRuy7aiUfKHLO9tXYZUJoVo\"",
    "mtime": "2026-01-08T09:55:36.160Z",
    "size": 1433,
    "path": "../public/_nuxt/Cjg8G-LW.js"
  },
  "/_nuxt/CK0Rjfgx.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"ef5-w4ZYgdotZWoMe7VIRPsawrNX4T8\"",
    "mtime": "2026-01-08T09:55:35.906Z",
    "size": 3829,
    "path": "../public/_nuxt/CK0Rjfgx.js"
  },
  "/_nuxt/CkWgKFD9.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:36.453Z",
    "size": 153,
    "path": "../public/_nuxt/CkWgKFD9.js"
  },
  "/_nuxt/CkZHK8VH.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d8-ijyDCfGgxxCbQsSno5N1REbibP0\"",
    "mtime": "2026-01-08T09:55:35.407Z",
    "size": 216,
    "path": "../public/_nuxt/CkZHK8VH.js"
  },
  "/_nuxt/CL4mYhkB.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"14aa-YDWeW0SklvxxumRXqY+VomH0tY8\"",
    "mtime": "2026-01-08T09:55:36.325Z",
    "size": 5290,
    "path": "../public/_nuxt/CL4mYhkB.js"
  },
  "/_nuxt/CLAAg4hf.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2ec-nTE2IvVLE7+12IH28zes4EtIraM\"",
    "mtime": "2026-01-08T09:55:35.409Z",
    "size": 748,
    "path": "../public/_nuxt/CLAAg4hf.js"
  },
  "/_nuxt/cloud-introduce.BLJ7HzHT.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"6f6-tcVAXsn43yvKhp7ksZRUK9QdRhg\"",
    "mtime": "2026-01-08T09:55:35.366Z",
    "size": 1782,
    "path": "../public/_nuxt/cloud-introduce.BLJ7HzHT.css"
  },
  "/_nuxt/cloud-introduce.DH_8wEZl.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"6f6-wGGtwrZEHxrD37JuxRo2e/lfM1E\"",
    "mtime": "2026-01-08T09:55:35.300Z",
    "size": 1782,
    "path": "../public/_nuxt/cloud-introduce.DH_8wEZl.css"
  },
  "/_nuxt/CM2hNyAf.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"731-BEEVcxx5sTRfqvyq5LC+WOQIYd8\"",
    "mtime": "2026-01-08T09:55:35.957Z",
    "size": 1841,
    "path": "../public/_nuxt/CM2hNyAf.js"
  },
  "/_nuxt/CMFnDHPo.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:36.885Z",
    "size": 153,
    "path": "../public/_nuxt/CMFnDHPo.js"
  },
  "/_nuxt/CMSHJ1mr.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"f8f-Yo1VMbLoyeusqO0cZAuEyXVdJMI\"",
    "mtime": "2026-01-08T09:55:35.764Z",
    "size": 3983,
    "path": "../public/_nuxt/CMSHJ1mr.js"
  },
  "/_nuxt/CN2-SXQg.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1d44-Jr+U0MZlka48ACEJdY9tKBInFuM\"",
    "mtime": "2026-01-08T09:55:36.784Z",
    "size": 7492,
    "path": "../public/_nuxt/CN2-SXQg.js"
  },
  "/_nuxt/Cn6pjNZn.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3101-AWfhvVUe7HhgVUFUmQffyULxTXE\"",
    "mtime": "2026-01-08T09:55:36.304Z",
    "size": 12545,
    "path": "../public/_nuxt/Cn6pjNZn.js"
  },
  "/_nuxt/CNLTcuGV.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:36.638Z",
    "size": 153,
    "path": "../public/_nuxt/CNLTcuGV.js"
  },
  "/_nuxt/CNpdBqUs.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"195-++hpR3Rl3C9TXOH2xlcB7YdDV04\"",
    "mtime": "2026-01-08T09:55:36.488Z",
    "size": 405,
    "path": "../public/_nuxt/CNpdBqUs.js"
  },
  "/_nuxt/CO3aXbAW.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"213-b363KTGwY3GzmHzuut6DST4Q6ac\"",
    "mtime": "2026-01-08T09:55:36.598Z",
    "size": 531,
    "path": "../public/_nuxt/CO3aXbAW.js"
  },
  "/_nuxt/CogFXKP-.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"90-FxZsk7m9VmOboi3I7gRDbVMVHA4\"",
    "mtime": "2026-01-08T09:55:35.552Z",
    "size": 144,
    "path": "../public/_nuxt/CogFXKP-.js"
  },
  "/_nuxt/COiKrQEh.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"8c7-lvoJDs/m20CRrYHeZKK53t3vH5w\"",
    "mtime": "2026-01-08T09:55:36.997Z",
    "size": 2247,
    "path": "../public/_nuxt/COiKrQEh.js"
  },
  "/_nuxt/COJLpohD.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5c3-q/ydUHlfLPwf6AMfES3NIQ/KjUg\"",
    "mtime": "2026-01-08T09:55:36.949Z",
    "size": 1475,
    "path": "../public/_nuxt/COJLpohD.js"
  },
  "/_nuxt/config.BKcKiXRp.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"b4-UJhBpxVL2bGN7VPrLNySHI687ws\"",
    "mtime": "2026-01-08T09:55:35.335Z",
    "size": 180,
    "path": "../public/_nuxt/config.BKcKiXRp.css"
  },
  "/_nuxt/config.DAOa1TfF.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"17b-w5aaFkDE/XrYU5gW3VCr5ImV8co\"",
    "mtime": "2026-01-08T09:55:35.301Z",
    "size": 379,
    "path": "../public/_nuxt/config.DAOa1TfF.css"
  },
  "/_nuxt/config2.pNxQqS0b.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"407-r4nqOZhkWOLOry9h0k3MZT2dcwU\"",
    "mtime": "2026-01-08T09:55:35.303Z",
    "size": 1031,
    "path": "../public/_nuxt/config2.pNxQqS0b.css"
  },
  "/_nuxt/console.DsGaIGk0.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"b90-PDFKe5N1+OyUceUkYSpJ/bgG0Uw\"",
    "mtime": "2026-01-08T09:55:35.379Z",
    "size": 2960,
    "path": "../public/_nuxt/console.DsGaIGk0.css"
  },
  "/_nuxt/content.COMnYxrD.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"331-6UGDK/pTnscaGv9T4YSPVwb+U+0\"",
    "mtime": "2026-01-08T09:55:35.259Z",
    "size": 817,
    "path": "../public/_nuxt/content.COMnYxrD.css"
  },
  "/_nuxt/CPbRekdF.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2b6-N3UfHwS+ukwfcrQoKDePivw7z9s\"",
    "mtime": "2026-01-08T09:55:36.305Z",
    "size": 694,
    "path": "../public/_nuxt/CPbRekdF.js"
  },
  "/_nuxt/CqUZVxy6.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"234-tMurt3//v9j0Ne1mtR0EjsauenM\"",
    "mtime": "2026-01-08T09:55:36.934Z",
    "size": 564,
    "path": "../public/_nuxt/CqUZVxy6.js"
  },
  "/_nuxt/CRrZCbID.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"90-dGko53Vj0Guw38RWrcBYP3OS9O0\"",
    "mtime": "2026-01-08T09:55:36.178Z",
    "size": 144,
    "path": "../public/_nuxt/CRrZCbID.js"
  },
  "/_nuxt/CRYts7yp.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:36.578Z",
    "size": 153,
    "path": "../public/_nuxt/CRYts7yp.js"
  },
  "/_nuxt/CS6wmjeU.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"111b-Pvdel20feWUacUDHN9rdaqckKWY\"",
    "mtime": "2026-01-08T09:55:36.762Z",
    "size": 4379,
    "path": "../public/_nuxt/CS6wmjeU.js"
  },
  "/_nuxt/CsCC3x-L.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"716-IHf5oIqVHc/k+AjpIFtyA0dGCeI\"",
    "mtime": "2026-01-08T09:55:35.752Z",
    "size": 1814,
    "path": "../public/_nuxt/CsCC3x-L.js"
  },
  "/_nuxt/Csk6BErm.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5d6-12OgJpDSxUk64ntJm9Uxv5DmnRU\"",
    "mtime": "2026-01-08T09:55:36.073Z",
    "size": 1494,
    "path": "../public/_nuxt/Csk6BErm.js"
  },
  "/_nuxt/CsM8uKhD.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"65f-41DVhji9SR42KfT7e065IpYg6/A\"",
    "mtime": "2026-01-08T09:55:35.649Z",
    "size": 1631,
    "path": "../public/_nuxt/CsM8uKhD.js"
  },
  "/_nuxt/Csq4_CH8.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"47a-Wl6n5tOgDPJz/iJhOSK852OJbog\"",
    "mtime": "2026-01-08T09:55:36.263Z",
    "size": 1146,
    "path": "../public/_nuxt/Csq4_CH8.js"
  },
  "/_nuxt/Csx-31Ty.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"e7-SWkK3PfNhyV+cvQ9vs1RE63pPpI\"",
    "mtime": "2026-01-08T09:55:37.116Z",
    "size": 231,
    "path": "../public/_nuxt/Csx-31Ty.js"
  },
  "/_nuxt/CtoRYOfr.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"30a-T7F/4/rEvYUHuvZCxPeB37JByFo\"",
    "mtime": "2026-01-08T09:55:36.706Z",
    "size": 778,
    "path": "../public/_nuxt/CtoRYOfr.js"
  },
  "/_nuxt/CUmC623-.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:36.692Z",
    "size": 153,
    "path": "../public/_nuxt/CUmC623-.js"
  },
  "/_nuxt/CUMPobEq.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"6bf6-Ab9joLsZu7OQUD1jCR96+0l1Buk\"",
    "mtime": "2026-01-08T09:55:36.180Z",
    "size": 27638,
    "path": "../public/_nuxt/CUMPobEq.js"
  },
  "/_nuxt/CUmXZcmA.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1096-CG+cQrnkb7DbCvx6ecZNVnEH8eA\"",
    "mtime": "2026-01-08T09:55:37.059Z",
    "size": 4246,
    "path": "../public/_nuxt/CUmXZcmA.js"
  },
  "/_nuxt/CVspmcgc.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"6ea-nOs463IqrNxryIdIBVfd6M3kn0E\"",
    "mtime": "2026-01-08T09:55:36.638Z",
    "size": 1770,
    "path": "../public/_nuxt/CVspmcgc.js"
  },
  "/_nuxt/CvvSyPb0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:35.539Z",
    "size": 153,
    "path": "../public/_nuxt/CvvSyPb0.js"
  },
  "/_nuxt/CwwnGrni.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"475f7-J31+0TJzkdUIgfYQ4RkwBIlNODs\"",
    "mtime": "2026-01-08T09:55:37.225Z",
    "size": 292343,
    "path": "../public/_nuxt/CwwnGrni.js"
  },
  "/_nuxt/Cx5rJmEE.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:36.694Z",
    "size": 153,
    "path": "../public/_nuxt/Cx5rJmEE.js"
  },
  "/_nuxt/Cx9vEMvb.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"dd-0QV5pNtecE+MOGsUxbbrQ85bq2Y\"",
    "mtime": "2026-01-08T09:55:36.638Z",
    "size": 221,
    "path": "../public/_nuxt/Cx9vEMvb.js"
  },
  "/_nuxt/CxHEdwf0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"478-bB3RWCWVl/VME5QiIibUheqQAqo\"",
    "mtime": "2026-01-08T09:55:35.539Z",
    "size": 1144,
    "path": "../public/_nuxt/CxHEdwf0.js"
  },
  "/_nuxt/CXvE-GfD.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"196f-xp0CExQa94SWWOfJJZQiL/MQdNg\"",
    "mtime": "2026-01-08T09:55:35.597Z",
    "size": 6511,
    "path": "../public/_nuxt/CXvE-GfD.js"
  },
  "/_nuxt/Cxw4pGB_.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"10be-XZjsPzbXK0k77fdHD4wGGM0LK+s\"",
    "mtime": "2026-01-08T09:55:36.784Z",
    "size": 4286,
    "path": "../public/_nuxt/Cxw4pGB_.js"
  },
  "/_nuxt/Cxwqk-j5.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:36.597Z",
    "size": 153,
    "path": "../public/_nuxt/Cxwqk-j5.js"
  },
  "/_nuxt/CY5TC3ZF.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"6ea-bDZu8CwDcqPqm5uhecz9wpISpGU\"",
    "mtime": "2026-01-08T09:55:36.578Z",
    "size": 1770,
    "path": "../public/_nuxt/CY5TC3ZF.js"
  },
  "/_nuxt/CyKpXTuB.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"556-XWGTWd+VbT5n96iqHSCpfvMUrgg\"",
    "mtime": "2026-01-08T09:55:35.444Z",
    "size": 1366,
    "path": "../public/_nuxt/CyKpXTuB.js"
  },
  "/_nuxt/CywI2xoG.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5dd-HGlwxCqrp9ANnX5YgYBB0fJZd2o\"",
    "mtime": "2026-01-08T09:55:35.703Z",
    "size": 1501,
    "path": "../public/_nuxt/CywI2xoG.js"
  },
  "/_nuxt/CzDYvkeN.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"360-3UBeIf2sk/bukpboWP+mQdok9+w\"",
    "mtime": "2026-01-08T09:55:36.896Z",
    "size": 864,
    "path": "../public/_nuxt/CzDYvkeN.js"
  },
  "/_nuxt/CznIxaJm.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1fb4-1A6uh7Fo4IqQhoh3Sv/mbYjaHDs\"",
    "mtime": "2026-01-08T09:55:36.832Z",
    "size": 8116,
    "path": "../public/_nuxt/CznIxaJm.js"
  },
  "/_nuxt/CZvTXt_p.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3cb-A2uvE6bkB2FTTjJG1cLshKQhtOk\"",
    "mtime": "2026-01-08T09:55:36.985Z",
    "size": 971,
    "path": "../public/_nuxt/CZvTXt_p.js"
  },
  "/_nuxt/C_aYc3Dg.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:37.157Z",
    "size": 153,
    "path": "../public/_nuxt/C_aYc3Dg.js"
  },
  "/_nuxt/C_h9Bvxe.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"260a-P7Y6/qcZfkg1TE0f5O5Xr5lfgEI\"",
    "mtime": "2026-01-08T09:55:35.794Z",
    "size": 9738,
    "path": "../public/_nuxt/C_h9Bvxe.js"
  },
  "/_nuxt/C_jSfbpC.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"329-jP6WwZiI9smyuOBfe2HUrrX9fOA\"",
    "mtime": "2026-01-08T09:55:37.156Z",
    "size": 809,
    "path": "../public/_nuxt/C_jSfbpC.js"
  },
  "/_nuxt/D-MH3ft3.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1e3b-ihPccDr4E8ByBsuCArm1ImOIonM\"",
    "mtime": "2026-01-08T09:55:35.554Z",
    "size": 7739,
    "path": "../public/_nuxt/D-MH3ft3.js"
  },
  "/_nuxt/D-ppszLE.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"235-ycY6eMRNYVz4/FcyVLIY3ia0p7g\"",
    "mtime": "2026-01-08T09:55:36.465Z",
    "size": 565,
    "path": "../public/_nuxt/D-ppszLE.js"
  },
  "/_nuxt/D1-jYqGH.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"aa0ee-m2JiqZOk+BbxuCegjghaffFjc3o\"",
    "mtime": "2026-01-08T09:55:35.414Z",
    "size": 696558,
    "path": "../public/_nuxt/D1-jYqGH.js"
  },
  "/_nuxt/D1wuLHr1.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3a2-TFHyuTqP6Qvdz7sv97Q1Xg5yeOU\"",
    "mtime": "2026-01-08T09:55:37.159Z",
    "size": 930,
    "path": "../public/_nuxt/D1wuLHr1.js"
  },
  "/_nuxt/D1WWRelF.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"6521-SarI7HvgN0hy2GFeUxO2Jca3ehs\"",
    "mtime": "2026-01-08T09:55:35.794Z",
    "size": 25889,
    "path": "../public/_nuxt/D1WWRelF.js"
  },
  "/_nuxt/D3Q4EMLe.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"90-ZQvplRwOkANR7qTXFlfPHrxEyGQ\"",
    "mtime": "2026-01-08T09:55:36.250Z",
    "size": 144,
    "path": "../public/_nuxt/D3Q4EMLe.js"
  },
  "/_nuxt/D4ojbC5v.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"346-LnJP7RXr8DvhQIlWVa/Df4Wx7O4\"",
    "mtime": "2026-01-08T09:55:37.079Z",
    "size": 838,
    "path": "../public/_nuxt/D4ojbC5v.js"
  },
  "/_nuxt/D6MxTYFj.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"62a-ykW+j1ofCmDI63LJJeuDJSYE1TQ\"",
    "mtime": "2026-01-08T09:55:36.025Z",
    "size": 1578,
    "path": "../public/_nuxt/D6MxTYFj.js"
  },
  "/_nuxt/D6WfmzGe.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"379e-wAt7WWXl/5PpYueId7pS9+92VEs\"",
    "mtime": "2026-01-08T09:55:35.446Z",
    "size": 14238,
    "path": "../public/_nuxt/D6WfmzGe.js"
  },
  "/_nuxt/D7DUD3QL.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5e2-RGjL1jHeCA1zHtN2FUsK8E7Ue+g\"",
    "mtime": "2026-01-08T09:55:35.907Z",
    "size": 1506,
    "path": "../public/_nuxt/D7DUD3QL.js"
  },
  "/_nuxt/D7fxmD0f.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"195-mG8+1F2MHmYmD4qnjf3v4VTiBJg\"",
    "mtime": "2026-01-08T09:55:35.445Z",
    "size": 405,
    "path": "../public/_nuxt/D7fxmD0f.js"
  },
  "/_nuxt/D7W_1BIa.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4b4-p+uXO4Ev9cv9ihOTq1CFl5IGHoY\"",
    "mtime": "2026-01-08T09:55:36.491Z",
    "size": 1204,
    "path": "../public/_nuxt/D7W_1BIa.js"
  },
  "/_nuxt/DAETE5CP.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:36.440Z",
    "size": 153,
    "path": "../public/_nuxt/DAETE5CP.js"
  },
  "/_nuxt/DaMxYEVr.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"94-qAOMVypwWIf1AfN3PGcsLUsB8Cs\"",
    "mtime": "2026-01-08T09:55:36.758Z",
    "size": 148,
    "path": "../public/_nuxt/DaMxYEVr.js"
  },
  "/_nuxt/DavSZK4p.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"38ed-8u1zF0BeNzaEmUMnZgGRKamJs7Q\"",
    "mtime": "2026-01-08T09:55:35.911Z",
    "size": 14573,
    "path": "../public/_nuxt/DavSZK4p.js"
  },
  "/_nuxt/DB0QM6CD.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"963-C5H5ar1TVcKLrN35vu+CtFPnSM0\"",
    "mtime": "2026-01-08T09:55:36.178Z",
    "size": 2403,
    "path": "../public/_nuxt/DB0QM6CD.js"
  },
  "/_nuxt/DbcV6SZG.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"16ab-TKikAuT+pgX1pAx11XwqQDQ5ggI\"",
    "mtime": "2026-01-08T09:55:36.176Z",
    "size": 5803,
    "path": "../public/_nuxt/DbcV6SZG.js"
  },
  "/_nuxt/DbetLyNO.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"159-PYQ2+rwzYH8H7oyLVwKrfnTw0Po\"",
    "mtime": "2026-01-08T09:55:35.910Z",
    "size": 345,
    "path": "../public/_nuxt/DbetLyNO.js"
  },
  "/_nuxt/DbGQ4L-Y.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:36.235Z",
    "size": 153,
    "path": "../public/_nuxt/DbGQ4L-Y.js"
  },
  "/_nuxt/DCaFDZgL.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"314-kJXA+hR++4SKmJxEft8wGN60e6g\"",
    "mtime": "2026-01-08T09:55:37.024Z",
    "size": 788,
    "path": "../public/_nuxt/DCaFDZgL.js"
  },
  "/_nuxt/DcCNPdcA.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:37.081Z",
    "size": 153,
    "path": "../public/_nuxt/DcCNPdcA.js"
  },
  "/_nuxt/DCrovh13.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"587-gubMBawOpCQTGm6mUDNqu6W3DA4\"",
    "mtime": "2026-01-08T09:55:36.199Z",
    "size": 1415,
    "path": "../public/_nuxt/DCrovh13.js"
  },
  "/_nuxt/DD1AgU4x.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"187-PXjjWoe4ziSsieudr6A74e8q3rg\"",
    "mtime": "2026-01-08T09:55:36.136Z",
    "size": 391,
    "path": "../public/_nuxt/DD1AgU4x.js"
  },
  "/_nuxt/DdAiI2TK.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3d1-sL5NG0bNfjSflLVRQbSFk6C3UTA\"",
    "mtime": "2026-01-08T09:55:35.447Z",
    "size": 977,
    "path": "../public/_nuxt/DdAiI2TK.js"
  },
  "/_nuxt/DDmruA1z.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"ced-m10vDhTYJNw+AT1GX6qftvU0haE\"",
    "mtime": "2026-01-08T09:55:36.634Z",
    "size": 3309,
    "path": "../public/_nuxt/DDmruA1z.js"
  },
  "/_nuxt/DDpXQ54L.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5fd-tgyUfCf/7tD/dYInldm+JFwyDS0\"",
    "mtime": "2026-01-08T09:55:36.838Z",
    "size": 1533,
    "path": "../public/_nuxt/DDpXQ54L.js"
  },
  "/_nuxt/DDyo29ar.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1fda-g0VPM1PydtgjHJ1e7rVyemuTDu8\"",
    "mtime": "2026-01-08T09:55:36.673Z",
    "size": 8154,
    "path": "../public/_nuxt/DDyo29ar.js"
  },
  "/_nuxt/De1jtoLJ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"646f-Xs3XKH1R2z0ST2SFA4XQliFxUsk\"",
    "mtime": "2026-01-08T09:55:35.704Z",
    "size": 25711,
    "path": "../public/_nuxt/De1jtoLJ.js"
  },
  "/_nuxt/dedserver.QeUXvbIP.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"675-wvlReFGj2LzyOdGhXJh+5x9to2k\"",
    "mtime": "2026-01-08T09:55:34.995Z",
    "size": 1653,
    "path": "../public/_nuxt/dedserver.QeUXvbIP.css"
  },
  "/_nuxt/DeEHTIpi.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2294-3G/758jRNEJlZe2C+7YO6w2kRGQ\"",
    "mtime": "2026-01-08T09:55:35.894Z",
    "size": 8852,
    "path": "../public/_nuxt/DeEHTIpi.js"
  },
  "/_nuxt/DeIYnXPs.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d2-2AmXMMRbRI4N70dHFzEaBzH3Kls\"",
    "mtime": "2026-01-08T09:55:36.237Z",
    "size": 210,
    "path": "../public/_nuxt/DeIYnXPs.js"
  },
  "/_nuxt/DF0jtNnb.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2fac-4UthMDMzGUT0SohelsSRRdN+l9A\"",
    "mtime": "2026-01-08T09:55:36.004Z",
    "size": 12204,
    "path": "../public/_nuxt/DF0jtNnb.js"
  },
  "/_nuxt/DggaYE9A.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"595-XwStMm05FYPziX9RJGlQsDj9kmU\"",
    "mtime": "2026-01-08T09:55:35.765Z",
    "size": 1429,
    "path": "../public/_nuxt/DggaYE9A.js"
  },
  "/_nuxt/DGk8azRE.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"103a-l6rzhOFy3ce3mUcU1bfxmY1Mank\"",
    "mtime": "2026-01-08T09:55:37.128Z",
    "size": 4154,
    "path": "../public/_nuxt/DGk8azRE.js"
  },
  "/_nuxt/DGWGOF3p.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9825-fn8N1fjFNEq1r47ABzzLHc43zP4\"",
    "mtime": "2026-01-08T09:55:35.597Z",
    "size": 38949,
    "path": "../public/_nuxt/DGWGOF3p.js"
  },
  "/_nuxt/DHddoCYn.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"226b-/BKt0Bl2NAW8SAQNoTvG/kgxsT8\"",
    "mtime": "2026-01-08T09:55:36.639Z",
    "size": 8811,
    "path": "../public/_nuxt/DHddoCYn.js"
  },
  "/_nuxt/DHRQTVb0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:37.193Z",
    "size": 153,
    "path": "../public/_nuxt/DHRQTVb0.js"
  },
  "/_nuxt/DHvLe97t.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"670-O2PEMowfC7h6g8jKb/rr+4HcKos\"",
    "mtime": "2026-01-08T09:55:36.730Z",
    "size": 1648,
    "path": "../public/_nuxt/DHvLe97t.js"
  },
  "/_nuxt/DIi0niCd.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"e6-ZGXuxBtcRXL6Dak7FhitU5li8q8\"",
    "mtime": "2026-01-08T09:55:37.011Z",
    "size": 230,
    "path": "../public/_nuxt/DIi0niCd.js"
  },
  "/_nuxt/Dj5s9JEi.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"cf-SXHl0Z7duGQSvYzs+2IKnpXDVnM\"",
    "mtime": "2026-01-08T09:55:36.984Z",
    "size": 207,
    "path": "../public/_nuxt/Dj5s9JEi.js"
  },
  "/_nuxt/DJb44md5.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"16c-4aKyxdQzCAHhZnP33VsElyVJo6A\"",
    "mtime": "2026-01-08T09:55:36.984Z",
    "size": 364,
    "path": "../public/_nuxt/DJb44md5.js"
  },
  "/_nuxt/DjPVQi9T.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1c2a-mUXwAksSbmoXuZ+lFjwi1n961tg\"",
    "mtime": "2026-01-08T09:55:36.780Z",
    "size": 7210,
    "path": "../public/_nuxt/DjPVQi9T.js"
  },
  "/_nuxt/DJq0ib0N.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3c9-tnWFTyb9jkwsVA/CeihwBr9VhgI\"",
    "mtime": "2026-01-08T09:55:36.011Z",
    "size": 969,
    "path": "../public/_nuxt/DJq0ib0N.js"
  },
  "/_nuxt/DJYeXGwx.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a0-cNn5Y4iXgC0f7E7nu5h3RGtnOqU\"",
    "mtime": "2026-01-08T09:55:36.540Z",
    "size": 160,
    "path": "../public/_nuxt/DJYeXGwx.js"
  },
  "/_nuxt/Dkiza8-D.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"194-/qaJzpRxZY6Osm3GpcBa+nXAr/A\"",
    "mtime": "2026-01-08T09:55:36.595Z",
    "size": 404,
    "path": "../public/_nuxt/Dkiza8-D.js"
  },
  "/_nuxt/DKLcboQs.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4b8-VMs0uWFMDmx360lMrbq+n2Nv+pg\"",
    "mtime": "2026-01-08T09:55:36.083Z",
    "size": 1208,
    "path": "../public/_nuxt/DKLcboQs.js"
  },
  "/_nuxt/DL3kz6fk.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"30b-hm2O0ci39bO5M7giQH5pqe6lDNM\"",
    "mtime": "2026-01-08T09:55:35.911Z",
    "size": 779,
    "path": "../public/_nuxt/DL3kz6fk.js"
  },
  "/_nuxt/DlBbxLxe.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"101c-1GOe6ZZekIwjQlOsfEtlVhvbFH8\"",
    "mtime": "2026-01-08T09:55:36.073Z",
    "size": 4124,
    "path": "../public/_nuxt/DlBbxLxe.js"
  },
  "/_nuxt/DMahsAlm.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"155-I4t1ejs8JBZcF4XMDNLkjjo1F9w\"",
    "mtime": "2026-01-08T09:55:36.018Z",
    "size": 341,
    "path": "../public/_nuxt/DMahsAlm.js"
  },
  "/_nuxt/DmDg-CBe.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a0-cNn5Y4iXgC0f7E7nu5h3RGtnOqU\"",
    "mtime": "2026-01-08T09:55:36.604Z",
    "size": 160,
    "path": "../public/_nuxt/DmDg-CBe.js"
  },
  "/_nuxt/dnawoihdaio.Bb_DzRDU.png": {
    "type": "image/png",
    "etag": "\"ceb2-eG1cRHU964N19w1LioKhd/O+KRk\"",
    "mtime": "2026-01-08T09:55:34.828Z",
    "size": 52914,
    "path": "../public/_nuxt/dnawoihdaio.Bb_DzRDU.png"
  },
  "/_nuxt/DnbwENfp.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"af6-D2dE1TAGcnuKBLxiDz2+AdW3ZE4\"",
    "mtime": "2026-01-08T09:55:35.904Z",
    "size": 2806,
    "path": "../public/_nuxt/DnbwENfp.js"
  },
  "/_nuxt/DoqTXFcn.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"90-6JnMQiDzoHbfgkIteYF1jJm762E\"",
    "mtime": "2026-01-08T09:55:35.553Z",
    "size": 144,
    "path": "../public/_nuxt/DoqTXFcn.js"
  },
  "/_nuxt/DOqu_xcJ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"218-eeThpr7dQwGT+cjID226Is4Kuw0\"",
    "mtime": "2026-01-08T09:55:36.478Z",
    "size": 536,
    "path": "../public/_nuxt/DOqu_xcJ.js"
  },
  "/_nuxt/DoRNdPpD.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5df-6M12hRk5vl3UeaROWxkZIMofU0I\"",
    "mtime": "2026-01-08T09:55:36.670Z",
    "size": 1503,
    "path": "../public/_nuxt/DoRNdPpD.js"
  },
  "/_nuxt/Dp3ex8Gc.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"7a-VvchcJ/BehxcZqY2v234mgpJB0c\"",
    "mtime": "2026-01-08T09:55:37.057Z",
    "size": 122,
    "path": "../public/_nuxt/Dp3ex8Gc.js"
  },
  "/_nuxt/DP8Yccz1.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"7de-9kOfWkbeOhXpEWk2rsgupNPkzN8\"",
    "mtime": "2026-01-08T09:55:36.208Z",
    "size": 2014,
    "path": "../public/_nuxt/DP8Yccz1.js"
  },
  "/_nuxt/DPm-0G6R.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:36.965Z",
    "size": 153,
    "path": "../public/_nuxt/DPm-0G6R.js"
  },
  "/_nuxt/DPucPMrD.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d1b-I78Nb4nUGeo+q8w2kxaFV286N14\"",
    "mtime": "2026-01-08T09:55:35.752Z",
    "size": 3355,
    "path": "../public/_nuxt/DPucPMrD.js"
  },
  "/_nuxt/DPxY90Si.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"db-LQUrbPlnrzr/t/IXeXLkt1bRVQ4\"",
    "mtime": "2026-01-08T09:55:36.898Z",
    "size": 219,
    "path": "../public/_nuxt/DPxY90Si.js"
  },
  "/_nuxt/Dq967inO.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:37.155Z",
    "size": 153,
    "path": "../public/_nuxt/Dq967inO.js"
  },
  "/_nuxt/DQa2z3Iv.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"8e-S0yrEYrffkH1pBD4v2xbrVR2Ix8\"",
    "mtime": "2026-01-08T09:55:37.221Z",
    "size": 142,
    "path": "../public/_nuxt/DQa2z3Iv.js"
  },
  "/_nuxt/DqdAdFqV.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:36.242Z",
    "size": 153,
    "path": "../public/_nuxt/DqdAdFqV.js"
  },
  "/_nuxt/DqOdLQfM.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:36.204Z",
    "size": 153,
    "path": "../public/_nuxt/DqOdLQfM.js"
  },
  "/_nuxt/DQu8Jtng.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"50f-ktFLQdzTCl6cKrKt5INr8pL6Ek0\"",
    "mtime": "2026-01-08T09:55:36.035Z",
    "size": 1295,
    "path": "../public/_nuxt/DQu8Jtng.js"
  },
  "/_nuxt/DR96_qdh.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:36.478Z",
    "size": 153,
    "path": "../public/_nuxt/DR96_qdh.js"
  },
  "/_nuxt/DrMdOFEh.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a0-cNn5Y4iXgC0f7E7nu5h3RGtnOqU\"",
    "mtime": "2026-01-08T09:55:36.948Z",
    "size": 160,
    "path": "../public/_nuxt/DrMdOFEh.js"
  },
  "/_nuxt/ds.CSVRhBzS.jpg": {
    "type": "image/jpeg",
    "etag": "\"18baf-WDCD+/GPkZRAA+45sZ/0Zvg3XRQ\"",
    "mtime": "2026-01-08T09:55:34.832Z",
    "size": 101295,
    "path": "../public/_nuxt/ds.CSVRhBzS.jpg"
  },
  "/_nuxt/DtjzGobf.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"e8-Kkiu33EvHKJTK1fsjpdPx9MWB34\"",
    "mtime": "2026-01-08T09:55:35.948Z",
    "size": 232,
    "path": "../public/_nuxt/DtjzGobf.js"
  },
  "/_nuxt/DTM_cRYU.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a6-nTBGIEVt9GFh88OWdY/G4C2D9wM\"",
    "mtime": "2026-01-08T09:55:36.073Z",
    "size": 166,
    "path": "../public/_nuxt/DTM_cRYU.js"
  },
  "/_nuxt/DUK96FRB.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"358-jCYmZmdH6M9rAF3A0DXc1vSYlNw\"",
    "mtime": "2026-01-08T09:55:37.193Z",
    "size": 856,
    "path": "../public/_nuxt/DUK96FRB.js"
  },
  "/_nuxt/DUnVYulh.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"b10-SuKHB+trN/UZlOQQ3CuPpYwBq+w\"",
    "mtime": "2026-01-08T09:55:36.595Z",
    "size": 2832,
    "path": "../public/_nuxt/DUnVYulh.js"
  },
  "/_nuxt/DuuR_xpa.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"e2-jIfudK1iUtozSE7p5VxkXasJnGg\"",
    "mtime": "2026-01-08T09:55:36.133Z",
    "size": 226,
    "path": "../public/_nuxt/DuuR_xpa.js"
  },
  "/_nuxt/DUv_NEQ1.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1a4-qP9IdMHM1Wgw800fYMSpe4AfYSk\"",
    "mtime": "2026-01-08T09:55:36.073Z",
    "size": 420,
    "path": "../public/_nuxt/DUv_NEQ1.js"
  },
  "/_nuxt/Du_B1nGH.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4329-toVszqcDC48OpQqcKIhdWUVAEVw\"",
    "mtime": "2026-01-08T09:55:36.076Z",
    "size": 17193,
    "path": "../public/_nuxt/Du_B1nGH.js"
  },
  "/_nuxt/DVn8x6nn.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"12bd-S/AhP1zmTQVNBJmnhoS4Lr9+CA8\"",
    "mtime": "2026-01-08T09:55:36.308Z",
    "size": 4797,
    "path": "../public/_nuxt/DVn8x6nn.js"
  },
  "/_nuxt/DVx7e4ur.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"64-nX0/FdyVf6zuqLdBJSdo1S+3RWM\"",
    "mtime": "2026-01-08T09:55:36.180Z",
    "size": 100,
    "path": "../public/_nuxt/DVx7e4ur.js"
  },
  "/_nuxt/DW62r0iK.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"7b48e-G+73b5o6P2BJmYNpQ60Z8C0MkA0\"",
    "mtime": "2026-01-08T09:55:35.423Z",
    "size": 504974,
    "path": "../public/_nuxt/DW62r0iK.js"
  },
  "/_nuxt/DXcYhWRm.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1e02-F/LzW5omoe2ePMQkHjUlhucGguc\"",
    "mtime": "2026-01-08T09:55:36.833Z",
    "size": 7682,
    "path": "../public/_nuxt/DXcYhWRm.js"
  },
  "/_nuxt/Dxw_TBNu.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"193-6UKgU0SzCHMkmtpXQO53hGcLc04\"",
    "mtime": "2026-01-08T09:55:36.249Z",
    "size": 403,
    "path": "../public/_nuxt/Dxw_TBNu.js"
  },
  "/_nuxt/Dy8aEzXD.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"350-slZLgR131/0/byilRTVSxgSbzwY\"",
    "mtime": "2026-01-08T09:55:35.950Z",
    "size": 848,
    "path": "../public/_nuxt/Dy8aEzXD.js"
  },
  "/_nuxt/DyYim88F.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"27c-NuzlQpeJv/e+BDx9OhXnMJ4VJqM\"",
    "mtime": "2026-01-08T09:55:36.898Z",
    "size": 636,
    "path": "../public/_nuxt/DyYim88F.js"
  },
  "/_nuxt/Dz-fKbSX.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4b-ZaVkoqeAsT5oGR08zJQyGR1C5Oo\"",
    "mtime": "2026-01-08T09:55:35.628Z",
    "size": 75,
    "path": "../public/_nuxt/Dz-fKbSX.js"
  },
  "/_nuxt/Dz6jXdZo.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"910-3/EkFTHBepXejUz5twbYmFVfg2g\"",
    "mtime": "2026-01-08T09:55:36.318Z",
    "size": 2320,
    "path": "../public/_nuxt/Dz6jXdZo.js"
  },
  "/_nuxt/DziIq5Mr.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"33a-widd5qBxNdz6/VfJCpOM/hYybrg\"",
    "mtime": "2026-01-08T09:55:37.115Z",
    "size": 826,
    "path": "../public/_nuxt/DziIq5Mr.js"
  },
  "/_nuxt/D_FMNQoQ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"e8-EzMTZN5pM1qVRnMSGLuTrE/LDPw\"",
    "mtime": "2026-01-08T09:55:36.303Z",
    "size": 232,
    "path": "../public/_nuxt/D_FMNQoQ.js"
  },
  "/_nuxt/D_mQppXX.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5e2-RGjL1jHeCA1zHtN2FUsK8E7Ue+g\"",
    "mtime": "2026-01-08T09:55:35.794Z",
    "size": 1506,
    "path": "../public/_nuxt/D_mQppXX.js"
  },
  "/_nuxt/ecomm_banner-794c5f35.D1hAjOHA.jpg": {
    "type": "image/jpeg",
    "etag": "\"c76d-jVHnIQEi0fzfIubLyWQuHT8396I\"",
    "mtime": "2026-01-08T09:55:34.831Z",
    "size": 51053,
    "path": "../public/_nuxt/ecomm_banner-794c5f35.D1hAjOHA.jpg"
  },
  "/_nuxt/efoR8E0y.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9f9-6FRK66NZ6ujG5XdQ1nRqoI8kl28\"",
    "mtime": "2026-01-08T09:55:35.536Z",
    "size": 2553,
    "path": "../public/_nuxt/efoR8E0y.js"
  },
  "/_nuxt/el-alert.CGNjtr_4.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"c2a-zFL913+SCu62jTn99DF7fOadqCc\"",
    "mtime": "2026-01-08T09:55:34.991Z",
    "size": 3114,
    "path": "../public/_nuxt/el-alert.CGNjtr_4.css"
  },
  "/_nuxt/el-avatar.Ca9gIz_i.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"36e-cWB3FYKRlmRMpEMmJ6Xdr7MimAY\"",
    "mtime": "2026-01-08T09:55:34.919Z",
    "size": 878,
    "path": "../public/_nuxt/el-avatar.Ca9gIz_i.css"
  },
  "/_nuxt/el-card.BJ3sbP9B.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"35f-3DngZXWR7M6Y0nxZu6kDkn57CMU\"",
    "mtime": "2026-01-08T09:55:34.987Z",
    "size": 863,
    "path": "../public/_nuxt/el-card.BJ3sbP9B.css"
  },
  "/_nuxt/el-carousel.KSYmma1D.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"107b-7pKF3rQKyfvg0TLDUJWt2JS9t9E\"",
    "mtime": "2026-01-08T09:55:35.272Z",
    "size": 4219,
    "path": "../public/_nuxt/el-carousel.KSYmma1D.css"
  },
  "/_nuxt/el-checkbox.D-TbOrpm.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1933-tKm2D/A3hhtRhAk+JhOHCzgH+bE\"",
    "mtime": "2026-01-08T09:55:34.991Z",
    "size": 6451,
    "path": "../public/_nuxt/el-checkbox.D-TbOrpm.css"
  },
  "/_nuxt/el-collapse.49iVlY31.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1127-LAH9NeAPZ019zbONtU3yRX/nc50\"",
    "mtime": "2026-01-08T09:55:35.300Z",
    "size": 4391,
    "path": "../public/_nuxt/el-collapse.49iVlY31.css"
  },
  "/_nuxt/el-dropdown.DR0EaS2B.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1be5-FK9NpsYzxyLX9JicCTBRwsPPAu0\"",
    "mtime": "2026-01-08T09:55:34.914Z",
    "size": 7141,
    "path": "../public/_nuxt/el-dropdown.DR0EaS2B.css"
  },
  "/_nuxt/el-empty.BqhwQd7n.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"484-yurRL7B+PlJy/JxzNr5vT+5tG9I\"",
    "mtime": "2026-01-08T09:55:35.224Z",
    "size": 1156,
    "path": "../public/_nuxt/el-empty.BqhwQd7n.css"
  },
  "/_nuxt/el-form.C7mvLyhA.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1047-rFEHVYq0CTqPKk0pRYSi5m4f9k4\"",
    "mtime": "2026-01-08T09:55:34.985Z",
    "size": 4167,
    "path": "../public/_nuxt/el-form.C7mvLyhA.css"
  },
  "/_nuxt/el-image-viewer.QZIh28kC.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"a2a-S7Vxxp9O/q4ZQsk3OikyDUHCXNU\"",
    "mtime": "2026-01-08T09:55:34.956Z",
    "size": 2602,
    "path": "../public/_nuxt/el-image-viewer.QZIh28kC.css"
  },
  "/_nuxt/el-input-number.BsIJA5VT.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1027-/tfXtqIoAIXPYLir21LEL983jEs\"",
    "mtime": "2026-01-08T09:55:34.992Z",
    "size": 4135,
    "path": "../public/_nuxt/el-input-number.BsIJA5VT.css"
  },
  "/_nuxt/el-loading.x7H6yciF.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"64b-lOUrMvC6jy4bFAaVLPu9DN2aRMs\"",
    "mtime": "2026-01-08T09:55:34.990Z",
    "size": 1611,
    "path": "../public/_nuxt/el-loading.x7H6yciF.css"
  },
  "/_nuxt/el-menu.CLA52Vu_.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2899-MlP8lZRxfv3omWG+hR+H8HZCujw\"",
    "mtime": "2026-01-08T09:55:34.919Z",
    "size": 10393,
    "path": "../public/_nuxt/el-menu.CLA52Vu_.css"
  },
  "/_nuxt/el-pagination.C49Sr6Bb.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"19a0-7P6l99DlCJLNGa+8hcD6etVOujg\"",
    "mtime": "2026-01-08T09:55:34.987Z",
    "size": 6560,
    "path": "../public/_nuxt/el-pagination.C49Sr6Bb.css"
  },
  "/_nuxt/el-progress.Dw77gSi3.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"368d-hyY/JNWMQz9wiX3a3F9iOTHhmCc\"",
    "mtime": "2026-01-08T09:55:35.071Z",
    "size": 13965,
    "path": "../public/_nuxt/el-progress.Dw77gSi3.css"
  },
  "/_nuxt/el-radio.BdTlHqvI.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"10d4-aS9PKmFdtPN3/bm07ryVcuCQzrg\"",
    "mtime": "2026-01-08T09:55:35.085Z",
    "size": 4308,
    "path": "../public/_nuxt/el-radio.BdTlHqvI.css"
  },
  "/_nuxt/el-scrollbar.DgVM_IK3.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"52f-GGYkEyguhSa81PVnYeGqExThuso\"",
    "mtime": "2026-01-08T09:55:34.915Z",
    "size": 1327,
    "path": "../public/_nuxt/el-scrollbar.DgVM_IK3.css"
  },
  "/_nuxt/el-select.MZSSyEQ8.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2331-2OgWvcVTC4L13a/E4ordO1nJNNw\"",
    "mtime": "2026-01-08T09:55:34.960Z",
    "size": 9009,
    "path": "../public/_nuxt/el-select.MZSSyEQ8.css"
  },
  "/_nuxt/el-skeleton-item.ODRhKdw_.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"62c-Z70oou4h72R3UjVNdEvtbguuitc\"",
    "mtime": "2026-01-08T09:55:34.944Z",
    "size": 1580,
    "path": "../public/_nuxt/el-skeleton-item.ODRhKdw_.css"
  },
  "/_nuxt/el-slider.CnmVMuSd.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"ec6-rNCQJvL8kbjg0JSSwIofhblPVkk\"",
    "mtime": "2026-01-08T09:55:35.001Z",
    "size": 3782,
    "path": "../public/_nuxt/el-slider.CnmVMuSd.css"
  },
  "/_nuxt/el-table.CJiTj-Nr.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"4648-2zWl/qtjm0JWr5igiD2k1QPqQZc\"",
    "mtime": "2026-01-08T09:55:34.988Z",
    "size": 17992,
    "path": "../public/_nuxt/el-table.CJiTj-Nr.css"
  },
  "/_nuxt/el-tabs.D0xDbMlT.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"3923-usbpaCsEAnQQlcLdykFZfPUpgR8\"",
    "mtime": "2026-01-08T09:55:34.992Z",
    "size": 14627,
    "path": "../public/_nuxt/el-tabs.D0xDbMlT.css"
  },
  "/_nuxt/el-tag.5TqU4q48.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"158f-PFEyteqAYtYqnXCoDK8gWONmogE\"",
    "mtime": "2026-01-08T09:55:34.969Z",
    "size": 5519,
    "path": "../public/_nuxt/el-tag.5TqU4q48.css"
  },
  "/_nuxt/enterprise.CbtfR7ZQ.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1f3-jQ3GaC2o64CMxQfSTExUSr7cS0s\"",
    "mtime": "2026-01-08T09:55:35.069Z",
    "size": 499,
    "path": "../public/_nuxt/enterprise.CbtfR7ZQ.css"
  },
  "/_nuxt/entry.BQJYxgPP.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"509ab-HeKP6AQTtoFijz+xT32ZpLgrAiw\"",
    "mtime": "2026-01-08T09:55:34.892Z",
    "size": 330155,
    "path": "../public/_nuxt/entry.BQJYxgPP.css"
  },
  "/_nuxt/eR2rFusi.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"399-O563V4e0n63JWD4SzPWXcbOD0R0\"",
    "mtime": "2026-01-08T09:55:37.114Z",
    "size": 921,
    "path": "../public/_nuxt/eR2rFusi.js"
  },
  "/_nuxt/financial_banner-3823ba25.2FhnT5bZ.jpg": {
    "type": "image/jpeg",
    "etag": "\"f8b1-7hlgevYqolm8olTfTRXQU9bx3bg\"",
    "mtime": "2026-01-08T09:55:34.832Z",
    "size": 63665,
    "path": "../public/_nuxt/financial_banner-3823ba25.2FhnT5bZ.jpg"
  },
  "/_nuxt/footer.BEoVo9bG.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2f0-muO2XXyMN4BKR4EtHP85o3m8wuY\"",
    "mtime": "2026-01-08T09:55:35.336Z",
    "size": 752,
    "path": "../public/_nuxt/footer.BEoVo9bG.css"
  },
  "/_nuxt/Footer.C4RVPUSX.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1701-/BBi5PlUXf/CDCZFzOUTe/Bqzc4\"",
    "mtime": "2026-01-08T09:55:34.911Z",
    "size": 5889,
    "path": "../public/_nuxt/Footer.C4RVPUSX.css"
  },
  "/_nuxt/frz68yFE.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"735-gdKnvOBtAqMo2aPcqaVWGXj6Cik\"",
    "mtime": "2026-01-08T09:55:36.984Z",
    "size": 1845,
    "path": "../public/_nuxt/frz68yFE.js"
  },
  "/_nuxt/fuwu-background.Bb0O4vVn.jpg": {
    "type": "image/jpeg",
    "etag": "\"1481b-cqr8soQFkh/255LR5+TcBfvNfvQ\"",
    "mtime": "2026-01-08T09:55:34.832Z",
    "size": 83995,
    "path": "../public/_nuxt/fuwu-background.Bb0O4vVn.jpg"
  },
  "/_nuxt/FyOhGl60.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2308-+0MBYzcJeqwyCMj/iaNigylTczc\"",
    "mtime": "2026-01-08T09:55:36.076Z",
    "size": 8968,
    "path": "../public/_nuxt/FyOhGl60.js"
  },
  "/_nuxt/game.DSyAzjnc.jpg": {
    "type": "image/jpeg",
    "etag": "\"13269-90xme0Y9Xgh8/zLB8JLMPX8MesY\"",
    "mtime": "2026-01-08T09:55:34.834Z",
    "size": 78441,
    "path": "../public/_nuxt/game.DSyAzjnc.jpg"
  },
  "/_nuxt/game_banner-97cf5dc2.pV1cVMBu.jpg": {
    "type": "image/jpeg",
    "etag": "\"aa93-XSjgr9anGSGDAikFD5W5lVEEw90\"",
    "mtime": "2026-01-08T09:55:34.832Z",
    "size": 43667,
    "path": "../public/_nuxt/game_banner-97cf5dc2.pV1cVMBu.jpg"
  },
  "/_nuxt/GemF0xEE.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9eff4-sy+hfB6Hg8pBNEPDVGZGe4bfJa0\"",
    "mtime": "2026-01-08T09:55:35.957Z",
    "size": 651252,
    "path": "../public/_nuxt/GemF0xEE.js"
  },
  "/_nuxt/GpWqxg8m.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"80a-jkA5V1mEOYxfeA8RTpNHTwRVq2Q\"",
    "mtime": "2026-01-08T09:55:35.380Z",
    "size": 2058,
    "path": "../public/_nuxt/GpWqxg8m.js"
  },
  "/_nuxt/H-DNyG-q.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:36.673Z",
    "size": 153,
    "path": "../public/_nuxt/H-DNyG-q.js"
  },
  "/_nuxt/hgEfZ_BA.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"e4-Zch50NqwWZoVvTIvKuIb1yGrKOw\"",
    "mtime": "2026-01-08T09:55:36.205Z",
    "size": 228,
    "path": "../public/_nuxt/hgEfZ_BA.js"
  },
  "/_nuxt/hgi1Vh9N.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"47a-Wl6n5tOgDPJz/iJhOSK852OJbog\"",
    "mtime": "2026-01-08T09:55:35.911Z",
    "size": 1146,
    "path": "../public/_nuxt/hgi1Vh9N.js"
  },
  "/_nuxt/HoOzCBxA.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1c98-c0pPi90/w+Utsf8+sCSh+PNUfcM\"",
    "mtime": "2026-01-08T09:55:35.444Z",
    "size": 7320,
    "path": "../public/_nuxt/HoOzCBxA.js"
  },
  "/_nuxt/I92dx6Bz.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4a4-uNG/5x4W96sz7x1E27C5jtrJL2Q\"",
    "mtime": "2026-01-08T09:55:35.765Z",
    "size": 1188,
    "path": "../public/_nuxt/I92dx6Bz.js"
  },
  "/_nuxt/iHeader.BKUEQxPu.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"23b-/wcaTt//Fh/OAOjvdFZctU14pdY\"",
    "mtime": "2026-01-08T09:55:35.219Z",
    "size": 571,
    "path": "../public/_nuxt/iHeader.BKUEQxPu.css"
  },
  "/_nuxt/iMain.SHWsSR8m.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"69-7YbDf4B+hslS9SzCGLoCnSVFkP0\"",
    "mtime": "2026-01-08T09:55:35.223Z",
    "size": 105,
    "path": "../public/_nuxt/iMain.SHWsSR8m.css"
  },
  "/_nuxt/index.JuuJmxHt.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"a11e-vByuhjqRXi6hLXHTUGs1XH4KxLc\"",
    "mtime": "2026-01-08T09:55:34.991Z",
    "size": 41246,
    "path": "../public/_nuxt/index.JuuJmxHt.css"
  },
  "/_nuxt/iQ6PyZRJ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3df-maTl3x6jImdeEVidENJOfz2duI8\"",
    "mtime": "2026-01-08T09:55:35.538Z",
    "size": 991,
    "path": "../public/_nuxt/iQ6PyZRJ.js"
  },
  "/_nuxt/iqoowiYj.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4aaa-hZGcWZs8NCSy6/3MNWMEFirOkRA\"",
    "mtime": "2026-01-08T09:55:35.658Z",
    "size": 19114,
    "path": "../public/_nuxt/iqoowiYj.js"
  },
  "/_nuxt/jGTZVfz-.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1468-Sg72Fm+M09Ny55NJ9LQgmRV22sA\"",
    "mtime": "2026-01-08T09:55:36.693Z",
    "size": 5224,
    "path": "../public/_nuxt/jGTZVfz-.js"
  },
  "/_nuxt/jinrong.DYKZS0UM.jpg": {
    "type": "image/jpeg",
    "etag": "\"1164f-cCraAknxZ/W7OX52aldiBBhc1X4\"",
    "mtime": "2026-01-08T09:55:34.834Z",
    "size": 71247,
    "path": "../public/_nuxt/jinrong.DYKZS0UM.jpg"
  },
  "/_nuxt/JNYRP3jd.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"32d-ZHVj85IBNxZI6pCejYC0x43Iges\"",
    "mtime": "2026-01-08T09:55:37.083Z",
    "size": 813,
    "path": "../public/_nuxt/JNYRP3jd.js"
  },
  "/_nuxt/K4R5Edih.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"27c-lr2vmkePaibpablBpYZX7Fk2WHg\"",
    "mtime": "2026-01-08T09:55:36.759Z",
    "size": 636,
    "path": "../public/_nuxt/K4R5Edih.js"
  },
  "/_nuxt/kleCQSxG.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4d5-Qgun36J5sL6ZUg1J6I2N0rfClfM\"",
    "mtime": "2026-01-08T09:55:35.598Z",
    "size": 1237,
    "path": "../public/_nuxt/kleCQSxG.js"
  },
  "/_nuxt/kr8sSIPw.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:36.165Z",
    "size": 153,
    "path": "../public/_nuxt/kr8sSIPw.js"
  },
  "/_nuxt/krUMfnYu.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"731-0yizFBSnd6jS2nH6rnIjePgsOOE\"",
    "mtime": "2026-01-08T09:55:36.305Z",
    "size": 1841,
    "path": "../public/_nuxt/krUMfnYu.js"
  },
  "/_nuxt/ktQwIudM.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1222-dGdhPrzY1syiHnoNBrMGIE6iFuM\"",
    "mtime": "2026-01-08T09:55:36.762Z",
    "size": 4642,
    "path": "../public/_nuxt/ktQwIudM.js"
  },
  "/_nuxt/l0sNRNKZ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1-rcg7GeeTSRscbqD9i0bNnzLlkvw\"",
    "mtime": "2026-01-08T09:55:35.628Z",
    "size": 1,
    "path": "../public/_nuxt/l0sNRNKZ.js"
  },
  "/_nuxt/L4JUrGg6.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"18d-qrwVzeFhdSiUcU5n8sDAQHVortA\"",
    "mtime": "2026-01-08T09:55:35.444Z",
    "size": 397,
    "path": "../public/_nuxt/L4JUrGg6.js"
  },
  "/_nuxt/lc3uqZ-X.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"af6-nVdLHsISTdI0+ieSsw/ta5iaTxw\"",
    "mtime": "2026-01-08T09:55:35.794Z",
    "size": 2806,
    "path": "../public/_nuxt/lc3uqZ-X.js"
  },
  "/_nuxt/left-brand.B56pACQg.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2fd-kGyx8iuok4mPaHSs2MgnmK31e4w\"",
    "mtime": "2026-01-08T09:55:35.227Z",
    "size": 765,
    "path": "../public/_nuxt/left-brand.B56pACQg.css"
  },
  "/_nuxt/left-brand.CEKJpZVA.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2fd-93yl09Ltta3AEdu7N6BeZeALQjA\"",
    "mtime": "2026-01-08T09:55:35.259Z",
    "size": 765,
    "path": "../public/_nuxt/left-brand.CEKJpZVA.css"
  },
  "/_nuxt/left-brand.Cxz8JdBG.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2fd-lTtotgNENXVw/X4jfajBN8DTcoo\"",
    "mtime": "2026-01-08T09:55:35.366Z",
    "size": 765,
    "path": "../public/_nuxt/left-brand.Cxz8JdBG.css"
  },
  "/_nuxt/livePay.BwIiExE2.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"545-znzRwwuQljDMNkcEl8jBz46YZzs\"",
    "mtime": "2026-01-08T09:55:35.136Z",
    "size": 1349,
    "path": "../public/_nuxt/livePay.BwIiExE2.css"
  },
  "/_nuxt/livePayHistory.BlpgBT8-.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"364-knN2JPv3sYooZvowijvA8u6Hx6Q\"",
    "mtime": "2026-01-08T09:55:35.152Z",
    "size": 868,
    "path": "../public/_nuxt/livePayHistory.BlpgBT8-.css"
  },
  "/_nuxt/login-by-phone.BtYrfXfZ.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"63b-2nffISxcEW4yQZzViwkPMeAl6pM\"",
    "mtime": "2026-01-08T09:55:35.273Z",
    "size": 1595,
    "path": "../public/_nuxt/login-by-phone.BtYrfXfZ.css"
  },
  "/_nuxt/login-by-phone.ztQ99IFx.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"63b-5MrH2HB0qjq02bO6vfhXpq7p2Cs\"",
    "mtime": "2026-01-08T09:55:35.226Z",
    "size": 1595,
    "path": "../public/_nuxt/login-by-phone.ztQ99IFx.css"
  },
  "/_nuxt/login-by-pwd.Cm-XwkAG.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"61c-NTS7QTvORq5kk0BBiVFSgOkJlW8\"",
    "mtime": "2026-01-08T09:55:35.298Z",
    "size": 1564,
    "path": "../public/_nuxt/login-by-pwd.Cm-XwkAG.css"
  },
  "/_nuxt/login-by-pwd.CN3aAU9Y.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"633-5rppYgCiaKBzcoNz5YuldVEkogQ\"",
    "mtime": "2026-01-08T09:55:35.247Z",
    "size": 1587,
    "path": "../public/_nuxt/login-by-pwd.CN3aAU9Y.css"
  },
  "/_nuxt/login-by-wx.C8vzhCz3.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2ee-fdVSmVhDXOPgEs1re1bff44ROpM\"",
    "mtime": "2026-01-08T09:55:35.247Z",
    "size": 750,
    "path": "../public/_nuxt/login-by-wx.C8vzhCz3.css"
  },
  "/_nuxt/login-by-wx.CSRncB9Z.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2ee-QQGp7JbC6JlESKKSURdmGikQiR4\"",
    "mtime": "2026-01-08T09:55:35.297Z",
    "size": 750,
    "path": "../public/_nuxt/login-by-wx.CSRncB9Z.css"
  },
  "/_nuxt/login-form.Bc9eO32A.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"294-iczYS2mb8Bj0XaZyC2X0Xye131I\"",
    "mtime": "2026-01-08T09:55:35.297Z",
    "size": 660,
    "path": "../public/_nuxt/login-form.Bc9eO32A.css"
  },
  "/_nuxt/login-form.BhwD7nkH.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"294-YhBVcxpP7/tb/Deh1ZH/20pFXI4\"",
    "mtime": "2026-01-08T09:55:35.250Z",
    "size": 660,
    "path": "../public/_nuxt/login-form.BhwD7nkH.css"
  },
  "/_nuxt/lrI366Ey.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1991-ZcDhHNTDlt4N81rt38I4Edy2bAo\"",
    "mtime": "2026-01-08T09:55:35.847Z",
    "size": 6545,
    "path": "../public/_nuxt/lrI366Ey.js"
  },
  "/_nuxt/LTPwiZ9g.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3a7-6CLwgNtQWH6M/LLFmijTN1igltM\"",
    "mtime": "2026-01-08T09:55:35.655Z",
    "size": 935,
    "path": "../public/_nuxt/LTPwiZ9g.js"
  },
  "/_nuxt/lxySrXKq.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"69-tZCWdDoKczD2rp1bo2MxNldwlQw\"",
    "mtime": "2026-01-08T09:55:37.057Z",
    "size": 105,
    "path": "../public/_nuxt/lxySrXKq.js"
  },
  "/_nuxt/m1.CKogegg-.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"263-gMMOJV7E21HUDAPVJrxbZe2bUcw\"",
    "mtime": "2026-01-08T09:55:35.000Z",
    "size": 611,
    "path": "../public/_nuxt/m1.CKogegg-.css"
  },
  "/_nuxt/m1.JH4FsANk.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"263-G9LDnpswslY3x75HhAeGNJ6ygT0\"",
    "mtime": "2026-01-08T09:55:35.152Z",
    "size": 611,
    "path": "../public/_nuxt/m1.JH4FsANk.css"
  },
  "/_nuxt/m2.BSk-exSB.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"24-X+IKf0gFc99SFj+gDGCxsyxQ2fI\"",
    "mtime": "2026-01-08T09:55:35.155Z",
    "size": 36,
    "path": "../public/_nuxt/m2.BSk-exSB.css"
  },
  "/_nuxt/m2.VVJDY2p7.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"24-RVM3Nj1qA+AbM4y3oyxlke+wrZU\"",
    "mtime": "2026-01-08T09:55:35.049Z",
    "size": 36,
    "path": "../public/_nuxt/m2.VVJDY2p7.css"
  },
  "/_nuxt/m3.B96Rd_In.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"441-DybtkAmSBJQoeQuJ+/TLqSeJLBs\"",
    "mtime": "2026-01-08T09:55:35.154Z",
    "size": 1089,
    "path": "../public/_nuxt/m3.B96Rd_In.css"
  },
  "/_nuxt/m4.4vMPGeRI.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"60-kLYLQ9C3s84yeA3Ic8Ze6j5cOEw\"",
    "mtime": "2026-01-08T09:55:35.153Z",
    "size": 96,
    "path": "../public/_nuxt/m4.4vMPGeRI.css"
  },
  "/_nuxt/m4.WJ-by8_s.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"60-+a/lI0jno6hPYP/PckpPveDmwRA\"",
    "mtime": "2026-01-08T09:55:35.069Z",
    "size": 96,
    "path": "../public/_nuxt/m4.WJ-by8_s.css"
  },
  "/_nuxt/m7.DDta-2R0.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"b9-xHKhJ0imdXUu46UudmPiI1e56+s\"",
    "mtime": "2026-01-08T09:55:35.157Z",
    "size": 185,
    "path": "../public/_nuxt/m7.DDta-2R0.css"
  },
  "/_nuxt/m7.JsSdgskJ.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"b9-nDLZg6luoXaF/PMItVemUg4rTSU\"",
    "mtime": "2026-01-08T09:55:35.067Z",
    "size": 185,
    "path": "../public/_nuxt/m7.JsSdgskJ.css"
  },
  "/_nuxt/m7IwGKZF.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:36.209Z",
    "size": 153,
    "path": "../public/_nuxt/m7IwGKZF.js"
  },
  "/_nuxt/m8.Bd3Ryyj6.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"b1-95FVY9RzAgqV0Esjb4YdLcHnsyM\"",
    "mtime": "2026-01-08T09:55:35.069Z",
    "size": 177,
    "path": "../public/_nuxt/m8.Bd3Ryyj6.css"
  },
  "/_nuxt/m8.BIBFNHpq.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"b1-LBCfsjpT4eU+JbC1PSSrKPHnZm0\"",
    "mtime": "2026-01-08T09:55:35.157Z",
    "size": 177,
    "path": "../public/_nuxt/m8.BIBFNHpq.css"
  },
  "/_nuxt/m9.BH0NwZd5.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1f6-/1/D0yc/hYHxKI2mey5RXq+6bn0\"",
    "mtime": "2026-01-08T09:55:35.158Z",
    "size": 502,
    "path": "../public/_nuxt/m9.BH0NwZd5.css"
  },
  "/_nuxt/m9.Cw1ud1HO.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1f6-/0EDamMwa0rpMjMxFeyMMuAw0VY\"",
    "mtime": "2026-01-08T09:55:35.070Z",
    "size": 502,
    "path": "../public/_nuxt/m9.Cw1ud1HO.css"
  },
  "/_nuxt/mainB.CkKpd6r5.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"9dc-NLt7IwJtucjoVkwiCJ0MnXTG9kA\"",
    "mtime": "2026-01-08T09:55:35.224Z",
    "size": 2524,
    "path": "../public/_nuxt/mainB.CkKpd6r5.css"
  },
  "/_nuxt/mainM.WEb_2Shl.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"5f8-Y/ieSaA8x/75PQdI+vG/pFnHpAc\"",
    "mtime": "2026-01-08T09:55:35.223Z",
    "size": 1528,
    "path": "../public/_nuxt/mainM.WEb_2Shl.css"
  },
  "/_nuxt/maintop.DkF4g4TM.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"887-nXjYFITnfjCDp8jd6eGxt8Clm1w\"",
    "mtime": "2026-01-08T09:55:35.228Z",
    "size": 2183,
    "path": "../public/_nuxt/maintop.DkF4g4TM.css"
  },
  "/_nuxt/mobile_banner-d07c2edf.Dgy4Uf4P.jpg": {
    "type": "image/jpeg",
    "etag": "\"bfdf-swsB4MjzVvZlIyxjxpI8SfSw000\"",
    "mtime": "2026-01-08T09:55:34.831Z",
    "size": 49119,
    "path": "../public/_nuxt/mobile_banner-d07c2edf.Dgy4Uf4P.jpg"
  },
  "/_nuxt/mpootGKV.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"15b7-wobGMHKZD1nchCOnI5+7MYcVjK8\"",
    "mtime": "2026-01-08T09:55:35.555Z",
    "size": 5559,
    "path": "../public/_nuxt/mpootGKV.js"
  },
  "/_nuxt/msg-dialog.BD2uVxOR.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"f90-HCTCuV3hriaYze8CNz+L4J5rd78\"",
    "mtime": "2026-01-08T09:55:35.188Z",
    "size": 3984,
    "path": "../public/_nuxt/msg-dialog.BD2uVxOR.css"
  },
  "/_nuxt/MwuBSJ_j.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"25d5-JYPR1GRQaTndnrLwz5cgat8ODDo\"",
    "mtime": "2026-01-08T09:55:36.596Z",
    "size": 9685,
    "path": "../public/_nuxt/MwuBSJ_j.js"
  },
  "/_nuxt/my-container.C2AasDxc.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"4ea-uti/gKw1PMw5ZWgOfSHUjMhXhJ8\"",
    "mtime": "2026-01-08T09:55:35.378Z",
    "size": 1258,
    "path": "../public/_nuxt/my-container.C2AasDxc.css"
  },
  "/_nuxt/MypPydv0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5aa-NRwczy0Uw9j12yWvFmPOE2COvHM\"",
    "mtime": "2026-01-08T09:55:36.449Z",
    "size": 1450,
    "path": "../public/_nuxt/MypPydv0.js"
  },
  "/_nuxt/m_uQPCy6.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"93-uPyHYy4JMhEeEXF4AZMMMSkKi5w\"",
    "mtime": "2026-01-08T09:55:37.157Z",
    "size": 147,
    "path": "../public/_nuxt/m_uQPCy6.js"
  },
  "/_nuxt/n2jzKFdn.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"dd0-atlYNJE7SxpGobPrCIiWzffETZ0\"",
    "mtime": "2026-01-08T09:55:36.357Z",
    "size": 3536,
    "path": "../public/_nuxt/n2jzKFdn.js"
  },
  "/_nuxt/NetworkConfiguration-dialog.CQNpEldn.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"a9-BWCpTAEEtdaRyTaj+cgqJUGsWms\"",
    "mtime": "2026-01-08T09:55:34.911Z",
    "size": 169,
    "path": "../public/_nuxt/NetworkConfiguration-dialog.CQNpEldn.css"
  },
  "/_nuxt/NetworkConfiguration-dialog.nBfTfLGM.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"a9-3tja/AMbgE3O3BUL+TO5VIUOo9g\"",
    "mtime": "2026-01-08T09:55:35.069Z",
    "size": 169,
    "path": "../public/_nuxt/NetworkConfiguration-dialog.nBfTfLGM.css"
  },
  "/_nuxt/NsN2PcWg.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"f1e-ojIwRySixTxDN8/502+3DMg44xU\"",
    "mtime": "2026-01-08T09:55:36.022Z",
    "size": 3870,
    "path": "../public/_nuxt/NsN2PcWg.js"
  },
  "/_nuxt/ohZYmAhY.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"6c1-26oKcYVD+7nNTm6GZaJ79JPCbWw\"",
    "mtime": "2026-01-08T09:55:36.827Z",
    "size": 1729,
    "path": "../public/_nuxt/ohZYmAhY.js"
  },
  "/_nuxt/okH5muHf.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"c50-jv527AN7Yr9Z4kMAmZWsufje82c\"",
    "mtime": "2026-01-08T09:55:36.780Z",
    "size": 3152,
    "path": "../public/_nuxt/okH5muHf.js"
  },
  "/_nuxt/order-detial.Bv-WRr7p.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"4f-Cn+/LuchX/V6kRd6rm2ZFEWr/eE\"",
    "mtime": "2026-01-08T09:55:35.081Z",
    "size": 79,
    "path": "../public/_nuxt/order-detial.Bv-WRr7p.css"
  },
  "/_nuxt/order-table.CjRBr1wv.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"350-7CGWHCaXzx7oOUU4SEyEEC0t6DQ\"",
    "mtime": "2026-01-08T09:55:35.081Z",
    "size": 848,
    "path": "../public/_nuxt/order-table.CjRBr1wv.css"
  },
  "/_nuxt/P5rRXYQL.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4e-Abjg3CQ2fz198Ebh7YVxlBLMqaM\"",
    "mtime": "2026-01-08T09:55:37.020Z",
    "size": 78,
    "path": "../public/_nuxt/P5rRXYQL.js"
  },
  "/_nuxt/pBVuGVaQ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"472-bMgZnpGCvcFgAjG1orV2loMV4IQ\"",
    "mtime": "2026-01-08T09:55:36.258Z",
    "size": 1138,
    "path": "../public/_nuxt/pBVuGVaQ.js"
  },
  "/_nuxt/personal.B0PWm5_3.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1bb-ZCA2dRyhllqfI2+ve6tJdOK/AUw\"",
    "mtime": "2026-01-08T09:55:35.151Z",
    "size": 443,
    "path": "../public/_nuxt/personal.B0PWm5_3.css"
  },
  "/_nuxt/PpnDTKt-.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"910-6icaxz8oaxwztQG/sl1Zm1BO524\"",
    "mtime": "2026-01-08T09:55:36.022Z",
    "size": 2320,
    "path": "../public/_nuxt/PpnDTKt-.js"
  },
  "/_nuxt/PromotionalBackground.F5k9AhmN.png": {
    "type": "image/png",
    "etag": "\"2da5e-D7TLLaingZR7CsN0goRuwlsQ3bo\"",
    "mtime": "2026-01-08T09:55:34.831Z",
    "size": 186974,
    "path": "../public/_nuxt/PromotionalBackground.F5k9AhmN.png"
  },
  "/_nuxt/QIqVRUnP.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"381a-7ZuUW02yM2MegSgp0fzukGGpmjA\"",
    "mtime": "2026-01-08T09:55:35.598Z",
    "size": 14362,
    "path": "../public/_nuxt/QIqVRUnP.js"
  },
  "/_nuxt/qLN-zDbg.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"c7b-Djz4vRHcocpLFJcwDsBGdUHxN1o\"",
    "mtime": "2026-01-08T09:55:36.537Z",
    "size": 3195,
    "path": "../public/_nuxt/qLN-zDbg.js"
  },
  "/_nuxt/region.BqN2vm6F.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"33b-Vk3T0RjsYfmsobPnW+NDcCzxQ8w\"",
    "mtime": "2026-01-08T09:55:35.338Z",
    "size": 827,
    "path": "../public/_nuxt/region.BqN2vm6F.css"
  },
  "/_nuxt/region.DGSTW2Mt.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"b4-J6EpU3wj29bPKI4A+fujPKYW3fQ\"",
    "mtime": "2026-01-08T09:55:35.303Z",
    "size": 180,
    "path": "../public/_nuxt/region.DGSTW2Mt.css"
  },
  "/_nuxt/regist-form.C-gjFI_V.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"24c-hNhl4OdaoODNPd2GUf8mxZUkza8\"",
    "mtime": "2026-01-08T09:55:35.377Z",
    "size": 588,
    "path": "../public/_nuxt/regist-form.C-gjFI_V.css"
  },
  "/_nuxt/regist-form.DDYLWYUs.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"683-YK1RRZJd6iTPYMqd4Ro5YSvG+kA\"",
    "mtime": "2026-01-08T09:55:35.366Z",
    "size": 1667,
    "path": "../public/_nuxt/regist-form.DDYLWYUs.css"
  },
  "/_nuxt/reinstall-server.aFsEe_-n.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"237-MSICK7oIc1XyconKGlT5bYEJ4FE\"",
    "mtime": "2026-01-08T09:55:34.996Z",
    "size": 567,
    "path": "../public/_nuxt/reinstall-server.aFsEe_-n.css"
  },
  "/_nuxt/reinstall-server.Czp8bKK8.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"237-tKQaTKRdWj59WOW9IfixoR4yJGg\"",
    "mtime": "2026-01-08T09:55:34.990Z",
    "size": 567,
    "path": "../public/_nuxt/reinstall-server.Czp8bKK8.css"
  },
  "/_nuxt/renewal-dialog.CeilhA4p.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"411-ow0N1Ek7ZKmINNEdS3oyghH0X/w\"",
    "mtime": "2026-01-08T09:55:34.996Z",
    "size": 1041,
    "path": "../public/_nuxt/renewal-dialog.CeilhA4p.css"
  },
  "/_nuxt/resetPws.BovKW2es.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"237-0u9rJgaGEI7ub2bgszsmFCDs/JE\"",
    "mtime": "2026-01-08T09:55:34.993Z",
    "size": 567,
    "path": "../public/_nuxt/resetPws.BovKW2es.css"
  },
  "/_nuxt/resetPws.K4CV6trm.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"237-41VVFnFMEKlmOQosHz7KVLczYgQ\"",
    "mtime": "2026-01-08T09:55:34.994Z",
    "size": 567,
    "path": "../public/_nuxt/resetPws.K4CV6trm.css"
  },
  "/_nuxt/RTmBEm9_.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5c4-tKYZWdL1kbv25Ug5cZrC+Kn1Fr0\"",
    "mtime": "2026-01-08T09:55:36.578Z",
    "size": 1476,
    "path": "../public/_nuxt/RTmBEm9_.js"
  },
  "/_nuxt/RVzafNRr.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:37.027Z",
    "size": 153,
    "path": "../public/_nuxt/RVzafNRr.js"
  },
  "/_nuxt/safe.BQrcczKm.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"110-37k6Jh5vkToKJgjYOFM3cAxKIf0\"",
    "mtime": "2026-01-08T09:55:35.151Z",
    "size": 272,
    "path": "../public/_nuxt/safe.BQrcczKm.css"
  },
  "/_nuxt/server-footer.BG4hEnTW.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2df-LqbjtpQwTnFciy50Jp1DcvmJufM\"",
    "mtime": "2026-01-08T09:55:35.310Z",
    "size": 735,
    "path": "../public/_nuxt/server-footer.BG4hEnTW.css"
  },
  "/_nuxt/server-table.BGazVcDu.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"8aa-BkpQA+PlYI3eATLtclu9eNOpBLs\"",
    "mtime": "2026-01-08T09:55:34.911Z",
    "size": 2218,
    "path": "../public/_nuxt/server-table.BGazVcDu.css"
  },
  "/_nuxt/server-table.w5J8WBnB.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"8aa-z8jS2qCnnLZcKaiTyd/GZpDBopk\"",
    "mtime": "2026-01-08T09:55:34.911Z",
    "size": 2218,
    "path": "../public/_nuxt/server-table.w5J8WBnB.css"
  },
  "/_nuxt/service-error.ByZIPmgv.svg": {
    "type": "image/svg+xml",
    "etag": "\"12750-Bm6qcGIfXu+I+SfTLPW7MjrY7as\"",
    "mtime": "2026-01-08T09:55:34.836Z",
    "size": 75600,
    "path": "../public/_nuxt/service-error.ByZIPmgv.svg"
  },
  "/_nuxt/service-list-table.ETT49QE_.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1e0-PCZEer0GF31haNO1xXhMMZvtWg8\"",
    "mtime": "2026-01-08T09:55:35.191Z",
    "size": 480,
    "path": "../public/_nuxt/service-list-table.ETT49QE_.css"
  },
  "/_nuxt/SGs0okls.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"135-/5qc0mxtOHJSlqO9ncty+Uc+dNY\"",
    "mtime": "2026-01-08T09:55:35.703Z",
    "size": 309,
    "path": "../public/_nuxt/SGs0okls.js"
  },
  "/_nuxt/skMDLkMf.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"64a-xJnEc6cj/5gYz8trzoEV9vOxzNw\"",
    "mtime": "2026-01-08T09:55:36.639Z",
    "size": 1610,
    "path": "../public/_nuxt/skMDLkMf.js"
  },
  "/_nuxt/ss06JL62.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4b6-l69R0LpUKAewQcopzqHGPauns+w\"",
    "mtime": "2026-01-08T09:55:37.023Z",
    "size": 1206,
    "path": "../public/_nuxt/ss06JL62.js"
  },
  "/_nuxt/style.eeU_1Ohb.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"7f4-cE1h01jQI9R8JXzK9tgLiRMbtYM\"",
    "mtime": "2026-01-08T09:55:35.072Z",
    "size": 2036,
    "path": "../public/_nuxt/style.eeU_1Ohb.css"
  },
  "/_nuxt/SvT5UZIJ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3b1-ihGhWb0y5Exu4D4hcMykB+iHKVo\"",
    "mtime": "2026-01-08T09:55:35.768Z",
    "size": 945,
    "path": "../public/_nuxt/SvT5UZIJ.js"
  },
  "/_nuxt/SWHbBQoy.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"b70-5sgo+LCpJOktP4TvXKn7GsaZ5pU\"",
    "mtime": "2026-01-08T09:55:36.466Z",
    "size": 2928,
    "path": "../public/_nuxt/SWHbBQoy.js"
  },
  "/_nuxt/system.DiA105GV.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"b4-9d2LoXwYE+yQ8zrJDXXB3jd+Rag\"",
    "mtime": "2026-01-08T09:55:35.338Z",
    "size": 180,
    "path": "../public/_nuxt/system.DiA105GV.css"
  },
  "/_nuxt/system.Q5aXabDE.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"b4-lJfTfZzRAAgP6JIw+i6f4QpwXO8\"",
    "mtime": "2026-01-08T09:55:35.311Z",
    "size": 180,
    "path": "../public/_nuxt/system.Q5aXabDE.css"
  },
  "/_nuxt/table.DlJ6z3Ef.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"350-65eW8/osU4rzB2NpJZQ14N8l2e0\"",
    "mtime": "2026-01-08T09:55:35.072Z",
    "size": 848,
    "path": "../public/_nuxt/table.DlJ6z3Ef.css"
  },
  "/_nuxt/template1.agVRj0WV.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-Pw2TGcZAyyXUEfNJspqJx0yfMF8\"",
    "mtime": "2026-01-08T09:55:35.151Z",
    "size": 83,
    "path": "../public/_nuxt/template1.agVRj0WV.css"
  },
  "/_nuxt/template1.B5EhA8KZ.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-nnT7k9W6j8UtSpBEcrJjWAz0oYQ\"",
    "mtime": "2026-01-08T09:55:35.069Z",
    "size": 83,
    "path": "../public/_nuxt/template1.B5EhA8KZ.css"
  },
  "/_nuxt/template1.BcXOYPkq.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-CEr/ChzxWj1vzKZGIuSD0FYpfmg\"",
    "mtime": "2026-01-08T09:55:34.911Z",
    "size": 83,
    "path": "../public/_nuxt/template1.BcXOYPkq.css"
  },
  "/_nuxt/template1.bpeKf_wv.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"f9-PiMQNQ9vaDgGqwsgW1T5Vy6qQmw\"",
    "mtime": "2026-01-08T09:55:35.298Z",
    "size": 249,
    "path": "../public/_nuxt/template1.bpeKf_wv.css"
  },
  "/_nuxt/template1.BvEXhGLu.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"11db-8SYUMhJVUUF02469l5fQgyU/UwI\"",
    "mtime": "2026-01-08T09:55:34.911Z",
    "size": 4571,
    "path": "../public/_nuxt/template1.BvEXhGLu.css"
  },
  "/_nuxt/template1.BXRed6oG.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-8PlkR0HlexKVOCegTatxB9TOKJc\"",
    "mtime": "2026-01-08T09:55:35.076Z",
    "size": 83,
    "path": "../public/_nuxt/template1.BXRed6oG.css"
  },
  "/_nuxt/template1.C-9_1zNu.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-65DX3rCnQX125oJDgrtsBiW5Tec\"",
    "mtime": "2026-01-08T09:55:35.069Z",
    "size": 83,
    "path": "../public/_nuxt/template1.C-9_1zNu.css"
  },
  "/_nuxt/template1.C0E4tpRb.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-eQcUB2RNdrnYp+D0qR1czCRW7Ks\"",
    "mtime": "2026-01-08T09:55:35.118Z",
    "size": 83,
    "path": "../public/_nuxt/template1.C0E4tpRb.css"
  },
  "/_nuxt/template1.C3bEcknW.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-XW+c3rTcvgiMPD315KU+d5cVYFo\"",
    "mtime": "2026-01-08T09:55:35.226Z",
    "size": 83,
    "path": "../public/_nuxt/template1.C3bEcknW.css"
  },
  "/_nuxt/template1.CEQsMt8e.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-km9fULkLeEJ5OOTIAKzMdSBeqo8\"",
    "mtime": "2026-01-08T09:55:35.152Z",
    "size": 83,
    "path": "../public/_nuxt/template1.CEQsMt8e.css"
  },
  "/_nuxt/template1.CEuQELBx.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-XYFULKwXvSgqSBfNR6r/X/zUHT4\"",
    "mtime": "2026-01-08T09:55:35.082Z",
    "size": 83,
    "path": "../public/_nuxt/template1.CEuQELBx.css"
  },
  "/_nuxt/template1.CK-RS1e8.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"f9-soT2ExYwwu9rYTf5Q2VCDsIlHmg\"",
    "mtime": "2026-01-08T09:55:35.371Z",
    "size": 249,
    "path": "../public/_nuxt/template1.CK-RS1e8.css"
  },
  "/_nuxt/template1.CLADFzHJ.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"68-FhxQDn4AJRGrw44M164HM3S0HM4\"",
    "mtime": "2026-01-08T09:55:34.911Z",
    "size": 104,
    "path": "../public/_nuxt/template1.CLADFzHJ.css"
  },
  "/_nuxt/template1.CP_3jGQR.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"f9-DyRH0RkEwIDPFhIVeipXEJcEoRU\"",
    "mtime": "2026-01-08T09:55:35.257Z",
    "size": 249,
    "path": "../public/_nuxt/template1.CP_3jGQR.css"
  },
  "/_nuxt/template1.CxvBF7OR.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"753-PNcJBe4Ydoex+mbeBBMjIpVRt5A\"",
    "mtime": "2026-01-08T09:55:35.321Z",
    "size": 1875,
    "path": "../public/_nuxt/template1.CxvBF7OR.css"
  },
  "/_nuxt/template1.DESZA3Up.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"68-mP+WBZ/cnnPlfotL0HWxgh/6zHk\"",
    "mtime": "2026-01-08T09:55:34.911Z",
    "size": 104,
    "path": "../public/_nuxt/template1.DESZA3Up.css"
  },
  "/_nuxt/template1.DfiyP5-D.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-wXKSpn1DKNiFl/szPNkxbeKSR9U\"",
    "mtime": "2026-01-08T09:55:35.176Z",
    "size": 83,
    "path": "../public/_nuxt/template1.DfiyP5-D.css"
  },
  "/_nuxt/template1.DHek2L2d.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-BZA8svf3K8EElS0x4StwiISZL/A\"",
    "mtime": "2026-01-08T09:55:35.219Z",
    "size": 83,
    "path": "../public/_nuxt/template1.DHek2L2d.css"
  },
  "/_nuxt/template1.DOu0TEpe.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"753-UjhjuBsgmAQ7F7VqZggl5SGPq4A\"",
    "mtime": "2026-01-08T09:55:35.341Z",
    "size": 1875,
    "path": "../public/_nuxt/template1.DOu0TEpe.css"
  },
  "/_nuxt/template1.G_XZ9WjG.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-hpggbMXS/zJT33fCMrX6mBLeS3U\"",
    "mtime": "2026-01-08T09:55:35.191Z",
    "size": 83,
    "path": "../public/_nuxt/template1.G_XZ9WjG.css"
  },
  "/_nuxt/template1._iHuS0zI.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-deMhrfXv+5A+yz2urZ8cvH83MXI\"",
    "mtime": "2026-01-08T09:55:35.152Z",
    "size": 83,
    "path": "../public/_nuxt/template1._iHuS0zI.css"
  },
  "/_nuxt/transferList.Di8GA9Ai.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1e0-48qDxB3AwG5e/qugmDX2kD5D7tc\"",
    "mtime": "2026-01-08T09:55:35.191Z",
    "size": 480,
    "path": "../public/_nuxt/transferList.Di8GA9Ai.css"
  },
  "/_nuxt/tRi5d5f-.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"bbf-xYPhfINZzhXU3cKel9vfPM6Nt0U\"",
    "mtime": "2026-01-08T09:55:36.465Z",
    "size": 3007,
    "path": "../public/_nuxt/tRi5d5f-.js"
  },
  "/_nuxt/U4J6QHE8.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"16a3-QecJAFcqYP1qoRchukZQSkF8Qxc\"",
    "mtime": "2026-01-08T09:55:35.561Z",
    "size": 5795,
    "path": "../public/_nuxt/U4J6QHE8.js"
  },
  "/_nuxt/userInfo.C2IYsTIg.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"727-vSw04djOwG/4nM6jDs/ISr7bs2o\"",
    "mtime": "2026-01-08T09:55:34.912Z",
    "size": 1831,
    "path": "../public/_nuxt/userInfo.C2IYsTIg.css"
  },
  "/_nuxt/useWindow.C7dESo7b.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"509-Judjsw43Ks56YB8hp0xcpr5+nIk\"",
    "mtime": "2026-01-08T09:55:35.118Z",
    "size": 1289,
    "path": "../public/_nuxt/useWindow.C7dESo7b.css"
  },
  "/_nuxt/vfS4cFmq.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"11e6-hDfDTinmX2X704NiEjbbWBSQFHE\"",
    "mtime": "2026-01-08T09:55:36.222Z",
    "size": 4582,
    "path": "../public/_nuxt/vfS4cFmq.js"
  },
  "/_nuxt/VJiH_1WG.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"123b-VvdJSWukF50PHuTQaI4mR+Fkzs0\"",
    "mtime": "2026-01-08T09:55:35.703Z",
    "size": 4667,
    "path": "../public/_nuxt/VJiH_1WG.js"
  },
  "/_nuxt/VY_5Ntz9.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2b6-csXhbgzPQJsIZDCt6JQq9BAJpDA\"",
    "mtime": "2026-01-08T09:55:36.304Z",
    "size": 694,
    "path": "../public/_nuxt/VY_5Ntz9.js"
  },
  "/_nuxt/W2pPA8oN.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"123a-GxMcADcaNgSjZs274U5htFXNpus\"",
    "mtime": "2026-01-08T09:55:36.784Z",
    "size": 4666,
    "path": "../public/_nuxt/W2pPA8oN.js"
  },
  "/_nuxt/web-deploy.BsYY94xU.png": {
    "type": "image/png",
    "etag": "\"c930-+SvXTQ0mR8jm8Mq+hMC1ucOvxRI\"",
    "mtime": "2026-01-08T09:55:34.831Z",
    "size": 51504,
    "path": "../public/_nuxt/web-deploy.BsYY94xU.png"
  },
  "/_nuxt/web.BVGOIdN6.jpg": {
    "type": "image/jpeg",
    "etag": "\"127eb-J137y5pWyISmw9thczD/3aA1g4Y\"",
    "mtime": "2026-01-08T09:55:34.832Z",
    "size": 75755,
    "path": "../public/_nuxt/web.BVGOIdN6.jpg"
  },
  "/_nuxt/web_banner-7f0fb408.BFfypcec.jpg": {
    "type": "image/jpeg",
    "etag": "\"1019e-3XgYXbBO2MhnX8bBya99asPHM6I\"",
    "mtime": "2026-01-08T09:55:34.831Z",
    "size": 65950,
    "path": "../public/_nuxt/web_banner-7f0fb408.BFfypcec.jpg"
  },
  "/_nuxt/Workorder.NMswin5T.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"4f9-NYaYcEEPR5tDkb7NkkEkvYltHc0\"",
    "mtime": "2026-01-08T09:55:35.183Z",
    "size": 1273,
    "path": "../public/_nuxt/Workorder.NMswin5T.css"
  },
  "/_nuxt/WsWGWQx6.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:37.159Z",
    "size": 153,
    "path": "../public/_nuxt/WsWGWQx6.js"
  },
  "/_nuxt/wx-callback.Blaxjhhw.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"f3-fL0dF1OIZj+PQcrH+80j6VZaXYQ\"",
    "mtime": "2026-01-08T09:55:35.378Z",
    "size": 243,
    "path": "../public/_nuxt/wx-callback.Blaxjhhw.css"
  },
  "/_nuxt/wx-login.Di72Y9Pb.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"63b-gZRF1ddgHF4FI6/PvdI5MTfXfi0\"",
    "mtime": "2026-01-08T09:55:35.379Z",
    "size": 1595,
    "path": "../public/_nuxt/wx-login.Di72Y9Pb.css"
  },
  "/_nuxt/wx-register.C4SexY0w.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"683-TSvMvxmLuidLThU8zfjviYm9f1M\"",
    "mtime": "2026-01-08T09:55:35.379Z",
    "size": 1667,
    "path": "../public/_nuxt/wx-register.C4SexY0w.css"
  },
  "/_nuxt/wxTips.D_Y4mqwz.png": {
    "type": "image/png",
    "etag": "\"1ea01-KNbWiAOcTZOFNdfIzPAehV86g8k\"",
    "mtime": "2026-01-08T09:55:34.841Z",
    "size": 125441,
    "path": "../public/_nuxt/wxTips.D_Y4mqwz.png"
  },
  "/_nuxt/Xcbo82Hj.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:36.759Z",
    "size": 153,
    "path": "../public/_nuxt/Xcbo82Hj.js"
  },
  "/_nuxt/xmGJAiBE.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:36.907Z",
    "size": 153,
    "path": "../public/_nuxt/xmGJAiBE.js"
  },
  "/_nuxt/xnYrSqeZ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"69c-lUlrd1fqZs9jIo9TfLOvOjOWSe4\"",
    "mtime": "2026-01-08T09:55:36.060Z",
    "size": 1692,
    "path": "../public/_nuxt/xnYrSqeZ.js"
  },
  "/_nuxt/Y6YF-RgX.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-1/a32bT7+MV5NrqxlzeJd4DI35c\"",
    "mtime": "2026-01-08T09:55:36.327Z",
    "size": 153,
    "path": "../public/_nuxt/Y6YF-RgX.js"
  },
  "/_nuxt/yd.DDaJsSI-.jpg": {
    "type": "image/jpeg",
    "etag": "\"5615-KLTSxqXT7IpPz5DSQBjaRfjeZQQ\"",
    "mtime": "2026-01-08T09:55:34.833Z",
    "size": 22037,
    "path": "../public/_nuxt/yd.DDaJsSI-.jpg"
  },
  "/_nuxt/ZBHvZEcy.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"321-+gT9meRuSYeOo0L/PYuHj8C15/k\"",
    "mtime": "2026-01-08T09:55:37.159Z",
    "size": 801,
    "path": "../public/_nuxt/ZBHvZEcy.js"
  },
  "/_nuxt/ZmVx6gKL.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5c0-LSHCsC/47rA+82ryTCMPYo6PFDQ\"",
    "mtime": "2026-01-08T09:55:36.211Z",
    "size": 1472,
    "path": "../public/_nuxt/ZmVx6gKL.js"
  },
  "/_nuxt/zUxAvNol.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1b12-MiFCJdEi9Z4PW4p4iIgy+2mgSGA\"",
    "mtime": "2026-01-08T09:55:36.898Z",
    "size": 6930,
    "path": "../public/_nuxt/zUxAvNol.js"
  },
  "/_nuxt/ZVvDngI9.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"90-HP+lq+ifoa4Ny9ANEOjAYEHhI+4\"",
    "mtime": "2026-01-08T09:55:35.547Z",
    "size": 144,
    "path": "../public/_nuxt/ZVvDngI9.js"
  },
  "/_nuxt/_8Zt6hYT.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"109a-p0fBGLNaN3UG94oC31umuOg7IjQ\"",
    "mtime": "2026-01-08T09:55:37.159Z",
    "size": 4250,
    "path": "../public/_nuxt/_8Zt6hYT.js"
  },
  "/_nuxt/_e61AIZz.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2b92-O8lEmOJQbdffY42nsndfL0QJi/s\"",
    "mtime": "2026-01-08T09:55:36.241Z",
    "size": 11154,
    "path": "../public/_nuxt/_e61AIZz.js"
  },
  "/_nuxt/builds/latest.json": {
    "type": "application/json",
    "etag": "\"47-X6BZ9jovyGyJPy9aJjEQeX8Cu6M\"",
    "mtime": "2026-01-08T09:56:48.980Z",
    "size": 71,
    "path": "../public/_nuxt/builds/latest.json"
  },
  "/_nuxt/builds/meta/6cb77d02-3aef-41f2-bd16-9a08366e70b6.json": {
    "type": "application/json",
    "etag": "\"bb-VxrxsZyjHmtAg9KIakpr41PaIw0\"",
    "mtime": "2026-01-08T09:56:48.981Z",
    "size": 187,
    "path": "../public/_nuxt/builds/meta/6cb77d02-3aef-41f2-bd16-9a08366e70b6.json"
  }
};

const _DRIVE_LETTER_START_RE = /^[A-Za-z]:\//;
function normalizeWindowsPath(input = "") {
  if (!input) {
    return input;
  }
  return input.replace(/\\/g, "/").replace(_DRIVE_LETTER_START_RE, (r) => r.toUpperCase());
}
const _IS_ABSOLUTE_RE = /^[/\\](?![/\\])|^[/\\]{2}(?!\.)|^[A-Za-z]:[/\\]/;
const _DRIVE_LETTER_RE = /^[A-Za-z]:$/;
function cwd() {
  if (typeof process !== "undefined" && typeof process.cwd === "function") {
    return process.cwd().replace(/\\/g, "/");
  }
  return "/";
}
const resolve$1 = function(...arguments_) {
  arguments_ = arguments_.map((argument) => normalizeWindowsPath(argument));
  let resolvedPath = "";
  let resolvedAbsolute = false;
  for (let index = arguments_.length - 1; index >= -1 && !resolvedAbsolute; index--) {
    const path = index >= 0 ? arguments_[index] : cwd();
    if (!path || path.length === 0) {
      continue;
    }
    resolvedPath = `${path}/${resolvedPath}`;
    resolvedAbsolute = isAbsolute(path);
  }
  resolvedPath = normalizeString(resolvedPath, !resolvedAbsolute);
  if (resolvedAbsolute && !isAbsolute(resolvedPath)) {
    return `/${resolvedPath}`;
  }
  return resolvedPath.length > 0 ? resolvedPath : ".";
};
function normalizeString(path, allowAboveRoot) {
  let res = "";
  let lastSegmentLength = 0;
  let lastSlash = -1;
  let dots = 0;
  let char = null;
  for (let index = 0; index <= path.length; ++index) {
    if (index < path.length) {
      char = path[index];
    } else if (char === "/") {
      break;
    } else {
      char = "/";
    }
    if (char === "/") {
      if (lastSlash === index - 1 || dots === 1) ; else if (dots === 2) {
        if (res.length < 2 || lastSegmentLength !== 2 || res[res.length - 1] !== "." || res[res.length - 2] !== ".") {
          if (res.length > 2) {
            const lastSlashIndex = res.lastIndexOf("/");
            if (lastSlashIndex === -1) {
              res = "";
              lastSegmentLength = 0;
            } else {
              res = res.slice(0, lastSlashIndex);
              lastSegmentLength = res.length - 1 - res.lastIndexOf("/");
            }
            lastSlash = index;
            dots = 0;
            continue;
          } else if (res.length > 0) {
            res = "";
            lastSegmentLength = 0;
            lastSlash = index;
            dots = 0;
            continue;
          }
        }
        if (allowAboveRoot) {
          res += res.length > 0 ? "/.." : "..";
          lastSegmentLength = 2;
        }
      } else {
        if (res.length > 0) {
          res += `/${path.slice(lastSlash + 1, index)}`;
        } else {
          res = path.slice(lastSlash + 1, index);
        }
        lastSegmentLength = index - lastSlash - 1;
      }
      lastSlash = index;
      dots = 0;
    } else if (char === "." && dots !== -1) {
      ++dots;
    } else {
      dots = -1;
    }
  }
  return res;
}
const isAbsolute = function(p) {
  return _IS_ABSOLUTE_RE.test(p);
};
const dirname = function(p) {
  const segments = normalizeWindowsPath(p).replace(/\/$/, "").split("/").slice(0, -1);
  if (segments.length === 1 && _DRIVE_LETTER_RE.test(segments[0])) {
    segments[0] += "/";
  }
  return segments.join("/") || (isAbsolute(p) ? "/" : ".");
};
const basename = function(p, extension) {
  const lastSegment = normalizeWindowsPath(p).split("/").pop();
  return extension && lastSegment.endsWith(extension) ? lastSegment.slice(0, -extension.length) : lastSegment;
};

function readAsset (id) {
  const serverDir = dirname(fileURLToPath(globalThis._importMeta_.url));
  return promises.readFile(resolve$1(serverDir, assets[id].path))
}

const publicAssetBases = {"/_nuxt/builds/meta/":{"maxAge":31536000},"/_nuxt/builds/":{"maxAge":1},"/_nuxt/":{"maxAge":31536000}};

function isPublicAssetURL(id = '') {
  if (assets[id]) {
    return true
  }
  for (const base in publicAssetBases) {
    if (id.startsWith(base)) { return true }
  }
  return false
}

function getAsset (id) {
  return assets[id]
}

const METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
const EncodingMap = { gzip: ".gz", br: ".br" };
const _f4b49z = eventHandler$1((event) => {
  if (event.method && !METHODS.has(event.method)) {
    return;
  }
  let id = decodePath(
    withLeadingSlash(withoutTrailingSlash(parseURL(event.path).pathname))
  );
  let asset;
  const encodingHeader = String(
    getRequestHeader$1(event, "accept-encoding") || ""
  );
  const encodings = [
    ...encodingHeader.split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(),
    ""
  ];
  if (encodings.length > 1) {
    setResponseHeader$1(event, "Vary", "Accept-Encoding");
  }
  for (const encoding of encodings) {
    for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
      const _asset = getAsset(_id);
      if (_asset) {
        asset = _asset;
        id = _id;
        break;
      }
    }
  }
  if (!asset) {
    if (isPublicAssetURL(id)) {
      removeResponseHeader(event, "Cache-Control");
      throw createError$2({
        statusMessage: "Cannot find static asset " + id,
        statusCode: 404
      });
    }
    return;
  }
  const ifNotMatch = getRequestHeader$1(event, "if-none-match") === asset.etag;
  if (ifNotMatch) {
    setResponseStatus(event, 304, "Not Modified");
    return "";
  }
  const ifModifiedSinceH = getRequestHeader$1(event, "if-modified-since");
  const mtimeDate = new Date(asset.mtime);
  if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
    setResponseStatus(event, 304, "Not Modified");
    return "";
  }
  if (asset.type && !getResponseHeader(event, "Content-Type")) {
    setResponseHeader$1(event, "Content-Type", asset.type);
  }
  if (asset.etag && !getResponseHeader(event, "ETag")) {
    setResponseHeader$1(event, "ETag", asset.etag);
  }
  if (asset.mtime && !getResponseHeader(event, "Last-Modified")) {
    setResponseHeader$1(event, "Last-Modified", mtimeDate.toUTCString());
  }
  if (asset.encoding && !getResponseHeader(event, "Content-Encoding")) {
    setResponseHeader$1(event, "Content-Encoding", asset.encoding);
  }
  if (asset.size > 0 && !getResponseHeader(event, "Content-Length")) {
    setResponseHeader$1(event, "Content-Length", asset.size);
  }
  return readAsset(id);
});

function hasProp(obj, prop) {
  try {
    return prop in obj;
  } catch {
    return false;
  }
}

class H3Error extends Error {
  static __h3_error__ = true;
  statusCode = 500;
  fatal = false;
  unhandled = false;
  statusMessage;
  data;
  cause;
  constructor(message, opts = {}) {
    super(message, opts);
    if (opts.cause && !this.cause) {
      this.cause = opts.cause;
    }
  }
  toJSON() {
    const obj = {
      message: this.message,
      statusCode: sanitizeStatusCode(this.statusCode, 500)
    };
    if (this.statusMessage) {
      obj.statusMessage = sanitizeStatusMessage(this.statusMessage);
    }
    if (this.data !== undefined) {
      obj.data = this.data;
    }
    return obj;
  }
}
function createError(input) {
  if (typeof input === "string") {
    return new H3Error(input);
  }
  if (isError(input)) {
    return input;
  }
  const err = new H3Error(input.message ?? input.statusMessage ?? "", {
    cause: input.cause || input
  });
  if (hasProp(input, "stack")) {
    try {
      Object.defineProperty(err, "stack", {
        get() {
          return input.stack;
        }
      });
    } catch {
      try {
        err.stack = input.stack;
      } catch {
      }
    }
  }
  if (input.data) {
    err.data = input.data;
  }
  if (input.statusCode) {
    err.statusCode = sanitizeStatusCode(input.statusCode, err.statusCode);
  } else if (input.status) {
    err.statusCode = sanitizeStatusCode(input.status, err.statusCode);
  }
  if (input.statusMessage) {
    err.statusMessage = input.statusMessage;
  } else if (input.statusText) {
    err.statusMessage = input.statusText;
  }
  if (err.statusMessage) {
    const originalMessage = err.statusMessage;
    const sanitizedMessage = sanitizeStatusMessage(err.statusMessage);
    if (sanitizedMessage !== originalMessage) {
      console.warn(
        "[h3] Please prefer using `message` for longer error messages instead of `statusMessage`. In the future, `statusMessage` will be sanitized by default."
      );
    }
  }
  if (input.fatal !== undefined) {
    err.fatal = input.fatal;
  }
  if (input.unhandled !== undefined) {
    err.unhandled = input.unhandled;
  }
  return err;
}
function isError(input) {
  return input?.constructor?.__h3_error__ === true;
}

function getQuery(event) {
  return getQuery$2(event.path || "");
}
function getRouterParams(event, opts = {}) {
  let params = event.context.params || {};
  if (opts.decode) {
    params = { ...params };
    for (const key in params) {
      params[key] = decode$1(params[key]);
    }
  }
  return params;
}
function getRouterParam(event, name, opts = {}) {
  const params = getRouterParams(event, opts);
  return params[name];
}
function getRequestHeaders(event) {
  const _headers = {};
  for (const key in event.node.req.headers) {
    const val = event.node.req.headers[key];
    _headers[key] = Array.isArray(val) ? val.filter(Boolean).join(", ") : val;
  }
  return _headers;
}
function getRequestHeader(event, name) {
  const headers = getRequestHeaders(event);
  const value = headers[name.toLowerCase()];
  return value;
}
const getHeader = getRequestHeader;
function getRequestHost(event, opts = {}) {
  if (opts.xForwardedHost) {
    const xForwardedHost = event.node.req.headers["x-forwarded-host"];
    if (xForwardedHost) {
      return xForwardedHost;
    }
  }
  return event.node.req.headers.host || "localhost";
}
function getRequestProtocol(event, opts = {}) {
  if (opts.xForwardedProto !== false && event.node.req.headers["x-forwarded-proto"] === "https") {
    return "https";
  }
  return event.node.req.connection?.encrypted ? "https" : "http";
}

const MIMES = {
  html: "text/html",
  json: "application/json"
};

const DISALLOWED_STATUS_CHARS = /[^\u0009\u0020-\u007E]/g;
function sanitizeStatusMessage(statusMessage = "") {
  return statusMessage.replace(DISALLOWED_STATUS_CHARS, "");
}
function sanitizeStatusCode(statusCode, defaultStatusCode = 200) {
  if (!statusCode) {
    return defaultStatusCode;
  }
  if (typeof statusCode === "string") {
    statusCode = Number.parseInt(statusCode, 10);
  }
  if (statusCode < 100 || statusCode > 999) {
    return defaultStatusCode;
  }
  return statusCode;
}

const defer = typeof setImmediate === "undefined" ? (fn) => fn() : setImmediate;
function send(event, data, type) {
  {
    defaultContentType(event, type);
  }
  return new Promise((resolve) => {
    defer(() => {
      if (!event.handled) {
        event.node.res.end(data);
      }
      resolve();
    });
  });
}
function defaultContentType(event, type) {
  if (event.node.res.statusCode !== 304 && !event.node.res.getHeader("content-type")) {
    event.node.res.setHeader("content-type", type);
  }
}
function sendRedirect(event, location, code = 302) {
  event.node.res.statusCode = sanitizeStatusCode(
    code,
    event.node.res.statusCode
  );
  event.node.res.setHeader("location", location);
  const encodedLoc = location.replace(/"/g, "%22");
  const html = `<!DOCTYPE html><html><head><meta http-equiv="refresh" content="0; url=${encodedLoc}"></head></html>`;
  return send(event, html, MIMES.html);
}
function setResponseHeader(event, name, value) {
  event.node.res.setHeader(name, value);
}
const setHeader = setResponseHeader;

function defineEventHandler(handler) {
  if (typeof handler === "function") {
    handler.__is_handler__ = true;
    return handler;
  }
  const _hooks = {
    onRequest: _normalizeArray(handler.onRequest),
    onBeforeResponse: _normalizeArray(handler.onBeforeResponse)
  };
  const _handler = (event) => {
    return _callHandler(event, handler.handler, _hooks);
  };
  _handler.__is_handler__ = true;
  _handler.__resolve__ = handler.handler.__resolve__;
  _handler.__websocket__ = handler.websocket;
  return _handler;
}
function _normalizeArray(input) {
  return input ? Array.isArray(input) ? input : [input] : undefined;
}
async function _callHandler(event, handler, hooks) {
  if (hooks.onRequest) {
    for (const hook of hooks.onRequest) {
      await hook(event);
      if (event.handled) {
        return;
      }
    }
  }
  const body = await handler(event);
  const response = { body };
  if (hooks.onBeforeResponse) {
    for (const hook of hooks.onBeforeResponse) {
      await hook(event, response);
    }
  }
  return response.body;
}
const eventHandler = defineEventHandler;

function getNitroOrigin(e) {
  const cert = process.env.NITRO_SSL_CERT;
  const key = process.env.NITRO_SSL_KEY;
  let host = process.env.NITRO_HOST || process.env.HOST || false;
  let port = false;
  let protocol = cert && key || !false ? "https" : "http";
  if (e) {
    host = getRequestHost(e, { xForwardedHost: true }) || host;
    protocol = getRequestProtocol(e, { xForwardedProto: true }) || protocol;
  }
  if (typeof host === "string" && host.includes(":")) {
    const hostParts = host.split(":");
    port = hostParts.pop();
    host = hostParts.join(":") || false;
  }
  port = port ? `:${port}` : "";
  return withTrailingSlash(`${protocol}://${host}${port}`);
}

function useSiteConfig(e, _options) {
  return getSiteConfig(e, _options);
}

function resolveSitePath(pathOrUrl, options) {
  let path = pathOrUrl;
  if (hasProtocol(pathOrUrl, { strict: false, acceptRelative: true })) {
    const parsed = parseURL(pathOrUrl);
    path = parsed.pathname;
  }
  const base = withLeadingSlash(options.base || "/");
  if (base !== "/" && path.startsWith(base)) {
    path = path.slice(base.length);
  }
  let origin = withoutTrailingSlash(options.absolute ? options.siteUrl : "");
  if (base !== "/" && origin.endsWith(base)) {
    origin = origin.slice(0, origin.indexOf(base));
  }
  const baseWithOrigin = options.withBase ? withBase(base, origin || "/") : origin;
  const resolvedUrl = withBase(path, baseWithOrigin);
  return path === "/" && !options.withBase ? withTrailingSlash(resolvedUrl) : fixSlashes(options.trailingSlash, resolvedUrl);
}
const fileExtensions = [
  // Images
  "jpg",
  "jpeg",
  "png",
  "gif",
  "bmp",
  "webp",
  "svg",
  "ico",
  // Documents
  "pdf",
  "doc",
  "docx",
  "xls",
  "xlsx",
  "ppt",
  "pptx",
  "txt",
  "md",
  "markdown",
  // Archives
  "zip",
  "rar",
  "7z",
  "tar",
  "gz",
  // Audio
  "mp3",
  "wav",
  "flac",
  "ogg",
  "opus",
  "m4a",
  "aac",
  "midi",
  "mid",
  // Video
  "mp4",
  "avi",
  "mkv",
  "mov",
  "wmv",
  "flv",
  "webm",
  // Web
  "html",
  "css",
  "js",
  "json",
  "xml",
  "tsx",
  "jsx",
  "ts",
  "vue",
  "svelte",
  "xsl",
  "rss",
  "atom",
  // Programming
  "php",
  "py",
  "rb",
  "java",
  "c",
  "cpp",
  "h",
  "go",
  // Data formats
  "csv",
  "tsv",
  "sql",
  "yaml",
  "yml",
  // Fonts
  "woff",
  "woff2",
  "ttf",
  "otf",
  "eot",
  // Executables/Binaries
  "exe",
  "msi",
  "apk",
  "ipa",
  "dmg",
  "iso",
  "bin",
  // Scripts/Config
  "bat",
  "cmd",
  "sh",
  "env",
  "htaccess",
  "conf",
  "toml",
  "ini",
  // Package formats
  "deb",
  "rpm",
  "jar",
  "war",
  // E-books
  "epub",
  "mobi",
  // Common temporary/backup files
  "log",
  "tmp",
  "bak",
  "old",
  "sav"
];
function isPathFile(path) {
  const lastSegment = path.split("/").pop();
  const ext = (lastSegment || path).match(/\.[0-9a-z]+$/i)?.[0];
  return ext && fileExtensions.includes(ext.replace(".", ""));
}
function fixSlashes(trailingSlash, pathOrUrl) {
  const $url = parseURL(pathOrUrl);
  if (isPathFile($url.pathname))
    return pathOrUrl;
  const fixedPath = trailingSlash ? withTrailingSlash($url.pathname) : withoutTrailingSlash($url.pathname);
  return `${$url.protocol ? `${$url.protocol}//` : ""}${$url.host || ""}${fixedPath}${$url.search || ""}${$url.hash || ""}`;
}

function createSitePathResolver(e, options = {}) {
  const siteConfig = getSiteConfig(e);
  const nitroOrigin = getNitroOrigin(e);
  const nuxtBase = useRuntimeConfig(e).app.baseURL || "/";
  return (path) => {
    return resolveSitePath(path, {
      ...options,
      siteUrl: options.canonical !== false || false ? siteConfig.url : nitroOrigin,
      trailingSlash: siteConfig.trailingSlash,
      base: nuxtBase
    });
  };
}

function createRemoteCollection(fetchEndpoint) {
  let _cache;
  return async () => {
    if (_cache)
      return _cache
    const res = await fetch(fetchEndpoint).then(r => r.json());
    _cache = res;
    return res
  }
}

const collections = {
  'academicons': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/academicons/icons.json"),
  'akar-icons': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/akar-icons/icons.json"),
  'ant-design': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/ant-design/icons.json"),
  'arcticons': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/arcticons/icons.json"),
  'basil': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/basil/icons.json"),
  'bi': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/bi/icons.json"),
  'bitcoin-icons': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/bitcoin-icons/icons.json"),
  'bpmn': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/bpmn/icons.json"),
  'brandico': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/brandico/icons.json"),
  'bx': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/bx/icons.json"),
  'bxl': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/bxl/icons.json"),
  'bxs': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/bxs/icons.json"),
  'bytesize': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/bytesize/icons.json"),
  'carbon': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/carbon/icons.json"),
  'catppuccin': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/catppuccin/icons.json"),
  'cbi': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/cbi/icons.json"),
  'charm': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/charm/icons.json"),
  'ci': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/ci/icons.json"),
  'cib': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/cib/icons.json"),
  'cif': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/cif/icons.json"),
  'cil': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/cil/icons.json"),
  'circle-flags': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/circle-flags/icons.json"),
  'circum': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/circum/icons.json"),
  'clarity': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/clarity/icons.json"),
  'codicon': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/codicon/icons.json"),
  'covid': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/covid/icons.json"),
  'cryptocurrency': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/cryptocurrency/icons.json"),
  'cryptocurrency-color': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/cryptocurrency-color/icons.json"),
  'dashicons': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/dashicons/icons.json"),
  'devicon': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/devicon/icons.json"),
  'devicon-plain': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/devicon-plain/icons.json"),
  'ei': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/ei/icons.json"),
  'el': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/el/icons.json"),
  'emojione': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/emojione/icons.json"),
  'emojione-monotone': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/emojione-monotone/icons.json"),
  'emojione-v1': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/emojione-v1/icons.json"),
  'entypo': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/entypo/icons.json"),
  'entypo-social': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/entypo-social/icons.json"),
  'eos-icons': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/eos-icons/icons.json"),
  'ep': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/ep/icons.json"),
  'et': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/et/icons.json"),
  'eva': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/eva/icons.json"),
  'f7': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/f7/icons.json"),
  'fa': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/fa/icons.json"),
  'fa-brands': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/fa-brands/icons.json"),
  'fa-regular': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/fa-regular/icons.json"),
  'fa-solid': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/fa-solid/icons.json"),
  'fa6-brands': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/fa6-brands/icons.json"),
  'fa6-regular': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/fa6-regular/icons.json"),
  'fa6-solid': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/fa6-solid/icons.json"),
  'fad': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/fad/icons.json"),
  'fe': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/fe/icons.json"),
  'feather': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/feather/icons.json"),
  'file-icons': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/file-icons/icons.json"),
  'flag': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/flag/icons.json"),
  'flagpack': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/flagpack/icons.json"),
  'flat-color-icons': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/flat-color-icons/icons.json"),
  'flat-ui': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/flat-ui/icons.json"),
  'flowbite': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/flowbite/icons.json"),
  'fluent': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/fluent/icons.json"),
  'fluent-emoji': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/fluent-emoji/icons.json"),
  'fluent-emoji-flat': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/fluent-emoji-flat/icons.json"),
  'fluent-emoji-high-contrast': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/fluent-emoji-high-contrast/icons.json"),
  'fluent-mdl2': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/fluent-mdl2/icons.json"),
  'fontelico': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/fontelico/icons.json"),
  'fontisto': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/fontisto/icons.json"),
  'formkit': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/formkit/icons.json"),
  'foundation': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/foundation/icons.json"),
  'fxemoji': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/fxemoji/icons.json"),
  'gala': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/gala/icons.json"),
  'game-icons': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/game-icons/icons.json"),
  'geo': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/geo/icons.json"),
  'gg': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/gg/icons.json"),
  'gis': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/gis/icons.json"),
  'gravity-ui': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/gravity-ui/icons.json"),
  'gridicons': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/gridicons/icons.json"),
  'grommet-icons': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/grommet-icons/icons.json"),
  'guidance': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/guidance/icons.json"),
  'healthicons': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/healthicons/icons.json"),
  'heroicons': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/heroicons/icons.json"),
  'heroicons-outline': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/heroicons-outline/icons.json"),
  'heroicons-solid': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/heroicons-solid/icons.json"),
  'hugeicons': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/hugeicons/icons.json"),
  'humbleicons': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/humbleicons/icons.json"),
  'ic': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/ic/icons.json"),
  'icomoon-free': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/icomoon-free/icons.json"),
  'icon-park': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/icon-park/icons.json"),
  'icon-park-outline': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/icon-park-outline/icons.json"),
  'icon-park-solid': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/icon-park-solid/icons.json"),
  'icon-park-twotone': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/icon-park-twotone/icons.json"),
  'iconamoon': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/iconamoon/icons.json"),
  'iconoir': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/iconoir/icons.json"),
  'icons8': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/icons8/icons.json"),
  'il': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/il/icons.json"),
  'ion': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/ion/icons.json"),
  'iwwa': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/iwwa/icons.json"),
  'jam': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/jam/icons.json"),
  'la': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/la/icons.json"),
  'lets-icons': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/lets-icons/icons.json"),
  'line-md': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/line-md/icons.json"),
  'logos': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/logos/icons.json"),
  'ls': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/ls/icons.json"),
  'lucide': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/lucide/icons.json"),
  'lucide-lab': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/lucide-lab/icons.json"),
  'mage': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/mage/icons.json"),
  'majesticons': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/majesticons/icons.json"),
  'maki': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/maki/icons.json"),
  'map': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/map/icons.json"),
  'marketeq': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/marketeq/icons.json"),
  'material-symbols': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/material-symbols/icons.json"),
  'material-symbols-light': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/material-symbols-light/icons.json"),
  'mdi': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/mdi/icons.json"),
  'mdi-light': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/mdi-light/icons.json"),
  'medical-icon': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/medical-icon/icons.json"),
  'memory': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/memory/icons.json"),
  'meteocons': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/meteocons/icons.json"),
  'mi': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/mi/icons.json"),
  'mingcute': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/mingcute/icons.json"),
  'mono-icons': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/mono-icons/icons.json"),
  'mynaui': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/mynaui/icons.json"),
  'nimbus': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/nimbus/icons.json"),
  'nonicons': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/nonicons/icons.json"),
  'noto': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/noto/icons.json"),
  'noto-v1': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/noto-v1/icons.json"),
  'octicon': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/octicon/icons.json"),
  'oi': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/oi/icons.json"),
  'ooui': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/ooui/icons.json"),
  'openmoji': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/openmoji/icons.json"),
  'oui': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/oui/icons.json"),
  'pajamas': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/pajamas/icons.json"),
  'pepicons': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/pepicons/icons.json"),
  'pepicons-pencil': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/pepicons-pencil/icons.json"),
  'pepicons-pop': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/pepicons-pop/icons.json"),
  'pepicons-print': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/pepicons-print/icons.json"),
  'ph': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/ph/icons.json"),
  'pixelarticons': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/pixelarticons/icons.json"),
  'prime': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/prime/icons.json"),
  'ps': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/ps/icons.json"),
  'quill': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/quill/icons.json"),
  'radix-icons': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/radix-icons/icons.json"),
  'raphael': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/raphael/icons.json"),
  'ri': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/ri/icons.json"),
  'rivet-icons': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/rivet-icons/icons.json"),
  'si-glyph': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/si-glyph/icons.json"),
  'simple-icons': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/simple-icons/icons.json"),
  'simple-line-icons': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/simple-line-icons/icons.json"),
  'skill-icons': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/skill-icons/icons.json"),
  'solar': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/solar/icons.json"),
  'streamline': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/streamline/icons.json"),
  'streamline-emojis': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/streamline-emojis/icons.json"),
  'subway': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/subway/icons.json"),
  'svg-spinners': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/svg-spinners/icons.json"),
  'system-uicons': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/system-uicons/icons.json"),
  'tabler': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/tabler/icons.json"),
  'tdesign': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/tdesign/icons.json"),
  'teenyicons': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/teenyicons/icons.json"),
  'token': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/token/icons.json"),
  'token-branded': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/token-branded/icons.json"),
  'topcoat': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/topcoat/icons.json"),
  'twemoji': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/twemoji/icons.json"),
  'typcn': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/typcn/icons.json"),
  'uil': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/uil/icons.json"),
  'uim': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/uim/icons.json"),
  'uis': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/uis/icons.json"),
  'uit': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/uit/icons.json"),
  'uiw': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/uiw/icons.json"),
  'unjs': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/unjs/icons.json"),
  'vaadin': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/vaadin/icons.json"),
  'vs': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/vs/icons.json"),
  'vscode-icons': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/vscode-icons/icons.json"),
  'websymbol': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/websymbol/icons.json"),
  'weui': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/weui/icons.json"),
  'whh': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/whh/icons.json"),
  'wi': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/wi/icons.json"),
  'wpf': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/wpf/icons.json"),
  'zmdi': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/zmdi/icons.json"),
  'zondicons': createRemoteCollection("https://cdn.jsdelivr.net/npm/@iconify-json/zondicons/icons.json"),
};

const DEFAULT_ENDPOINT = "https://api.iconify.design";
const _qR4s7o = defineCachedEventHandler(async (event) => {
  const url = getRequestURL(event);
  if (!url)
    return createError({ status: 400, message: "Invalid icon request" });
  const options = useAppConfig().icon;
  const collectionName = event.context.params?.collection?.replace(/\.json$/, "");
  const collection = collectionName ? await collections[collectionName]?.() : null;
  const apiEndPoint = options.iconifyApiEndpoint || DEFAULT_ENDPOINT;
  const icons = url.searchParams.get("icons")?.split(",");
  if (collection) {
    if (icons?.length) {
      const data = getIcons(
        collection,
        icons
      );
      consola.debug(`[Icon] serving ${(icons || []).map((i) => "`" + collectionName + ":" + i + "`").join(",")} from bundled collection`);
      return data;
    }
  }
  if (options.fallbackToApi === true || options.fallbackToApi === "server-only") {
    const apiUrl = new URL("./" + basename(url.pathname) + url.search, apiEndPoint);
    consola.debug(`[Icon] fetching ${(icons || []).map((i) => "`" + collectionName + ":" + i + "`").join(",")} from iconify api`);
    if (apiUrl.host !== new URL(apiEndPoint).host) {
      return createError({ status: 400, message: "Invalid icon request" });
    }
    try {
      const data = await $fetch(apiUrl.href);
      return data;
    } catch (e) {
      consola.error(e);
      if (e.status === 404)
        return createError({ status: 404 });
      else
        return createError({ status: 500, message: "Failed to fetch fallback icon" });
    }
  }
  return createError({ status: 404 });
}, {
  group: "nuxt",
  name: "icon",
  getKey(event) {
    const collection = event.context.params?.collection?.replace(/\.json$/, "") || "unknown";
    const icons = String(getQuery(event).icons || "");
    return `${collection}_${icons.split(",")[0]}_${icons.length}_${hash(icons)}`;
  },
  swr: true,
  maxAge: 60 * 60 * 24 * 7
  // 1 week
});

const _tZFfTb = eventHandler(async (e) => {
  if (e.context._initedSiteConfig)
    return;
  const runtimeConfig = useRuntimeConfig(e);
  const config = runtimeConfig["nuxt-site-config"];
  const nitroApp = useNitroApp();
  const siteConfig = e.context.siteConfig || createSiteConfigStack({
    debug: config.debug
  });
  const nitroOrigin = getNitroOrigin(e);
  e.context.siteConfigNitroOrigin = nitroOrigin;
  {
    siteConfig.push({
      _context: "nitro:init",
      _priority: -4,
      url: nitroOrigin
    });
  }
  siteConfig.push({
    _context: "runtimeEnv",
    _priority: 0,
    ...runtimeConfig.site || {},
    ...runtimeConfig.public.site || {},
    ...envSiteConfig(globalThis._importMeta_.env)
    // just in-case, shouldn't be needed
  });
  const buildStack = config.stack || [];
  buildStack.forEach((c) => siteConfig.push(c));
  if (e.context._nitro.routeRules.site) {
    siteConfig.push({
      _context: "route-rules",
      ...e.context._nitro.routeRules.site
    });
  }
  if (config.multiTenancy) {
    const host = parseURL(nitroOrigin).host;
    const tenant = config.multiTenancy?.find((t) => t.hosts.includes(host));
    if (tenant) {
      siteConfig.push({
        _context: `multi-tenancy:${host}`,
        _priority: 0,
        ...tenant.config
      });
    }
  }
  const ctx = { siteConfig, event: e };
  await nitroApp.hooks.callHook("site-config:init", ctx);
  e.context.siteConfig = ctx.siteConfig;
  e.context._initedSiteConfig = true;
});

const logger = createConsola({
  defaults: {
    tag: "@nuxt/sitemap"
  }
});
const merger = createDefu((obj, key, value) => {
  if (Array.isArray(obj[key]) && Array.isArray(value))
    obj[key] = Array.from(/* @__PURE__ */ new Set([...obj[key], ...value]));
  return obj[key];
});
function mergeOnKey(arr, key) {
  const seen = /* @__PURE__ */ new Map();
  let resultLength = 0;
  const result = Array.from({ length: arr.length });
  for (const item of arr) {
    const k = item[key];
    if (seen.has(k)) {
      const existingIndex = seen.get(k);
      result[existingIndex] = merger(item, result[existingIndex]);
    } else {
      seen.set(k, resultLength);
      result[resultLength++] = item;
    }
  }
  return result.slice(0, resultLength);
}
function splitForLocales(path, locales) {
  const prefix = withLeadingSlash(path).split("/")[1];
  if (locales.includes(prefix))
    return [prefix, path.replace(`/${prefix}`, "")];
  return [null, path];
}
const StringifiedRegExpPattern = /\/(.*?)\/([gimsuy]*)$/;
function normalizeRuntimeFilters(input) {
  return (input || []).map((rule) => {
    if (rule instanceof RegExp || typeof rule === "string")
      return rule;
    const match = rule.regex.match(StringifiedRegExpPattern);
    if (match)
      return new RegExp(match[1], match[2]);
    return false;
  }).filter(Boolean);
}
function createPathFilter(options = {}) {
  const urlFilter = createFilter(options);
  return (loc) => {
    let path = loc;
    try {
      path = parseURL(loc).pathname;
    } catch {
      return false;
    }
    return urlFilter(path);
  };
}
function createFilter(options = {}) {
  const include = options.include || [];
  const exclude = options.exclude || [];
  if (include.length === 0 && exclude.length === 0)
    return () => true;
  return function(path) {
    for (const v of [{ rules: exclude, result: false }, { rules: include, result: true }]) {
      const regexRules = v.rules.filter((r) => r instanceof RegExp);
      if (regexRules.some((r) => r.test(path)))
        return v.result;
      const stringRules = v.rules.filter((r) => typeof r === "string");
      if (stringRules.length > 0) {
        const routes = {};
        for (const r of stringRules) {
          if (r === path)
            return v.result;
          routes[r] = true;
        }
        const routeRulesMatcher = toRouteMatcher(createRouter$1({ routes, strictTrailingSlash: false }));
        if (routeRulesMatcher.matchAll(path).length > 0)
          return Boolean(v.result);
      }
    }
    return include.length === 0;
  };
}

function xmlEscape(str) {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function useSitemapRuntimeConfig(e) {
  const clone = JSON.parse(JSON.stringify(useRuntimeConfig(e).sitemap));
  for (const k in clone.sitemaps) {
    const sitemap = clone.sitemaps[k];
    sitemap.include = normalizeRuntimeFilters(sitemap.include);
    sitemap.exclude = normalizeRuntimeFilters(sitemap.exclude);
    clone.sitemaps[k] = sitemap;
  }
  return Object.freeze(clone);
}

function withoutQuery(path) {
  return path.split("?")[0];
}
function createNitroRouteRuleMatcher() {
  const { nitro, app } = useRuntimeConfig();
  const _routeRulesMatcher = toRouteMatcher(
    createRouter$1({
      routes: Object.fromEntries(
        Object.entries(nitro?.routeRules || {}).map(([path, rules]) => [path === "/" ? path : withoutTrailingSlash(path), rules])
      )
    })
  );
  return (pathOrUrl) => {
    const path = pathOrUrl[0] === "/" ? pathOrUrl : parseURL(pathOrUrl, app.baseURL).pathname;
    const pathWithoutQuery = withoutQuery(path);
    return defu({}, ..._routeRulesMatcher.matchAll(
      // radix3 does not support trailing slashes
      withoutBase(pathWithoutQuery === "/" ? pathWithoutQuery : withoutTrailingSlash(pathWithoutQuery), app.baseURL)
    ).reverse());
  };
}

function resolve(s, resolvers) {
  if (typeof s === "undefined" || !resolvers)
    return s;
  s = typeof s === "string" ? s : s.toString();
  if (hasProtocol(s, { acceptRelative: true, strict: false }))
    return resolvers.fixSlashes(s);
  return resolvers.canonicalUrlResolver(s);
}
function removeTrailingSlash(s) {
  return s.replace(/\/(\?|#|$)/, "$1");
}
function preNormalizeEntry(_e, resolvers) {
  const e = typeof _e === "string" ? { loc: _e } : { ..._e };
  if (e.url && !e.loc) {
    e.loc = e.url;
    delete e.url;
  }
  if (typeof e.loc !== "string") {
    e.loc = "";
  }
  e.loc = removeTrailingSlash(e.loc);
  e._abs = hasProtocol(e.loc, { acceptRelative: false, strict: false });
  try {
    e._path = e._abs ? parseURL(e.loc) : parsePath(e.loc);
  } catch (e2) {
    e2._path = null;
  }
  if (e._path) {
    const query = parseQuery(e._path.search);
    const qs = stringifyQuery(query);
    e._relativeLoc = `${encodePath(e._path?.pathname)}${qs.length ? `?${qs}` : ""}`;
    if (e._path.host) {
      e.loc = stringifyParsedURL(e._path);
    } else {
      e.loc = e._relativeLoc;
    }
  } else if (!isEncoded(e.loc)) {
    e.loc = encodeURI(e.loc);
  }
  if (e.loc === "")
    e.loc = `/`;
  e.loc = resolve(e.loc, resolvers);
  e._key = `${e._sitemap || ""}${withoutTrailingSlash(e.loc)}`;
  return e;
}
function isEncoded(url) {
  try {
    return url !== decodeURIComponent(url);
  } catch {
    return false;
  }
}
function normaliseEntry(_e, defaults, resolvers) {
  const e = defu(_e, defaults);
  if (e.lastmod) {
    const date = normaliseDate(e.lastmod);
    if (date)
      e.lastmod = date;
    else
      delete e.lastmod;
  }
  if (!e.lastmod)
    delete e.lastmod;
  e.loc = resolve(e.loc, resolvers);
  if (e.alternatives) {
    const alternatives = e.alternatives.map((a) => ({ ...a }));
    for (let i = 0; i < alternatives.length; i++) {
      const alt = alternatives[i];
      if (typeof alt.href === "string") {
        alt.href = resolve(alt.href, resolvers);
      } else if (typeof alt.href === "object" && alt.href) {
        alt.href = resolve(alt.href.href, resolvers);
      }
    }
    e.alternatives = mergeOnKey(alternatives, "hreflang");
  }
  if (e.images) {
    const images = e.images.map((i) => ({ ...i }));
    for (let i = 0; i < images.length; i++) {
      images[i].loc = resolve(images[i].loc, resolvers);
    }
    e.images = mergeOnKey(images, "loc");
  }
  if (e.videos) {
    const videos = e.videos.map((v) => ({ ...v }));
    for (let i = 0; i < videos.length; i++) {
      if (videos[i].content_loc) {
        videos[i].content_loc = resolve(videos[i].content_loc, resolvers);
      }
    }
    e.videos = mergeOnKey(videos, "content_loc");
  }
  return e;
}
const IS_VALID_W3C_DATE = [
  /(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))/,
  /^\d{4}-[01]\d-[0-3]\d$/,
  /^\d{4}-[01]\d$/,
  /^\d{4}$/
];
function isValidW3CDate(d) {
  return IS_VALID_W3C_DATE.some((r) => r.test(d));
}
function normaliseDate(d) {
  if (typeof d === "string") {
    if (d.includes("T")) {
      const t = d.split("T")[1];
      if (!t.includes("+") && !t.includes("-") && !t.includes("Z")) {
        d += "Z";
      }
    }
    if (!isValidW3CDate(d))
      return false;
    d = new Date(d);
    d.setMilliseconds(0);
    if (Number.isNaN(d.getTime()))
      return false;
  }
  const z = (n) => `0${n}`.slice(-2);
  const date = `${d.getUTCFullYear()}-${z(d.getUTCMonth() + 1)}-${z(d.getUTCDate())}`;
  if (d.getUTCHours() > 0 || d.getUTCMinutes() > 0 || d.getUTCSeconds() > 0) {
    return `${date}T${z(d.getUTCHours())}:${z(d.getUTCMinutes())}:${z(d.getUTCSeconds())}Z`;
  }
  return date;
}

function isValidString(value) {
  return typeof value === "string" && value.trim().length > 0;
}
function parseNumber(value) {
  if (typeof value === "number") return value;
  if (typeof value === "string" && value.trim()) {
    const num = Number.parseFloat(value.trim());
    return Number.isNaN(num) ? void 0 : num;
  }
  return void 0;
}
function parseInteger(value) {
  if (typeof value === "number") return Math.floor(value);
  if (typeof value === "string" && value.trim()) {
    const num = Number.parseInt(value.trim(), 10);
    return Number.isNaN(num) ? void 0 : num;
  }
  return void 0;
}
function extractUrlFromParsedElement(urlElement, warnings) {
  if (!isValidString(urlElement.loc)) {
    warnings.push({
      type: "validation",
      message: "URL entry missing required loc element",
      context: { url: String(urlElement.loc || "undefined") }
    });
    return null;
  }
  const urlObj = { loc: urlElement.loc };
  if (isValidString(urlElement.lastmod)) {
    urlObj.lastmod = urlElement.lastmod;
  }
  if (isValidString(urlElement.changefreq)) {
    const validFreqs = ["always", "hourly", "daily", "weekly", "monthly", "yearly", "never"];
    if (validFreqs.includes(urlElement.changefreq)) {
      urlObj.changefreq = urlElement.changefreq;
    } else {
      warnings.push({
        type: "validation",
        message: "Invalid changefreq value",
        context: { url: urlElement.loc, field: "changefreq", value: urlElement.changefreq }
      });
    }
  }
  const priority = parseNumber(urlElement.priority);
  if (priority !== void 0 && !Number.isNaN(priority)) {
    if (priority < 0 || priority > 1) {
      warnings.push({
        type: "validation",
        message: "Priority value should be between 0.0 and 1.0, clamping to valid range",
        context: { url: urlElement.loc, field: "priority", value: priority }
      });
    }
    urlObj.priority = Math.max(0, Math.min(1, priority));
  } else if (urlElement.priority !== void 0) {
    warnings.push({
      type: "validation",
      message: "Invalid priority value",
      context: { url: urlElement.loc, field: "priority", value: urlElement.priority }
    });
  }
  if (urlElement.image) {
    const images = Array.isArray(urlElement.image) ? urlElement.image : [urlElement.image];
    const validImages = images.map((img) => {
      if (isValidString(img.loc)) {
        return { loc: img.loc };
      } else {
        warnings.push({
          type: "validation",
          message: "Image missing required loc element",
          context: { url: urlElement.loc, field: "image.loc" }
        });
        return null;
      }
    }).filter((img) => img !== null);
    if (validImages.length > 0) {
      urlObj.images = validImages;
    }
  }
  if (urlElement.video) {
    const videos = Array.isArray(urlElement.video) ? urlElement.video : [urlElement.video];
    const validVideos = videos.map((video) => {
      const missingFields = [];
      if (!isValidString(video.title)) missingFields.push("title");
      if (!isValidString(video.thumbnail_loc)) missingFields.push("thumbnail_loc");
      if (!isValidString(video.description)) missingFields.push("description");
      if (!isValidString(video.content_loc)) missingFields.push("content_loc");
      if (missingFields.length > 0) {
        warnings.push({
          type: "validation",
          message: `Video missing required fields: ${missingFields.join(", ")}`,
          context: { url: urlElement.loc, field: "video" }
        });
        return null;
      }
      const videoObj = {
        title: video.title,
        thumbnail_loc: video.thumbnail_loc,
        description: video.description,
        content_loc: video.content_loc
      };
      if (isValidString(video.player_loc)) {
        videoObj.player_loc = video.player_loc;
      }
      const duration = parseInteger(video.duration);
      if (duration !== void 0) {
        videoObj.duration = duration;
      } else if (video.duration !== void 0) {
        warnings.push({
          type: "validation",
          message: "Invalid video duration value",
          context: { url: urlElement.loc, field: "video.duration", value: video.duration }
        });
      }
      if (isValidString(video.expiration_date)) {
        videoObj.expiration_date = video.expiration_date;
      }
      const rating = parseNumber(video.rating);
      if (rating !== void 0) {
        if (rating < 0 || rating > 5) {
          warnings.push({
            type: "validation",
            message: "Video rating should be between 0.0 and 5.0",
            context: { url: urlElement.loc, field: "video.rating", value: rating }
          });
        }
        videoObj.rating = rating;
      } else if (video.rating !== void 0) {
        warnings.push({
          type: "validation",
          message: "Invalid video rating value",
          context: { url: urlElement.loc, field: "video.rating", value: video.rating }
        });
      }
      const viewCount = parseInteger(video.view_count);
      if (viewCount !== void 0) {
        videoObj.view_count = viewCount;
      } else if (video.view_count !== void 0) {
        warnings.push({
          type: "validation",
          message: "Invalid video view_count value",
          context: { url: urlElement.loc, field: "video.view_count", value: video.view_count }
        });
      }
      if (isValidString(video.publication_date)) {
        videoObj.publication_date = video.publication_date;
      }
      if (isValidString(video.family_friendly)) {
        const validValues = ["yes", "no"];
        if (validValues.includes(video.family_friendly)) {
          videoObj.family_friendly = video.family_friendly;
        } else {
          warnings.push({
            type: "validation",
            message: 'Invalid video family_friendly value, should be "yes" or "no"',
            context: { url: urlElement.loc, field: "video.family_friendly", value: video.family_friendly }
          });
        }
      }
      if (isValidString(video.requires_subscription)) {
        const validValues = ["yes", "no"];
        if (validValues.includes(video.requires_subscription)) {
          videoObj.requires_subscription = video.requires_subscription;
        } else {
          warnings.push({
            type: "validation",
            message: 'Invalid video requires_subscription value, should be "yes" or "no"',
            context: { url: urlElement.loc, field: "video.requires_subscription", value: video.requires_subscription }
          });
        }
      }
      if (isValidString(video.live)) {
        const validValues = ["yes", "no"];
        if (validValues.includes(video.live)) {
          videoObj.live = video.live;
        } else {
          warnings.push({
            type: "validation",
            message: 'Invalid video live value, should be "yes" or "no"',
            context: { url: urlElement.loc, field: "video.live", value: video.live }
          });
        }
      }
      if (video.restriction && typeof video.restriction === "object") {
        const restriction = video.restriction;
        if (isValidString(restriction.relationship) && isValidString(restriction["#text"])) {
          const validRelationships = ["allow", "deny"];
          if (validRelationships.includes(restriction.relationship)) {
            videoObj.restriction = {
              relationship: restriction.relationship,
              restriction: restriction["#text"]
            };
          } else {
            warnings.push({
              type: "validation",
              message: 'Invalid video restriction relationship, should be "allow" or "deny"',
              context: { url: urlElement.loc, field: "video.restriction.relationship", value: restriction.relationship }
            });
          }
        }
      }
      if (video.platform && typeof video.platform === "object") {
        const platform = video.platform;
        if (isValidString(platform.relationship) && isValidString(platform["#text"])) {
          const validRelationships = ["allow", "deny"];
          if (validRelationships.includes(platform.relationship)) {
            videoObj.platform = {
              relationship: platform.relationship,
              platform: platform["#text"]
            };
          } else {
            warnings.push({
              type: "validation",
              message: 'Invalid video platform relationship, should be "allow" or "deny"',
              context: { url: urlElement.loc, field: "video.platform.relationship", value: platform.relationship }
            });
          }
        }
      }
      if (video.price) {
        const prices = Array.isArray(video.price) ? video.price : [video.price];
        const validPrices = prices.map((price) => {
          const priceValue = price["#text"];
          if (priceValue == null || typeof priceValue !== "string" && typeof priceValue !== "number") {
            warnings.push({
              type: "validation",
              message: "Video price missing value",
              context: { url: urlElement.loc, field: "video.price" }
            });
            return null;
          }
          const validTypes = ["rent", "purchase", "package", "subscription"];
          if (price.type && !validTypes.includes(price.type)) {
            warnings.push({
              type: "validation",
              message: `Invalid video price type "${price.type}", should be one of: ${validTypes.join(", ")}`,
              context: { url: urlElement.loc, field: "video.price.type", value: price.type }
            });
          }
          return {
            price: String(priceValue),
            currency: price.currency,
            type: price.type
          };
        }).filter((p) => p !== null);
        if (validPrices.length > 0) {
          videoObj.price = validPrices;
        }
      }
      if (video.uploader && typeof video.uploader === "object") {
        const uploader = video.uploader;
        if (isValidString(uploader.info) && isValidString(uploader["#text"])) {
          videoObj.uploader = {
            uploader: uploader["#text"],
            info: uploader.info
          };
        } else {
          warnings.push({
            type: "validation",
            message: "Video uploader missing required info or name",
            context: { url: urlElement.loc, field: "video.uploader" }
          });
        }
      }
      if (video.tag) {
        const tags = Array.isArray(video.tag) ? video.tag : [video.tag];
        const validTags = tags.filter(isValidString);
        if (validTags.length > 0) {
          videoObj.tag = validTags;
        }
      }
      return videoObj;
    }).filter((video) => video !== null);
    if (validVideos.length > 0) {
      urlObj.videos = validVideos;
    }
  }
  if (urlElement.link) {
    const links = Array.isArray(urlElement.link) ? urlElement.link : [urlElement.link];
    const alternatives = links.map((link) => {
      if (link.rel === "alternate" && isValidString(link.hreflang) && isValidString(link.href)) {
        return {
          hreflang: link.hreflang,
          href: link.href
        };
      } else {
        warnings.push({
          type: "validation",
          message: 'Alternative link missing required rel="alternate", hreflang, or href',
          context: { url: urlElement.loc, field: "link" }
        });
        return null;
      }
    }).filter((alt) => alt !== null);
    if (alternatives.length > 0) {
      urlObj.alternatives = alternatives;
    }
  }
  if (urlElement.news && typeof urlElement.news === "object") {
    const news = urlElement.news;
    if (isValidString(news.title) && isValidString(news.publication_date) && news.publication && isValidString(news.publication.name) && isValidString(news.publication.language)) {
      urlObj.news = {
        title: news.title,
        publication_date: news.publication_date,
        publication: {
          name: news.publication.name,
          language: news.publication.language
        }
      };
    } else {
      warnings.push({
        type: "validation",
        message: "News entry missing required fields (title, publication_date, publication.name, publication.language)",
        context: { url: urlElement.loc, field: "news" }
      });
    }
  }
  const filteredUrlObj = Object.fromEntries(
    Object.entries(urlObj).filter(
      ([_, value]) => value != null && (!Array.isArray(value) || value.length > 0)
    )
  );
  return filteredUrlObj;
}
async function parseSitemapXml(xml) {
  const warnings = [];
  if (!xml) {
    throw new Error("Empty XML input provided");
  }
  const { XMLParser } = await import('fast-xml-parser');
  const parser = new XMLParser({
    isArray: (tagName) => ["url", "image", "video", "link", "tag", "price"].includes(tagName),
    removeNSPrefix: true,
    parseAttributeValue: false,
    ignoreAttributes: false,
    attributeNamePrefix: "",
    trimValues: true
  });
  try {
    const parsed = parser.parse(xml);
    if (!parsed?.urlset) {
      throw new Error("XML does not contain a valid urlset element");
    }
    if (!parsed.urlset.url) {
      throw new Error("Sitemap contains no URL entries");
    }
    const urls = Array.isArray(parsed.urlset.url) ? parsed.urlset.url : [parsed.urlset.url];
    const validUrls = urls.map((url) => extractUrlFromParsedElement(url, warnings)).filter((url) => url !== null);
    if (validUrls.length === 0 && urls.length > 0) {
      warnings.push({
        type: "validation",
        message: "No valid URLs found in sitemap after validation"
      });
    }
    return { urls: validUrls, warnings };
  } catch (error) {
    if (error instanceof Error && (error.message === "Empty XML input provided" || error.message === "XML does not contain a valid urlset element" || error.message === "Sitemap contains no URL entries")) {
      throw error;
    }
    throw new Error(`Failed to parse XML: ${error instanceof Error ? error.message : String(error)}`);
  }
}

async function tryFetchWithFallback(url, options, event) {
  const isExternalUrl = !url.startsWith("/");
  if (isExternalUrl) {
    const strategies = [
      // Strategy 1: Use globalThis.$fetch (original approach)
      () => globalThis.$fetch(url, options),
      // Strategy 2: If event is available, try using event context even for external URLs
      event ? () => event.$fetch(url, options) : null,
      // Strategy 3: Use native fetch as last resort
      () => $fetch(url, options)
    ].filter(Boolean);
    let lastError = null;
    for (const strategy of strategies) {
      try {
        return await strategy();
      } catch (error) {
        lastError = error;
        continue;
      }
    }
    throw lastError;
  }
  const fetchContainer = url.startsWith("/") && event ? event : globalThis;
  return await fetchContainer.$fetch(url, options);
}
async function fetchDataSource(input, event) {
  const context = typeof input.context === "string" ? { name: input.context } : input.context || { name: "fetch" };
  const url = typeof input.fetch === "string" ? input.fetch : input.fetch[0];
  const options = typeof input.fetch === "string" ? {} : input.fetch[1];
  const start = Date.now();
  const isExternalUrl = !url.startsWith("/");
  const timeout = isExternalUrl ? 1e4 : options.timeout || 5e3;
  const timeoutController = new AbortController();
  const abortRequestTimeout = setTimeout(() => timeoutController.abort(), timeout);
  try {
    let isMaybeErrorResponse = false;
    const isXmlRequest = parseURL(url).pathname.endsWith(".xml");
    const mergedHeaders = defu(
      options?.headers,
      {
        Accept: isXmlRequest ? "text/xml" : "application/json"
      },
      event ? { host: getRequestHost(event, { xForwardedHost: true }) } : {}
    );
    const fetchOptions = {
      ...options,
      responseType: isXmlRequest ? "text" : "json",
      signal: timeoutController.signal,
      headers: mergedHeaders,
      // Use ofetch's built-in retry for external sources
      ...isExternalUrl && {
        retry: 2,
        retryDelay: 200
      },
      // @ts-expect-error untyped
      onResponse({ response }) {
        if (typeof response._data === "string" && response._data.startsWith("<!DOCTYPE html>"))
          isMaybeErrorResponse = true;
      }
    };
    const res = await tryFetchWithFallback(url, fetchOptions, event);
    const timeTakenMs = Date.now() - start;
    if (isMaybeErrorResponse) {
      return {
        ...input,
        context,
        urls: [],
        timeTakenMs,
        error: "Received HTML response instead of JSON"
      };
    }
    let urls = [];
    if (typeof res === "object") {
      urls = res.urls || res;
    } else if (typeof res === "string" && parseURL(url).pathname.endsWith(".xml")) {
      const result = await parseSitemapXml(res);
      urls = result.urls;
    }
    return {
      ...input,
      context,
      timeTakenMs,
      urls
    };
  } catch (_err) {
    const error = _err;
    if (isExternalUrl) {
      const errorInfo = {
        url,
        timeout,
        error: error.message,
        statusCode: error.response?.status,
        statusText: error.response?.statusText,
        method: options?.method || "GET"
      };
      logger.error("Failed to fetch external source.", errorInfo);
    } else {
      logger.error("Failed to fetch source.", { url, error: error.message });
    }
    return {
      ...input,
      context,
      urls: [],
      error: error.message,
      _isFailure: true
      // Mark as failure to prevent caching
    };
  } finally {
    if (abortRequestTimeout) {
      clearTimeout(abortRequestTimeout);
    }
  }
}
function globalSitemapSources() {
  return import('../../virtual/global-sources.mjs').then((m) => m.sources);
}
function childSitemapSources(definition) {
  return definition?._hasSourceChunk ? import('../../virtual/child-sources.mjs').then((m) => m.sources[definition.sitemapName] || []) : Promise.resolve([]);
}
async function resolveSitemapSources(sources, event) {
  return (await Promise.all(
    sources.map((source) => {
      if (typeof source === "object" && "urls" in source) {
        return {
          timeTakenMs: 0,
          ...source,
          urls: source.urls
        };
      }
      if (source.fetch)
        return fetchDataSource(source, event);
      return {
        ...source,
        error: "Invalid source"
      };
    })
  )).flat();
}

function sortInPlace(urls) {
  urls.sort((a, b) => {
    const aLoc = typeof a === "string" ? a : a.loc;
    const bLoc = typeof b === "string" ? b : b.loc;
    const aSegments = aLoc.split("/").length;
    const bSegments = bLoc.split("/").length;
    if (aSegments !== bSegments) {
      return aSegments - bSegments;
    }
    return aLoc.localeCompare(bLoc, void 0, { numeric: true });
  });
  return urls;
}

function parseChunkInfo(sitemapName, sitemaps, defaultChunkSize) {
  defaultChunkSize = defaultChunkSize || 1e3;
  if (typeof sitemaps.chunks !== "undefined" && !Number.isNaN(Number(sitemapName))) {
    return {
      isChunked: true,
      baseSitemapName: "sitemap",
      chunkIndex: Number(sitemapName),
      chunkSize: defaultChunkSize
    };
  }
  if (sitemapName.includes("-")) {
    const parts = sitemapName.split("-");
    const lastPart = parts.pop();
    if (!Number.isNaN(Number(lastPart))) {
      const baseSitemapName = parts.join("-");
      const baseSitemap = sitemaps[baseSitemapName];
      if (baseSitemap && (baseSitemap.chunks || baseSitemap._isChunking)) {
        const chunkSize = typeof baseSitemap.chunks === "number" ? baseSitemap.chunks : baseSitemap.chunkSize || defaultChunkSize;
        return {
          isChunked: true,
          baseSitemapName,
          chunkIndex: Number(lastPart),
          chunkSize
        };
      }
    }
  }
  return {
    isChunked: false,
    baseSitemapName: sitemapName,
    chunkIndex: void 0,
    chunkSize: defaultChunkSize
  };
}
function getSitemapConfig(sitemapName, sitemaps, defaultChunkSize = 1e3) {
  const chunkInfo = parseChunkInfo(sitemapName, sitemaps, defaultChunkSize);
  if (chunkInfo.isChunked) {
    if (chunkInfo.baseSitemapName === "sitemap" && typeof sitemaps.chunks !== "undefined") {
      return {
        ...sitemaps.chunks,
        sitemapName,
        _isChunking: true,
        _chunkSize: chunkInfo.chunkSize
      };
    }
    const baseSitemap = sitemaps[chunkInfo.baseSitemapName];
    if (baseSitemap) {
      return {
        ...baseSitemap,
        sitemapName,
        // Use the full name with chunk index
        _isChunking: true,
        _chunkSize: chunkInfo.chunkSize
      };
    }
  }
  return sitemaps[sitemapName];
}
function sliceUrlsForChunk(urls, sitemapName, sitemaps, defaultChunkSize = 1e3) {
  const chunkInfo = parseChunkInfo(sitemapName, sitemaps, defaultChunkSize);
  if (chunkInfo.isChunked && chunkInfo.chunkIndex !== void 0) {
    const startIndex = chunkInfo.chunkIndex * chunkInfo.chunkSize;
    const endIndex = (chunkInfo.chunkIndex + 1) * chunkInfo.chunkSize;
    return urls.slice(startIndex, endIndex);
  }
  return urls;
}

function escapeValueForXml(value) {
  if (value === true || value === false)
    return value ? "yes" : "no";
  return xmlEscape(String(value));
}
const URLSET_OPENING_TAG = '<urlset xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9" xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd http://www.google.com/schemas/sitemap-image/1.1 http://www.google.com/schemas/sitemap-image/1.1/sitemap-image.xsd" xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';
function buildUrlXml(url) {
  const capacity = 50;
  const parts = Array.from({ length: capacity });
  let partIndex = 0;
  parts[partIndex++] = "    <url>";
  if (url.loc) {
    parts[partIndex++] = `        <loc>${escapeValueForXml(url.loc)}</loc>`;
  }
  if (url.lastmod) {
    parts[partIndex++] = `        <lastmod>${url.lastmod}</lastmod>`;
  }
  if (url.changefreq) {
    parts[partIndex++] = `        <changefreq>${url.changefreq}</changefreq>`;
  }
  if (url.priority !== void 0) {
    const priorityValue = Number.parseFloat(String(url.priority));
    const formattedPriority = priorityValue % 1 === 0 ? String(priorityValue) : priorityValue.toFixed(1);
    parts[partIndex++] = `        <priority>${formattedPriority}</priority>`;
  }
  const keys = Object.keys(url).filter((k) => !k.startsWith("_") && !["loc", "lastmod", "changefreq", "priority"].includes(k));
  for (const key of keys) {
    const value = url[key];
    if (value === void 0 || value === null) continue;
    switch (key) {
      case "alternatives":
        if (Array.isArray(value) && value.length > 0) {
          for (const alt of value) {
            const attrs = Object.entries(alt).map(([k, v]) => `${k}="${escapeValueForXml(v)}"`).join(" ");
            parts[partIndex++] = `        <xhtml:link rel="alternate" ${attrs} />`;
          }
        }
        break;
      case "images":
        if (Array.isArray(value) && value.length > 0) {
          for (const img of value) {
            parts[partIndex++] = "        <image:image>";
            parts[partIndex++] = `            <image:loc>${escapeValueForXml(img.loc)}</image:loc>`;
            if (img.title) parts[partIndex++] = `            <image:title>${escapeValueForXml(img.title)}</image:title>`;
            if (img.caption) parts[partIndex++] = `            <image:caption>${escapeValueForXml(img.caption)}</image:caption>`;
            if (img.geo_location) parts[partIndex++] = `            <image:geo_location>${escapeValueForXml(img.geo_location)}</image:geo_location>`;
            if (img.license) parts[partIndex++] = `            <image:license>${escapeValueForXml(img.license)}</image:license>`;
            parts[partIndex++] = "        </image:image>";
          }
        }
        break;
      case "videos":
        if (Array.isArray(value) && value.length > 0) {
          for (const video of value) {
            parts[partIndex++] = "        <video:video>";
            parts[partIndex++] = `            <video:title>${escapeValueForXml(video.title)}</video:title>`;
            if (video.thumbnail_loc) {
              parts[partIndex++] = `            <video:thumbnail_loc>${escapeValueForXml(video.thumbnail_loc)}</video:thumbnail_loc>`;
            }
            parts[partIndex++] = `            <video:description>${escapeValueForXml(video.description)}</video:description>`;
            if (video.content_loc) {
              parts[partIndex++] = `            <video:content_loc>${escapeValueForXml(video.content_loc)}</video:content_loc>`;
            }
            if (video.player_loc) {
              const attrs = video.player_loc.allow_embed ? ' allow_embed="yes"' : "";
              const autoplay = video.player_loc.autoplay ? ' autoplay="yes"' : "";
              parts[partIndex++] = `            <video:player_loc${attrs}${autoplay}>${escapeValueForXml(video.player_loc)}</video:player_loc>`;
            }
            if (video.duration !== void 0) {
              parts[partIndex++] = `            <video:duration>${video.duration}</video:duration>`;
            }
            if (video.expiration_date) {
              parts[partIndex++] = `            <video:expiration_date>${video.expiration_date}</video:expiration_date>`;
            }
            if (video.rating !== void 0) {
              parts[partIndex++] = `            <video:rating>${video.rating}</video:rating>`;
            }
            if (video.view_count !== void 0) {
              parts[partIndex++] = `            <video:view_count>${video.view_count}</video:view_count>`;
            }
            if (video.publication_date) {
              parts[partIndex++] = `            <video:publication_date>${video.publication_date}</video:publication_date>`;
            }
            if (video.family_friendly !== void 0) {
              parts[partIndex++] = `            <video:family_friendly>${video.family_friendly === "yes" || video.family_friendly === true ? "yes" : "no"}</video:family_friendly>`;
            }
            if (video.restriction) {
              const relationship = video.restriction.relationship || "allow";
              parts[partIndex++] = `            <video:restriction relationship="${relationship}">${escapeValueForXml(video.restriction.restriction)}</video:restriction>`;
            }
            if (video.platform) {
              const relationship = video.platform.relationship || "allow";
              parts[partIndex++] = `            <video:platform relationship="${relationship}">${escapeValueForXml(video.platform.platform)}</video:platform>`;
            }
            if (video.requires_subscription !== void 0) {
              parts[partIndex++] = `            <video:requires_subscription>${video.requires_subscription === "yes" || video.requires_subscription === true ? "yes" : "no"}</video:requires_subscription>`;
            }
            if (video.price) {
              const prices = Array.isArray(video.price) ? video.price : [video.price];
              for (const price of prices) {
                const attrs = [];
                if (price.currency) attrs.push(`currency="${price.currency}"`);
                if (price.type) attrs.push(`type="${price.type}"`);
                const attrsStr = attrs.length > 0 ? " " + attrs.join(" ") : "";
                parts[partIndex++] = `            <video:price${attrsStr}>${escapeValueForXml(price.price)}</video:price>`;
              }
            }
            if (video.uploader) {
              const info = video.uploader.info ? ` info="${escapeValueForXml(video.uploader.info)}"` : "";
              parts[partIndex++] = `            <video:uploader${info}>${escapeValueForXml(video.uploader.uploader)}</video:uploader>`;
            }
            if (video.live !== void 0) {
              parts[partIndex++] = `            <video:live>${video.live === "yes" || video.live === true ? "yes" : "no"}</video:live>`;
            }
            if (video.tag) {
              const tags = Array.isArray(video.tag) ? video.tag : [video.tag];
              for (const tag of tags) {
                parts[partIndex++] = `            <video:tag>${escapeValueForXml(tag)}</video:tag>`;
              }
            }
            if (video.category) {
              parts[partIndex++] = `            <video:category>${escapeValueForXml(video.category)}</video:category>`;
            }
            if (video.gallery_loc) {
              const title = video.gallery_loc.title ? ` title="${escapeValueForXml(video.gallery_loc.title)}"` : "";
              parts[partIndex++] = `            <video:gallery_loc${title}>${escapeValueForXml(video.gallery_loc)}</video:gallery_loc>`;
            }
            parts[partIndex++] = "        </video:video>";
          }
        }
        break;
      case "news":
        if (value) {
          parts[partIndex++] = "        <news:news>";
          parts[partIndex++] = "            <news:publication>";
          parts[partIndex++] = `                <news:name>${escapeValueForXml(value.publication.name)}</news:name>`;
          parts[partIndex++] = `                <news:language>${escapeValueForXml(value.publication.language)}</news:language>`;
          parts[partIndex++] = "            </news:publication>";
          if (value.title) {
            parts[partIndex++] = `            <news:title>${escapeValueForXml(value.title)}</news:title>`;
          }
          if (value.publication_date) {
            parts[partIndex++] = `            <news:publication_date>${value.publication_date}</news:publication_date>`;
          }
          if (value.access) {
            parts[partIndex++] = `            <news:access>${value.access}</news:access>`;
          }
          if (value.genres) {
            parts[partIndex++] = `            <news:genres>${escapeValueForXml(value.genres)}</news:genres>`;
          }
          if (value.keywords) {
            parts[partIndex++] = `            <news:keywords>${escapeValueForXml(value.keywords)}</news:keywords>`;
          }
          if (value.stock_tickers) {
            parts[partIndex++] = `            <news:stock_tickers>${escapeValueForXml(value.stock_tickers)}</news:stock_tickers>`;
          }
          parts[partIndex++] = "        </news:news>";
        }
        break;
    }
  }
  parts[partIndex++] = "    </url>";
  return parts.slice(0, partIndex).join("\n");
}
function urlsToXml(urls, resolvers, { version, xsl, credits, minify }, errorInfo) {
  const estimatedSize = urls.length + 5;
  const xmlParts = Array.from({ length: estimatedSize });
  let partIndex = 0;
  let xslHref = xsl ? resolvers.relativeBaseUrlResolver(xsl) : false;
  if (xslHref && errorInfo && errorInfo.messages.length > 0) {
    xslHref = withQuery(xslHref, {
      errors: "true",
      error_messages: errorInfo.messages,
      error_urls: errorInfo.urls
    });
  }
  if (xslHref) {
    xmlParts[partIndex++] = `<?xml version="1.0" encoding="UTF-8"?><?xml-stylesheet type="text/xsl" href="${escapeValueForXml(xslHref)}"?>`;
  } else {
    xmlParts[partIndex++] = '<?xml version="1.0" encoding="UTF-8"?>';
  }
  xmlParts[partIndex++] = URLSET_OPENING_TAG;
  for (const url of urls) {
    xmlParts[partIndex++] = buildUrlXml(url);
  }
  xmlParts[partIndex++] = "</urlset>";
  if (credits) {
    xmlParts[partIndex++] = `<!-- XML Sitemap generated by @nuxtjs/sitemap v${version} at ${(/* @__PURE__ */ new Date()).toISOString()} -->`;
  }
  const xmlContent = xmlParts.slice(0, partIndex);
  if (minify) {
    return xmlContent.join("").replace(/(?<!<[^>]*)\s(?![^<]*>)/g, "");
  }
  return xmlContent.join("\n");
}

function resolveSitemapEntries(sitemap, urls, runtimeConfig, resolvers) {
  const {
    autoI18n,
    isI18nMapped
  } = runtimeConfig;
  const filterPath = createPathFilter({
    include: sitemap.include,
    exclude: sitemap.exclude
  });
  const _urls = urls.map((_e) => {
    const e = preNormalizeEntry(_e, resolvers);
    if (!e.loc || !filterPath(e.loc))
      return false;
    return e;
  }).filter(Boolean);
  let validI18nUrlsForTransform = [];
  const withoutPrefixPaths = {};
  if (autoI18n && autoI18n.strategy !== "no_prefix") {
    const localeCodes = autoI18n.locales.map((l) => l.code);
    validI18nUrlsForTransform = _urls.map((_e, i) => {
      if (_e._abs)
        return false;
      const split = splitForLocales(_e._relativeLoc, localeCodes);
      let localeCode = split[0];
      const pathWithoutPrefix = split[1];
      if (!localeCode)
        localeCode = autoI18n.defaultLocale;
      const e = _e;
      e._pathWithoutPrefix = pathWithoutPrefix;
      const locale = autoI18n.locales.find((l) => l.code === localeCode);
      if (!locale)
        return false;
      e._locale = locale;
      e._index = i;
      e._key = `${e._sitemap || ""}${e._path?.pathname || "/"}${e._path.search}`;
      withoutPrefixPaths[pathWithoutPrefix] = withoutPrefixPaths[pathWithoutPrefix] || [];
      if (!withoutPrefixPaths[pathWithoutPrefix].some((e2) => e2._locale.code === locale.code))
        withoutPrefixPaths[pathWithoutPrefix].push(e);
      return e;
    }).filter(Boolean);
    for (const e of validI18nUrlsForTransform) {
      if (!e._i18nTransform && !e.alternatives?.length) {
        const alternatives = withoutPrefixPaths[e._pathWithoutPrefix].map((u) => {
          const entries = [];
          if (u._locale.code === autoI18n.defaultLocale) {
            entries.push({
              href: u.loc,
              hreflang: "x-default"
            });
          }
          entries.push({
            href: u.loc,
            hreflang: u._locale._hreflang || autoI18n.defaultLocale
          });
          return entries;
        }).flat().filter(Boolean);
        if (alternatives.length)
          e.alternatives = alternatives;
      } else if (e._i18nTransform) {
        delete e._i18nTransform;
        if (autoI18n.strategy === "no_prefix") ;
        if (autoI18n.differentDomains) {
          e.alternatives = [
            {
              // apply default locale domain
              ...autoI18n.locales.find((l) => [l.code, l.language].includes(autoI18n.defaultLocale)),
              code: "x-default"
            },
            ...autoI18n.locales.filter((l) => !!l.domain)
          ].map((locale) => {
            return {
              hreflang: locale._hreflang,
              href: joinURL(withHttps(locale.domain), e._pathWithoutPrefix)
            };
          });
        } else {
          for (const l of autoI18n.locales) {
            let loc = e._pathWithoutPrefix;
            if (autoI18n.pages) {
              const pageKey = e._pathWithoutPrefix.replace(/^\//, "").replace(/\/index$/, "") || "index";
              const pageMappings = autoI18n.pages[pageKey];
              if (pageMappings && pageMappings[l.code] !== void 0) {
                const customPath = pageMappings[l.code];
                if (customPath === false)
                  continue;
                if (typeof customPath === "string")
                  loc = customPath.startsWith("/") ? customPath : `/${customPath}`;
              } else if (!autoI18n.differentDomains && !(["prefix_and_default", "prefix_except_default"].includes(autoI18n.strategy) && l.code === autoI18n.defaultLocale)) {
                loc = joinURL(`/${l.code}`, e._pathWithoutPrefix);
              }
            } else {
              if (!autoI18n.differentDomains && !(["prefix_and_default", "prefix_except_default"].includes(autoI18n.strategy) && l.code === autoI18n.defaultLocale))
                loc = joinURL(`/${l.code}`, e._pathWithoutPrefix);
            }
            const _sitemap = isI18nMapped ? l._sitemap : void 0;
            const newEntry = preNormalizeEntry({
              _sitemap,
              ...e,
              _index: void 0,
              _key: `${_sitemap || ""}${loc || "/"}${e._path.search}`,
              _locale: l,
              loc,
              alternatives: [{ code: "x-default", _hreflang: "x-default" }, ...autoI18n.locales].map((locale) => {
                const code = locale.code === "x-default" ? autoI18n.defaultLocale : locale.code;
                const isDefault = locale.code === "x-default" || locale.code === autoI18n.defaultLocale;
                let href = e._pathWithoutPrefix;
                if (autoI18n.pages) {
                  const pageKey = e._pathWithoutPrefix.replace(/^\//, "").replace(/\/index$/, "") || "index";
                  const pageMappings = autoI18n.pages[pageKey];
                  if (pageMappings && pageMappings[code] !== void 0) {
                    const customPath = pageMappings[code];
                    if (customPath === false)
                      return false;
                    if (typeof customPath === "string")
                      href = customPath.startsWith("/") ? customPath : `/${customPath}`;
                  } else if (autoI18n.strategy === "prefix") {
                    href = joinURL("/", code, e._pathWithoutPrefix);
                  } else if (["prefix_and_default", "prefix_except_default"].includes(autoI18n.strategy)) {
                    if (!isDefault) {
                      href = joinURL("/", code, e._pathWithoutPrefix);
                    }
                  }
                } else {
                  if (autoI18n.strategy === "prefix") {
                    href = joinURL("/", code, e._pathWithoutPrefix);
                  } else if (["prefix_and_default", "prefix_except_default"].includes(autoI18n.strategy)) {
                    if (!isDefault) {
                      href = joinURL("/", code, e._pathWithoutPrefix);
                    }
                  }
                }
                if (!filterPath(href))
                  return false;
                return {
                  hreflang: locale._hreflang,
                  href
                };
              }).filter(Boolean)
            }, resolvers);
            if (e._locale.code === newEntry._locale.code) {
              _urls[e._index] = newEntry;
              e._index = void 0;
            } else {
              _urls.push(newEntry);
            }
          }
        }
      }
      if (isI18nMapped) {
        e._sitemap = e._sitemap || e._locale._sitemap;
        e._key = `${e._sitemap || ""}${e.loc || "/"}${e._path.search}`;
      }
      if (e._index)
        _urls[e._index] = e;
    }
  }
  return _urls;
}
async function buildSitemapUrls(sitemap, resolvers, runtimeConfig, nitro) {
  const {
    sitemaps,
    // enhancing
    autoI18n,
    isI18nMapped,
    isMultiSitemap,
    // sorting
    sortEntries,
    // chunking
    defaultSitemapsChunkSize
  } = runtimeConfig;
  const chunkInfo = parseChunkInfo(sitemap.sitemapName, sitemaps, defaultSitemapsChunkSize);
  function maybeSort(urls2) {
    return sortEntries ? sortInPlace(urls2) : urls2;
  }
  function maybeSlice(urls2) {
    return sliceUrlsForChunk(urls2, sitemap.sitemapName, sitemaps, defaultSitemapsChunkSize);
  }
  if (autoI18n?.differentDomains) {
    const domain = autoI18n.locales.find((e) => [e.language, e.code].includes(sitemap.sitemapName))?.domain;
    if (domain) {
      const _tester = resolvers.canonicalUrlResolver;
      resolvers.canonicalUrlResolver = (path) => resolveSitePath(path, {
        absolute: true,
        withBase: false,
        siteUrl: withHttps(domain),
        trailingSlash: _tester("/test/").endsWith("/"),
        base: "/"
      });
    }
  }
  let effectiveSitemap = sitemap;
  const baseSitemapName = chunkInfo.baseSitemapName;
  if (chunkInfo.isChunked && baseSitemapName !== sitemap.sitemapName && sitemaps[baseSitemapName]) {
    effectiveSitemap = sitemaps[baseSitemapName];
  }
  let sourcesInput = effectiveSitemap.includeAppSources ? await globalSitemapSources() : [];
  sourcesInput.push(...await childSitemapSources(effectiveSitemap));
  if (nitro && resolvers.event) {
    const ctx = {
      event: resolvers.event,
      sitemapName: baseSitemapName,
      sources: sourcesInput
    };
    await nitro.hooks.callHook("sitemap:sources", ctx);
    sourcesInput = ctx.sources;
  }
  const sources = await resolveSitemapSources(sourcesInput, resolvers.event);
  const failedSources = sources.filter((source) => source.error && source._isFailure).map((source) => ({
    url: typeof source.fetch === "string" ? source.fetch : source.fetch?.[0] || "unknown",
    error: source.error || "Unknown error"
  }));
  const resolvedCtx = {
    urls: sources.flatMap((s) => s.urls),
    sitemapName: sitemap.sitemapName,
    event: resolvers.event
  };
  await nitro?.hooks.callHook("sitemap:input", resolvedCtx);
  const enhancedUrls = resolveSitemapEntries(sitemap, resolvedCtx.urls, { autoI18n, isI18nMapped }, resolvers);
  const filteredUrls = enhancedUrls.filter((e) => {
    if (isMultiSitemap && e._sitemap && sitemap.sitemapName)
      return e._sitemap === sitemap.sitemapName;
    return true;
  });
  const sortedUrls = maybeSort(filteredUrls);
  const urls = maybeSlice(sortedUrls);
  return { urls, failedSources };
}

function useNitroUrlResolvers(e) {
  const canonicalQuery = getQuery(e).canonical;
  const isShowingCanonical = typeof canonicalQuery !== "undefined" && canonicalQuery !== "false";
  const siteConfig = useSiteConfig(e);
  return {
    event: e,
    fixSlashes: (path) => fixSlashes(siteConfig.trailingSlash, path),
    // we need these as they depend on the nitro event
    canonicalUrlResolver: createSitePathResolver(e, {
      canonical: isShowingCanonical || !false,
      absolute: true,
      withBase: true
    }),
    relativeBaseUrlResolver: createSitePathResolver(e, { absolute: false, withBase: true })
  };
}
async function buildSitemapXml(event, definition, resolvers, runtimeConfig) {
  const { sitemapName } = definition;
  const nitro = useNitroApp();
  const { urls: sitemapUrls, failedSources } = await buildSitemapUrls(definition, resolvers, runtimeConfig, nitro);
  const routeRuleMatcher = createNitroRouteRuleMatcher();
  const { autoI18n } = runtimeConfig;
  let validCount = 0;
  for (let i = 0; i < sitemapUrls.length; i++) {
    const u = sitemapUrls[i];
    const path = u._path?.pathname || u.loc;
    let routeRules = routeRuleMatcher(path);
    if (autoI18n?.locales && autoI18n?.strategy !== "no_prefix") {
      const match = splitForLocales(path, autoI18n.locales.map((l) => l.code));
      const pathWithoutPrefix = match[1];
      if (pathWithoutPrefix && pathWithoutPrefix !== path)
        routeRules = defu(routeRules, routeRuleMatcher(pathWithoutPrefix));
    }
    if (routeRules.sitemap === false)
      continue;
    if (typeof routeRules.robots !== "undefined" && !routeRules.robots)
      continue;
    const hasRobotsDisabled = Object.entries(routeRules.headers || {}).some(([name, value]) => name.toLowerCase() === "x-robots-tag" && value.toLowerCase().includes("noindex"));
    if (routeRules.redirect || hasRobotsDisabled)
      continue;
    sitemapUrls[validCount++] = routeRules.sitemap ? defu(u, routeRules.sitemap) : u;
  }
  sitemapUrls.length = validCount;
  const locSize = sitemapUrls.length;
  const resolvedCtx = {
    urls: sitemapUrls,
    sitemapName,
    event
  };
  await nitro.hooks.callHook("sitemap:resolved", resolvedCtx);
  if (resolvedCtx.urls.length !== locSize) {
    resolvedCtx.urls = resolvedCtx.urls.map((e) => preNormalizeEntry(e, resolvers));
  }
  const maybeSort = (urls2) => runtimeConfig.sortEntries ? sortInPlace(urls2) : urls2;
  const normalizedPreDedupe = resolvedCtx.urls.map((e) => normaliseEntry(e, definition.defaults, resolvers));
  const urls = maybeSort(mergeOnKey(normalizedPreDedupe, "_key").map((e) => normaliseEntry(e, definition.defaults, resolvers)));
  if (definition._isChunking && definition.sitemapName.includes("-")) {
    const parts = definition.sitemapName.split("-");
    const lastPart = parts.pop();
    if (!Number.isNaN(Number(lastPart))) {
      const chunkIndex = Number(lastPart);
      const baseSitemapName = parts.join("-");
      if (urls.length === 0 && chunkIndex > 0) {
        throw createError({
          statusCode: 404,
          message: `Sitemap chunk ${chunkIndex} for "${baseSitemapName}" does not exist.`
        });
      }
    }
  }
  const errorInfo = failedSources.length > 0 ? {
    messages: failedSources.map((f) => f.error),
    urls: failedSources.map((f) => f.url)
  } : void 0;
  const sitemap = urlsToXml(urls, resolvers, runtimeConfig, errorInfo);
  const ctx = { sitemap, sitemapName, event };
  await nitro.hooks.callHook("sitemap:output", ctx);
  return ctx.sitemap;
}
const buildSitemapXmlCached = defineCachedFunction(
  buildSitemapXml,
  {
    name: "sitemap:xml",
    group: "sitemap",
    maxAge: 60 * 10,
    // Default 10 minutes
    base: "sitemap",
    // Use the sitemap storage
    getKey: (event, definition) => {
      const host = getHeader(event, "host") || getHeader(event, "x-forwarded-host") || "";
      const proto = getHeader(event, "x-forwarded-proto") || "https";
      const sitemapName = definition.sitemapName || "default";
      return `${sitemapName}-${proto}-${host}`;
    },
    swr: true
    // Enable stale-while-revalidate
  }
);
async function createSitemap(event, definition, runtimeConfig) {
  const resolvers = useNitroUrlResolvers(event);
  const shouldCache = typeof runtimeConfig.cacheMaxAgeSeconds === "number" && runtimeConfig.cacheMaxAgeSeconds > 0;
  const xml = shouldCache ? await buildSitemapXmlCached(event, definition, resolvers, runtimeConfig) : await buildSitemapXml(event, definition, resolvers, runtimeConfig);
  setHeader(event, "Content-Type", "text/xml; charset=UTF-8");
  if (runtimeConfig.cacheMaxAgeSeconds) {
    setHeader(event, "Cache-Control", `public, max-age=${runtimeConfig.cacheMaxAgeSeconds}, s-maxage=${runtimeConfig.cacheMaxAgeSeconds}, stale-while-revalidate=3600`);
    const now = /* @__PURE__ */ new Date();
    setHeader(event, "X-Sitemap-Generated", now.toISOString());
    setHeader(event, "X-Sitemap-Cache-Duration", `${runtimeConfig.cacheMaxAgeSeconds}s`);
    const expiryTime = new Date(now.getTime() + runtimeConfig.cacheMaxAgeSeconds * 1e3);
    setHeader(event, "X-Sitemap-Cache-Expires", expiryTime.toISOString());
    const remainingSeconds = Math.floor((expiryTime.getTime() - now.getTime()) / 1e3);
    setHeader(event, "X-Sitemap-Cache-Remaining", `${remainingSeconds}s`);
  } else {
    setHeader(event, "Cache-Control", `no-cache, no-store`);
  }
  event.context._isSitemap = true;
  return xml;
}

const _0vhVvK = defineEventHandler(async (e) => {
  const runtimeConfig = useSitemapRuntimeConfig();
  const { sitemaps } = runtimeConfig;
  if ("index" in sitemaps) {
    return sendRedirect(e, withBase("/sitemap_index.xml", useRuntimeConfig().app.baseURL), 301);
  }
  return createSitemap(e, Object.values(sitemaps)[0], runtimeConfig);
});

const _lazy_DK6SKF = () => Promise.resolve().then(function () { return index$1; });
const _lazy_3V7y3o = () => Promise.resolve().then(function () { return index; });
const _lazy_XJlt51 = () => import('./triggerUpdate.post.mjs');
const _lazy_DeLIF9 = () => import('../robots.txt.mjs');
const _lazy_WtRaky = () => import('../renderer.mjs').then(function (n) { return n.r; });
const _lazy_NI9fvj = () => import('../sitemap_index.xml.mjs');
const _lazy_v8tUoP = () => import('../__sitemap__/_sitemap_.xml.mjs');

const handlers = [
  { route: '', handler: _f4b49z, lazy: false, middleware: true, method: undefined },
  { route: '/api/app', handler: _lazy_DK6SKF, lazy: true, middleware: false, method: undefined },
  { route: '/api/login', handler: _lazy_3V7y3o, lazy: true, middleware: false, method: undefined },
  { route: '/api/triggerUpdate', handler: _lazy_XJlt51, lazy: true, middleware: false, method: "post" },
  { route: '/robots.txt', handler: _lazy_DeLIF9, lazy: true, middleware: false, method: undefined },
  { route: '/__nuxt_error', handler: _lazy_WtRaky, lazy: true, middleware: false, method: undefined },
  { route: '/api/_nuxt_icon/:collection', handler: _qR4s7o, lazy: false, middleware: false, method: undefined },
  { route: '', handler: _tZFfTb, lazy: false, middleware: true, method: undefined },
  { route: '/sitemap_index.xml', handler: _lazy_NI9fvj, lazy: true, middleware: false, method: undefined },
  { route: '/__sitemap__/**:sitemap', handler: _lazy_v8tUoP, lazy: true, middleware: false, method: undefined },
  { route: '/sitemap.xml', handler: _0vhVvK, lazy: false, middleware: false, method: undefined },
  { route: '/**', handler: _lazy_WtRaky, lazy: true, middleware: false, method: undefined }
];

function createNitroApp() {
  const config = useRuntimeConfig();
  const hooks = createHooks();
  const captureError = (error, context = {}) => {
    const promise = hooks.callHookParallel("error", error, context).catch((_err) => {
      console.error("Error while capturing another error", _err);
    });
    if (context.event && isEvent(context.event)) {
      const errors = context.event.context.nitro?.errors;
      if (errors) {
        errors.push({ error, context });
      }
      if (context.event.waitUntil) {
        context.event.waitUntil(promise);
      }
    }
  };
  const h3App = createApp({
    debug: destr(false),
    onError: (error, event) => {
      captureError(error, { event, tags: ["request"] });
      return errorHandler(error, event);
    },
    onRequest: async (event) => {
      await nitroApp.hooks.callHook("request", event).catch((error) => {
        captureError(error, { event, tags: ["request"] });
      });
    },
    onBeforeResponse: async (event, response) => {
      await nitroApp.hooks.callHook("beforeResponse", event, response).catch((error) => {
        captureError(error, { event, tags: ["request", "response"] });
      });
    },
    onAfterResponse: async (event, response) => {
      await nitroApp.hooks.callHook("afterResponse", event, response).catch((error) => {
        captureError(error, { event, tags: ["request", "response"] });
      });
    }
  });
  const router = createRouter({
    preemptive: true
  });
  const localCall = createCall(toNodeListener(h3App));
  const _localFetch = createFetch(localCall, globalThis.fetch);
  const localFetch = (input, init) => _localFetch(input, init).then(
    (response) => normalizeFetchResponse(response)
  );
  const $fetch = createFetch$1({
    fetch: localFetch,
    Headers: Headers$1,
    defaults: { baseURL: config.app.baseURL }
  });
  globalThis.$fetch = $fetch;
  h3App.use(createRouteRulesHandler({ localFetch }));
  h3App.use(
    eventHandler$1((event) => {
      event.context.nitro = event.context.nitro || { errors: [] };
      const envContext = event.node.req?.__unenv__;
      if (envContext) {
        Object.assign(event.context, envContext);
      }
      event.fetch = (req, init) => fetchWithEvent(event, req, init, { fetch: localFetch });
      event.$fetch = (req, init) => fetchWithEvent(event, req, init, {
        fetch: $fetch
      });
      event.waitUntil = (promise) => {
        if (!event.context.nitro._waitUntilPromises) {
          event.context.nitro._waitUntilPromises = [];
        }
        event.context.nitro._waitUntilPromises.push(promise);
        if (envContext?.waitUntil) {
          envContext.waitUntil(promise);
        }
      };
      event.captureError = (error, context) => {
        captureError(error, { event, ...context });
      };
    })
  );
  for (const h of handlers) {
    let handler = h.lazy ? lazyEventHandler(h.handler) : h.handler;
    if (h.middleware || !h.route) {
      const middlewareBase = (config.app.baseURL + (h.route || "/")).replace(
        /\/+/g,
        "/"
      );
      h3App.use(middlewareBase, handler);
    } else {
      const routeRules = getRouteRulesForPath(
        h.route.replace(/:\w+|\*\*/g, "_")
      );
      if (routeRules.cache) {
        handler = cachedEventHandler(handler, {
          group: "nitro/routes",
          ...routeRules.cache
        });
      }
      router.use(h.route, handler, h.method);
    }
  }
  h3App.use(config.app.baseURL, router.handler);
  const app = {
    hooks,
    h3App,
    router,
    localCall,
    localFetch,
    captureError
  };
  for (const plugin of plugins) {
    try {
      plugin(app);
    } catch (err) {
      captureError(err, { tags: ["plugin"] });
      throw err;
    }
  }
  return app;
}
const nitroApp = createNitroApp();
const useNitroApp = () => nitroApp;

const debug = (...args) => {
};
function GracefulShutdown(server, opts) {
  opts = opts || {};
  const options = Object.assign(
    {
      signals: "SIGINT SIGTERM",
      timeout: 3e4,
      development: false,
      forceExit: true,
      onShutdown: (signal) => Promise.resolve(signal),
      preShutdown: (signal) => Promise.resolve(signal)
    },
    opts
  );
  let isShuttingDown = false;
  const connections = {};
  let connectionCounter = 0;
  const secureConnections = {};
  let secureConnectionCounter = 0;
  let failed = false;
  let finalRun = false;
  function onceFactory() {
    let called = false;
    return (emitter, events, callback) => {
      function call() {
        if (!called) {
          called = true;
          return Reflect.apply(callback, this, arguments);
        }
      }
      for (const e of events) {
        emitter.on(e, call);
      }
    };
  }
  const signals = options.signals.split(" ").map((s) => s.trim()).filter((s) => s.length > 0);
  const once = onceFactory();
  once(process, signals, (signal) => {
    shutdown(signal).then(() => {
      if (options.forceExit) {
        process.exit(failed ? 1 : 0);
      }
    }).catch((err) => {
      process.exit(1);
    });
  });
  function isFunction(functionToCheck) {
    const getType = Object.prototype.toString.call(functionToCheck);
    return /^\[object\s([A-Za-z]+)?Function]$/.test(getType);
  }
  function destroy(socket, force = false) {
    if (socket._isIdle && isShuttingDown || force) {
      socket.destroy();
      if (socket.server instanceof ft.Server) {
        delete connections[socket._connectionId];
      } else {
        delete secureConnections[socket._connectionId];
      }
    }
  }
  function destroyAllConnections(force = false) {
    for (const key of Object.keys(connections)) {
      const socket = connections[key];
      const serverResponse = socket._httpMessage;
      if (serverResponse && !force) {
        if (!serverResponse.headersSent) {
          serverResponse.setHeader("connection", "close");
        }
      } else {
        destroy(socket);
      }
    }
    for (const key of Object.keys(secureConnections)) {
      const socket = secureConnections[key];
      const serverResponse = socket._httpMessage;
      if (serverResponse && !force) {
        if (!serverResponse.headersSent) {
          serverResponse.setHeader("connection", "close");
        }
      } else {
        destroy(socket);
      }
    }
  }
  server.on("request", function(req, res) {
    req.socket._isIdle = false;
    if (isShuttingDown && !res.headersSent) {
      res.setHeader("connection", "close");
    }
    res.on("finish", function() {
      req.socket._isIdle = true;
      destroy(req.socket);
    });
  });
  server.on("connection", function(socket) {
    if (isShuttingDown) {
      socket.destroy();
    } else {
      const id = connectionCounter++;
      socket._isIdle = true;
      socket._connectionId = id;
      connections[id] = socket;
      socket.once("close", () => {
        delete connections[socket._connectionId];
      });
    }
  });
  server.on("secureConnection", (socket) => {
    if (isShuttingDown) {
      socket.destroy();
    } else {
      const id = secureConnectionCounter++;
      socket._isIdle = true;
      socket._connectionId = id;
      secureConnections[id] = socket;
      socket.once("close", () => {
        delete secureConnections[socket._connectionId];
      });
    }
  });
  process.on("close", function() {
  });
  function shutdown(sig) {
    function cleanupHttp() {
      destroyAllConnections();
      return new Promise((resolve, reject) => {
        server.close((err) => {
          if (err) {
            return reject(err);
          }
          return resolve(true);
        });
      });
    }
    if (options.development) {
      return process.exit(0);
    }
    function finalHandler() {
      if (!finalRun) {
        finalRun = true;
        if (options.finally && isFunction(options.finally)) {
          options.finally();
        }
      }
      return Promise.resolve();
    }
    function waitForReadyToShutDown(totalNumInterval) {
      if (totalNumInterval === 0) {
        debug(
          `Could not close connections in time (${options.timeout}ms), will forcefully shut down`
        );
        return Promise.resolve(true);
      }
      const allConnectionsClosed = Object.keys(connections).length === 0 && Object.keys(secureConnections).length === 0;
      if (allConnectionsClosed) {
        return Promise.resolve(false);
      }
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve(waitForReadyToShutDown(totalNumInterval - 1));
        }, 250);
      });
    }
    if (isShuttingDown) {
      return Promise.resolve();
    }
    return options.preShutdown(sig).then(() => {
      isShuttingDown = true;
      cleanupHttp();
    }).then(() => {
      const pollIterations = options.timeout ? Math.round(options.timeout / 250) : 0;
      return waitForReadyToShutDown(pollIterations);
    }).then((force) => {
      if (force) {
        destroyAllConnections(force);
      }
      return options.onShutdown(sig);
    }).then(finalHandler).catch((err) => {
      const errString = typeof err === "string" ? err : JSON.stringify(err);
      failed = true;
      throw errString;
    });
  }
  function shutdownManual() {
    return shutdown("manual");
  }
  return shutdownManual;
}

function getGracefulShutdownConfig() {
  return {
    disabled: !!process.env.NITRO_SHUTDOWN_DISABLED,
    signals: (process.env.NITRO_SHUTDOWN_SIGNALS || "SIGTERM SIGINT").split(" ").map((s) => s.trim()),
    timeout: Number.parseInt(process.env.NITRO_SHUTDOWN_TIMEOUT, 10) || 3e4,
    forceExit: !process.env.NITRO_SHUTDOWN_NO_FORCE_EXIT
  };
}
function setupGracefulShutdown(listener, nitroApp) {
  const shutdownConfig = getGracefulShutdownConfig();
  if (shutdownConfig.disabled) {
    return;
  }
  GracefulShutdown(listener, {
    signals: shutdownConfig.signals.join(" "),
    timeout: shutdownConfig.timeout,
    forceExit: shutdownConfig.forceExit,
    onShutdown: async () => {
      await new Promise((resolve) => {
        const timeout = setTimeout(() => {
          console.warn("Graceful shutdown timeout, force exiting...");
          resolve();
        }, shutdownConfig.timeout);
        nitroApp.hooks.callHook("close").catch((err) => {
          console.error(err);
        }).finally(() => {
          clearTimeout(timeout);
          resolve();
        });
      });
    }
  });
}

const cert = process.env.NITRO_SSL_CERT;
const key = process.env.NITRO_SSL_KEY;
const server = cert && key ? new Server({ key, cert }, toNodeListener(nitroApp.h3App)) : new Server$1(toNodeListener(nitroApp.h3App));
const port = destr(process.env.NITRO_PORT || process.env.PORT) || 3e3;
const host = process.env.NITRO_HOST || process.env.HOST;
const path = process.env.NITRO_UNIX_SOCKET;
const listener = server.listen(path ? { path } : { port, host }, (err) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  const protocol = cert && key ? "https" : "http";
  const addressInfo = listener.address();
  if (typeof addressInfo === "string") {
    console.log(`Listening on unix socket ${addressInfo}`);
    return;
  }
  const baseURL = (useRuntimeConfig().app.baseURL || "").replace(/\/$/, "");
  const url = `${protocol}://${addressInfo.family === "IPv6" ? `[${addressInfo.address}]` : addressInfo.address}:${addressInfo.port}${baseURL}`;
  console.log(`Listening on ${url}`);
});
trapUnhandledNodeErrors();
setupGracefulShutdown(listener, nitroApp);
const nodeServer = {};

const index$1 = /*#__PURE__*/Object.freeze({
  __proto__: null
});

const index = /*#__PURE__*/Object.freeze({
  __proto__: null
});

export { setHeader as A, useNitroApp as B, getRequestHeader$1 as C, sanitizeStatusCode$1 as D, setCookie as E, getCookie as F, deleteCookie as G, createHooks as H, createError$2 as I, getRequestHeaders$1 as J, toRouteMatcher as K, createRouter$1 as L, useRuntimeConfig as M, eventHandler$1 as N, setResponseHeader$1 as O, send$1 as P, getResponseStatus as Q, setResponseStatus as R, setResponseHeaders as S, joinRelativeURL as T, getQuery$1 as U, getRouteRules as V, getResponseStatusText as W, nodeServer as X, defineEventHandler as a, getRouterParam as b, createError as c, defineEventHandler$1 as d, withoutTrailingSlash as e, getSitemapConfig as f, getHeader$1 as g, createSitemap as h, parseCookies as i, defineCachedFunction as j, escapeValueForXml as k, withQuery as l, getHeader as m, globalSitemapSources as n, resolveSitemapEntries as o, parseChunkInfo as p, defu as q, resolveSitemapSources as r, setHeader$1 as s, joinURL as t, useSitemapRuntimeConfig as u, normaliseDate as v, withoutLeadingSlash as w, childSitemapSources as x, sortInPlace as y, useNitroUrlResolvers as z };
//# sourceMappingURL=index.mjs.map
