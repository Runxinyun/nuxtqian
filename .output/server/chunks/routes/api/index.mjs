import process from 'node:process';globalThis._importMeta_=globalThis._importMeta_||{url:"file:///_entry.js",env:process.env};import ft$1, { Server as Server$1 } from 'node:http';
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
  const httpAgent = new ft$1.Agent(agentOptions);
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
    "buildId": "07317fb3-3c37-4668-8e34-c14906a69239",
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
      "/__sitemap__/style.xsl": {
        "headers": {
          "Content-Type": "application/xslt+xml"
        }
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
      "strategy": "prefix",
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
    "autoLastmod": false,
    "defaultSitemapsChunkSize": 1000,
    "minify": false,
    "sortEntries": true,
    "debug": false,
    "discoverImages": true,
    "discoverVideos": true,
    "sitemapsPathPrefix": "/__sitemap__/",
    "isNuxtContentDocumentDriven": false,
    "xsl": "/__sitemap__/style.xsl",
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
        "include": [],
        "exclude": [
          "/_**",
          "/_nuxt/**"
        ],
        "includeAppSources": true,
        "sitemapName": "zh-CN",
        "_route": "/__sitemap__/zh-CN.xml"
      },
      "zh-TW": {
        "include": [],
        "exclude": [
          "/_**",
          "/_nuxt/**"
        ],
        "includeAppSources": true,
        "sitemapName": "zh-TW",
        "_route": "/__sitemap__/zh-TW.xml"
      },
      "en-US": {
        "include": [],
        "exclude": [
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
      "strategy": "prefix",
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
  "/favicon.ico": {
    "type": "image/vnd.microsoft.icon",
    "etag": "\"1083e-9rlAowwZkyHXq5bUncWwVv+QqR8\"",
    "mtime": "2025-11-20T03:27:44.691Z",
    "size": 67646,
    "path": "../public/favicon.ico"
  },
  "/robots.txt": {
    "type": "text/plain; charset=utf-8",
    "etag": "\"4b-ecGtx+0fVsqG4szaa5JF4O+vOHI\"",
    "mtime": "2025-11-18T11:31:32.107Z",
    "size": 75,
    "path": "../public/robots.txt"
  },
  "/_nuxt/-xRL71ea.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:09.193Z",
    "size": 158,
    "path": "../public/_nuxt/-xRL71ea.js"
  },
  "/_nuxt/0cZasywd.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"8d4-YIecBU4Q6PtqGdSKhM1tscGWu0o\"",
    "mtime": "2025-11-28T09:10:08.901Z",
    "size": 2260,
    "path": "../public/_nuxt/0cZasywd.js"
  },
  "/_nuxt/0NUwe6t_.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"97f-wVP4UjVywFWomxpQziEs82bWDT0\"",
    "mtime": "2025-11-28T09:10:07.886Z",
    "size": 2431,
    "path": "../public/_nuxt/0NUwe6t_.js"
  },
  "/_nuxt/0WH4Za10.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"183-PFkdyETjf/v4a/fXRDjQspYdAR8\"",
    "mtime": "2025-11-28T09:10:07.885Z",
    "size": 387,
    "path": "../public/_nuxt/0WH4Za10.js"
  },
  "/_nuxt/1ALlb_hn.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5e2-pn6yJ9rsjy1G6dHW2XQcz4HJn4s\"",
    "mtime": "2025-11-28T09:10:08.118Z",
    "size": 1506,
    "path": "../public/_nuxt/1ALlb_hn.js"
  },
  "/_nuxt/1pGnvKic.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2ff-YWzK8QjIqMCVJTQKSwm0zupjB9k\"",
    "mtime": "2025-11-28T09:10:09.151Z",
    "size": 767,
    "path": "../public/_nuxt/1pGnvKic.js"
  },
  "/_nuxt/2O6WGIrV.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"11a8-rZwcC2F3wBYzYUTEfjCKfXHsQOA\"",
    "mtime": "2025-11-28T09:10:08.025Z",
    "size": 4520,
    "path": "../public/_nuxt/2O6WGIrV.js"
  },
  "/_nuxt/3tH97QE7.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"181-mJEAZyTqgsjEm6s9XGZ1/V3Aglo\"",
    "mtime": "2025-11-28T09:10:08.798Z",
    "size": 385,
    "path": "../public/_nuxt/3tH97QE7.js"
  },
  "/_nuxt/4xWsmJWJ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"af6-yHKM5GprGJaTxwaqpfMq276BX+8\"",
    "mtime": "2025-11-28T09:10:08.095Z",
    "size": 2806,
    "path": "../public/_nuxt/4xWsmJWJ.js"
  },
  "/_nuxt/4_zKqpqG.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"70b-C7cJzkp0NujjU4+DrOPF+xjAIO4\"",
    "mtime": "2025-11-28T09:10:09.071Z",
    "size": 1803,
    "path": "../public/_nuxt/4_zKqpqG.js"
  },
  "/_nuxt/5mJ6vkyF.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1f0-MDM0JbSZxWijFyyDdyS0BDhvJAA\"",
    "mtime": "2025-11-28T09:10:07.939Z",
    "size": 496,
    "path": "../public/_nuxt/5mJ6vkyF.js"
  },
  "/_nuxt/7qgNZiwQ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4b5-GL0vZoblAnlUhBSY5fBC9BY/Z50\"",
    "mtime": "2025-11-28T09:10:08.127Z",
    "size": 1205,
    "path": "../public/_nuxt/7qgNZiwQ.js"
  },
  "/_nuxt/A01GwH99.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"70b-fV7Yw7qA2rtiO0N6o9msO+Gfhjo\"",
    "mtime": "2025-11-28T09:10:08.902Z",
    "size": 1803,
    "path": "../public/_nuxt/A01GwH99.js"
  },
  "/_nuxt/addPort.CAWLPRnQ.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"32-na6J5Y1P2GFJTmmkU8wZj1P7BY8\"",
    "mtime": "2025-11-28T09:10:07.692Z",
    "size": 50,
    "path": "../public/_nuxt/addPort.CAWLPRnQ.css"
  },
  "/_nuxt/addPort.CBVncPeQ.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"32-Abq+hr/7iGMkyh9bazgcvKRaGGs\"",
    "mtime": "2025-11-28T09:10:07.627Z",
    "size": 50,
    "path": "../public/_nuxt/addPort.CBVncPeQ.css"
  },
  "/_nuxt/addRemarkDialog.CjikyL3y.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"74-C2IYnh6jBPusCxd+g8A1Vd32MNg\"",
    "mtime": "2025-11-28T09:10:07.530Z",
    "size": 116,
    "path": "../public/_nuxt/addRemarkDialog.CjikyL3y.css"
  },
  "/_nuxt/addRemarkDialog.DqgzwCOh.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"74-/WfCNPW19eo6fnvRvQlr/3WBaFY\"",
    "mtime": "2025-11-28T09:10:07.595Z",
    "size": 116,
    "path": "../public/_nuxt/addRemarkDialog.DqgzwCOh.css"
  },
  "/_nuxt/advantage-bg.BFCx5uDM.png": {
    "type": "image/png",
    "etag": "\"1a003-hin/pyFn0RuhkYS9oTQAzywZ4XI\"",
    "mtime": "2025-11-28T09:10:07.525Z",
    "size": 106499,
    "path": "../public/_nuxt/advantage-bg.BFCx5uDM.png"
  },
  "/_nuxt/aECi8Fyn.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1c3b-kbl83wsgBQwc78tUn8FxJrxDy4w\"",
    "mtime": "2025-11-28T09:10:09.137Z",
    "size": 7227,
    "path": "../public/_nuxt/aECi8Fyn.js"
  },
  "/_nuxt/agent-banner.BY0gm_3k.png": {
    "type": "image/png",
    "etag": "\"1e273-H1gN1/y2lgYhKzF/D6Wl2pnEx0g\"",
    "mtime": "2025-11-28T09:10:07.529Z",
    "size": 123507,
    "path": "../public/_nuxt/agent-banner.BY0gm_3k.png"
  },
  "/_nuxt/AppBanner.BQSOPAyb.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"99-hyyO4eYIuOXERG5h5iLpFg+7DBk\"",
    "mtime": "2025-11-28T09:10:07.596Z",
    "size": 153,
    "path": "../public/_nuxt/AppBanner.BQSOPAyb.css"
  },
  "/_nuxt/AqayA7cE.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"b9f-q01bGW+pIVTlAUVgd9GgUQosJLs\"",
    "mtime": "2025-11-28T09:10:09.015Z",
    "size": 2975,
    "path": "../public/_nuxt/AqayA7cE.js"
  },
  "/_nuxt/auth-dialog.CJPfzBKs.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"f9-+Ovh0G+h984H2jYzF5Q7V5/VJ3c\"",
    "mtime": "2025-11-28T09:10:07.661Z",
    "size": 249,
    "path": "../public/_nuxt/auth-dialog.CJPfzBKs.css"
  },
  "/_nuxt/auth.CJ_lvQ6B.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"3f1-JeBXlOeygP9GvRYoZQW0ZnRWTKQ\"",
    "mtime": "2025-11-28T09:10:07.735Z",
    "size": 1009,
    "path": "../public/_nuxt/auth.CJ_lvQ6B.css"
  },
  "/_nuxt/B-4UCG4n.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"646f-9om8vwE6L5QEsjNK0TZZAAYKw2U\"",
    "mtime": "2025-11-28T09:10:07.987Z",
    "size": 25711,
    "path": "../public/_nuxt/B-4UCG4n.js"
  },
  "/_nuxt/B-CLlPfR.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a0-iTgVAuMvvGxL3Com296fWXQiVxM\"",
    "mtime": "2025-11-28T09:10:09.193Z",
    "size": 160,
    "path": "../public/_nuxt/B-CLlPfR.js"
  },
  "/_nuxt/B-ukpbac.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"14cd-Z9CZgj+6w1EOCl90v0rKMWnDVXA\"",
    "mtime": "2025-11-28T09:10:08.266Z",
    "size": 5325,
    "path": "../public/_nuxt/B-ukpbac.js"
  },
  "/_nuxt/B0wxoAm5.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1624-r43zpJISvKLZR4lrvKBfOSKCgfo\"",
    "mtime": "2025-11-28T09:10:09.167Z",
    "size": 5668,
    "path": "../public/_nuxt/B0wxoAm5.js"
  },
  "/_nuxt/B1bBVFhl.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"30d-Q2spKrodfU4sCZndcBlj+eTXUZ0\"",
    "mtime": "2025-11-28T09:10:09.096Z",
    "size": 781,
    "path": "../public/_nuxt/B1bBVFhl.js"
  },
  "/_nuxt/B1kduS7U.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"65f-3GQJXqiJnUi/OiUnIqirJk88nQo\"",
    "mtime": "2025-11-28T09:10:09.071Z",
    "size": 1631,
    "path": "../public/_nuxt/B1kduS7U.js"
  },
  "/_nuxt/B2fzgGz1.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"135-/SIH6n/XGraB/albb1+eDeoZnAE\"",
    "mtime": "2025-11-28T09:10:07.984Z",
    "size": 309,
    "path": "../public/_nuxt/B2fzgGz1.js"
  },
  "/_nuxt/B4kNxCtr.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"e4-pSgeKJl8uIWZzvXcWr+t2oQNbg0\"",
    "mtime": "2025-11-28T09:10:08.462Z",
    "size": 228,
    "path": "../public/_nuxt/B4kNxCtr.js"
  },
  "/_nuxt/B4qcIbkt.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a6-x27lQMT7lcapbkHQNHTQXJTAe1A\"",
    "mtime": "2025-11-28T09:10:08.273Z",
    "size": 166,
    "path": "../public/_nuxt/B4qcIbkt.js"
  },
  "/_nuxt/B4t5iVkg.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"62a-bGP4uU8N12caLC90a6eNpq0ON+s\"",
    "mtime": "2025-11-28T09:10:08.149Z",
    "size": 1578,
    "path": "../public/_nuxt/B4t5iVkg.js"
  },
  "/_nuxt/B5j8ip47.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:09.260Z",
    "size": 158,
    "path": "../public/_nuxt/B5j8ip47.js"
  },
  "/_nuxt/B5TIHjru.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5d7-AYQPGes/SqWadKryhsEiFCtOnEs\"",
    "mtime": "2025-11-28T09:10:08.130Z",
    "size": 1495,
    "path": "../public/_nuxt/B5TIHjru.js"
  },
  "/_nuxt/B5xjJQ8F.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"e6-2Non74lQFh45iMv+UZeOfwcQu3s\"",
    "mtime": "2025-11-28T09:10:09.217Z",
    "size": 230,
    "path": "../public/_nuxt/B5xjJQ8F.js"
  },
  "/_nuxt/B79L2gOt.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"de8-YJiqksKU5HqmVjf2rJF9eYr56lM\"",
    "mtime": "2025-11-28T09:10:08.750Z",
    "size": 3560,
    "path": "../public/_nuxt/B79L2gOt.js"
  },
  "/_nuxt/B7AXwPB-.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"16ca-Ypu/asMJzW38ovWDYLTDwvFgeHQ\"",
    "mtime": "2025-11-28T09:10:07.944Z",
    "size": 5834,
    "path": "../public/_nuxt/B7AXwPB-.js"
  },
  "/_nuxt/B87wxGxh.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1207-68MlHPCLA7FvncC2I805D0yM6Lc\"",
    "mtime": "2025-11-28T09:10:08.496Z",
    "size": 4615,
    "path": "../public/_nuxt/B87wxGxh.js"
  },
  "/_nuxt/B9mn6ih2.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5aa-vxFA75ULE6ZgwOq9ZgS+YuyL3zE\"",
    "mtime": "2025-11-28T09:10:08.802Z",
    "size": 1450,
    "path": "../public/_nuxt/B9mn6ih2.js"
  },
  "/_nuxt/B9sYERIs.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1fce-b8Nq7FlZBFH9SIyOtLBpZxThbEE\"",
    "mtime": "2025-11-28T09:10:08.444Z",
    "size": 8142,
    "path": "../public/_nuxt/B9sYERIs.js"
  },
  "/_nuxt/BAALTRkU.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"50f-L3jvYjJiSmW9rMPblPws14Qameo\"",
    "mtime": "2025-11-28T09:10:08.190Z",
    "size": 1295,
    "path": "../public/_nuxt/BAALTRkU.js"
  },
  "/_nuxt/BAAuJBib.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1fe-4mLMld35iClZsJxHEDdv/RozvPI\"",
    "mtime": "2025-11-28T09:10:07.954Z",
    "size": 510,
    "path": "../public/_nuxt/BAAuJBib.js"
  },
  "/_nuxt/BAcVmeGy.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"101f-Pm1471c+7vZThvvoUx1ct/sL0do\"",
    "mtime": "2025-11-28T09:10:08.274Z",
    "size": 4127,
    "path": "../public/_nuxt/BAcVmeGy.js"
  },
  "/_nuxt/BaKtn2Nd.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"98-iVlqswlCpNd9Zi/LLmLs9Q8fMqc\"",
    "mtime": "2025-11-28T09:10:09.194Z",
    "size": 152,
    "path": "../public/_nuxt/BaKtn2Nd.js"
  },
  "/_nuxt/banner.BRn2xd1C.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"49-4dKBh4k5MCS0fgsd27qX02IU9vk\"",
    "mtime": "2025-11-28T09:10:07.834Z",
    "size": 73,
    "path": "../public/_nuxt/banner.BRn2xd1C.css"
  },
  "/_nuxt/banner.CnqbVvNz.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1b9-aTid0aYcnbPvIWuS8cZUZyuBYMo\"",
    "mtime": "2025-11-28T09:10:07.742Z",
    "size": 441,
    "path": "../public/_nuxt/banner.CnqbVvNz.css"
  },
  "/_nuxt/banner.DgAA7rff.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"49-jJNaiklVxkEwDqt6CRm3YTv5u50\"",
    "mtime": "2025-11-28T09:10:07.771Z",
    "size": 73,
    "path": "../public/_nuxt/banner.DgAA7rff.css"
  },
  "/_nuxt/banner.DKH-V34e.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"49-eiU1p8erYz2VKlQuBhXC551eqLM\"",
    "mtime": "2025-11-28T09:10:07.775Z",
    "size": 73,
    "path": "../public/_nuxt/banner.DKH-V34e.css"
  },
  "/_nuxt/banner.RLhsswdP.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"49-1+fceeaC2iB1pL/v5coRAOFwHGE\"",
    "mtime": "2025-11-28T09:10:07.784Z",
    "size": 73,
    "path": "../public/_nuxt/banner.RLhsswdP.css"
  },
  "/_nuxt/banner.xM3gLpTC.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"49-xjwzNW2Dx5RsmaHxnKRP+Mw41ss\"",
    "mtime": "2025-11-28T09:10:07.758Z",
    "size": 73,
    "path": "../public/_nuxt/banner.xM3gLpTC.css"
  },
  "/_nuxt/BaXAH2tM.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3101-p1NojxGQOcQisIhEt5K0AUybP7s\"",
    "mtime": "2025-11-28T09:10:08.708Z",
    "size": 12545,
    "path": "../public/_nuxt/BaXAH2tM.js"
  },
  "/_nuxt/BBpcxNQV.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"291-RLB/5bAvnjpyz6XXUggEnFRfbVs\"",
    "mtime": "2025-11-28T09:10:07.865Z",
    "size": 657,
    "path": "../public/_nuxt/BBpcxNQV.js"
  },
  "/_nuxt/Bc7b0nJx.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1c86-sSC74qWTOBLxoLpMnkXtQpS3Ejo\"",
    "mtime": "2025-11-28T09:10:07.884Z",
    "size": 7302,
    "path": "../public/_nuxt/Bc7b0nJx.js"
  },
  "/_nuxt/BcuS3pNU.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d4-9B5KLFuPdDIuJlqIB/L0msxPG+g\"",
    "mtime": "2025-11-28T09:10:09.210Z",
    "size": 212,
    "path": "../public/_nuxt/BcuS3pNU.js"
  },
  "/_nuxt/BCzGr8Tn.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"30a4-QHaMbOaLLHtJS6fJa9/EaLnO3u0\"",
    "mtime": "2025-11-28T09:10:07.885Z",
    "size": 12452,
    "path": "../public/_nuxt/BCzGr8Tn.js"
  },
  "/_nuxt/Bdl4Zvrh.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"c8b-caAo7husNZuNH3VBFtV6MNdQavA\"",
    "mtime": "2025-11-28T09:10:08.970Z",
    "size": 3211,
    "path": "../public/_nuxt/Bdl4Zvrh.js"
  },
  "/_nuxt/BDt51bT2.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3bf-SJafjgqy/3Antp+gGDz3IW/+glA\"",
    "mtime": "2025-11-28T09:10:09.243Z",
    "size": 959,
    "path": "../public/_nuxt/BDt51bT2.js"
  },
  "/_nuxt/Belv4VYY.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"7b4a4-0QLVNrVtdgFu2vQcUbJL7Qo2Yko\"",
    "mtime": "2025-11-28T09:10:07.855Z",
    "size": 504996,
    "path": "../public/_nuxt/Belv4VYY.js"
  },
  "/_nuxt/BE_i3mYE.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"ae2-/mG5aIJkRsSH5e4PZAjOrgrJbWA\"",
    "mtime": "2025-11-28T09:10:08.902Z",
    "size": 2786,
    "path": "../public/_nuxt/BE_i3mYE.js"
  },
  "/_nuxt/BfDK7xLp.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2a4-4mHLlZyPNgiirGkEK3hJSA4LfRY\"",
    "mtime": "2025-11-28T09:10:08.889Z",
    "size": 676,
    "path": "../public/_nuxt/BfDK7xLp.js"
  },
  "/_nuxt/BG6GJMTF.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"e50-8c4i5PP3OLFDcZQnuHhioYBJamg\"",
    "mtime": "2025-11-28T09:10:08.298Z",
    "size": 3664,
    "path": "../public/_nuxt/BG6GJMTF.js"
  },
  "/_nuxt/BgVsFNHn.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"963-hb09gPkm5MP1/7BcCzGIe/GXzcw\"",
    "mtime": "2025-11-28T09:10:08.444Z",
    "size": 2403,
    "path": "../public/_nuxt/BgVsFNHn.js"
  },
  "/_nuxt/BHiQpnsW.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4aeb-YidCFInhiVP4/Z9ktWc4KRoAfxU\"",
    "mtime": "2025-11-28T09:10:07.901Z",
    "size": 19179,
    "path": "../public/_nuxt/BHiQpnsW.js"
  },
  "/_nuxt/BHxqDrPD.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"30f-NiFdpiVEGqh4pemzzRSN1Zm9xKE\"",
    "mtime": "2025-11-28T09:10:08.604Z",
    "size": 783,
    "path": "../public/_nuxt/BHxqDrPD.js"
  },
  "/_nuxt/BI65rdE3.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:09.103Z",
    "size": 158,
    "path": "../public/_nuxt/BI65rdE3.js"
  },
  "/_nuxt/BiGxLZ82.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a6-uWeVZy2h+Yx+f4I19NKSDMm7gEc\"",
    "mtime": "2025-11-28T09:10:08.553Z",
    "size": 166,
    "path": "../public/_nuxt/BiGxLZ82.js"
  },
  "/_nuxt/BimMolZF.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"90-mujPP4fe4yApcvDjV6gYKN1huP8\"",
    "mtime": "2025-11-28T09:10:07.900Z",
    "size": 144,
    "path": "../public/_nuxt/BimMolZF.js"
  },
  "/_nuxt/BjGieVkq.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"915-1NIMQmtOmkJqLFR0AXYy9gMF8ko\"",
    "mtime": "2025-11-28T09:10:08.166Z",
    "size": 2325,
    "path": "../public/_nuxt/BjGieVkq.js"
  },
  "/_nuxt/BjsVJSYk.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"e2-8AJlOsEJvyHv0uYZJ0Rc7TZRZqY\"",
    "mtime": "2025-11-28T09:10:09.253Z",
    "size": 226,
    "path": "../public/_nuxt/BjsVJSYk.js"
  },
  "/_nuxt/BJwDCtDz.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"234-ukzCkxlNlhMaICaJZ4DJ0KoGq5E\"",
    "mtime": "2025-11-28T09:10:09.185Z",
    "size": 564,
    "path": "../public/_nuxt/BJwDCtDz.js"
  },
  "/_nuxt/Bk3r1bv3.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5de-kK8znUAMgG9+Z0foSf+7wEg1Yrs\"",
    "mtime": "2025-11-28T09:10:09.193Z",
    "size": 1502,
    "path": "../public/_nuxt/Bk3r1bv3.js"
  },
  "/_nuxt/BK5dbwJl.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"90-t9FDgBe3c56tcqOAMMhewypcFVk\"",
    "mtime": "2025-11-28T09:10:07.900Z",
    "size": 144,
    "path": "../public/_nuxt/BK5dbwJl.js"
  },
  "/_nuxt/BKhZjZ9v.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2600-t34NLcyZSN8o+iTGfPLXsDUb/IQ\"",
    "mtime": "2025-11-28T09:10:08.025Z",
    "size": 9728,
    "path": "../public/_nuxt/BKhZjZ9v.js"
  },
  "/_nuxt/BkLGUtXf.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4c7-be/hTe1X+n6L0RrST4iMFaBoIQI\"",
    "mtime": "2025-11-28T09:10:09.220Z",
    "size": 1223,
    "path": "../public/_nuxt/BkLGUtXf.js"
  },
  "/_nuxt/BMlqB0Hz.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d1b-irvF5YFDMcxHA3KKlx5t0ubLv8Y\"",
    "mtime": "2025-11-28T09:10:08.017Z",
    "size": 3355,
    "path": "../public/_nuxt/BMlqB0Hz.js"
  },
  "/_nuxt/BmrHOSbW.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"8e8-OVRW2HL0IHtiOdRpS742iPTUG24\"",
    "mtime": "2025-11-28T09:10:09.213Z",
    "size": 2280,
    "path": "../public/_nuxt/BmrHOSbW.js"
  },
  "/_nuxt/BNA8aStP.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"314-0L88xxtWmV8caBPJ/bEbs0ctUGc\"",
    "mtime": "2025-11-28T09:10:09.220Z",
    "size": 788,
    "path": "../public/_nuxt/BNA8aStP.js"
  },
  "/_nuxt/BNK2nDaw.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3df-wiALxNZQWL73uQBOnolu8z3taJw\"",
    "mtime": "2025-11-28T09:10:07.886Z",
    "size": 991,
    "path": "../public/_nuxt/BNK2nDaw.js"
  },
  "/_nuxt/BNRa9cOZ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1bd-EIPGq4llNrTDuxVO0/TMqKMb/x0\"",
    "mtime": "2025-11-28T09:10:08.113Z",
    "size": 445,
    "path": "../public/_nuxt/BNRa9cOZ.js"
  },
  "/_nuxt/BOgcROJH.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"126f-EolG2JcZWw/MB+F+4jmoRJxDbac\"",
    "mtime": "2025-11-28T09:10:08.479Z",
    "size": 4719,
    "path": "../public/_nuxt/BOgcROJH.js"
  },
  "/_nuxt/BoUKd6fX.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"187-2K3qaxwch39Yj31dXCg4/rUHHTU\"",
    "mtime": "2025-11-28T09:10:08.436Z",
    "size": 391,
    "path": "../public/_nuxt/BoUKd6fX.js"
  },
  "/_nuxt/BoVZzlJD.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-q/gcs1gwqpMem0z9hNvnnD+wIo8\"",
    "mtime": "2025-11-28T09:10:07.866Z",
    "size": 153,
    "path": "../public/_nuxt/BoVZzlJD.js"
  },
  "/_nuxt/Bp1P4INf.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:09.080Z",
    "size": 158,
    "path": "../public/_nuxt/Bp1P4INf.js"
  },
  "/_nuxt/BPt7wd6Y.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"8b93-0VYzTc8E8TJ4OYNwBSYnVOUm4FY\"",
    "mtime": "2025-11-28T09:10:07.903Z",
    "size": 35731,
    "path": "../public/_nuxt/BPt7wd6Y.js"
  },
  "/_nuxt/BpVoRpG8.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3ba-LyVb52rnpwk7UcOBL7BHepl0rm0\"",
    "mtime": "2025-11-28T09:10:09.227Z",
    "size": 954,
    "path": "../public/_nuxt/BpVoRpG8.js"
  },
  "/_nuxt/Bq5mOacE.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"323-5kTk8d6W1UPsg+AL2zl8L2S8jvA\"",
    "mtime": "2025-11-28T09:10:09.248Z",
    "size": 803,
    "path": "../public/_nuxt/Bq5mOacE.js"
  },
  "/_nuxt/BqIwT8Xo.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"62b-b0ppAtNPzw3wfPZ2W/UE1wfUgRQ\"",
    "mtime": "2025-11-28T09:10:08.167Z",
    "size": 1579,
    "path": "../public/_nuxt/BqIwT8Xo.js"
  },
  "/_nuxt/BQwxE3cA.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"716-jRRkzu1zKGoXNEmOI4zJdWSAU5U\"",
    "mtime": "2025-11-28T09:10:07.985Z",
    "size": 1814,
    "path": "../public/_nuxt/BQwxE3cA.js"
  },
  "/_nuxt/BQX0-U0c.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"47a-QZPQI9LXRNYu7M9sYoCaHW97Hac\"",
    "mtime": "2025-11-28T09:10:08.597Z",
    "size": 1146,
    "path": "../public/_nuxt/BQX0-U0c.js"
  },
  "/_nuxt/BRpPGoFx.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"df6-GRNJLPKRoKtJxYwt409TgkGwYvU\"",
    "mtime": "2025-11-28T09:10:08.861Z",
    "size": 3574,
    "path": "../public/_nuxt/BRpPGoFx.js"
  },
  "/_nuxt/Bs7dG4pu.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"540-MUOqz+C3YrNyf1euyUHf0ukJGMc\"",
    "mtime": "2025-11-28T09:10:07.884Z",
    "size": 1344,
    "path": "../public/_nuxt/Bs7dG4pu.js"
  },
  "/_nuxt/BSaEuUj4.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"123a-GEKhNB1qJRI4hSnY+Ykdx6U9IiM\"",
    "mtime": "2025-11-28T09:10:09.136Z",
    "size": 4666,
    "path": "../public/_nuxt/BSaEuUj4.js"
  },
  "/_nuxt/BsIPaBNi.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"7a-XQS53Xhfg4X/xmD9+DTfbLuT3cM\"",
    "mtime": "2025-11-28T09:10:09.234Z",
    "size": 122,
    "path": "../public/_nuxt/BsIPaBNi.js"
  },
  "/_nuxt/Bt9HW1wc.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"142e-TvgA1vN3EOxfjhLBdP0fAawpsao\"",
    "mtime": "2025-11-28T09:10:09.193Z",
    "size": 5166,
    "path": "../public/_nuxt/Bt9HW1wc.js"
  },
  "/_nuxt/BTEXdedb.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"504-NGRBdQ9THYDnO4Mi4eYzz8J/2LU\"",
    "mtime": "2025-11-28T09:10:09.086Z",
    "size": 1284,
    "path": "../public/_nuxt/BTEXdedb.js"
  },
  "/_nuxt/BtKOKC9M.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"16db-h88+1AvcKV88eItBPrB7akyM9fw\"",
    "mtime": "2025-11-28T09:10:08.448Z",
    "size": 5851,
    "path": "../public/_nuxt/BtKOKC9M.js"
  },
  "/_nuxt/BTlHJ7dG.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:08.881Z",
    "size": 158,
    "path": "../public/_nuxt/BTlHJ7dG.js"
  },
  "/_nuxt/BuHIeAT3.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"6588-vIQmcNfKmZG7yglo7a/HjZmCQ5Y\"",
    "mtime": "2025-11-28T09:10:08.025Z",
    "size": 25992,
    "path": "../public/_nuxt/BuHIeAT3.js"
  },
  "/_nuxt/BuHOJnHo.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"90-aBxipcjAChpZ4Tka6g1G/IQgYk4\"",
    "mtime": "2025-11-28T09:10:08.572Z",
    "size": 144,
    "path": "../public/_nuxt/BuHOJnHo.js"
  },
  "/_nuxt/BUnEy58n.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"98-iVlqswlCpNd9Zi/LLmLs9Q8fMqc\"",
    "mtime": "2025-11-28T09:10:09.220Z",
    "size": 152,
    "path": "../public/_nuxt/BUnEy58n.js"
  },
  "/_nuxt/BuPUpg4t.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:07.884Z",
    "size": 158,
    "path": "../public/_nuxt/BuPUpg4t.js"
  },
  "/_nuxt/BUrlnzh6.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"32b-5xkUWA6fsFEapAQEEsPoLUwm+HM\"",
    "mtime": "2025-11-28T09:10:08.131Z",
    "size": 811,
    "path": "../public/_nuxt/BUrlnzh6.js"
  },
  "/_nuxt/BUZhXHkS.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1803-mpKMz82LqRRBTd7ABNiLDVypyVs\"",
    "mtime": "2025-11-28T09:10:09.219Z",
    "size": 6147,
    "path": "../public/_nuxt/BUZhXHkS.js"
  },
  "/_nuxt/BvgjsNGZ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"ba7-gTsRjxf+PSDVjQ0hKEa/l47mPik\"",
    "mtime": "2025-11-28T09:10:08.725Z",
    "size": 2983,
    "path": "../public/_nuxt/BvgjsNGZ.js"
  },
  "/_nuxt/BVHBv_1k.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3af-rKbeUoAFsH0BgZQ48a0GjpduVqQ\"",
    "mtime": "2025-11-28T09:10:09.248Z",
    "size": 943,
    "path": "../public/_nuxt/BVHBv_1k.js"
  },
  "/_nuxt/BVR30vwo.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"140-lVe6zQ85dcZlz76QIYn1rYtmf6A\"",
    "mtime": "2025-11-28T09:10:09.142Z",
    "size": 320,
    "path": "../public/_nuxt/BVR30vwo.js"
  },
  "/_nuxt/BWRGuSGi.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"317-wIXfXXtmwX+cXKjifIFYOHLklWM\"",
    "mtime": "2025-11-28T09:10:09.263Z",
    "size": 791,
    "path": "../public/_nuxt/BWRGuSGi.js"
  },
  "/_nuxt/Bx4bC1DG.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"de-G9y50t6C2f3crUDGAXkyLfHU+Jc\"",
    "mtime": "2025-11-28T09:10:08.496Z",
    "size": 222,
    "path": "../public/_nuxt/Bx4bC1DG.js"
  },
  "/_nuxt/Bxbi_9Dj.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d9-q1j/5+fBsx0AcuwBa8WPys6ey2o\"",
    "mtime": "2025-11-28T09:10:09.195Z",
    "size": 217,
    "path": "../public/_nuxt/Bxbi_9Dj.js"
  },
  "/_nuxt/BxiqA4bi.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"250-0bISTkqJ4wr+bz79wHvuT8lUu34\"",
    "mtime": "2025-11-28T09:10:08.817Z",
    "size": 592,
    "path": "../public/_nuxt/BxiqA4bi.js"
  },
  "/_nuxt/BzFuoXUc.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1615-pC1/wE/JDbD0OcmoqtfgoHgM1Js\"",
    "mtime": "2025-11-28T09:10:09.115Z",
    "size": 5653,
    "path": "../public/_nuxt/BzFuoXUc.js"
  },
  "/_nuxt/BZjDAGmp.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:08.493Z",
    "size": 158,
    "path": "../public/_nuxt/BZjDAGmp.js"
  },
  "/_nuxt/BZm2NDYS.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"c8f-QxUNyoH8nWNn3do4LSk+vUDFfiA\"",
    "mtime": "2025-11-28T09:10:09.270Z",
    "size": 3215,
    "path": "../public/_nuxt/BZm2NDYS.js"
  },
  "/_nuxt/BZsQgtkR.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:09.148Z",
    "size": 158,
    "path": "../public/_nuxt/BZsQgtkR.js"
  },
  "/_nuxt/C-5xpFUC.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2a8-vblTD7jXF0AxvS7u8aT+EUTbeBE\"",
    "mtime": "2025-11-28T09:10:07.945Z",
    "size": 680,
    "path": "../public/_nuxt/C-5xpFUC.js"
  },
  "/_nuxt/C-V6sdwc.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"af6-tw+bPT3sTbLKKr0CcxrLDTNCHIE\"",
    "mtime": "2025-11-28T09:10:08.116Z",
    "size": 2806,
    "path": "../public/_nuxt/C-V6sdwc.js"
  },
  "/_nuxt/C0pgb_kP.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:08.513Z",
    "size": 158,
    "path": "../public/_nuxt/C0pgb_kP.js"
  },
  "/_nuxt/C0TduxNK.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"b82-9X2HdIKBiQkZPz2DXm/D4YNDjnI\"",
    "mtime": "2025-11-28T09:10:08.860Z",
    "size": 2946,
    "path": "../public/_nuxt/C0TduxNK.js"
  },
  "/_nuxt/C18ulQeU.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"f8f-xsmeLQbShKQn8Kz5KsIaOCoD9yI\"",
    "mtime": "2025-11-28T09:10:08.014Z",
    "size": 3983,
    "path": "../public/_nuxt/C18ulQeU.js"
  },
  "/_nuxt/C1xf_hST.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"717-pNz6gOYETJ2Jcac+NXjTvkoQhUQ\"",
    "mtime": "2025-11-28T09:10:07.960Z",
    "size": 1815,
    "path": "../public/_nuxt/C1xf_hST.js"
  },
  "/_nuxt/C21q-To0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4b-IyWE07W3IAt1y7ZJ7XomurFuHlo\"",
    "mtime": "2025-11-28T09:10:07.953Z",
    "size": 75,
    "path": "../public/_nuxt/C21q-To0.js"
  },
  "/_nuxt/C2ZVFRo8.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1b01-K0Akih2N/MzJ3CArYcpmONvMwdE\"",
    "mtime": "2025-11-28T09:10:09.167Z",
    "size": 6913,
    "path": "../public/_nuxt/C2ZVFRo8.js"
  },
  "/_nuxt/C427LPnt.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:09.220Z",
    "size": 158,
    "path": "../public/_nuxt/C427LPnt.js"
  },
  "/_nuxt/C4ETtp0L.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"153-5bSp0Qgx4xJ0ThEU02Vdfi2eqfk\"",
    "mtime": "2025-11-28T09:10:08.517Z",
    "size": 339,
    "path": "../public/_nuxt/C4ETtp0L.js"
  },
  "/_nuxt/C4fNxNS_.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"195-sMWcZkNVkrVpjD3C3i+++S6BfzY\"",
    "mtime": "2025-11-28T09:10:08.873Z",
    "size": 405,
    "path": "../public/_nuxt/C4fNxNS_.js"
  },
  "/_nuxt/C4uZcFVk.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:09.255Z",
    "size": 158,
    "path": "../public/_nuxt/C4uZcFVk.js"
  },
  "/_nuxt/C4zrciXI.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"25d5-xRPiA3xlQH6NPyQscnkOY6Qi5yY\"",
    "mtime": "2025-11-28T09:10:08.916Z",
    "size": 9685,
    "path": "../public/_nuxt/C4zrciXI.js"
  },
  "/_nuxt/C4_aWUDl.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"110d-y/d1R1aI5IHv1qR/aZNY+z/Is4s\"",
    "mtime": "2025-11-28T09:10:08.860Z",
    "size": 4365,
    "path": "../public/_nuxt/C4_aWUDl.js"
  },
  "/_nuxt/C5fcpTmn.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:07.863Z",
    "size": 158,
    "path": "../public/_nuxt/C5fcpTmn.js"
  },
  "/_nuxt/C5jwIXkF.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"e8-YoPbZwnhDLcUKIaK1eyVImigPV4\"",
    "mtime": "2025-11-28T09:10:08.132Z",
    "size": 232,
    "path": "../public/_nuxt/C5jwIXkF.js"
  },
  "/_nuxt/C5szBBWH.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"7a-NHRfGLJSX3GZd/cBzQ/ghxDUlP8\"",
    "mtime": "2025-11-28T09:10:09.221Z",
    "size": 122,
    "path": "../public/_nuxt/C5szBBWH.js"
  },
  "/_nuxt/C732DqL6.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"73d-ajXpt2eI9LVnP3Kc7tekTb6YQuA\"",
    "mtime": "2025-11-28T09:10:08.113Z",
    "size": 1853,
    "path": "../public/_nuxt/C732DqL6.js"
  },
  "/_nuxt/C74H8oH_.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"36e-GQDgw00BaruDFtl8O6cq9gjGo60\"",
    "mtime": "2025-11-28T09:10:09.270Z",
    "size": 878,
    "path": "../public/_nuxt/C74H8oH_.js"
  },
  "/_nuxt/C7Fg4FPW.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"6bf6-Ow/qo4B9s2MXQ1iUr9rLGqiRDLc\"",
    "mtime": "2025-11-28T09:10:08.450Z",
    "size": 27638,
    "path": "../public/_nuxt/C7Fg4FPW.js"
  },
  "/_nuxt/C8F2g6jD.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:08.815Z",
    "size": 158,
    "path": "../public/_nuxt/C8F2g6jD.js"
  },
  "/_nuxt/C8JFB3vy.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"14cd-UYsl/uFXnRMz6Lq1HUbNROnXxis\"",
    "mtime": "2025-11-28T09:10:08.728Z",
    "size": 5325,
    "path": "../public/_nuxt/C8JFB3vy.js"
  },
  "/_nuxt/C8YcAQnC.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"350-b7evYnki7EmV7OXNKavgR6aDhEU\"",
    "mtime": "2025-11-28T09:10:08.143Z",
    "size": 848,
    "path": "../public/_nuxt/C8YcAQnC.js"
  },
  "/_nuxt/C8_QnJLP.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3ac-c3uzmxaszGO5wEA9khKfRQi4PYw\"",
    "mtime": "2025-11-28T09:10:08.018Z",
    "size": 940,
    "path": "../public/_nuxt/C8_QnJLP.js"
  },
  "/_nuxt/C9bPicL4.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"69c-jE29vRCTS2ZW0W+z0+yXRdiq1eA\"",
    "mtime": "2025-11-28T09:10:08.720Z",
    "size": 1692,
    "path": "../public/_nuxt/C9bPicL4.js"
  },
  "/_nuxt/C9rtgRSo.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"179-vWDGX0oeOCD6S4kZ8ihIcwR6f0c\"",
    "mtime": "2025-11-28T09:10:08.287Z",
    "size": 377,
    "path": "../public/_nuxt/C9rtgRSo.js"
  },
  "/_nuxt/C9sG_a1z.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:08.917Z",
    "size": 158,
    "path": "../public/_nuxt/C9sG_a1z.js"
  },
  "/_nuxt/Cb0l2F32.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2b6-vkxvsV8Sen5Z3vUtxdwH4j9rmiU\"",
    "mtime": "2025-11-28T09:10:08.677Z",
    "size": 694,
    "path": "../public/_nuxt/Cb0l2F32.js"
  },
  "/_nuxt/CbrrmWPU.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3a7-UXfL9WNSoJGIwu8U7wUEGh9QPc0\"",
    "mtime": "2025-11-28T09:10:07.960Z",
    "size": 935,
    "path": "../public/_nuxt/CbrrmWPU.js"
  },
  "/_nuxt/CbydVm6w.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9eff4-J2Mb53w4wbs9Su9AJNUUayDdIOU\"",
    "mtime": "2025-11-28T09:10:08.130Z",
    "size": 651252,
    "path": "../public/_nuxt/CbydVm6w.js"
  },
  "/_nuxt/CC9ACUo7.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"6b-WpNK31CWnEROQkIDCsOC10Lds80\"",
    "mtime": "2025-11-28T09:10:09.090Z",
    "size": 107,
    "path": "../public/_nuxt/CC9ACUo7.js"
  },
  "/_nuxt/CCJh3Q8z.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-q/gcs1gwqpMem0z9hNvnnD+wIo8\"",
    "mtime": "2025-11-28T09:10:09.103Z",
    "size": 153,
    "path": "../public/_nuxt/CCJh3Q8z.js"
  },
  "/_nuxt/CCKH9WNM.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:09.090Z",
    "size": 158,
    "path": "../public/_nuxt/CCKH9WNM.js"
  },
  "/_nuxt/CcSGsJfs.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"62b-b0ppAtNPzw3wfPZ2W/UE1wfUgRQ\"",
    "mtime": "2025-11-28T09:10:08.720Z",
    "size": 1579,
    "path": "../public/_nuxt/CcSGsJfs.js"
  },
  "/_nuxt/CcY1UVYf.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2b6-Z9THXi5WmWZdnc48XN7xH6ut/qg\"",
    "mtime": "2025-11-28T09:10:08.632Z",
    "size": 694,
    "path": "../public/_nuxt/CcY1UVYf.js"
  },
  "/_nuxt/CdFf2-zY.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2345-da7sGOOyTsvm2nU/Y0MCqIQdmNw\"",
    "mtime": "2025-11-28T09:10:08.276Z",
    "size": 9029,
    "path": "../public/_nuxt/CdFf2-zY.js"
  },
  "/_nuxt/CfF6-vhB.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:08.310Z",
    "size": 158,
    "path": "../public/_nuxt/CfF6-vhB.js"
  },
  "/_nuxt/CFMKlxJ0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1386-zfwNHHJs9+JL79a2LI41Eems8Gg\"",
    "mtime": "2025-11-28T09:10:08.897Z",
    "size": 4998,
    "path": "../public/_nuxt/CFMKlxJ0.js"
  },
  "/_nuxt/CgBREMC4.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"632-roQk4Z+l7M55xqsC5Ql3mEu1kTQ\"",
    "mtime": "2025-11-28T09:10:09.148Z",
    "size": 1586,
    "path": "../public/_nuxt/CgBREMC4.js"
  },
  "/_nuxt/CgFU2Q6z.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"59d-8DD2Ifszq3Q7y4Zn0WeP4ETZtFA\"",
    "mtime": "2025-11-28T09:10:08.450Z",
    "size": 1437,
    "path": "../public/_nuxt/CgFU2Q6z.js"
  },
  "/_nuxt/CGrKGiEK.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5dd-5fM3PK9HO4/VEeUeSIPJp9evsJM\"",
    "mtime": "2025-11-28T09:10:07.985Z",
    "size": 1501,
    "path": "../public/_nuxt/CGrKGiEK.js"
  },
  "/_nuxt/CgyIm2BA.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2286-vnOmAevjssHUNWT+a2QgbTYtop8\"",
    "mtime": "2025-11-28T09:10:09.070Z",
    "size": 8838,
    "path": "../public/_nuxt/CgyIm2BA.js"
  },
  "/_nuxt/CHGpqX80.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"e2-LOOYeopN5dNbI3q/7G4kEbKc4LE\"",
    "mtime": "2025-11-28T09:10:08.283Z",
    "size": 226,
    "path": "../public/_nuxt/CHGpqX80.js"
  },
  "/_nuxt/CHq78-mP.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"109b-Ke1mPB0RfuXKJ9B8PdDvp047s0w\"",
    "mtime": "2025-11-28T09:10:09.222Z",
    "size": 4251,
    "path": "../public/_nuxt/CHq78-mP.js"
  },
  "/_nuxt/ChqRA-Q1.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3967-HE2CcJIkzAY1Z38snMoWpewIVKY\"",
    "mtime": "2025-11-28T09:10:09.270Z",
    "size": 14695,
    "path": "../public/_nuxt/ChqRA-Q1.js"
  },
  "/_nuxt/ChsdrBJo.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1e46-WXmVWwo10dN37rTg3oQtodCc4ko\"",
    "mtime": "2025-11-28T09:10:09.158Z",
    "size": 7750,
    "path": "../public/_nuxt/ChsdrBJo.js"
  },
  "/_nuxt/CiisKX0Y.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"f46-dsMa603ohh0eUQyx8dAIU1/llPc\"",
    "mtime": "2025-11-28T09:10:08.144Z",
    "size": 3910,
    "path": "../public/_nuxt/CiisKX0Y.js"
  },
  "/_nuxt/CIJpCOiz.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"10f6-iz/D8FViV0/eck3EJb+LhcIaom8\"",
    "mtime": "2025-11-28T09:10:07.963Z",
    "size": 4342,
    "path": "../public/_nuxt/CIJpCOiz.js"
  },
  "/_nuxt/CJgCHC12.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1d7c-yJNLR02PqAgGlhpWx2j+ODcTpmQ\"",
    "mtime": "2025-11-28T09:10:09.143Z",
    "size": 7548,
    "path": "../public/_nuxt/CJgCHC12.js"
  },
  "/_nuxt/Cjh1mt_N.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"33a-yajIccQgv2417BmySjE/6QMf+PA\"",
    "mtime": "2025-11-28T09:10:09.253Z",
    "size": 826,
    "path": "../public/_nuxt/Cjh1mt_N.js"
  },
  "/_nuxt/CjLNNbA0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"350-8nXi1De6FgkreHt8tQujZgnIvgc\"",
    "mtime": "2025-11-28T09:10:08.132Z",
    "size": 848,
    "path": "../public/_nuxt/CjLNNbA0.js"
  },
  "/_nuxt/CJTVlXH3.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:07.887Z",
    "size": 158,
    "path": "../public/_nuxt/CJTVlXH3.js"
  },
  "/_nuxt/CKAsXxOS.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:09.248Z",
    "size": 158,
    "path": "../public/_nuxt/CKAsXxOS.js"
  },
  "/_nuxt/CkBotCD6.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1b01-flb32mm94CHhG1pNrxLLioVQN14\"",
    "mtime": "2025-11-28T09:10:09.115Z",
    "size": 6913,
    "path": "../public/_nuxt/CkBotCD6.js"
  },
  "/_nuxt/CkIB9ou4.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3e4-lPeupoupIPMV3m5kyXylKH53Fh4\"",
    "mtime": "2025-11-28T09:10:07.890Z",
    "size": 996,
    "path": "../public/_nuxt/CkIB9ou4.js"
  },
  "/_nuxt/CKKh73-o.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"45e-qAsd4sr7qCf+LFoZXA9Fl+LPZ3A\"",
    "mtime": "2025-11-28T09:10:08.606Z",
    "size": 1118,
    "path": "../public/_nuxt/CKKh73-o.js"
  },
  "/_nuxt/ClLArvCJ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"812-IsCZP9F1AXFbxTY2sl9VXw9Z2PY\"",
    "mtime": "2025-11-28T09:10:09.264Z",
    "size": 2066,
    "path": "../public/_nuxt/ClLArvCJ.js"
  },
  "/_nuxt/CLobRfVh.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"605-n1sEb8gt4Q4ZKUFSq7iikrt69Pc\"",
    "mtime": "2025-11-28T09:10:09.077Z",
    "size": 1541,
    "path": "../public/_nuxt/CLobRfVh.js"
  },
  "/_nuxt/cloud-introduce.BLJ7HzHT.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"6f6-tcVAXsn43yvKhp7ksZRUK9QdRhg\"",
    "mtime": "2025-11-28T09:10:07.785Z",
    "size": 1782,
    "path": "../public/_nuxt/cloud-introduce.BLJ7HzHT.css"
  },
  "/_nuxt/cloud-introduce.DnheJ_kj.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"6f6-XFq4PRiK+1cH8EtessNyLknRgk0\"",
    "mtime": "2025-11-28T09:10:07.759Z",
    "size": 1782,
    "path": "../public/_nuxt/cloud-introduce.DnheJ_kj.css"
  },
  "/_nuxt/ClSLm7D3.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"19b-Xo1KcOxGPs6KZvumRLuGhWS7lJw\"",
    "mtime": "2025-11-28T09:10:07.894Z",
    "size": 411,
    "path": "../public/_nuxt/ClSLm7D3.js"
  },
  "/_nuxt/CmuHxpU8.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"281f-fP6QxFjym0W1CXSBelpXnBIVYtI\"",
    "mtime": "2025-11-28T09:10:09.158Z",
    "size": 10271,
    "path": "../public/_nuxt/CmuHxpU8.js"
  },
  "/_nuxt/CMwCFnxn.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5d9-/mphQS8cLAhQH/etKt5ZKrmaE+8\"",
    "mtime": "2025-11-28T09:10:08.903Z",
    "size": 1497,
    "path": "../public/_nuxt/CMwCFnxn.js"
  },
  "/_nuxt/CmZiMRrC.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:09.257Z",
    "size": 158,
    "path": "../public/_nuxt/CmZiMRrC.js"
  },
  "/_nuxt/CnbB7JBh.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"dd-M5fxjFI5nlM3CEp2OJPWW60x43o\"",
    "mtime": "2025-11-28T09:10:09.071Z",
    "size": 221,
    "path": "../public/_nuxt/CnbB7JBh.js"
  },
  "/_nuxt/CnijBUe1.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a0-iTgVAuMvvGxL3Com296fWXQiVxM\"",
    "mtime": "2025-11-28T09:10:08.897Z",
    "size": 160,
    "path": "../public/_nuxt/CnijBUe1.js"
  },
  "/_nuxt/COHZCojE.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-q/gcs1gwqpMem0z9hNvnnD+wIo8\"",
    "mtime": "2025-11-28T09:10:09.188Z",
    "size": 153,
    "path": "../public/_nuxt/COHZCojE.js"
  },
  "/_nuxt/CojDviXL.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"176-p8gVC0vH9kW4WVrMiRAM9rCQjQc\"",
    "mtime": "2025-11-28T09:10:08.163Z",
    "size": 374,
    "path": "../public/_nuxt/CojDviXL.js"
  },
  "/_nuxt/config.BKcKiXRp.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"b4-UJhBpxVL2bGN7VPrLNySHI687ws\"",
    "mtime": "2025-11-28T09:10:07.775Z",
    "size": 180,
    "path": "../public/_nuxt/config.BKcKiXRp.css"
  },
  "/_nuxt/config.Ccey0xI2.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"17b-Of4+WUvoYKI/Hp9nCCLyY7A5Mx0\"",
    "mtime": "2025-11-28T09:10:07.774Z",
    "size": 379,
    "path": "../public/_nuxt/config.Ccey0xI2.css"
  },
  "/_nuxt/config2.pNxQqS0b.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"407-r4nqOZhkWOLOry9h0k3MZT2dcwU\"",
    "mtime": "2025-11-28T09:10:07.773Z",
    "size": 1031,
    "path": "../public/_nuxt/config2.pNxQqS0b.css"
  },
  "/_nuxt/console.BWxTFMbA.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"b90-Uj6LX2wQvlF7x+4/ifWt9ici+7s\"",
    "mtime": "2025-11-28T09:10:07.834Z",
    "size": 2960,
    "path": "../public/_nuxt/console.BWxTFMbA.css"
  },
  "/_nuxt/content.DUJSZEp7.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"331-F7uXKwYLidgpBQaujqytd4ldLsg\"",
    "mtime": "2025-11-28T09:10:07.752Z",
    "size": 817,
    "path": "../public/_nuxt/content.DUJSZEp7.css"
  },
  "/_nuxt/CoUy7ZmP.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"f90-UPS5lVt/6OcGuY/lnjgi8pRtLtU\"",
    "mtime": "2025-11-28T09:10:09.159Z",
    "size": 3984,
    "path": "../public/_nuxt/CoUy7ZmP.js"
  },
  "/_nuxt/COz7IRiC.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"74c-Q8M6BXDmq0Syv0YvfTPa4TmGwEI\"",
    "mtime": "2025-11-28T09:10:08.143Z",
    "size": 1868,
    "path": "../public/_nuxt/COz7IRiC.js"
  },
  "/_nuxt/COZGTF82.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"af8-cvsTXI/0JcuBkN1BYc0JVIyQWC8\"",
    "mtime": "2025-11-28T09:10:08.112Z",
    "size": 2808,
    "path": "../public/_nuxt/COZGTF82.js"
  },
  "/_nuxt/CpZ2bxSJ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"196f-34Z9nkMOXf96FpjjqxK5E+SQSs4\"",
    "mtime": "2025-11-28T09:10:07.945Z",
    "size": 6511,
    "path": "../public/_nuxt/CpZ2bxSJ.js"
  },
  "/_nuxt/CqKaOFOe.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"527-i5fIq2B5TiiDDQp6eHy9FtmKCnA\"",
    "mtime": "2025-11-28T09:10:09.273Z",
    "size": 1319,
    "path": "../public/_nuxt/CqKaOFOe.js"
  },
  "/_nuxt/CqKWwDRZ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"69-aCr+sg4cyKqr3nB8hY9x6Y2hu38\"",
    "mtime": "2025-11-28T09:10:09.222Z",
    "size": 105,
    "path": "../public/_nuxt/CqKWwDRZ.js"
  },
  "/_nuxt/CqWAQGeF.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"38f1-PBF1vHfKUzhMnZCknSO4rI8U4FE\"",
    "mtime": "2025-11-28T09:10:07.953Z",
    "size": 14577,
    "path": "../public/_nuxt/CqWAQGeF.js"
  },
  "/_nuxt/CrE9c-Gz.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"e2e-SG9PVIADam+t9yjiU1Jmho8PUUI\"",
    "mtime": "2025-11-28T09:10:09.086Z",
    "size": 3630,
    "path": "../public/_nuxt/CrE9c-Gz.js"
  },
  "/_nuxt/CrJRCNHD.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3bd-1ZP0LOUm8bY6pQGoNanXmgHwnCg\"",
    "mtime": "2025-11-28T09:10:09.259Z",
    "size": 957,
    "path": "../public/_nuxt/CrJRCNHD.js"
  },
  "/_nuxt/Cs2ArMZE.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"218-jY2XV2SqZDTf0frjinHMzgdTLTs\"",
    "mtime": "2025-11-28T09:10:08.868Z",
    "size": 536,
    "path": "../public/_nuxt/Cs2ArMZE.js"
  },
  "/_nuxt/CSJwCQ0A.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"12d3-GgDd6MwdMxYoz476/2dPTQ208IE\"",
    "mtime": "2025-11-28T09:10:08.714Z",
    "size": 4819,
    "path": "../public/_nuxt/CSJwCQ0A.js"
  },
  "/_nuxt/CT6HjV_H.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"c78-wmhz2jeItjEnUbkQM6nvspT4zro\"",
    "mtime": "2025-11-28T09:10:09.136Z",
    "size": 3192,
    "path": "../public/_nuxt/CT6HjV_H.js"
  },
  "/_nuxt/CtCPA1FG.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:08.735Z",
    "size": 158,
    "path": "../public/_nuxt/CtCPA1FG.js"
  },
  "/_nuxt/CTfmgYae.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"181-owun52FT0gM6nJhtO8pK9ssiPhU\"",
    "mtime": "2025-11-28T09:10:08.127Z",
    "size": 385,
    "path": "../public/_nuxt/CTfmgYae.js"
  },
  "/_nuxt/CtfxlNz8.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"11f33-+HqoiwaKWnlikA0dYaOK22To1fY\"",
    "mtime": "2025-11-28T09:10:08.021Z",
    "size": 73523,
    "path": "../public/_nuxt/CtfxlNz8.js"
  },
  "/_nuxt/CtIbYM2L.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"588-SUOGh5saEV+IrimKFkIEUFOzJ/U\"",
    "mtime": "2025-11-28T09:10:08.905Z",
    "size": 1416,
    "path": "../public/_nuxt/CtIbYM2L.js"
  },
  "/_nuxt/CUI-HG2q.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"209-l6VCGrXV0ML79Bc/v5+DaEh/Wl8\"",
    "mtime": "2025-11-28T09:10:08.917Z",
    "size": 521,
    "path": "../public/_nuxt/CUI-HG2q.js"
  },
  "/_nuxt/CV42pFmG.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1fd1-NBee36Gc51ukHifoZjaKMh6JS6Y\"",
    "mtime": "2025-11-28T09:10:08.772Z",
    "size": 8145,
    "path": "../public/_nuxt/CV42pFmG.js"
  },
  "/_nuxt/CVl07iVB.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:09.112Z",
    "size": 158,
    "path": "../public/_nuxt/CVl07iVB.js"
  },
  "/_nuxt/CWjSUVdw.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"90-i/csqG/oW/+KRza6NE8IP5v2Sh4\"",
    "mtime": "2025-11-28T09:10:08.568Z",
    "size": 144,
    "path": "../public/_nuxt/CWjSUVdw.js"
  },
  "/_nuxt/CX3wdZ_q.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:09.071Z",
    "size": 158,
    "path": "../public/_nuxt/CX3wdZ_q.js"
  },
  "/_nuxt/CX8KjFnR.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:07.868Z",
    "size": 158,
    "path": "../public/_nuxt/CX8KjFnR.js"
  },
  "/_nuxt/CYNQ3gfX.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"6715-Qni/collABQa8zTq2bLLNLMV3vk\"",
    "mtime": "2025-11-28T09:10:07.984Z",
    "size": 26389,
    "path": "../public/_nuxt/CYNQ3gfX.js"
  },
  "/_nuxt/CYxPXQgG.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"90-b4ndW2h7wC6N/pwDsJYMw+n/hbQ\"",
    "mtime": "2025-11-28T09:10:08.566Z",
    "size": 144,
    "path": "../public/_nuxt/CYxPXQgG.js"
  },
  "/_nuxt/Czg9ZrO0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2b88-16bg1MvxyWKVLL/y7h6/NujnB4U\"",
    "mtime": "2025-11-28T09:10:08.507Z",
    "size": 11144,
    "path": "../public/_nuxt/Czg9ZrO0.js"
  },
  "/_nuxt/Czy23o3e.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5e2-pn6yJ9rsjy1G6dHW2XQcz4HJn4s\"",
    "mtime": "2025-11-28T09:10:08.112Z",
    "size": 1506,
    "path": "../public/_nuxt/Czy23o3e.js"
  },
  "/_nuxt/C_u-t8fn.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4329-dGjE8FhMgzyiwWrExKipIesL+fY\"",
    "mtime": "2025-11-28T09:10:08.278Z",
    "size": 17193,
    "path": "../public/_nuxt/C_u-t8fn.js"
  },
  "/_nuxt/D0lrVXu0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4b3-o1NchqzFTRJN3SwqMyWEKxH6CUE\"",
    "mtime": "2025-11-28T09:10:08.277Z",
    "size": 1203,
    "path": "../public/_nuxt/D0lrVXu0.js"
  },
  "/_nuxt/D10shjG-.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"21c-BTNvSP+Im+Gq52D6+akh0lXWpUY\"",
    "mtime": "2025-11-28T09:10:09.204Z",
    "size": 540,
    "path": "../public/_nuxt/D10shjG-.js"
  },
  "/_nuxt/D22dBEZ3.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"ca8-TKbLTNz56/mbw/JeWnIV3rYlJgU\"",
    "mtime": "2025-11-28T09:10:08.129Z",
    "size": 3240,
    "path": "../public/_nuxt/D22dBEZ3.js"
  },
  "/_nuxt/D2pAmR5n.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1a4-ll6Fx56+YbmcbX20mZC0GDP/mMA\"",
    "mtime": "2025-11-28T09:10:08.274Z",
    "size": 420,
    "path": "../public/_nuxt/D2pAmR5n.js"
  },
  "/_nuxt/D3eDm-XX.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:08.283Z",
    "size": 158,
    "path": "../public/_nuxt/D3eDm-XX.js"
  },
  "/_nuxt/D40ZpVwC.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1038-pviMUTiVOGu4SrzCZL93EH4L51g\"",
    "mtime": "2025-11-28T09:10:09.235Z",
    "size": 4152,
    "path": "../public/_nuxt/D40ZpVwC.js"
  },
  "/_nuxt/D7QgtPGG.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1467-kshFVvvUh30465zh0JH4gVTfmko\"",
    "mtime": "2025-11-28T09:10:09.264Z",
    "size": 5223,
    "path": "../public/_nuxt/D7QgtPGG.js"
  },
  "/_nuxt/D82DoZOv.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4b5-GL0vZoblAnlUhBSY5fBC9BY/Z50\"",
    "mtime": "2025-11-28T09:10:08.566Z",
    "size": 1205,
    "path": "../public/_nuxt/D82DoZOv.js"
  },
  "/_nuxt/D82tuW-d.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:08.274Z",
    "size": 158,
    "path": "../public/_nuxt/D82tuW-d.js"
  },
  "/_nuxt/D8Iygf1L.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1012-z0xrpySkzqv7VfCiXZ+wda2+dEU\"",
    "mtime": "2025-11-28T09:10:08.867Z",
    "size": 4114,
    "path": "../public/_nuxt/D8Iygf1L.js"
  },
  "/_nuxt/D9oRioQd.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"90-C9WGJvJzbbZJUDJXGBUzZHvnXkk\"",
    "mtime": "2025-11-28T09:10:08.604Z",
    "size": 144,
    "path": "../public/_nuxt/D9oRioQd.js"
  },
  "/_nuxt/D9wOcsIu.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:09.252Z",
    "size": 158,
    "path": "../public/_nuxt/D9wOcsIu.js"
  },
  "/_nuxt/Da0GXZrJ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"19b-OAHwZF0miNlPO7A1nDKFOLHIkTY\"",
    "mtime": "2025-11-28T09:10:08.737Z",
    "size": 411,
    "path": "../public/_nuxt/Da0GXZrJ.js"
  },
  "/_nuxt/DAffGn5K.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"90-MV/3hi1KjSCSl+tHNtdyOwvS2Y8\"",
    "mtime": "2025-11-28T09:10:07.901Z",
    "size": 144,
    "path": "../public/_nuxt/DAffGn5K.js"
  },
  "/_nuxt/DAt7ULKu.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2b6-4H3+XNYU8w1Wv/Z5QVDB1Edd/q8\"",
    "mtime": "2025-11-28T09:10:08.679Z",
    "size": 694,
    "path": "../public/_nuxt/DAt7ULKu.js"
  },
  "/_nuxt/DAwvLuVA.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:07.851Z",
    "size": 158,
    "path": "../public/_nuxt/DAwvLuVA.js"
  },
  "/_nuxt/Db0pLqmi.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d6-u7PA7Jdav+i3apJP9A8ljBW11w4\"",
    "mtime": "2025-11-28T09:10:09.181Z",
    "size": 214,
    "path": "../public/_nuxt/Db0pLqmi.js"
  },
  "/_nuxt/DB3G0NEr.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"103f-dqupYKboIV9Ew0aV5AkXnVNnCOI\"",
    "mtime": "2025-11-28T09:10:09.254Z",
    "size": 4159,
    "path": "../public/_nuxt/DB3G0NEr.js"
  },
  "/_nuxt/Db596dsD.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2e2-ncwWFvUMRZr2u7mFkKb0zdQTZJ4\"",
    "mtime": "2025-11-28T09:10:07.837Z",
    "size": 738,
    "path": "../public/_nuxt/Db596dsD.js"
  },
  "/_nuxt/DB63n48H.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1efb-XB55mrXhiYjSMRg9p3UXiY+mj6s\"",
    "mtime": "2025-11-28T09:10:09.147Z",
    "size": 7931,
    "path": "../public/_nuxt/DB63n48H.js"
  },
  "/_nuxt/DBaJRR2-.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"6c6-DuFQRGzzwV+D+l4ONCNrV4zdfXM\"",
    "mtime": "2025-11-28T09:10:09.158Z",
    "size": 1734,
    "path": "../public/_nuxt/DBaJRR2-.js"
  },
  "/_nuxt/DBhljM7b.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"54c-d1dhaEyiwaIa/Uj6+r0nQKf/1fY\"",
    "mtime": "2025-11-28T09:10:08.512Z",
    "size": 1356,
    "path": "../public/_nuxt/DBhljM7b.js"
  },
  "/_nuxt/DBveKkrF.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"445c-jyDwIZmpNjrDhYAcOFf0IwQ8cRo\"",
    "mtime": "2025-11-28T09:10:08.113Z",
    "size": 17500,
    "path": "../public/_nuxt/DBveKkrF.js"
  },
  "/_nuxt/Dc2h1DXE.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1fdf-wWA9LIgvlTsLqHskphjAI5x///0\"",
    "mtime": "2025-11-28T09:10:09.084Z",
    "size": 8159,
    "path": "../public/_nuxt/Dc2h1DXE.js"
  },
  "/_nuxt/DC32g6hi.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d2-yuk3OTDh3C0i6S7NXxlplt2u/2w\"",
    "mtime": "2025-11-28T09:10:08.506Z",
    "size": 210,
    "path": "../public/_nuxt/DC32g6hi.js"
  },
  "/_nuxt/Dc5Rfa4e.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5d6-udN9RvQwxHl+0oGPASbmPiB0R+c\"",
    "mtime": "2025-11-28T09:10:08.495Z",
    "size": 1494,
    "path": "../public/_nuxt/Dc5Rfa4e.js"
  },
  "/_nuxt/DcabhuG4.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"ca8-PenUiafznGIoqZRudTVooep1/R0\"",
    "mtime": "2025-11-28T09:10:08.186Z",
    "size": 3240,
    "path": "../public/_nuxt/DcabhuG4.js"
  },
  "/_nuxt/DcL_mxUc.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:08.906Z",
    "size": 158,
    "path": "../public/_nuxt/DcL_mxUc.js"
  },
  "/_nuxt/DDRItCwH.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"357-W1gal+zjzMar9i/Juwo/mK38Auo\"",
    "mtime": "2025-11-28T09:10:08.916Z",
    "size": 855,
    "path": "../public/_nuxt/DDRItCwH.js"
  },
  "/_nuxt/Ddx_zvdM.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d80-01pJFpyGIpEROXvM93AWmmS5NCg\"",
    "mtime": "2025-11-28T09:10:07.986Z",
    "size": 3456,
    "path": "../public/_nuxt/Ddx_zvdM.js"
  },
  "/_nuxt/DE45tjJw.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9825-3Jn6QpRGMyDuDqC651rGYHW4h1A\"",
    "mtime": "2025-11-28T09:10:07.945Z",
    "size": 38949,
    "path": "../public/_nuxt/DE45tjJw.js"
  },
  "/_nuxt/dedserver.4suRuCr3.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"675-8gJhSoLX8YTUGV3dc9mOIRCxk/0\"",
    "mtime": "2025-11-28T09:10:07.626Z",
    "size": 1653,
    "path": "../public/_nuxt/dedserver.4suRuCr3.css"
  },
  "/_nuxt/DeeReOq9.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"664-KZMx7+6KMzwNmEspZcxFUYx5DnY\"",
    "mtime": "2025-11-28T09:10:07.960Z",
    "size": 1636,
    "path": "../public/_nuxt/DeeReOq9.js"
  },
  "/_nuxt/DeKUafkY.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"292-mHm+AkNszLmP7ZYx8JsBzktXoJg\"",
    "mtime": "2025-11-28T09:10:09.175Z",
    "size": 658,
    "path": "../public/_nuxt/DeKUafkY.js"
  },
  "/_nuxt/DeKZzniy.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:08.794Z",
    "size": 158,
    "path": "../public/_nuxt/DeKZzniy.js"
  },
  "/_nuxt/DeM7flZ4.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:09.115Z",
    "size": 158,
    "path": "../public/_nuxt/DeM7flZ4.js"
  },
  "/_nuxt/DENarsP2.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5a1-Le/9Rrzqqs4IvdAl8UbkpvggGx8\"",
    "mtime": "2025-11-28T09:10:08.299Z",
    "size": 1441,
    "path": "../public/_nuxt/DENarsP2.js"
  },
  "/_nuxt/DEsSvP_6.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"818-NFrNt57CQRIg4oteoF8WAJpIxcc\"",
    "mtime": "2025-11-28T09:10:09.208Z",
    "size": 2072,
    "path": "../public/_nuxt/DEsSvP_6.js"
  },
  "/_nuxt/DFgMit5D.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"97b-iD7HkjpEuww/dc6fc8QSZMtCsmE\"",
    "mtime": "2025-11-28T09:10:08.815Z",
    "size": 2427,
    "path": "../public/_nuxt/DFgMit5D.js"
  },
  "/_nuxt/DFnm4Nng.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:09.166Z",
    "size": 158,
    "path": "../public/_nuxt/DFnm4Nng.js"
  },
  "/_nuxt/DGAvFXxT.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"18d-FRoNswbwAXK9iUmEsqJCGIn5Btc\"",
    "mtime": "2025-11-28T09:10:08.886Z",
    "size": 397,
    "path": "../public/_nuxt/DGAvFXxT.js"
  },
  "/_nuxt/DgOt2W_7.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4b9-NG9EvJsYjLRgqjliFl9/l4/P0N0\"",
    "mtime": "2025-11-28T09:10:08.878Z",
    "size": 1209,
    "path": "../public/_nuxt/DgOt2W_7.js"
  },
  "/_nuxt/DH32QkLk.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a6-5YlE0y51AeLpGTFk5Gyf1Jqlr0s\"",
    "mtime": "2025-11-28T09:10:08.449Z",
    "size": 166,
    "path": "../public/_nuxt/DH32QkLk.js"
  },
  "/_nuxt/DhCT4lFT.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"493-2w4bIJ+qpabC/ZxdI1dyoXLSSIk\"",
    "mtime": "2025-11-28T09:10:07.900Z",
    "size": 1171,
    "path": "../public/_nuxt/DhCT4lFT.js"
  },
  "/_nuxt/DICYm9q-.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"13bb-yEjkrnze3g0j0mk7KQDSfCEQFc4\"",
    "mtime": "2025-11-28T09:10:08.422Z",
    "size": 5051,
    "path": "../public/_nuxt/DICYm9q-.js"
  },
  "/_nuxt/Din6G8iM.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2fac-W32r8yArtqoauMKNpRYeli3ujtM\"",
    "mtime": "2025-11-28T09:10:08.132Z",
    "size": 12204,
    "path": "../public/_nuxt/Din6G8iM.js"
  },
  "/_nuxt/DIxgXWsZ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"83-nerG5uIrTPyMQfSSlGd3J+7E/v0\"",
    "mtime": "2025-11-28T09:10:07.956Z",
    "size": 131,
    "path": "../public/_nuxt/DIxgXWsZ.js"
  },
  "/_nuxt/DJ9ybK2y.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d56-iLnKaxcVcvGTROMutPmFrepDoq4\"",
    "mtime": "2025-11-28T09:10:09.190Z",
    "size": 3414,
    "path": "../public/_nuxt/DJ9ybK2y.js"
  },
  "/_nuxt/DJCPSsGb.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"477-dd7oJubryMtM0G4fZQ7HwJ6KZNg\"",
    "mtime": "2025-11-28T09:10:08.562Z",
    "size": 1143,
    "path": "../public/_nuxt/DJCPSsGb.js"
  },
  "/_nuxt/DJH8YzsV.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"222e-cfmUFkR4sW+foL329OKK9VWfXKI\"",
    "mtime": "2025-11-28T09:10:07.854Z",
    "size": 8750,
    "path": "../public/_nuxt/DJH8YzsV.js"
  },
  "/_nuxt/DJjc20Bo.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a0-iTgVAuMvvGxL3Com296fWXQiVxM\"",
    "mtime": "2025-11-28T09:10:08.986Z",
    "size": 160,
    "path": "../public/_nuxt/DJjc20Bo.js"
  },
  "/_nuxt/DjM5KAt_.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4da-xZ6Qc2thleRtufEHLe4WCv48RLU\"",
    "mtime": "2025-11-28T09:10:07.952Z",
    "size": 1242,
    "path": "../public/_nuxt/DjM5KAt_.js"
  },
  "/_nuxt/DJYk-9tH.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"18b-mTKYUvfqDTYIHHgW2W/06xRihEo\"",
    "mtime": "2025-11-28T09:10:07.885Z",
    "size": 395,
    "path": "../public/_nuxt/DJYk-9tH.js"
  },
  "/_nuxt/Dk0ychdz.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1377-RCBMAInpO6Y10vNVPnOB4yDL2ho\"",
    "mtime": "2025-11-28T09:10:08.798Z",
    "size": 4983,
    "path": "../public/_nuxt/Dk0ychdz.js"
  },
  "/_nuxt/DK2kv4K_.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2d96-3lfO8IdiBR9d5IJBY341VcjHYdU\"",
    "mtime": "2025-11-28T09:10:08.025Z",
    "size": 11670,
    "path": "../public/_nuxt/DK2kv4K_.js"
  },
  "/_nuxt/DK9ZAlnS.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:09.215Z",
    "size": 158,
    "path": "../public/_nuxt/DK9ZAlnS.js"
  },
  "/_nuxt/DKdoc9D6.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2fb-YOwQVeS1NER6DBTxxAGLyUiiz1I\"",
    "mtime": "2025-11-28T09:10:09.217Z",
    "size": 763,
    "path": "../public/_nuxt/DKdoc9D6.js"
  },
  "/_nuxt/DkIgSOy8.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"7a-T8ltxeVdzH/QLeL014O4wlnzHVE\"",
    "mtime": "2025-11-28T09:10:09.258Z",
    "size": 122,
    "path": "../public/_nuxt/DkIgSOy8.js"
  },
  "/_nuxt/DlFCHdqS.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"10e6-VHyaWPZPAUwRoXl18DyGSzeQdc8\"",
    "mtime": "2025-11-28T09:10:09.148Z",
    "size": 4326,
    "path": "../public/_nuxt/DlFCHdqS.js"
  },
  "/_nuxt/DlK-DYsB.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1991-f7NAQ9rKC6ACzrmPiOE0hT23Aa8\"",
    "mtime": "2025-11-28T09:10:08.113Z",
    "size": 6545,
    "path": "../public/_nuxt/DlK-DYsB.js"
  },
  "/_nuxt/DlwEU6VU.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"df-HhAzygCeGV0g6TdTBGOtplgR3IU\"",
    "mtime": "2025-11-28T09:10:09.103Z",
    "size": 223,
    "path": "../public/_nuxt/DlwEU6VU.js"
  },
  "/_nuxt/DM29HCi7.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"760-Z3mVYAyveamTEQNArVIgayJTMKE\"",
    "mtime": "2025-11-28T09:10:09.212Z",
    "size": 1888,
    "path": "../public/_nuxt/DM29HCi7.js"
  },
  "/_nuxt/Dma5EPyx.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4e-DNQjEiKe4Sp1HVy6sj700m1oM34\"",
    "mtime": "2025-11-28T09:10:09.219Z",
    "size": 78,
    "path": "../public/_nuxt/Dma5EPyx.js"
  },
  "/_nuxt/DMtd28i9.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"595-JFSqCvppkNM4xPdZM7ZE7PiY9sI\"",
    "mtime": "2025-11-28T09:10:08.018Z",
    "size": 1429,
    "path": "../public/_nuxt/DMtd28i9.js"
  },
  "/_nuxt/dnawoihdaio.Bb_DzRDU.png": {
    "type": "image/png",
    "etag": "\"ceb2-eG1cRHU964N19w1LioKhd/O+KRk\"",
    "mtime": "2025-11-28T09:10:07.529Z",
    "size": 52914,
    "path": "../public/_nuxt/dnawoihdaio.Bb_DzRDU.png"
  },
  "/_nuxt/DNNqCeDT.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"341-STSowv/KsjVBiiNQaX3gL6MzxgU\"",
    "mtime": "2025-11-28T09:10:09.227Z",
    "size": 833,
    "path": "../public/_nuxt/DNNqCeDT.js"
  },
  "/_nuxt/Dntz7qS-.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"182-pmErNuytNAqW8jdTIinArSVLUmI\"",
    "mtime": "2025-11-28T09:10:09.213Z",
    "size": 386,
    "path": "../public/_nuxt/Dntz7qS-.js"
  },
  "/_nuxt/DnVQs1Ra.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"618-t3elLroOaoCxPxICe9XpoYTX3Y0\"",
    "mtime": "2025-11-28T09:10:08.789Z",
    "size": 1560,
    "path": "../public/_nuxt/DnVQs1Ra.js"
  },
  "/_nuxt/DOEu-0wZ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:08.429Z",
    "size": 158,
    "path": "../public/_nuxt/DOEu-0wZ.js"
  },
  "/_nuxt/DOjNuh0G.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"33d-/rlcIlf7jKXKHJGslNmRTPHAE1Q\"",
    "mtime": "2025-11-28T09:10:09.166Z",
    "size": 829,
    "path": "../public/_nuxt/DOjNuh0G.js"
  },
  "/_nuxt/DPIZq_SB.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1226-x3nstaUbDJ4IjjrYXowWcUSvi2E\"",
    "mtime": "2025-11-28T09:10:09.154Z",
    "size": 4646,
    "path": "../public/_nuxt/DPIZq_SB.js"
  },
  "/_nuxt/Dpm4ipy3.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"6d2-Lt1VbCfVDnKUXeh8hk6r1WXNJR8\"",
    "mtime": "2025-11-28T09:10:08.507Z",
    "size": 1746,
    "path": "../public/_nuxt/Dpm4ipy3.js"
  },
  "/_nuxt/Dq2MYXfG.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"189-8qQFsBAuZDbfxf7ltojUi2lcSHA\"",
    "mtime": "2025-11-28T09:10:08.529Z",
    "size": 393,
    "path": "../public/_nuxt/Dq2MYXfG.js"
  },
  "/_nuxt/DQ4IaGc4.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"187-leN8R8ywq0t8Xr9QgUjpo02CGRc\"",
    "mtime": "2025-11-28T09:10:08.416Z",
    "size": 391,
    "path": "../public/_nuxt/DQ4IaGc4.js"
  },
  "/_nuxt/DQa2z3Iv.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"8e-S0yrEYrffkH1pBD4v2xbrVR2Ix8\"",
    "mtime": "2025-11-28T09:10:09.270Z",
    "size": 142,
    "path": "../public/_nuxt/DQa2z3Iv.js"
  },
  "/_nuxt/DqoCJHFV.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"47a-HR/0hSVQkDeOiItQUvd3jasmDCM\"",
    "mtime": "2025-11-28T09:10:09.103Z",
    "size": 1146,
    "path": "../public/_nuxt/DqoCJHFV.js"
  },
  "/_nuxt/DQOCSjTp.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:09.185Z",
    "size": 158,
    "path": "../public/_nuxt/DQOCSjTp.js"
  },
  "/_nuxt/Dry4F5KU.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2ed-KJ/GAA0fZdkiL83C3UMV9DsFWhI\"",
    "mtime": "2025-11-28T09:10:07.852Z",
    "size": 749,
    "path": "../public/_nuxt/Dry4F5KU.js"
  },
  "/_nuxt/DsOhyBNm.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"47299-9alRZneVtVXHWbuf1KeRT2dpJuM\"",
    "mtime": "2025-11-28T09:10:09.271Z",
    "size": 291481,
    "path": "../public/_nuxt/DsOhyBNm.js"
  },
  "/_nuxt/DSwa0xVB.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"7a-4o7BHv1moFb4Zd/9TD2tAqsnkio\"",
    "mtime": "2025-11-28T09:10:09.248Z",
    "size": 122,
    "path": "../public/_nuxt/DSwa0xVB.js"
  },
  "/_nuxt/DT21NReN.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"617-74wCauUardbJABOdUtX7RKcMRFc\"",
    "mtime": "2025-11-28T09:10:09.159Z",
    "size": 1559,
    "path": "../public/_nuxt/DT21NReN.js"
  },
  "/_nuxt/DtHXpYZO.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:09.270Z",
    "size": 158,
    "path": "../public/_nuxt/DtHXpYZO.js"
  },
  "/_nuxt/DtKfXUiV.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5d7-AYQPGes/SqWadKryhsEiFCtOnEs\"",
    "mtime": "2025-11-28T09:10:08.572Z",
    "size": 1495,
    "path": "../public/_nuxt/DtKfXUiV.js"
  },
  "/_nuxt/DTLFOqqP.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"64-aoq9m+yiISMhcVz135tAHZ9iu1E\"",
    "mtime": "2025-11-28T09:10:08.451Z",
    "size": 100,
    "path": "../public/_nuxt/DTLFOqqP.js"
  },
  "/_nuxt/DubQgD4l.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:09.179Z",
    "size": 158,
    "path": "../public/_nuxt/DubQgD4l.js"
  },
  "/_nuxt/Dus_AqIc.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"381a-N4WgbLUt+/Regcs3YjkPShDHOhs\"",
    "mtime": "2025-11-28T09:10:07.952Z",
    "size": 14362,
    "path": "../public/_nuxt/Dus_AqIc.js"
  },
  "/_nuxt/DuXM4A5c.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3c9-G4fKs7Vv0viYiSEzOAWSiLjLvag\"",
    "mtime": "2025-11-28T09:10:08.146Z",
    "size": 969,
    "path": "../public/_nuxt/DuXM4A5c.js"
  },
  "/_nuxt/DUYYimhT.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:09.220Z",
    "size": 158,
    "path": "../public/_nuxt/DUYYimhT.js"
  },
  "/_nuxt/DW9W9oxv.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"312b-OYICwBTt9A71Ffa0TKUkUk9wjqc\"",
    "mtime": "2025-11-28T09:10:08.913Z",
    "size": 12587,
    "path": "../public/_nuxt/DW9W9oxv.js"
  },
  "/_nuxt/DwLuL-GN.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:08.462Z",
    "size": 158,
    "path": "../public/_nuxt/DwLuL-GN.js"
  },
  "/_nuxt/DwqStQ94.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"c7b-IyD7ekvIYQnk1LloKfyUuDc35z4\"",
    "mtime": "2025-11-28T09:10:08.889Z",
    "size": 3195,
    "path": "../public/_nuxt/DwqStQ94.js"
  },
  "/_nuxt/Dx0m_seh.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2f0-0a5uuape4yczx4y3xwozlizpbao\"",
    "mtime": "2025-11-28T09:10:09.148Z",
    "size": 752,
    "path": "../public/_nuxt/Dx0m_seh.js"
  },
  "/_nuxt/DxKiCI7Q.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"10a1-6WtQKvfnApEEnPInIAnSpw3Vbm0\"",
    "mtime": "2025-11-28T09:10:08.116Z",
    "size": 4257,
    "path": "../public/_nuxt/DxKiCI7Q.js"
  },
  "/_nuxt/DxxcfXgP.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"74c-bFWuQnl6tFMwSbxcHJOV6s6kjw8\"",
    "mtime": "2025-11-28T09:10:08.708Z",
    "size": 1868,
    "path": "../public/_nuxt/DxxcfXgP.js"
  },
  "/_nuxt/DyAlFisy.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"69c-Z6vQVHzYoizeBws4mOGNPhS1FNA\"",
    "mtime": "2025-11-28T09:10:08.190Z",
    "size": 1692,
    "path": "../public/_nuxt/DyAlFisy.js"
  },
  "/_nuxt/Dz4w5Qio.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3b5-VtuyalReubVEvtXlkjUkrE5GxIw\"",
    "mtime": "2025-11-28T09:10:09.256Z",
    "size": 949,
    "path": "../public/_nuxt/Dz4w5Qio.js"
  },
  "/_nuxt/DZtzJxw3.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4a4-TsrQhExFInK1VyeXoQq22YBDVRo\"",
    "mtime": "2025-11-28T09:10:08.019Z",
    "size": 1188,
    "path": "../public/_nuxt/DZtzJxw3.js"
  },
  "/_nuxt/D_AS0pMl.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"143d-X22XJn2L8BY62uN7CcfHHKO0VuM\"",
    "mtime": "2025-11-28T09:10:08.738Z",
    "size": 5181,
    "path": "../public/_nuxt/D_AS0pMl.js"
  },
  "/_nuxt/e-vLsgz8.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"300-n0UqqtVnqtw+JZtiTfvv53OkBhk\"",
    "mtime": "2025-11-28T09:10:09.103Z",
    "size": 768,
    "path": "../public/_nuxt/e-vLsgz8.js"
  },
  "/_nuxt/ebQO_ZlH.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"296b-LPKRX3jhyubojTw/qynKzMjcnNM\"",
    "mtime": "2025-11-28T09:10:07.960Z",
    "size": 10603,
    "path": "../public/_nuxt/ebQO_ZlH.js"
  },
  "/_nuxt/ecomm_banner-794c5f35.D1hAjOHA.jpg": {
    "type": "image/jpeg",
    "etag": "\"c76d-jVHnIQEi0fzfIubLyWQuHT8396I\"",
    "mtime": "2025-11-28T09:10:07.529Z",
    "size": 51053,
    "path": "../public/_nuxt/ecomm_banner-794c5f35.D1hAjOHA.jpg"
  },
  "/_nuxt/eHEi6_RU.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1194-y07jmwImMaftJ8rplqWu9hAyDag\"",
    "mtime": "2025-11-28T09:10:07.962Z",
    "size": 4500,
    "path": "../public/_nuxt/eHEi6_RU.js"
  },
  "/_nuxt/EJLd0z8p.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"45e-7T+Xf69s7i2S4HFCNN6XV/VvFwc\"",
    "mtime": "2025-11-28T09:10:08.131Z",
    "size": 1118,
    "path": "../public/_nuxt/EJLd0z8p.js"
  },
  "/_nuxt/el-alert.CGNjtr_4.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"c2a-zFL913+SCu62jTn99DF7fOadqCc\"",
    "mtime": "2025-11-28T09:10:07.627Z",
    "size": 3114,
    "path": "../public/_nuxt/el-alert.CGNjtr_4.css"
  },
  "/_nuxt/el-avatar.Ca9gIz_i.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"36e-cWB3FYKRlmRMpEMmJ6Xdr7MimAY\"",
    "mtime": "2025-11-28T09:10:07.597Z",
    "size": 878,
    "path": "../public/_nuxt/el-avatar.Ca9gIz_i.css"
  },
  "/_nuxt/el-card.BJ3sbP9B.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"35f-3DngZXWR7M6Y0nxZu6kDkn57CMU\"",
    "mtime": "2025-11-28T09:10:07.599Z",
    "size": 863,
    "path": "../public/_nuxt/el-card.BJ3sbP9B.css"
  },
  "/_nuxt/el-carousel.KSYmma1D.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"107b-7pKF3rQKyfvg0TLDUJWt2JS9t9E\"",
    "mtime": "2025-11-28T09:10:07.751Z",
    "size": 4219,
    "path": "../public/_nuxt/el-carousel.KSYmma1D.css"
  },
  "/_nuxt/el-checkbox.D-TbOrpm.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1933-tKm2D/A3hhtRhAk+JhOHCzgH+bE\"",
    "mtime": "2025-11-28T09:10:07.601Z",
    "size": 6451,
    "path": "../public/_nuxt/el-checkbox.D-TbOrpm.css"
  },
  "/_nuxt/el-collapse.49iVlY31.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1127-LAH9NeAPZ019zbONtU3yRX/nc50\"",
    "mtime": "2025-11-28T09:10:07.757Z",
    "size": 4391,
    "path": "../public/_nuxt/el-collapse.49iVlY31.css"
  },
  "/_nuxt/el-dropdown.DR0EaS2B.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1be5-FK9NpsYzxyLX9JicCTBRwsPPAu0\"",
    "mtime": "2025-11-28T09:10:07.596Z",
    "size": 7141,
    "path": "../public/_nuxt/el-dropdown.DR0EaS2B.css"
  },
  "/_nuxt/el-empty.BqhwQd7n.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"484-yurRL7B+PlJy/JxzNr5vT+5tG9I\"",
    "mtime": "2025-11-28T09:10:07.733Z",
    "size": 1156,
    "path": "../public/_nuxt/el-empty.BqhwQd7n.css"
  },
  "/_nuxt/el-form.C7mvLyhA.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1047-rFEHVYq0CTqPKk0pRYSi5m4f9k4\"",
    "mtime": "2025-11-28T09:10:07.597Z",
    "size": 4167,
    "path": "../public/_nuxt/el-form.C7mvLyhA.css"
  },
  "/_nuxt/el-image-viewer.QZIh28kC.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"a2a-S7Vxxp9O/q4ZQsk3OikyDUHCXNU\"",
    "mtime": "2025-11-28T09:10:07.597Z",
    "size": 2602,
    "path": "../public/_nuxt/el-image-viewer.QZIh28kC.css"
  },
  "/_nuxt/el-input-number.BsIJA5VT.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1027-/tfXtqIoAIXPYLir21LEL983jEs\"",
    "mtime": "2025-11-28T09:10:07.629Z",
    "size": 4135,
    "path": "../public/_nuxt/el-input-number.BsIJA5VT.css"
  },
  "/_nuxt/el-loading.x7H6yciF.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"64b-lOUrMvC6jy4bFAaVLPu9DN2aRMs\"",
    "mtime": "2025-11-28T09:10:07.599Z",
    "size": 1611,
    "path": "../public/_nuxt/el-loading.x7H6yciF.css"
  },
  "/_nuxt/el-menu.CLA52Vu_.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2899-MlP8lZRxfv3omWG+hR+H8HZCujw\"",
    "mtime": "2025-11-28T09:10:07.597Z",
    "size": 10393,
    "path": "../public/_nuxt/el-menu.CLA52Vu_.css"
  },
  "/_nuxt/el-pagination.C49Sr6Bb.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"19a0-7P6l99DlCJLNGa+8hcD6etVOujg\"",
    "mtime": "2025-11-28T09:10:07.597Z",
    "size": 6560,
    "path": "../public/_nuxt/el-pagination.C49Sr6Bb.css"
  },
  "/_nuxt/el-progress.Dw77gSi3.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"368d-hyY/JNWMQz9wiX3a3F9iOTHhmCc\"",
    "mtime": "2025-11-28T09:10:07.661Z",
    "size": 13965,
    "path": "../public/_nuxt/el-progress.Dw77gSi3.css"
  },
  "/_nuxt/el-radio.BdTlHqvI.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"10d4-aS9PKmFdtPN3/bm07ryVcuCQzrg\"",
    "mtime": "2025-11-28T09:10:07.677Z",
    "size": 4308,
    "path": "../public/_nuxt/el-radio.BdTlHqvI.css"
  },
  "/_nuxt/el-scrollbar.DgVM_IK3.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"52f-GGYkEyguhSa81PVnYeGqExThuso\"",
    "mtime": "2025-11-28T09:10:07.596Z",
    "size": 1327,
    "path": "../public/_nuxt/el-scrollbar.DgVM_IK3.css"
  },
  "/_nuxt/el-select.MZSSyEQ8.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2331-2OgWvcVTC4L13a/E4ordO1nJNNw\"",
    "mtime": "2025-11-28T09:10:07.600Z",
    "size": 9009,
    "path": "../public/_nuxt/el-select.MZSSyEQ8.css"
  },
  "/_nuxt/el-skeleton-item.ODRhKdw_.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"62c-Z70oou4h72R3UjVNdEvtbguuitc\"",
    "mtime": "2025-11-28T09:10:07.597Z",
    "size": 1580,
    "path": "../public/_nuxt/el-skeleton-item.ODRhKdw_.css"
  },
  "/_nuxt/el-slider.CnmVMuSd.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"ec6-rNCQJvL8kbjg0JSSwIofhblPVkk\"",
    "mtime": "2025-11-28T09:10:07.627Z",
    "size": 3782,
    "path": "../public/_nuxt/el-slider.CnmVMuSd.css"
  },
  "/_nuxt/el-table.CJiTj-Nr.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"4648-2zWl/qtjm0JWr5igiD2k1QPqQZc\"",
    "mtime": "2025-11-28T09:10:07.599Z",
    "size": 17992,
    "path": "../public/_nuxt/el-table.CJiTj-Nr.css"
  },
  "/_nuxt/el-tabs.D0xDbMlT.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"3923-usbpaCsEAnQQlcLdykFZfPUpgR8\"",
    "mtime": "2025-11-28T09:10:07.626Z",
    "size": 14627,
    "path": "../public/_nuxt/el-tabs.D0xDbMlT.css"
  },
  "/_nuxt/el-tag.5TqU4q48.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"158f-PFEyteqAYtYqnXCoDK8gWONmogE\"",
    "mtime": "2025-11-28T09:10:07.597Z",
    "size": 5519,
    "path": "../public/_nuxt/el-tag.5TqU4q48.css"
  },
  "/_nuxt/enterprise.TtHEmuw-.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1f3-sTL+xvBULqSZy5QvcQCjqr6oz+I\"",
    "mtime": "2025-11-28T09:10:07.659Z",
    "size": 499,
    "path": "../public/_nuxt/enterprise.TtHEmuw-.css"
  },
  "/_nuxt/entry.C3oBFlEX.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"509ab-8fQWg+Bd5Um+vr0sV5jBQrNdG+0\"",
    "mtime": "2025-11-28T09:10:07.529Z",
    "size": 330155,
    "path": "../public/_nuxt/entry.C3oBFlEX.css"
  },
  "/_nuxt/ePnlkGW5.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"18b-zqOqrLhZ2J6r47egbdpUU6BUCns\"",
    "mtime": "2025-11-28T09:10:08.493Z",
    "size": 395,
    "path": "../public/_nuxt/ePnlkGW5.js"
  },
  "/_nuxt/EzG0wrwT.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"185-oUN5Uq2F5O4UmCyvXNJ8ZkB3MnE\"",
    "mtime": "2025-11-28T09:10:07.980Z",
    "size": 389,
    "path": "../public/_nuxt/EzG0wrwT.js"
  },
  "/_nuxt/financial_banner-3823ba25.2FhnT5bZ.jpg": {
    "type": "image/jpeg",
    "etag": "\"f8b1-7hlgevYqolm8olTfTRXQU9bx3bg\"",
    "mtime": "2025-11-28T09:10:07.529Z",
    "size": 63665,
    "path": "../public/_nuxt/financial_banner-3823ba25.2FhnT5bZ.jpg"
  },
  "/_nuxt/fiVnYkwc.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2679-AcmyjMqDuiv/quBwQjQkd2hzwHA\"",
    "mtime": "2025-11-28T09:10:08.738Z",
    "size": 9849,
    "path": "../public/_nuxt/fiVnYkwc.js"
  },
  "/_nuxt/fnnpQyx-.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5af-arWqfItwvblvO7pYVGhbbUdBbHU\"",
    "mtime": "2025-11-28T09:10:08.425Z",
    "size": 1455,
    "path": "../public/_nuxt/fnnpQyx-.js"
  },
  "/_nuxt/Footer.BHaYg5nj.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1701-l98PdZWOd0UGtdgBg73+zDvaTsg\"",
    "mtime": "2025-11-28T09:10:07.595Z",
    "size": 5889,
    "path": "../public/_nuxt/Footer.BHaYg5nj.css"
  },
  "/_nuxt/footer.DG_CVJ4_.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2f0-y3yg00Kyz5/5G363f3mDZm+dWNI\"",
    "mtime": "2025-11-28T09:10:07.776Z",
    "size": 752,
    "path": "../public/_nuxt/footer.DG_CVJ4_.css"
  },
  "/_nuxt/fuwu-background.Bb0O4vVn.jpg": {
    "type": "image/jpeg",
    "etag": "\"1481b-cqr8soQFkh/255LR5+TcBfvNfvQ\"",
    "mtime": "2025-11-28T09:10:07.529Z",
    "size": 83995,
    "path": "../public/_nuxt/fuwu-background.Bb0O4vVn.jpg"
  },
  "/_nuxt/fVwjWSKc.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"32e-GlQ6TkW/sVAzlsGMYn4rMwim5o0\"",
    "mtime": "2025-11-28T09:10:09.256Z",
    "size": 814,
    "path": "../public/_nuxt/fVwjWSKc.js"
  },
  "/_nuxt/game_banner-97cf5dc2.pV1cVMBu.jpg": {
    "type": "image/jpeg",
    "etag": "\"aa93-XSjgr9anGSGDAikFD5W5lVEEw90\"",
    "mtime": "2025-11-28T09:10:07.529Z",
    "size": 43667,
    "path": "../public/_nuxt/game_banner-97cf5dc2.pV1cVMBu.jpg"
  },
  "/_nuxt/Ho_iBv44.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3e1-r3+ulBP4D1cENpaKyNo+Ae8Hw5Q\"",
    "mtime": "2025-11-28T09:10:09.222Z",
    "size": 993,
    "path": "../public/_nuxt/Ho_iBv44.js"
  },
  "/_nuxt/i5-qawO4.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"bba-06NA8HRW0kR/a9vXiD7VHhWPiQQ\"",
    "mtime": "2025-11-28T09:10:08.819Z",
    "size": 3002,
    "path": "../public/_nuxt/i5-qawO4.js"
  },
  "/_nuxt/iHeader.DtemPqxR.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"23b-Vb4entWdw759jo9AZ4vAtzPxiW0\"",
    "mtime": "2025-11-28T09:10:07.713Z",
    "size": 571,
    "path": "../public/_nuxt/iHeader.DtemPqxR.css"
  },
  "/_nuxt/iMain.SHWsSR8m.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"69-7YbDf4B+hslS9SzCGLoCnSVFkP0\"",
    "mtime": "2025-11-28T09:10:07.715Z",
    "size": 105,
    "path": "../public/_nuxt/iMain.SHWsSR8m.css"
  },
  "/_nuxt/index.DLONE9Zi.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"a11e-aRJGlKk3DsIqrs4kYlqeZ9UIuEQ\"",
    "mtime": "2025-11-28T09:10:07.601Z",
    "size": 41246,
    "path": "../public/_nuxt/index.DLONE9Zi.css"
  },
  "/_nuxt/jR-lBIws.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a8a5b-8+XF/doKXdUDFHe7kE4b8v6M43U\"",
    "mtime": "2025-11-28T09:10:07.845Z",
    "size": 690779,
    "path": "../public/_nuxt/jR-lBIws.js"
  },
  "/_nuxt/kh3PKvj8.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1227-UZS7CJSk85IWjzYvEw6CWJR1eow\"",
    "mtime": "2025-11-28T09:10:09.116Z",
    "size": 4647,
    "path": "../public/_nuxt/kh3PKvj8.js"
  },
  "/_nuxt/kWQmwenn.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2b6-tlR/DAs/0NwFGl6ppuFC9vVd4WA\"",
    "mtime": "2025-11-28T09:10:08.693Z",
    "size": 694,
    "path": "../public/_nuxt/kWQmwenn.js"
  },
  "/_nuxt/L0lKyrX2.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"b98-eGF4VO4UyBPJAOljpbve4Bsqi7Y\"",
    "mtime": "2025-11-28T09:10:08.909Z",
    "size": 2968,
    "path": "../public/_nuxt/L0lKyrX2.js"
  },
  "/_nuxt/l0sNRNKZ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1-rcg7GeeTSRscbqD9i0bNnzLlkvw\"",
    "mtime": "2025-11-28T09:10:07.954Z",
    "size": 1,
    "path": "../public/_nuxt/l0sNRNKZ.js"
  },
  "/_nuxt/left-brand.B56pACQg.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2fd-kGyx8iuok4mPaHSs2MgnmK31e4w\"",
    "mtime": "2025-11-28T09:10:07.735Z",
    "size": 765,
    "path": "../public/_nuxt/left-brand.B56pACQg.css"
  },
  "/_nuxt/left-brand.CEKJpZVA.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2fd-93yl09Ltta3AEdu7N6BeZeALQjA\"",
    "mtime": "2025-11-28T09:10:07.753Z",
    "size": 765,
    "path": "../public/_nuxt/left-brand.CEKJpZVA.css"
  },
  "/_nuxt/left-brand.Cxz8JdBG.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2fd-lTtotgNENXVw/X4jfajBN8DTcoo\"",
    "mtime": "2025-11-28T09:10:07.788Z",
    "size": 765,
    "path": "../public/_nuxt/left-brand.Cxz8JdBG.css"
  },
  "/_nuxt/livePay.DnIhFq7R.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"129-siw/+AXFPO6X/X0AWx0dwC1e/QU\"",
    "mtime": "2025-11-28T09:10:07.681Z",
    "size": 297,
    "path": "../public/_nuxt/livePay.DnIhFq7R.css"
  },
  "/_nuxt/livePayHistory.YaltyMEA.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1ac-s7wt94li5DQ0YDs6sicFIMCQQJ4\"",
    "mtime": "2025-11-28T09:10:07.685Z",
    "size": 428,
    "path": "../public/_nuxt/livePayHistory.YaltyMEA.css"
  },
  "/_nuxt/LlkENufR.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"360-Ubm87d+BmfdK3Ny3U7Jxuh9sA00\"",
    "mtime": "2025-11-28T09:10:09.166Z",
    "size": 864,
    "path": "../public/_nuxt/LlkENufR.js"
  },
  "/_nuxt/login-by-phone.BtYrfXfZ.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"63b-2nffISxcEW4yQZzViwkPMeAl6pM\"",
    "mtime": "2025-11-28T09:10:07.752Z",
    "size": 1595,
    "path": "../public/_nuxt/login-by-phone.BtYrfXfZ.css"
  },
  "/_nuxt/login-by-phone.DUgGtPKO.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"63b-X+GYXorLNjl69cQdqRnYjTYQ+UU\"",
    "mtime": "2025-11-28T09:10:07.742Z",
    "size": 1595,
    "path": "../public/_nuxt/login-by-phone.DUgGtPKO.css"
  },
  "/_nuxt/login-by-pwd.Cm-XwkAG.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"61c-NTS7QTvORq5kk0BBiVFSgOkJlW8\"",
    "mtime": "2025-11-28T09:10:07.756Z",
    "size": 1564,
    "path": "../public/_nuxt/login-by-pwd.Cm-XwkAG.css"
  },
  "/_nuxt/login-by-pwd.CN3aAU9Y.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"633-5rppYgCiaKBzcoNz5YuldVEkogQ\"",
    "mtime": "2025-11-28T09:10:07.742Z",
    "size": 1587,
    "path": "../public/_nuxt/login-by-pwd.CN3aAU9Y.css"
  },
  "/_nuxt/login-by-wx.BUgATrVh.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2ee-1QY9aSaCIOc5TiCcDuQYGCo1Szw\"",
    "mtime": "2025-11-28T09:10:07.751Z",
    "size": 750,
    "path": "../public/_nuxt/login-by-wx.BUgATrVh.css"
  },
  "/_nuxt/login-by-wx.DuyGFk1u.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2ee-3zvDVHdc26uMNNwv8lwZlOBFGME\"",
    "mtime": "2025-11-28T09:10:07.755Z",
    "size": 750,
    "path": "../public/_nuxt/login-by-wx.DuyGFk1u.css"
  },
  "/_nuxt/login-form.Bc9eO32A.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"294-iczYS2mb8Bj0XaZyC2X0Xye131I\"",
    "mtime": "2025-11-28T09:10:07.756Z",
    "size": 660,
    "path": "../public/_nuxt/login-form.Bc9eO32A.css"
  },
  "/_nuxt/login-form.BhwD7nkH.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"294-YhBVcxpP7/tb/Deh1ZH/20pFXI4\"",
    "mtime": "2025-11-28T09:10:07.751Z",
    "size": 660,
    "path": "../public/_nuxt/login-form.BhwD7nkH.css"
  },
  "/_nuxt/m1.CKogegg-.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"263-gMMOJV7E21HUDAPVJrxbZe2bUcw\"",
    "mtime": "2025-11-28T09:10:07.633Z",
    "size": 611,
    "path": "../public/_nuxt/m1.CKogegg-.css"
  },
  "/_nuxt/m1.JH4FsANk.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"263-G9LDnpswslY3x75HhAeGNJ6ygT0\"",
    "mtime": "2025-11-28T09:10:07.705Z",
    "size": 611,
    "path": "../public/_nuxt/m1.JH4FsANk.css"
  },
  "/_nuxt/m2.BSk-exSB.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"24-X+IKf0gFc99SFj+gDGCxsyxQ2fI\"",
    "mtime": "2025-11-28T09:10:07.705Z",
    "size": 36,
    "path": "../public/_nuxt/m2.BSk-exSB.css"
  },
  "/_nuxt/m2.VVJDY2p7.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"24-RVM3Nj1qA+AbM4y3oyxlke+wrZU\"",
    "mtime": "2025-11-28T09:10:07.627Z",
    "size": 36,
    "path": "../public/_nuxt/m2.VVJDY2p7.css"
  },
  "/_nuxt/m3.B96Rd_In.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"441-DybtkAmSBJQoeQuJ+/TLqSeJLBs\"",
    "mtime": "2025-11-28T09:10:07.706Z",
    "size": 1089,
    "path": "../public/_nuxt/m3.B96Rd_In.css"
  },
  "/_nuxt/m32bRBSc.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1017-DR6AwPrOH6R1d0dbna9syFn9iSg\"",
    "mtime": "2025-11-28T09:10:09.248Z",
    "size": 4119,
    "path": "../public/_nuxt/m32bRBSc.js"
  },
  "/_nuxt/m4.4vMPGeRI.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"60-kLYLQ9C3s84yeA3Ic8Ze6j5cOEw\"",
    "mtime": "2025-11-28T09:10:07.706Z",
    "size": 96,
    "path": "../public/_nuxt/m4.4vMPGeRI.css"
  },
  "/_nuxt/m4.WJ-by8_s.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"60-+a/lI0jno6hPYP/PckpPveDmwRA\"",
    "mtime": "2025-11-28T09:10:07.627Z",
    "size": 96,
    "path": "../public/_nuxt/m4.WJ-by8_s.css"
  },
  "/_nuxt/m7.DDta-2R0.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"b9-xHKhJ0imdXUu46UudmPiI1e56+s\"",
    "mtime": "2025-11-28T09:10:07.706Z",
    "size": 185,
    "path": "../public/_nuxt/m7.DDta-2R0.css"
  },
  "/_nuxt/m7.JsSdgskJ.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"b9-nDLZg6luoXaF/PMItVemUg4rTSU\"",
    "mtime": "2025-11-28T09:10:07.634Z",
    "size": 185,
    "path": "../public/_nuxt/m7.JsSdgskJ.css"
  },
  "/_nuxt/m8.Bd3Ryyj6.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"b1-95FVY9RzAgqV0Esjb4YdLcHnsyM\"",
    "mtime": "2025-11-28T09:10:07.629Z",
    "size": 177,
    "path": "../public/_nuxt/m8.Bd3Ryyj6.css"
  },
  "/_nuxt/m8.BIBFNHpq.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"b1-LBCfsjpT4eU+JbC1PSSrKPHnZm0\"",
    "mtime": "2025-11-28T09:10:07.706Z",
    "size": 177,
    "path": "../public/_nuxt/m8.BIBFNHpq.css"
  },
  "/_nuxt/m9.D6vykA0z.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1f6-dlGEheSF2Jtolwem85Esen5qAB0\"",
    "mtime": "2025-11-28T09:10:07.631Z",
    "size": 502,
    "path": "../public/_nuxt/m9.D6vykA0z.css"
  },
  "/_nuxt/m9.D87FFEb6.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1f6-MvlAcBFZnMDFHrURNUgLWii0Kp4\"",
    "mtime": "2025-11-28T09:10:07.706Z",
    "size": 502,
    "path": "../public/_nuxt/m9.D87FFEb6.css"
  },
  "/_nuxt/mainB.C_7AQuGz.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"9dc-pAizGrt+rrVScknosugvSbS7hRY\"",
    "mtime": "2025-11-28T09:10:07.720Z",
    "size": 2524,
    "path": "../public/_nuxt/mainB.C_7AQuGz.css"
  },
  "/_nuxt/mainM.WEb_2Shl.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"5f8-Y/ieSaA8x/75PQdI+vG/pFnHpAc\"",
    "mtime": "2025-11-28T09:10:07.716Z",
    "size": 1528,
    "path": "../public/_nuxt/mainM.WEb_2Shl.css"
  },
  "/_nuxt/maintop.4w-sHnUa.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"887-oQiGwkyjPpuZu3fA0reaYi8cTAs\"",
    "mtime": "2025-11-28T09:10:07.718Z",
    "size": 2183,
    "path": "../public/_nuxt/maintop.4w-sHnUa.css"
  },
  "/_nuxt/mgqcu-vY.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"7f4-rLvO7sPdg5fpbt1yvkjSr11auoI\"",
    "mtime": "2025-11-28T09:10:08.492Z",
    "size": 2036,
    "path": "../public/_nuxt/mgqcu-vY.js"
  },
  "/_nuxt/mO1Ma9yr.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1646-v/3EUD0UI93RbDz0+m2ublDPSRc\"",
    "mtime": "2025-11-28T09:10:08.461Z",
    "size": 5702,
    "path": "../public/_nuxt/mO1Ma9yr.js"
  },
  "/_nuxt/mobile_banner-d07c2edf.Dgy4Uf4P.jpg": {
    "type": "image/jpeg",
    "etag": "\"bfdf-swsB4MjzVvZlIyxjxpI8SfSw000\"",
    "mtime": "2025-11-28T09:10:07.529Z",
    "size": 49119,
    "path": "../public/_nuxt/mobile_banner-d07c2edf.Dgy4Uf4P.jpg"
  },
  "/_nuxt/msg-dialog.CHiz4Uuo.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"f7b-BO8MHZoTuiYxfqWP3blUutiOPdk\"",
    "mtime": "2025-11-28T09:10:07.707Z",
    "size": 3963,
    "path": "../public/_nuxt/msg-dialog.CHiz4Uuo.css"
  },
  "/_nuxt/my-container.cQqeWkV6.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"4ea-1d/qygG+ECgeColXiGYsLySCWRU\"",
    "mtime": "2025-11-28T09:10:07.834Z",
    "size": 1258,
    "path": "../public/_nuxt/my-container.cQqeWkV6.css"
  },
  "/_nuxt/n0YveWrw.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"10c4-CCikEiphGYkkOH13zrXMe8OS2mQ\"",
    "mtime": "2025-11-28T09:10:08.031Z",
    "size": 4292,
    "path": "../public/_nuxt/n0YveWrw.js"
  },
  "/_nuxt/n2dlE06w.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d61b-7YCmqf4cSWrI96T78zbF8wAanpc\"",
    "mtime": "2025-11-28T09:10:08.280Z",
    "size": 54811,
    "path": "../public/_nuxt/n2dlE06w.js"
  },
  "/_nuxt/NeIkgpq1.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"e0-hiDABNX4Z5aBMebN+YubP0tRZOg\"",
    "mtime": "2025-11-28T09:10:09.263Z",
    "size": 224,
    "path": "../public/_nuxt/NeIkgpq1.js"
  },
  "/_nuxt/NetworkConfiguration-dialog.CQNpEldn.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"a9-BWCpTAEEtdaRyTaj+cgqJUGsWms\"",
    "mtime": "2025-11-28T09:10:07.627Z",
    "size": 169,
    "path": "../public/_nuxt/NetworkConfiguration-dialog.CQNpEldn.css"
  },
  "/_nuxt/NetworkConfiguration-dialog.nBfTfLGM.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"a9-3tja/AMbgE3O3BUL+TO5VIUOo9g\"",
    "mtime": "2025-11-28T09:10:07.629Z",
    "size": 169,
    "path": "../public/_nuxt/NetworkConfiguration-dialog.nBfTfLGM.css"
  },
  "/_nuxt/nNBXifAJ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"e8-PYznyE6GTIaOqUjA8A78ISCzYKo\"",
    "mtime": "2025-11-28T09:10:08.621Z",
    "size": 232,
    "path": "../public/_nuxt/nNBXifAJ.js"
  },
  "/_nuxt/Nrp4BknU.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"7a-5uf5TbQ5Tk3///oBe+5j5gHxkU4\"",
    "mtime": "2025-11-28T09:10:09.253Z",
    "size": 122,
    "path": "../public/_nuxt/Nrp4BknU.js"
  },
  "/_nuxt/NX1eQhXz.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1d1e-XV08a4bpstt5eDGOkWOIirVI8oc\"",
    "mtime": "2025-11-28T09:10:08.873Z",
    "size": 7454,
    "path": "../public/_nuxt/NX1eQhXz.js"
  },
  "/_nuxt/OIMNSOQl.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5ec-8KW+O//L1bemYhfgMQVDsxn+szA\"",
    "mtime": "2025-11-28T09:10:08.275Z",
    "size": 1516,
    "path": "../public/_nuxt/OIMNSOQl.js"
  },
  "/_nuxt/OoOq8UF1.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9f4-NtfvJnvx0+eKR2gvpU8Yot7yV1M\"",
    "mtime": "2025-11-28T09:10:07.889Z",
    "size": 2548,
    "path": "../public/_nuxt/OoOq8UF1.js"
  },
  "/_nuxt/order-detial.Dq5aJc7h.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"4f-PdQQ4hfZeXp99JeRutXVJdLngTI\"",
    "mtime": "2025-11-28T09:10:07.664Z",
    "size": 79,
    "path": "../public/_nuxt/order-detial.Dq5aJc7h.css"
  },
  "/_nuxt/order-table.BbZ2pqnY.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"5ba-+sz4m93lBp9E8ofP/2Hrl7Y8ZVg\"",
    "mtime": "2025-11-28T09:10:07.677Z",
    "size": 1466,
    "path": "../public/_nuxt/order-table.BbZ2pqnY.css"
  },
  "/_nuxt/personal.B5aU7eMn.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1bb-L8GruhNl/7jkD+9O/m3WDUtFfyk\"",
    "mtime": "2025-11-28T09:10:07.690Z",
    "size": 443,
    "path": "../public/_nuxt/personal.B5aU7eMn.css"
  },
  "/_nuxt/PromotionalBackground.F5k9AhmN.png": {
    "type": "image/png",
    "etag": "\"2da5e-D7TLLaingZR7CsN0goRuwlsQ3bo\"",
    "mtime": "2025-11-28T09:10:07.529Z",
    "size": 186974,
    "path": "../public/_nuxt/PromotionalBackground.F5k9AhmN.png"
  },
  "/_nuxt/qnWGOvnS.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"38e8-4bXQLZD90aV92B+ejH2X3CUZowc\"",
    "mtime": "2025-11-28T09:10:08.123Z",
    "size": 14568,
    "path": "../public/_nuxt/qnWGOvnS.js"
  },
  "/_nuxt/qYxJNp9M.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"915-QLULD/bKR9dy/MCOc2KWqXnIhco\"",
    "mtime": "2025-11-28T09:10:08.719Z",
    "size": 2325,
    "path": "../public/_nuxt/qYxJNp9M.js"
  },
  "/_nuxt/RahnnjG_.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:08.873Z",
    "size": 158,
    "path": "../public/_nuxt/RahnnjG_.js"
  },
  "/_nuxt/region.DOHX59Gy.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"b4-vw+dHgWZ6cfMHM1LxYm0m4fS0hc\"",
    "mtime": "2025-11-28T09:10:07.774Z",
    "size": 180,
    "path": "../public/_nuxt/region.DOHX59Gy.css"
  },
  "/_nuxt/region._aRzlu1F.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"33b-YSB12L41+inVcUpFAJa3t9b3eG8\"",
    "mtime": "2025-11-28T09:10:07.782Z",
    "size": 827,
    "path": "../public/_nuxt/region._aRzlu1F.css"
  },
  "/_nuxt/regist-form.BSmCW3LD.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"683-llrIvFPr7z5kfG+zqW0ZM8hStNw\"",
    "mtime": "2025-11-28T09:10:07.805Z",
    "size": 1667,
    "path": "../public/_nuxt/regist-form.BSmCW3LD.css"
  },
  "/_nuxt/regist-form.C-gjFI_V.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"24c-hNhl4OdaoODNPd2GUf8mxZUkza8\"",
    "mtime": "2025-11-28T09:10:07.813Z",
    "size": 588,
    "path": "../public/_nuxt/regist-form.C-gjFI_V.css"
  },
  "/_nuxt/reinstall-server.Ff5cP7lk.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"237-jVgBr+iam6mKvMV3V83yOLPZ+lE\"",
    "mtime": "2025-11-28T09:10:07.627Z",
    "size": 567,
    "path": "../public/_nuxt/reinstall-server.Ff5cP7lk.css"
  },
  "/_nuxt/reinstall-server.G8tTtoyT.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"237-hNTVevhWrB2dV+fdT+aT/MFmDW0\"",
    "mtime": "2025-11-28T09:10:07.626Z",
    "size": 567,
    "path": "../public/_nuxt/reinstall-server.G8tTtoyT.css"
  },
  "/_nuxt/renewal-dialog.BPRG5X2l.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"411-Z7RA26irA2GNkG8+kZRV3ADo6I0\"",
    "mtime": "2025-11-28T09:10:07.627Z",
    "size": 1041,
    "path": "../public/_nuxt/renewal-dialog.BPRG5X2l.css"
  },
  "/_nuxt/resetPws.BovKW2es.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"237-0u9rJgaGEI7ub2bgszsmFCDs/JE\"",
    "mtime": "2025-11-28T09:10:07.619Z",
    "size": 567,
    "path": "../public/_nuxt/resetPws.BovKW2es.css"
  },
  "/_nuxt/resetPws.K4CV6trm.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"237-41VVFnFMEKlmOQosHz7KVLczYgQ\"",
    "mtime": "2025-11-28T09:10:07.627Z",
    "size": 567,
    "path": "../public/_nuxt/resetPws.K4CV6trm.css"
  },
  "/_nuxt/sA4Vl0r-.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:08.496Z",
    "size": 158,
    "path": "../public/_nuxt/sA4Vl0r-.js"
  },
  "/_nuxt/safe.C6xSkFiR.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"110-g6+LGA+fk50g3wcRTZu8CAVRQqI\"",
    "mtime": "2025-11-28T09:10:07.699Z",
    "size": 272,
    "path": "../public/_nuxt/safe.C6xSkFiR.css"
  },
  "/_nuxt/server-footer.DMnkfGcw.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2df-QxFV1ZmW23qqb3SC9szZirriEkc\"",
    "mtime": "2025-11-28T09:10:07.774Z",
    "size": 735,
    "path": "../public/_nuxt/server-footer.DMnkfGcw.css"
  },
  "/_nuxt/server-table.3LhrOH9-.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"3b2-wMNQuJcjCBOcTauXG2aeOGNnWeY\"",
    "mtime": "2025-11-28T09:10:07.529Z",
    "size": 946,
    "path": "../public/_nuxt/server-table.3LhrOH9-.css"
  },
  "/_nuxt/server-table.Bjtp5aqS.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"3b2-LaA4YLy/UvAX8l0tFllwNTYx9Ac\"",
    "mtime": "2025-11-28T09:10:07.595Z",
    "size": 946,
    "path": "../public/_nuxt/server-table.Bjtp5aqS.css"
  },
  "/_nuxt/service-error.ByZIPmgv.svg": {
    "type": "image/svg+xml",
    "etag": "\"12750-Bm6qcGIfXu+I+SfTLPW7MjrY7as\"",
    "mtime": "2025-11-28T09:10:07.529Z",
    "size": 75600,
    "path": "../public/_nuxt/service-error.ByZIPmgv.svg"
  },
  "/_nuxt/service-list-table.D2M9Q_av.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1e0-/Gtd/NPmmyX4WK5eTadT9qsp75w\"",
    "mtime": "2025-11-28T09:10:07.709Z",
    "size": 480,
    "path": "../public/_nuxt/service-list-table.D2M9Q_av.css"
  },
  "/_nuxt/SQDLR2IQ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"113b-opUUjYf9pa8Iz3MVte+/XMR+VV8\"",
    "mtime": "2025-11-28T09:10:09.130Z",
    "size": 4411,
    "path": "../public/_nuxt/SQDLR2IQ.js"
  },
  "/_nuxt/style.eeU_1Ohb.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"7f4-cE1h01jQI9R8JXzK9tgLiRMbtYM\"",
    "mtime": "2025-11-28T09:10:07.664Z",
    "size": 2036,
    "path": "../public/_nuxt/style.eeU_1Ohb.css"
  },
  "/_nuxt/system.CgLAHZuT.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"b4-kOOyw6mxDKStG5XLCt6wqoo5oNw\"",
    "mtime": "2025-11-28T09:10:07.782Z",
    "size": 180,
    "path": "../public/_nuxt/system.CgLAHZuT.css"
  },
  "/_nuxt/system.U3rlxE0z.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"b4-Nglie3Beg8B1GWFivXo3Zv+7pRU\"",
    "mtime": "2025-11-28T09:10:07.775Z",
    "size": 180,
    "path": "../public/_nuxt/system.U3rlxE0z.css"
  },
  "/_nuxt/sZnuy3KC.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:07.841Z",
    "size": 158,
    "path": "../public/_nuxt/sZnuy3KC.js"
  },
  "/_nuxt/table.t8xEo2Ah.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1ac-sNznSr8ThCuEcd1S21wgYPqLPLk\"",
    "mtime": "2025-11-28T09:10:07.664Z",
    "size": 428,
    "path": "../public/_nuxt/table.t8xEo2Ah.css"
  },
  "/_nuxt/template1.B5EhA8KZ.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-nnT7k9W6j8UtSpBEcrJjWAz0oYQ\"",
    "mtime": "2025-11-28T09:10:07.641Z",
    "size": 83,
    "path": "../public/_nuxt/template1.B5EhA8KZ.css"
  },
  "/_nuxt/template1.BcXOYPkq.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-CEr/ChzxWj1vzKZGIuSD0FYpfmg\"",
    "mtime": "2025-11-28T09:10:07.529Z",
    "size": 83,
    "path": "../public/_nuxt/template1.BcXOYPkq.css"
  },
  "/_nuxt/template1.BmZu2QUU.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"68-HjxXtTvscB4lpqLOlqYQI1b4yHo\"",
    "mtime": "2025-11-28T09:10:07.531Z",
    "size": 104,
    "path": "../public/_nuxt/template1.BmZu2QUU.css"
  },
  "/_nuxt/template1.bpeKf_wv.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"f9-PiMQNQ9vaDgGqwsgW1T5Vy6qQmw\"",
    "mtime": "2025-11-28T09:10:07.758Z",
    "size": 249,
    "path": "../public/_nuxt/template1.bpeKf_wv.css"
  },
  "/_nuxt/template1.BvEXhGLu.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"11db-8SYUMhJVUUF02469l5fQgyU/UwI\"",
    "mtime": "2025-11-28T09:10:07.529Z",
    "size": 4571,
    "path": "../public/_nuxt/template1.BvEXhGLu.css"
  },
  "/_nuxt/template1.BXRed6oG.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-8PlkR0HlexKVOCegTatxB9TOKJc\"",
    "mtime": "2025-11-28T09:10:07.664Z",
    "size": 83,
    "path": "../public/_nuxt/template1.BXRed6oG.css"
  },
  "/_nuxt/template1.C-9_1zNu.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-65DX3rCnQX125oJDgrtsBiW5Tec\"",
    "mtime": "2025-11-28T09:10:07.631Z",
    "size": 83,
    "path": "../public/_nuxt/template1.C-9_1zNu.css"
  },
  "/_nuxt/template1.C0E4tpRb.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-eQcUB2RNdrnYp+D0qR1czCRW7Ks\"",
    "mtime": "2025-11-28T09:10:07.685Z",
    "size": 83,
    "path": "../public/_nuxt/template1.C0E4tpRb.css"
  },
  "/_nuxt/template1.C3bEcknW.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-XW+c3rTcvgiMPD315KU+d5cVYFo\"",
    "mtime": "2025-11-28T09:10:07.739Z",
    "size": 83,
    "path": "../public/_nuxt/template1.C3bEcknW.css"
  },
  "/_nuxt/template1.CEQsMt8e.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-km9fULkLeEJ5OOTIAKzMdSBeqo8\"",
    "mtime": "2025-11-28T09:10:07.691Z",
    "size": 83,
    "path": "../public/_nuxt/template1.CEQsMt8e.css"
  },
  "/_nuxt/template1.CEuQELBx.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-XYFULKwXvSgqSBfNR6r/X/zUHT4\"",
    "mtime": "2025-11-28T09:10:07.664Z",
    "size": 83,
    "path": "../public/_nuxt/template1.CEuQELBx.css"
  },
  "/_nuxt/template1.CK-RS1e8.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"f9-soT2ExYwwu9rYTf5Q2VCDsIlHmg\"",
    "mtime": "2025-11-28T09:10:07.813Z",
    "size": 249,
    "path": "../public/_nuxt/template1.CK-RS1e8.css"
  },
  "/_nuxt/template1.CP_3jGQR.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"f9-DyRH0RkEwIDPFhIVeipXEJcEoRU\"",
    "mtime": "2025-11-28T09:10:07.751Z",
    "size": 249,
    "path": "../public/_nuxt/template1.CP_3jGQR.css"
  },
  "/_nuxt/template1.CxvBF7OR.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"753-PNcJBe4Ydoex+mbeBBMjIpVRt5A\"",
    "mtime": "2025-11-28T09:10:07.775Z",
    "size": 1875,
    "path": "../public/_nuxt/template1.CxvBF7OR.css"
  },
  "/_nuxt/template1.DDO6QmQp.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-xpyVIWJ2sNZXrgCrIrh4PXJaTck\"",
    "mtime": "2025-11-28T09:10:07.685Z",
    "size": 83,
    "path": "../public/_nuxt/template1.DDO6QmQp.css"
  },
  "/_nuxt/template1.DfiyP5-D.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-wXKSpn1DKNiFl/szPNkxbeKSR9U\"",
    "mtime": "2025-11-28T09:10:07.706Z",
    "size": 83,
    "path": "../public/_nuxt/template1.DfiyP5-D.css"
  },
  "/_nuxt/template1.DHek2L2d.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-BZA8svf3K8EElS0x4StwiISZL/A\"",
    "mtime": "2025-11-28T09:10:07.713Z",
    "size": 83,
    "path": "../public/_nuxt/template1.DHek2L2d.css"
  },
  "/_nuxt/template1.DOu0TEpe.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"753-UjhjuBsgmAQ7F7VqZggl5SGPq4A\"",
    "mtime": "2025-11-28T09:10:07.785Z",
    "size": 1875,
    "path": "../public/_nuxt/template1.DOu0TEpe.css"
  },
  "/_nuxt/template1.G_XZ9WjG.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-hpggbMXS/zJT33fCMrX6mBLeS3U\"",
    "mtime": "2025-11-28T09:10:07.712Z",
    "size": 83,
    "path": "../public/_nuxt/template1.G_XZ9WjG.css"
  },
  "/_nuxt/template1.Oyu7bIIi.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"68-MfEk7Y8f0csUej2wZrkOekLLFAc\"",
    "mtime": "2025-11-28T09:10:07.566Z",
    "size": 104,
    "path": "../public/_nuxt/template1.Oyu7bIIi.css"
  },
  "/_nuxt/template1._iHuS0zI.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-deMhrfXv+5A+yz2urZ8cvH83MXI\"",
    "mtime": "2025-11-28T09:10:07.689Z",
    "size": 83,
    "path": "../public/_nuxt/template1._iHuS0zI.css"
  },
  "/_nuxt/TOlv9uMq.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d03-A9xtNUQajYl3st1eWVZzz91iKJ4\"",
    "mtime": "2025-11-28T09:10:08.999Z",
    "size": 3331,
    "path": "../public/_nuxt/TOlv9uMq.js"
  },
  "/_nuxt/tQTWT1ij.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1e1a-Q51jP4R6VLLs8xniJgRo20iiR4Q\"",
    "mtime": "2025-11-28T09:10:09.158Z",
    "size": 7706,
    "path": "../public/_nuxt/tQTWT1ij.js"
  },
  "/_nuxt/transferList.Bes8mHMu.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1e0-3eETiOjxKdhu5mYMhJTkG61kplU\"",
    "mtime": "2025-11-28T09:10:07.712Z",
    "size": 480,
    "path": "../public/_nuxt/transferList.Bes8mHMu.css"
  },
  "/_nuxt/tv6gjGTv.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"12b4-qprEZrCs9fYLkUIX6n4j6Om+/FY\"",
    "mtime": "2025-11-28T09:10:08.449Z",
    "size": 4788,
    "path": "../public/_nuxt/tv6gjGTv.js"
  },
  "/_nuxt/userInfo.DT64xj-v.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"727-yEhU/JZ6SHN+dWr35Q4j6P4qhg0\"",
    "mtime": "2025-11-28T09:10:07.529Z",
    "size": 1831,
    "path": "../public/_nuxt/userInfo.DT64xj-v.css"
  },
  "/_nuxt/useWindow.C7dESo7b.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"509-Judjsw43Ks56YB8hp0xcpr5+nIk\"",
    "mtime": "2025-11-28T09:10:07.678Z",
    "size": 1289,
    "path": "../public/_nuxt/useWindow.C7dESo7b.css"
  },
  "/_nuxt/v5obUPtb.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:09.226Z",
    "size": 158,
    "path": "../public/_nuxt/v5obUPtb.js"
  },
  "/_nuxt/vSTkzcGl.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"825-adkOP/fpNARES26Jzb1QUdw6O5w\"",
    "mtime": "2025-11-28T09:10:07.837Z",
    "size": 2085,
    "path": "../public/_nuxt/vSTkzcGl.js"
  },
  "/_nuxt/web-deploy.BsYY94xU.png": {
    "type": "image/png",
    "etag": "\"c930-+SvXTQ0mR8jm8Mq+hMC1ucOvxRI\"",
    "mtime": "2025-11-28T09:10:07.529Z",
    "size": 51504,
    "path": "../public/_nuxt/web-deploy.BsYY94xU.png"
  },
  "/_nuxt/web_banner-7f0fb408.BFfypcec.jpg": {
    "type": "image/jpeg",
    "etag": "\"1019e-3XgYXbBO2MhnX8bBya99asPHM6I\"",
    "mtime": "2025-11-28T09:10:07.529Z",
    "size": 65950,
    "path": "../public/_nuxt/web_banner-7f0fb408.BFfypcec.jpg"
  },
  "/_nuxt/Workorder.xwb5hmG2.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"4f9-HaSE3NvViKG9CG78GzHbT9PqjEE\"",
    "mtime": "2025-11-28T09:10:07.712Z",
    "size": 1273,
    "path": "../public/_nuxt/Workorder.xwb5hmG2.css"
  },
  "/_nuxt/wWakFkaP.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"47a-QZPQI9LXRNYu7M9sYoCaHW97Hac\"",
    "mtime": "2025-11-28T09:10:08.129Z",
    "size": 1146,
    "path": "../public/_nuxt/wWakFkaP.js"
  },
  "/_nuxt/wx-callback.Blaxjhhw.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"f3-fL0dF1OIZj+PQcrH+80j6VZaXYQ\"",
    "mtime": "2025-11-28T09:10:07.834Z",
    "size": 243,
    "path": "../public/_nuxt/wx-callback.Blaxjhhw.css"
  },
  "/_nuxt/wx-login.Di72Y9Pb.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"63b-gZRF1ddgHF4FI6/PvdI5MTfXfi0\"",
    "mtime": "2025-11-28T09:10:07.834Z",
    "size": 1595,
    "path": "../public/_nuxt/wx-login.Di72Y9Pb.css"
  },
  "/_nuxt/wx-register.XieHxhIk.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"683-0RzIKMinIi/9sikNGGxhU5URTpU\"",
    "mtime": "2025-11-28T09:10:07.834Z",
    "size": 1667,
    "path": "../public/_nuxt/wx-register.XieHxhIk.css"
  },
  "/_nuxt/wxTips.D_Y4mqwz.png": {
    "type": "image/png",
    "etag": "\"1ea01-KNbWiAOcTZOFNdfIzPAehV86g8k\"",
    "mtime": "2025-11-28T09:10:07.529Z",
    "size": 125441,
    "path": "../public/_nuxt/wxTips.D_Y4mqwz.png"
  },
  "/_nuxt/x3kuz64G.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1e65-BHR5vs1LwcZD6azvrqNEStg28Vs\"",
    "mtime": "2025-11-28T09:10:07.939Z",
    "size": 7781,
    "path": "../public/_nuxt/x3kuz64G.js"
  },
  "/_nuxt/xd1jeTYV.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:09.193Z",
    "size": 158,
    "path": "../public/_nuxt/xd1jeTYV.js"
  },
  "/_nuxt/XuslQiMg.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-TgxtXy/WnEzGdaNzXiKwfnfoW24\"",
    "mtime": "2025-11-28T09:10:07.890Z",
    "size": 158,
    "path": "../public/_nuxt/XuslQiMg.js"
  },
  "/_nuxt/XVBgBktI.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d3-xIaxjrLiTX6fGCwyVE+hDR/YBqE\"",
    "mtime": "2025-11-28T09:10:07.851Z",
    "size": 211,
    "path": "../public/_nuxt/XVBgBktI.js"
  },
  "/_nuxt/y7lxlRY0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"bac-Gx5k6didJXWdB+klPSVUL1T+M7c\"",
    "mtime": "2025-11-28T09:10:08.185Z",
    "size": 2988,
    "path": "../public/_nuxt/y7lxlRY0.js"
  },
  "/_nuxt/Yaywl-oE.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2294-0H+0X6Kq2AaMn9z5ZU7XamZC+PI\"",
    "mtime": "2025-11-28T09:10:08.113Z",
    "size": 8852,
    "path": "../public/_nuxt/Yaywl-oE.js"
  },
  "/_nuxt/yqToYjo0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"109a-L6n16xzIVWOu8zPBQZLerASmfP0\"",
    "mtime": "2025-11-28T09:10:09.258Z",
    "size": 4250,
    "path": "../public/_nuxt/yqToYjo0.js"
  },
  "/_nuxt/yVxp7KKE.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"92-FBYdYZOBYuWkEztOdSfyEsb3WQo\"",
    "mtime": "2025-11-28T09:10:08.017Z",
    "size": 146,
    "path": "../public/_nuxt/yVxp7KKE.js"
  },
  "/_nuxt/ZGYC_oMv.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5d9-80kDFusRq9nJl151GXzq1to/u88\"",
    "mtime": "2025-11-28T09:10:09.193Z",
    "size": 1497,
    "path": "../public/_nuxt/ZGYC_oMv.js"
  },
  "/_nuxt/zJRDTZZz.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"18f-mkncZui7NUAK6p6dSr5dEFgxHNY\"",
    "mtime": "2025-11-28T09:10:07.838Z",
    "size": 399,
    "path": "../public/_nuxt/zJRDTZZz.js"
  },
  "/_nuxt/zQX-9bVR.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"292-aGpw4242tJC3ums23uuFp+njKuE\"",
    "mtime": "2025-11-28T09:10:09.115Z",
    "size": 658,
    "path": "../public/_nuxt/zQX-9bVR.js"
  },
  "/_nuxt/ZyJoHq09.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"f00-CYPmAMQXKExW6uteQqXrf0X/HMI\"",
    "mtime": "2025-11-28T09:10:08.118Z",
    "size": 3840,
    "path": "../public/_nuxt/ZyJoHq09.js"
  },
  "/_nuxt/Z_GQ5hu0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1468-25iHmoSFMhVhppikmZI5SVm4MAE\"",
    "mtime": "2025-11-28T09:10:09.107Z",
    "size": 5224,
    "path": "../public/_nuxt/Z_GQ5hu0.js"
  },
  "/_nuxt/_bVAwlsa.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"62a-bGP4uU8N12caLC90a6eNpq0ON+s\"",
    "mtime": "2025-11-28T09:10:08.720Z",
    "size": 1578,
    "path": "../public/_nuxt/_bVAwlsa.js"
  },
  "/_nuxt/_TRKeEJU.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3000-81rGg+P82s5vifCA5VtLgevo1ck\"",
    "mtime": "2025-11-28T09:10:07.889Z",
    "size": 12288,
    "path": "../public/_nuxt/_TRKeEJU.js"
  },
  "/_nuxt/_XEnqnyk.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"98-iVlqswlCpNd9Zi/LLmLs9Q8fMqc\"",
    "mtime": "2025-11-28T09:10:09.257Z",
    "size": 152,
    "path": "../public/_nuxt/_XEnqnyk.js"
  },
  "/_nuxt/builds/latest.json": {
    "type": "application/json",
    "etag": "\"47-kHDvkRRl7FuvoZujZHec5xja8Rk\"",
    "mtime": "2025-11-28T09:11:07.595Z",
    "size": 71,
    "path": "../public/_nuxt/builds/latest.json"
  },
  "/_nuxt/builds/meta/07317fb3-3c37-4668-8e34-c14906a69239.json": {
    "type": "application/json",
    "etag": "\"bb-DcBUsCxIsHVUZJ0+J6h68r0lHps\"",
    "mtime": "2025-11-28T09:11:07.599Z",
    "size": 187,
    "path": "../public/_nuxt/builds/meta/07317fb3-3c37-4668-8e34-c14906a69239.json"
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

const _RayDc2 = defineEventHandler(async (e) => {
  const fixPath = createSitePathResolver(e, { absolute: false, withBase: true });
  const { sitemapName: fallbackSitemapName, cacheMaxAgeSeconds, version, xslColumns, xslTips } = useSitemapRuntimeConfig();
  setHeader(e, "Content-Type", "application/xslt+xml");
  if (cacheMaxAgeSeconds)
    setHeader(e, "Cache-Control", `public, max-age=${cacheMaxAgeSeconds}, must-revalidate`);
  else
    setHeader(e, "Cache-Control", `no-cache, no-store`);
  const { name: siteName, url: siteUrl } = useSiteConfig(e);
  const referrer = getHeader(e, "Referer") || "/";
  const referrerPath = parseURL(referrer).pathname;
  const isNotIndexButHasIndex = referrerPath !== "/sitemap.xml" && referrerPath !== "/sitemap_index.xml" && referrerPath.endsWith(".xml");
  const sitemapName = parseURL(referrer).pathname.split("/").pop()?.split("-sitemap")[0] || fallbackSitemapName;
  const title = `${siteName}${sitemapName !== "sitemap.xml" ? ` - ${sitemapName === "sitemap_index.xml" ? "index" : sitemapName}` : ""}`.replace(/&/g, "&amp;");
  const canonicalQuery = getQuery$2(referrer).canonical;
  const isShowingCanonical = typeof canonicalQuery !== "undefined" && canonicalQuery !== "false";
  const conditionalTips = [
    'You are looking at a <a href="https://developer.mozilla.org/en-US/docs/Web/XSLT/Transforming_XML_with_XSLT/An_Overview" style="color: #398465" target="_blank">XML stylesheet</a>. Read the <a href="https://nuxtseo.com/sitemap/guides/customising-ui" style="color: #398465" target="_blank">docs</a> to learn how to customize it. View the page source to see the raw XML.',
    `URLs missing? Check Nuxt Devtools Sitemap tab (or the <a href="${xmlEscape(withQuery("/__sitemap__/debug.json", { sitemap: sitemapName }))}" style="color: #398465" target="_blank">debug endpoint</a>).`
  ];
  const fetchErrors = [];
  const xslQuery = getQuery(e);
  if (xslQuery.error_messages) {
    const errorMessages = xslQuery.error_messages;
    const errorUrls = xslQuery.error_urls;
    if (errorMessages) {
      const messages = Array.isArray(errorMessages) ? errorMessages : [errorMessages];
      const urls = Array.isArray(errorUrls) ? errorUrls : errorUrls ? [errorUrls] : [];
      messages.forEach((msg, i) => {
        const errorParts = [xmlEscape(msg)];
        if (urls[i]) {
          errorParts.push(xmlEscape(urls[i]));
        }
        fetchErrors.push(`<strong style="color: #dc2626;">Error ${i + 1}:</strong> ${errorParts.join(" - ")}`);
      });
    }
  }
  if (!isShowingCanonical) {
    const canonicalPreviewUrl = withQuery(referrer, { canonical: "" });
    conditionalTips.push(`Your canonical site URL is <strong>${xmlEscape(siteUrl)}</strong>.`);
    conditionalTips.push(`You can preview your canonical sitemap by visiting <a href="${xmlEscape(canonicalPreviewUrl)}" style="color: #398465; white-space: nowrap;">${xmlEscape(fixPath(canonicalPreviewUrl))}?canonical</a>`);
  } else {
    conditionalTips.push(`You are viewing the canonical sitemap. You can switch to using the request origin: <a href="${xmlEscape(fixPath(referrer))}" style="color: #398465; white-space: nowrap ">${xmlEscape(fixPath(referrer))}</a>`);
  }
  const hasRuntimeErrors = fetchErrors.length > 0;
  const showSidebar = hasRuntimeErrors;
  const runtimeErrors = hasRuntimeErrors ? fetchErrors.map((t) => `<li><p>${t}</p></li>`).join("\n") : "";
  let columns = [...xslColumns];
  if (!columns.length) {
    columns = [
      { label: "URL", width: "50%" },
      { label: "Images", width: "25%", select: "count(image:image)" },
      { label: "Last Updated", width: "25%", select: "concat(substring(sitemap:lastmod,0,11),concat(' ', substring(sitemap:lastmod,12,5)),concat(' ', substring(sitemap:lastmod,20,6)))" }
    ];
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
                xmlns:html="http://www.w3.org/TR/REC-html40"
                xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
                xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
                xmlns:xhtml="http://www.w3.org/1999/xhtml"
                xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"
                xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html xmlns="http://www.w3.org/1999/xhtml">
      <head>
        <title>XML Sitemap</title>
        <meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
        <style type="text/css">
          body {
            font-family: Inter, Helvetica, Arial, sans-serif;
            font-size: 14px;
            color: #333;
          }

          table {
            border: none;
            border-collapse: collapse;
          }

          .bg-yellow-200 {
            background-color: #fef9c3;
          }

          .p-5 {
            padding: 1.25rem;
          }

          .rounded {
            border-radius: 4px;
            }

          .shadow {
            box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
          }

          #sitemap tr:nth-child(odd) td {
            background-color: #f8f8f8 !important;
          }

          #sitemap tbody tr:hover td {
            background-color: #fff;
          }

          #sitemap tbody tr:hover td, #sitemap tbody tr:hover td a {
            color: #000;
          }

          .expl a {
            color: #398465;
            font-weight: 600;
          }

          .expl a:visited {
            color: #398465;
          }

          a {
            color: #000;
            text-decoration: none;
          }

          a:visited {
            color: #777;
          }

          a:hover {
            text-decoration: underline;
          }

          td {
            font-size: 12px;
          }

          .text-2xl {
            font-size: 2rem;
            font-weight: 600;
            line-height: 1.25;
          }

          th {
            text-align: left;
            padding-right: 30px;
            font-size: 12px;
          }

          thead th {
            border-bottom: 1px solid #000;
          }
          .fixed { position: fixed; }
          .right-2 { right: 2rem; }
          .top-2 { top: 2rem; }
          .w-30 { width: 30rem; }
          p { margin: 0; }
          li { padding-bottom: 0.5rem; line-height: 1.5; }
          h1 { margin: 0; }
          .mb-5 { margin-bottom: 1.25rem; }
          .mb-3 { margin-bottom: 0.75rem; }
        </style>
      </head>
      <body>
        <div style="grid-template-columns: 1fr 1fr; display: grid; margin: 3rem;">
            <div>
             <div id="content">
          <h1 class="text-2xl mb-3">XML Sitemap</h1>
          <h2>${xmlEscape(title)}</h2>
          ${isNotIndexButHasIndex ? `<p style="font-size: 12px; margin-bottom: 1rem;"><a href="${xmlEscape(fixPath("/sitemap_index.xml"))}">${xmlEscape(fixPath("/sitemap_index.xml"))}</a></p>` : ""}
          <xsl:if test="count(sitemap:sitemapindex/sitemap:sitemap) &gt; 0">
            <p class="expl" style="margin-bottom: 1rem;">
              This XML Sitemap Index file contains
              <xsl:value-of select="count(sitemap:sitemapindex/sitemap:sitemap)"/> sitemaps.
            </p>
            <table id="sitemap" cellpadding="3">
              <thead>
                <tr>
                  <th width="75%">Sitemap</th>
                  <th width="25%">Last Modified</th>
                </tr>
              </thead>
              <tbody>
                <xsl:for-each select="sitemap:sitemapindex/sitemap:sitemap">
                  <xsl:variable name="sitemapURL">
                    <xsl:value-of select="sitemap:loc"/>
                  </xsl:variable>
                  <tr>
                    <td>
                      <a href="{$sitemapURL}">
                        <xsl:value-of select="sitemap:loc"/>
                      </a>
                    </td>
                    <td>
                      <xsl:value-of
                        select="concat(substring(sitemap:lastmod,0,11),concat(' ', substring(sitemap:lastmod,12,5)),concat(' ', substring(sitemap:lastmod,20,6)))"/>
                    </td>
                  </tr>
                </xsl:for-each>
              </tbody>
            </table>
          </xsl:if>
          <xsl:if test="count(sitemap:sitemapindex/sitemap:sitemap) &lt; 1">
            <p class="expl" style="margin-bottom: 1rem;">
              This XML Sitemap contains
              <xsl:value-of select="count(sitemap:urlset/sitemap:url)"/> URLs.
            </p>
            <table id="sitemap" cellpadding="3">
              <thead>
                <tr>
                  ${columns.map((c) => `<th width="${c.width}">${c.label}</th>`).join("\n")}
                </tr>
              </thead>
              <tbody>
                <xsl:variable name="lower" select="'abcdefghijklmnopqrstuvwxyz'"/>
                <xsl:variable name="upper" select="'ABCDEFGHIJKLMNOPQRSTUVWXYZ'"/>
                <xsl:for-each select="sitemap:urlset/sitemap:url">
                  <tr>
                    <td>
                      <xsl:variable name="itemURL">
                        <xsl:value-of select="sitemap:loc"/>
                      </xsl:variable>
                      <a href="{$itemURL}">
                        <xsl:value-of select="sitemap:loc"/>
                      </a>
                    </td>
                    ${columns.filter((c) => c.label !== "URL").map((c) => `<td>
<xsl:value-of select="${c.select}"/>
</td>`).join("\n")}
                  </tr>
                </xsl:for-each>
              </tbody>
            </table>
          </xsl:if>
        </div>
        </div>
                    ${showSidebar ? `<div class="w-30 top-2 shadow rounded p-5 right-2" style="margin: 0 auto;">
                      ${""}
                      ${hasRuntimeErrors ? `<div${""}><p><strong style="color: #dc2626;">Runtime Errors</strong></p><ul style="margin: 1rem 0; padding: 0;">${runtimeErrors}</ul></div>` : ""}
                      ${""}
                    </div>` : ""}
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
`;
});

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
const _lazy_WtRaky = () => import('../renderer.mjs').then(function (n) { return n.r; });
const _lazy_NI9fvj = () => import('../sitemap_index.xml.mjs');
const _lazy_v8tUoP = () => import('../__sitemap__/_sitemap_.xml.mjs');

const handlers = [
  { route: '', handler: _f4b49z, lazy: false, middleware: true, method: undefined },
  { route: '/api/app', handler: _lazy_DK6SKF, lazy: true, middleware: false, method: undefined },
  { route: '/api/login', handler: _lazy_3V7y3o, lazy: true, middleware: false, method: undefined },
  { route: '/api/triggerUpdate', handler: _lazy_XJlt51, lazy: true, middleware: false, method: "post" },
  { route: '/__nuxt_error', handler: _lazy_WtRaky, lazy: true, middleware: false, method: undefined },
  { route: '/api/_nuxt_icon/:collection', handler: _qR4s7o, lazy: false, middleware: false, method: undefined },
  { route: '', handler: _tZFfTb, lazy: false, middleware: true, method: undefined },
  { route: '/sitemap_index.xml', handler: _lazy_NI9fvj, lazy: true, middleware: false, method: undefined },
  { route: '/__sitemap__/**:sitemap', handler: _lazy_v8tUoP, lazy: true, middleware: false, method: undefined },
  { route: '/__sitemap__/style.xsl', handler: _RayDc2, lazy: false, middleware: false, method: undefined },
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
      if (socket.server instanceof ft$1.Server) {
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

export { useNitroApp as A, getRequestHeader$1 as B, sanitizeStatusCode$1 as C, setCookie as D, getCookie as E, deleteCookie as F, createHooks as G, createError$2 as H, getRequestHeaders$1 as I, toRouteMatcher as J, createRouter$1 as K, useRuntimeConfig as L, eventHandler$1 as M, setResponseHeader$1 as N, send$1 as O, getResponseStatus as P, setResponseStatus as Q, setResponseHeaders as R, joinRelativeURL as S, getQuery$1 as T, getRouteRules as U, getResponseStatusText as V, nodeServer as W, defineEventHandler as a, withoutTrailingSlash as b, createError as c, defineEventHandler$1 as d, getSitemapConfig as e, createSitemap as f, getRouterParam as g, getHeader$1 as h, parseCookies as i, defineCachedFunction as j, escapeValueForXml as k, withQuery as l, getHeader as m, globalSitemapSources as n, resolveSitemapEntries as o, parseChunkInfo as p, defu as q, resolveSitemapSources as r, joinURL as s, normaliseDate as t, useSitemapRuntimeConfig as u, childSitemapSources as v, withoutLeadingSlash as w, sortInPlace as x, useNitroUrlResolvers as y, setHeader as z };
//# sourceMappingURL=index.mjs.map
