import process from 'node:process';globalThis._importMeta_=globalThis._importMeta_||{url:"file:///_entry.js",env:process.env};import vt$1, { Server as Server$1 } from 'node:http';
import Bs, { Server } from 'node:https';
import { promises, existsSync } from 'node:fs';
import { dirname as dirname$1, resolve as resolve$1, join } from 'node:path';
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
  const _value = value.trim();
  if (
    // eslint-disable-next-line unicorn/prefer-at
    value[0] === '"' && value.endsWith('"') && !value.includes("\\")
  ) {
    return _value.slice(1, -1);
  }
  if (_value.length <= 9) {
    const _lval = _value.toLowerCase();
    if (_lval === "true") {
      return true;
    }
    if (_lval === "false") {
      return false;
    }
    if (_lval === "undefined") {
      return void 0;
    }
    if (_lval === "null") {
      return null;
    }
    if (_lval === "nan") {
      return Number.NaN;
    }
    if (_lval === "infinity") {
      return Number.POSITIVE_INFINITY;
    }
    if (_lval === "-infinity") {
      return Number.NEGATIVE_INFINITY;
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
const PLUS_RE = /\+/g;
const ENC_CARET_RE = /%5e/gi;
const ENC_BACKTICK_RE = /%60/gi;
const ENC_PIPE_RE = /%7c/gi;
const ENC_SPACE_RE = /%20/gi;
const ENC_SLASH_RE = /%2f/gi;
function encode(text) {
  return encodeURI("" + text).replace(ENC_PIPE_RE, "|");
}
function encodeQueryValue(input) {
  return encode(typeof input === "string" ? input : JSON.stringify(input)).replace(PLUS_RE, "%2B").replace(ENC_SPACE_RE, "+").replace(HASH_RE, "%23").replace(AMPERSAND_RE, "%26").replace(ENC_BACKTICK_RE, "`").replace(ENC_CARET_RE, "^").replace(SLASH_RE, "%2F");
}
function encodeQueryKey(text) {
  return encodeQueryValue(text).replace(EQUAL_RE, "%3D");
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
    return parsePath(input);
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
  event.node.res.setHeader("content-type", MIMES.json);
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
function getRequestURL(event, opts = {}) {
  const host = getRequestHost(event, opts);
  const protocol = getRequestProtocol(event, opts);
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

const MIMES = {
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

const defer = typeof setImmediate === "undefined" ? (fn) => fn() : setImmediate;
function send(event, data, type) {
  if (type) {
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
function defaultContentType(event, type) {
  if (type && event.node.res.statusCode !== 304 && !event.node.res.getHeader("content-type")) {
    event.node.res.setHeader("content-type", type);
  }
}
function sendRedirect(event, location, code = 302) {
  event.node.res.statusCode = sanitizeStatusCode$1(
    code,
    event.node.res.statusCode
  );
  event.node.res.setHeader("location", location);
  const encodedLoc = location.replace(/"/g, "%22");
  const html = `<!DOCTYPE html><html><head><meta http-equiv="refresh" content="0; url=${encodedLoc}"></head></html>`;
  return send(event, html, MIMES.html);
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
function setResponseHeader(event, name, value) {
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
  const reqHeaders = getRequestHeaders(event);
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
  return input ? Array.isArray(input) ? input : [input] : void 0;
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
  const handler = eventHandler((event) => {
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
  return eventHandler(async (event) => {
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
      return send(event, val);
    }
    if (val.arrayBuffer && typeof val.arrayBuffer === "function") {
      return val.arrayBuffer().then((arrayBuffer) => {
        return send(event, Buffer.from(arrayBuffer), val.type);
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
    return send(event, val, MIMES.html);
  }
  if (valType === "object" || valType === "boolean" || valType === "number") {
    return send(event, JSON.stringify(val, void 0, jsonSpace), MIMES.json);
  }
  if (valType === "bigint") {
    return send(event, val.toString(), MIMES.json);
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
  router.handler = eventHandler((event) => {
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
  const httpAgent = new vt$1.Agent(agentOptions);
  const httpsAgent = new Bs.Agent(agentOptions);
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
const AbortController = globalThis.AbortController || i;
createFetch$1({ fetch: fetch$1, Headers: Headers$1, AbortController });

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
    "buildId": "fd60578f-ecee-40c4-a52b-68f622f7aba1",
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
function isPrimitive(value) {
  const type = typeof value;
  return value === null || type !== "object" && type !== "function";
}
function isPureObject(value) {
  const proto = Object.getPrototypeOf(value);
  return !proto || proto.isPrototypeOf(Object);
}
function stringify(value) {
  if (isPrimitive(value)) {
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
      const entryPath = resolve$1(dir, entry.name);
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
      const entryPath = resolve$1(dir, entry.name);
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
  opts.base = resolve$1(opts.base);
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
  return defineEventHandler(async (event) => {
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
  const value = getRequestHeader(event, name);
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
  return eventHandler((event) => {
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
      return sendRedirect(event, target, routeRules.redirect.statusCode);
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

const plugins = [
  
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
    setResponseHeader(event, "Content-Type", "application/json");
    return send(event, JSON.stringify(errorObject));
  }
  const reqHeaders = getRequestHeaders(event);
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
    setResponseHeader(event, "Content-Type", "text/html;charset=UTF-8");
    return send(event, template(errorObject));
  }
  const html = await res.text();
  if (event.handled) {
    return;
  }
  for (const [header, value] of res.headers.entries()) {
    setResponseHeader(event, header, value);
  }
  setResponseStatus(event, res.status && res.status !== 200 ? res.status : void 0, res.statusText);
  return send(event, html);
});

const assets = {
  "/favicon.ico": {
    "type": "image/vnd.microsoft.icon",
    "etag": "\"10be-n8egyE9tcb7sKGr/pYCaQ4uWqxI\"",
    "mtime": "2024-10-18T21:23:03.000Z",
    "size": 4286,
    "path": "../public/favicon.ico"
  },
  "/robots.txt": {
    "type": "text/plain; charset=utf-8",
    "etag": "\"1-rcg7GeeTSRscbqD9i0bNnzLlkvw\"",
    "mtime": "2024-10-18T21:23:03.000Z",
    "size": 1,
    "path": "../public/robots.txt"
  },
  "/_nuxt/0y6F-msk.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"11a8-JpVr1I+34erxmII9A1zj0P266jk\"",
    "mtime": "2025-07-27T14:44:54.265Z",
    "size": 4520,
    "path": "../public/_nuxt/0y6F-msk.js"
  },
  "/_nuxt/0_1ZaKT6.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"ab28-gBGkYLitPKFioUu5u6TfV8V/y+g\"",
    "mtime": "2025-07-27T14:44:54.254Z",
    "size": 43816,
    "path": "../public/_nuxt/0_1ZaKT6.js"
  },
  "/_nuxt/1ZDGdezX.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"70b-/oGVOJYv9q/Wkb4xwOVIRsZNHko\"",
    "mtime": "2025-07-27T14:44:54.303Z",
    "size": 1803,
    "path": "../public/_nuxt/1ZDGdezX.js"
  },
  "/_nuxt/2J2JAjdM.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"83-yEE5wQauwdI6BReOjUV8V5FlE2Q\"",
    "mtime": "2025-07-27T14:44:54.256Z",
    "size": 131,
    "path": "../public/_nuxt/2J2JAjdM.js"
  },
  "/_nuxt/4BBVO1fw.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.271Z",
    "size": 158,
    "path": "../public/_nuxt/4BBVO1fw.js"
  },
  "/_nuxt/4KEHNijL.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"14f5-sSMY1S6ymP0U1+4TgLAQ/pvZ148\"",
    "mtime": "2025-07-27T14:44:54.317Z",
    "size": 5365,
    "path": "../public/_nuxt/4KEHNijL.js"
  },
  "/_nuxt/4LSJrW9M.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"7a-9s1wtQsViQqVWQDxZ9qEpvoo054\"",
    "mtime": "2025-07-27T14:44:54.331Z",
    "size": 122,
    "path": "../public/_nuxt/4LSJrW9M.js"
  },
  "/_nuxt/6ZJIg_kf.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"618-hJGAVEQvenOjOfKs8K4gNz6k0/U\"",
    "mtime": "2025-07-27T14:44:54.289Z",
    "size": 1560,
    "path": "../public/_nuxt/6ZJIg_kf.js"
  },
  "/_nuxt/7DnfPs3B.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1b01-LWKy+psJ1o78HwsEcWRsE3Sv5AY\"",
    "mtime": "2025-07-27T14:44:54.308Z",
    "size": 6913,
    "path": "../public/_nuxt/7DnfPs3B.js"
  },
  "/_nuxt/8OrAqddw.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"526-AYvjQhO18sP7zl4uk5aI4VdKY1M\"",
    "mtime": "2025-07-27T14:44:54.310Z",
    "size": 1318,
    "path": "../public/_nuxt/8OrAqddw.js"
  },
  "/_nuxt/95dE4VBr.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"14f5-fcmS38uHoADXqzbNZD1/hyhvX4Y\"",
    "mtime": "2025-07-27T14:44:54.301Z",
    "size": 5365,
    "path": "../public/_nuxt/95dE4VBr.js"
  },
  "/_nuxt/addPort.CAWLPRnQ.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"32-na6J5Y1P2GFJTmmkU8wZj1P7BY8\"",
    "mtime": "2025-07-27T14:44:54.221Z",
    "size": 50,
    "path": "../public/_nuxt/addPort.CAWLPRnQ.css"
  },
  "/_nuxt/addRemarkDialog.B62z7DUZ.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"74-O0OGnQFdLkjAnEFc//ia6my51jI\"",
    "mtime": "2025-07-27T14:44:54.205Z",
    "size": 116,
    "path": "../public/_nuxt/addRemarkDialog.B62z7DUZ.css"
  },
  "/_nuxt/advantage-bg.BFCx5uDM.png": {
    "type": "image/png",
    "etag": "\"1a003-hin/pyFn0RuhkYS9oTQAzywZ4XI\"",
    "mtime": "2025-07-27T14:44:54.197Z",
    "size": 106499,
    "path": "../public/_nuxt/advantage-bg.BFCx5uDM.png"
  },
  "/_nuxt/agent-banner.BY0gm_3k.png": {
    "type": "image/png",
    "etag": "\"1e273-H1gN1/y2lgYhKzF/D6Wl2pnEx0g\"",
    "mtime": "2025-07-27T14:44:54.197Z",
    "size": 123507,
    "path": "../public/_nuxt/agent-banner.BY0gm_3k.png"
  },
  "/_nuxt/AlimamaFangYuanTiVF-Thin.DdtKdonJ.woff2": {
    "type": "font/woff2",
    "etag": "\"24c450-7glKhmYLSEnlU2KoElsg5zYkG7M\"",
    "mtime": "2025-07-27T14:44:54.200Z",
    "size": 2409552,
    "path": "../public/_nuxt/AlimamaFangYuanTiVF-Thin.DdtKdonJ.woff2"
  },
  "/_nuxt/AppBanner.2ApSzGrb.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"49-UB4uDlLvBADthDXkLHK+duTeUTA\"",
    "mtime": "2025-07-27T14:44:54.206Z",
    "size": 73,
    "path": "../public/_nuxt/AppBanner.2ApSzGrb.css"
  },
  "/_nuxt/auth-dialog.CJPfzBKs.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"f9-+Ovh0G+h984H2jYzF5Q7V5/VJ3c\"",
    "mtime": "2025-07-27T14:44:54.215Z",
    "size": 249,
    "path": "../public/_nuxt/auth-dialog.CJPfzBKs.css"
  },
  "/_nuxt/auth.CJ_lvQ6B.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"3f1-JeBXlOeygP9GvRYoZQW0ZnRWTKQ\"",
    "mtime": "2025-07-27T14:44:54.228Z",
    "size": 1009,
    "path": "../public/_nuxt/auth.CJ_lvQ6B.css"
  },
  "/_nuxt/Aw2w9Kk6.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"ab4-5R+NzAIhoJFBk073rfuv8/XZui0\"",
    "mtime": "2025-07-27T14:44:54.310Z",
    "size": 2740,
    "path": "../public/_nuxt/Aw2w9Kk6.js"
  },
  "/_nuxt/B-imNlMK.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1615-dqmuCYy/CdPOShO7QHpifnhIZow\"",
    "mtime": "2025-07-27T14:44:54.308Z",
    "size": 5653,
    "path": "../public/_nuxt/B-imNlMK.js"
  },
  "/_nuxt/B1L414FW.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4b3-IyLmf66+gRrJrye5Oiel0E9+J70\"",
    "mtime": "2025-07-27T14:44:54.269Z",
    "size": 1203,
    "path": "../public/_nuxt/B1L414FW.js"
  },
  "/_nuxt/B1yhMz1y.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"231-hwAPe2hRIkS17ioVSRYIDxKDHN0\"",
    "mtime": "2025-07-27T14:44:54.254Z",
    "size": 561,
    "path": "../public/_nuxt/B1yhMz1y.js"
  },
  "/_nuxt/B2bO0I7N.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-F8QNglOpxMwRcGLQ6CfzFH9DAo8\"",
    "mtime": "2025-07-27T14:44:54.317Z",
    "size": 153,
    "path": "../public/_nuxt/B2bO0I7N.js"
  },
  "/_nuxt/B3NdVnZm.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"13df-BKPGWi0kO496CwhIGFOJDFYxr6s\"",
    "mtime": "2025-07-27T14:44:54.285Z",
    "size": 5087,
    "path": "../public/_nuxt/B3NdVnZm.js"
  },
  "/_nuxt/B4azBbLR.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1c86-K38MR11GC/kUipS82pq6IKkwwbQ\"",
    "mtime": "2025-07-27T14:44:54.248Z",
    "size": 7302,
    "path": "../public/_nuxt/B4azBbLR.js"
  },
  "/_nuxt/B6CEBRUZ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"189-vdF6CsOMGsAJn5iJkHDVmF0y+Tk\"",
    "mtime": "2025-07-27T14:44:54.278Z",
    "size": 393,
    "path": "../public/_nuxt/B6CEBRUZ.js"
  },
  "/_nuxt/B8Mv0dzm.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4329-7SBNK8DymGaCXYEzJxmDfRlsylw\"",
    "mtime": "2025-07-27T14:44:54.269Z",
    "size": 17193,
    "path": "../public/_nuxt/B8Mv0dzm.js"
  },
  "/_nuxt/B9m3WpKq.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1a0-+RKOVvvwgBZ1yWYVoHyiPb9yd54\"",
    "mtime": "2025-07-27T14:44:54.331Z",
    "size": 416,
    "path": "../public/_nuxt/B9m3WpKq.js"
  },
  "/_nuxt/B9sx_CR4.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4b-+DT2T4TY5xbkhtqY3vfvp4EqASU\"",
    "mtime": "2025-07-27T14:44:54.256Z",
    "size": 75,
    "path": "../public/_nuxt/B9sx_CR4.js"
  },
  "/_nuxt/BaIB6X8a.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"7a-SxrgAt6o1pekpJroc9dyBSqci4Q\"",
    "mtime": "2025-07-27T14:44:54.329Z",
    "size": 122,
    "path": "../public/_nuxt/BaIB6X8a.js"
  },
  "/_nuxt/banner.BRn2xd1C.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"49-4dKBh4k5MCS0fgsd27qX02IU9vk\"",
    "mtime": "2025-07-27T14:44:54.242Z",
    "size": 73,
    "path": "../public/_nuxt/banner.BRn2xd1C.css"
  },
  "/_nuxt/banner.Cbi4PHra.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1b9-isizd3F708xtqOwHh3s4wtjvkeg\"",
    "mtime": "2025-07-27T14:44:54.229Z",
    "size": 441,
    "path": "../public/_nuxt/banner.Cbi4PHra.css"
  },
  "/_nuxt/banner.DgAA7rff.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"49-jJNaiklVxkEwDqt6CRm3YTv5u50\"",
    "mtime": "2025-07-27T14:44:54.234Z",
    "size": 73,
    "path": "../public/_nuxt/banner.DgAA7rff.css"
  },
  "/_nuxt/banner.DKH-V34e.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"49-eiU1p8erYz2VKlQuBhXC551eqLM\"",
    "mtime": "2025-07-27T14:44:54.235Z",
    "size": 73,
    "path": "../public/_nuxt/banner.DKH-V34e.css"
  },
  "/_nuxt/banner.RLhsswdP.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"49-1+fceeaC2iB1pL/v5coRAOFwHGE\"",
    "mtime": "2025-07-27T14:44:54.237Z",
    "size": 73,
    "path": "../public/_nuxt/banner.RLhsswdP.css"
  },
  "/_nuxt/banner.xM3gLpTC.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"49-xjwzNW2Dx5RsmaHxnKRP+Mw41ss\"",
    "mtime": "2025-07-27T14:44:54.234Z",
    "size": 73,
    "path": "../public/_nuxt/banner.xM3gLpTC.css"
  },
  "/_nuxt/BaSUhr22.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1bb7-KzsF9slhNhY+lu0mu6oz84gfWWE\"",
    "mtime": "2025-07-27T14:44:54.313Z",
    "size": 7095,
    "path": "../public/_nuxt/BaSUhr22.js"
  },
  "/_nuxt/BbbMPYrq.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"540-8yUb1ttxJNcsEWibnfrxfvc21io\"",
    "mtime": "2025-07-27T14:44:54.248Z",
    "size": 1344,
    "path": "../public/_nuxt/BbbMPYrq.js"
  },
  "/_nuxt/BBVAFmT6.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"18d-AfEZsgdcE+3ujuglAPHdhAvO/Y0\"",
    "mtime": "2025-07-27T14:44:54.335Z",
    "size": 397,
    "path": "../public/_nuxt/BBVAFmT6.js"
  },
  "/_nuxt/BCjVc-Ee.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"11f33-cloOqmkytjbisf/BnQFTQs641JU\"",
    "mtime": "2025-07-27T14:44:54.265Z",
    "size": 73523,
    "path": "../public/_nuxt/BCjVc-Ee.js"
  },
  "/_nuxt/Bdbolz1D.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"292-JrTLy/T6kM18wkZefKuxoz60AYM\"",
    "mtime": "2025-07-27T14:44:54.316Z",
    "size": 658,
    "path": "../public/_nuxt/Bdbolz1D.js"
  },
  "/_nuxt/BDfeT9f6.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"7b55e-+1xTDjEMe6lwVPL6IqcMGCO6KI4\"",
    "mtime": "2025-07-27T14:44:54.246Z",
    "size": 505182,
    "path": "../public/_nuxt/BDfeT9f6.js"
  },
  "/_nuxt/BDo9f3Sl.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.329Z",
    "size": 158,
    "path": "../public/_nuxt/BDo9f3Sl.js"
  },
  "/_nuxt/BePmABOq.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4c7-TZZ/R3hLWfmIxeI4zQjK/C/DWYg\"",
    "mtime": "2025-07-27T14:44:54.325Z",
    "size": 1223,
    "path": "../public/_nuxt/BePmABOq.js"
  },
  "/_nuxt/BfdJiF0L.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5ec-/Nd4e20ut088m8dFvTX4X+vqytE\"",
    "mtime": "2025-07-27T14:44:54.250Z",
    "size": 1516,
    "path": "../public/_nuxt/BfdJiF0L.js"
  },
  "/_nuxt/BglEIrrI.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3b1-Hugp6vaRkBorWHXoXeajn4/DJAc\"",
    "mtime": "2025-07-27T14:44:54.264Z",
    "size": 945,
    "path": "../public/_nuxt/BglEIrrI.js"
  },
  "/_nuxt/BGr_ll7O.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"29d7-cJLDUy1bRApFo9sZ9xIrwAfGng0\"",
    "mtime": "2025-07-27T14:44:54.271Z",
    "size": 10711,
    "path": "../public/_nuxt/BGr_ll7O.js"
  },
  "/_nuxt/BgurrHO2.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.333Z",
    "size": 158,
    "path": "../public/_nuxt/BgurrHO2.js"
  },
  "/_nuxt/BgYoUQFZ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"68b-6WoMcpfJSa/gkGd5QUGSB+IlUtE\"",
    "mtime": "2025-07-27T14:44:54.298Z",
    "size": 1675,
    "path": "../public/_nuxt/BgYoUQFZ.js"
  },
  "/_nuxt/BH5X3mOg.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"38f1-kTu21ntH7A8fWJDohBfZ3ghc1wY\"",
    "mtime": "2025-07-27T14:44:54.256Z",
    "size": 14577,
    "path": "../public/_nuxt/BH5X3mOg.js"
  },
  "/_nuxt/BHa8I-gD.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.320Z",
    "size": 158,
    "path": "../public/_nuxt/BHa8I-gD.js"
  },
  "/_nuxt/BhFLFoVn.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"183-Vaa9OSL1v1CDXeUjwt90pUfj72U\"",
    "mtime": "2025-07-27T14:44:54.249Z",
    "size": 387,
    "path": "../public/_nuxt/BhFLFoVn.js"
  },
  "/_nuxt/BhGQE1pL.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-F8QNglOpxMwRcGLQ6CfzFH9DAo8\"",
    "mtime": "2025-07-27T14:44:54.307Z",
    "size": 153,
    "path": "../public/_nuxt/BhGQE1pL.js"
  },
  "/_nuxt/BhwkKtSs.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"135-QpTgXx32iEsu8o4heaDQlKvXd5Y\"",
    "mtime": "2025-07-27T14:44:54.261Z",
    "size": 309,
    "path": "../public/_nuxt/BhwkKtSs.js"
  },
  "/_nuxt/BJfVLwBV.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"47a-vyESb6h2yE/pt3Su1wz7GQTZPSc\"",
    "mtime": "2025-07-27T14:44:54.282Z",
    "size": 1146,
    "path": "../public/_nuxt/BJfVLwBV.js"
  },
  "/_nuxt/BjPImEXZ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9825-p9qpLylnapNWU1xjR25BBCT0WVM\"",
    "mtime": "2025-07-27T14:44:54.254Z",
    "size": 38949,
    "path": "../public/_nuxt/BjPImEXZ.js"
  },
  "/_nuxt/Bk6-sBBX.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1ac-JQcm+UjqofuVZY6HP5M0XxZ0KZQ\"",
    "mtime": "2025-07-27T14:44:54.311Z",
    "size": 428,
    "path": "../public/_nuxt/Bk6-sBBX.js"
  },
  "/_nuxt/BKcV80TD.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3c9-/2hVci61Ocdtut9T11SgT53MR9o\"",
    "mtime": "2025-07-27T14:44:54.285Z",
    "size": 969,
    "path": "../public/_nuxt/BKcV80TD.js"
  },
  "/_nuxt/BKKwAETS.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.294Z",
    "size": 158,
    "path": "../public/_nuxt/BKKwAETS.js"
  },
  "/_nuxt/Bl5HAhWz.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"13c9-0MkQAHRZwQDrnRiFXqHZ87WB8bs\"",
    "mtime": "2025-07-27T14:44:54.314Z",
    "size": 5065,
    "path": "../public/_nuxt/Bl5HAhWz.js"
  },
  "/_nuxt/BLGj_uM8.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"109b-LS9GJVY7y/UMwWkWIHSerCEeI4A\"",
    "mtime": "2025-07-27T14:44:54.327Z",
    "size": 4251,
    "path": "../public/_nuxt/BLGj_uM8.js"
  },
  "/_nuxt/Bm6V2_7W.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"138b-SydGnihc6a2Su4/c0nULG7iBBTY\"",
    "mtime": "2025-07-27T14:44:54.313Z",
    "size": 5003,
    "path": "../public/_nuxt/Bm6V2_7W.js"
  },
  "/_nuxt/BMKWf0VG.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1226-b8CtcaGcrV3nfVXPxIHb2f8DUHU\"",
    "mtime": "2025-07-27T14:44:54.312Z",
    "size": 4646,
    "path": "../public/_nuxt/BMKWf0VG.js"
  },
  "/_nuxt/BmTRtN0q.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"18b-BZoG63gypQw2+Ij41MaXjXiq+Xo\"",
    "mtime": "2025-07-27T14:44:54.305Z",
    "size": 395,
    "path": "../public/_nuxt/BmTRtN0q.js"
  },
  "/_nuxt/BM_IN1zC.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d4-Sl/feeV49QyNafTufCZk4Cgqb+k\"",
    "mtime": "2025-07-27T14:44:54.317Z",
    "size": 212,
    "path": "../public/_nuxt/BM_IN1zC.js"
  },
  "/_nuxt/Bnf75eqf.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1c1-g0VjzhUIuekpBLZvhKoil3KKoK0\"",
    "mtime": "2025-07-27T14:44:54.243Z",
    "size": 449,
    "path": "../public/_nuxt/Bnf75eqf.js"
  },
  "/_nuxt/BNOgJXxw.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"98-GSpFrsV1rOLUQq3iPqA+qeyn300\"",
    "mtime": "2025-07-27T14:44:54.327Z",
    "size": 152,
    "path": "../public/_nuxt/BNOgJXxw.js"
  },
  "/_nuxt/BNRa9cOZ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1bd-EIPGq4llNrTDuxVO0/TMqKMb/x0\"",
    "mtime": "2025-07-27T14:44:54.268Z",
    "size": 445,
    "path": "../public/_nuxt/BNRa9cOZ.js"
  },
  "/_nuxt/BnxahllT.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"23a-fx8C6PKxPnDXjpEdNtUk54RZ5eM\"",
    "mtime": "2025-07-27T14:44:54.291Z",
    "size": 570,
    "path": "../public/_nuxt/BnxahllT.js"
  },
  "/_nuxt/Bo9LCoV5.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4d7-UrGBqzHLD/dTz6D3tVRq8reW938\"",
    "mtime": "2025-07-27T14:44:54.336Z",
    "size": 1239,
    "path": "../public/_nuxt/Bo9LCoV5.js"
  },
  "/_nuxt/BobxtoKG.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1b9-vblvN4+KSBQ51MPhtNXBwNmK1Ss\"",
    "mtime": "2025-07-27T14:44:54.314Z",
    "size": 441,
    "path": "../public/_nuxt/BobxtoKG.js"
  },
  "/_nuxt/Box6HIhy.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1384-P1aDq97kOd4L5koPQRcC8vEQcyU\"",
    "mtime": "2025-07-27T14:44:54.295Z",
    "size": 4996,
    "path": "../public/_nuxt/Box6HIhy.js"
  },
  "/_nuxt/BoZYwDNy.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1991-fFVLW+SvMn3ii3LeuIO7q29Hjn0\"",
    "mtime": "2025-07-27T14:44:54.268Z",
    "size": 6545,
    "path": "../public/_nuxt/BoZYwDNy.js"
  },
  "/_nuxt/BpZlD7lu.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.320Z",
    "size": 158,
    "path": "../public/_nuxt/BpZlD7lu.js"
  },
  "/_nuxt/Bq-qzkvW.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"90-I8iozOEXkELM3R8Va629tyW+tOs\"",
    "mtime": "2025-07-27T14:44:54.282Z",
    "size": 144,
    "path": "../public/_nuxt/Bq-qzkvW.js"
  },
  "/_nuxt/BQFSj7YO.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"6b-qMbfMnpJ1sgyUF9pWvBjVI0ZNRM\"",
    "mtime": "2025-07-27T14:44:54.305Z",
    "size": 107,
    "path": "../public/_nuxt/BQFSj7YO.js"
  },
  "/_nuxt/bqLkqQEd.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"46b38-3hwGJwbdbh9hQqfIu24LAFyvkzE\"",
    "mtime": "2025-07-27T14:44:54.337Z",
    "size": 289592,
    "path": "../public/_nuxt/bqLkqQEd.js"
  },
  "/_nuxt/BR8vBFcI.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"98-GSpFrsV1rOLUQq3iPqA+qeyn300\"",
    "mtime": "2025-07-27T14:44:54.333Z",
    "size": 152,
    "path": "../public/_nuxt/BR8vBFcI.js"
  },
  "/_nuxt/BRHY4Kv8.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"666-zHL7IfBQJnfQbyNqbQHHuPuchOs\"",
    "mtime": "2025-07-27T14:44:54.318Z",
    "size": 1638,
    "path": "../public/_nuxt/BRHY4Kv8.js"
  },
  "/_nuxt/BRwRYoRh.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3109-JeKCWlsFDufMvFe95Dsxoz0C9mo\"",
    "mtime": "2025-07-27T14:44:54.299Z",
    "size": 12553,
    "path": "../public/_nuxt/BRwRYoRh.js"
  },
  "/_nuxt/Br_jlJKJ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"504-m/bc8eLiJiB0wINtpXDp0pO6zFw\"",
    "mtime": "2025-07-27T14:44:54.305Z",
    "size": 1284,
    "path": "../public/_nuxt/Br_jlJKJ.js"
  },
  "/_nuxt/Bsp4oPIg.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"90-o2XDknjfyoCc2nujpibC6EOMfQE\"",
    "mtime": "2025-07-27T14:44:54.279Z",
    "size": 144,
    "path": "../public/_nuxt/Bsp4oPIg.js"
  },
  "/_nuxt/BspAhq6R.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1378-gW1gd1qSf6e2sjhKe9GiGMSACI0\"",
    "mtime": "2025-07-27T14:44:54.290Z",
    "size": 4984,
    "path": "../public/_nuxt/BspAhq6R.js"
  },
  "/_nuxt/BSUHbPvg.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9d3-A1CdcaFxsgn1Fgike0DGDxCYjdk\"",
    "mtime": "2025-07-27T14:44:54.298Z",
    "size": 2515,
    "path": "../public/_nuxt/BSUHbPvg.js"
  },
  "/_nuxt/BSxElvBa.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.308Z",
    "size": 158,
    "path": "../public/_nuxt/BSxElvBa.js"
  },
  "/_nuxt/bTPYhkVZ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"ca8-M126vfyG+gqjeLzAYmBTjw2MiLU\"",
    "mtime": "2025-07-27T14:44:54.283Z",
    "size": 3240,
    "path": "../public/_nuxt/bTPYhkVZ.js"
  },
  "/_nuxt/BtV6efFx.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1017-0WclEK7jqXFL/WIZQkt3/DSZVFM\"",
    "mtime": "2025-07-27T14:44:54.330Z",
    "size": 4119,
    "path": "../public/_nuxt/BtV6efFx.js"
  },
  "/_nuxt/BTVywwUE.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"595-Tv/IXzwD5ybT97RAZ7fx9SbeQNM\"",
    "mtime": "2025-07-27T14:44:54.263Z",
    "size": 1429,
    "path": "../public/_nuxt/BTVywwUE.js"
  },
  "/_nuxt/BU4ANagB.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.325Z",
    "size": 158,
    "path": "../public/_nuxt/BU4ANagB.js"
  },
  "/_nuxt/BUhmuudB.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.303Z",
    "size": 158,
    "path": "../public/_nuxt/BUhmuudB.js"
  },
  "/_nuxt/BUUlASu7.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"22e4-WDmsgigrb6Ocaby0umHBF/3Hpt0\"",
    "mtime": "2025-07-27T14:44:54.244Z",
    "size": 8932,
    "path": "../public/_nuxt/BUUlASu7.js"
  },
  "/_nuxt/BUwA7MgK.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1803-H6Kmagq4sCyNY/XRHPFaimfutJE\"",
    "mtime": "2025-07-27T14:44:54.324Z",
    "size": 6147,
    "path": "../public/_nuxt/BUwA7MgK.js"
  },
  "/_nuxt/BV2tyx5H.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"f8f-xPuZiEhTpvA0p5F33U9HE7qSVEE\"",
    "mtime": "2025-07-27T14:44:54.263Z",
    "size": 3983,
    "path": "../public/_nuxt/BV2tyx5H.js"
  },
  "/_nuxt/BVH9yy9B.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"168b-H2WKB8SCer6vJHUEjBFKawOiHq0\"",
    "mtime": "2025-07-27T14:44:54.254Z",
    "size": 5771,
    "path": "../public/_nuxt/BVH9yy9B.js"
  },
  "/_nuxt/BVjaqpnb.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"90-if9FQ4EfjdQeENHphdVey+XIAx8\"",
    "mtime": "2025-07-27T14:44:54.282Z",
    "size": 144,
    "path": "../public/_nuxt/BVjaqpnb.js"
  },
  "/_nuxt/bvQzT8mk.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.323Z",
    "size": 158,
    "path": "../public/_nuxt/bvQzT8mk.js"
  },
  "/_nuxt/BwOAgDsu.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3bf-CqGwhN0mwYQ6eRYpn08xNUCgp1s\"",
    "mtime": "2025-07-27T14:44:54.329Z",
    "size": 959,
    "path": "../public/_nuxt/BwOAgDsu.js"
  },
  "/_nuxt/BWoDfG3T.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"812-DQtem+gbhRa/fboieMrl1gzkxvY\"",
    "mtime": "2025-07-27T14:44:54.335Z",
    "size": 2066,
    "path": "../public/_nuxt/BWoDfG3T.js"
  },
  "/_nuxt/BwZ9FtCZ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"187-KceUgdx6kjF821HnigSWZ8AIQRI\"",
    "mtime": "2025-07-27T14:44:54.252Z",
    "size": 391,
    "path": "../public/_nuxt/BwZ9FtCZ.js"
  },
  "/_nuxt/BxEkOvGj.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.335Z",
    "size": 158,
    "path": "../public/_nuxt/BxEkOvGj.js"
  },
  "/_nuxt/BXu5cEr2.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5dd-+cxLsTCa2LMANtd8C4J7c2sH5EE\"",
    "mtime": "2025-07-27T14:44:54.261Z",
    "size": 1501,
    "path": "../public/_nuxt/BXu5cEr2.js"
  },
  "/_nuxt/BXWngM1A.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.293Z",
    "size": 158,
    "path": "../public/_nuxt/BXWngM1A.js"
  },
  "/_nuxt/ByOK6sc0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d2-syCfRYM2NLhtL6ZJMUBKmWolslA\"",
    "mtime": "2025-07-27T14:44:54.275Z",
    "size": 210,
    "path": "../public/_nuxt/ByOK6sc0.js"
  },
  "/_nuxt/BYp7Ol2J.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.244Z",
    "size": 158,
    "path": "../public/_nuxt/BYp7Ol2J.js"
  },
  "/_nuxt/Byy8y123.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"179-1DjIDdYXIEeFjALvO1mxf7vRsXM\"",
    "mtime": "2025-07-27T14:44:54.251Z",
    "size": 377,
    "path": "../public/_nuxt/Byy8y123.js"
  },
  "/_nuxt/BzejVuiH.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1c20-lQLSg0xufXXkRgdch+6+PyxcqE4\"",
    "mtime": "2025-07-27T14:44:54.292Z",
    "size": 7200,
    "path": "../public/_nuxt/BzejVuiH.js"
  },
  "/_nuxt/BZMrqm5k.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3b37-rdTY0adRPLGMgDH8zOL/V4mTz00\"",
    "mtime": "2025-07-27T14:44:54.284Z",
    "size": 15159,
    "path": "../public/_nuxt/BZMrqm5k.js"
  },
  "/_nuxt/B_oVwagc.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"109a-PnhAbUGLW4T+WTYiu5+oHgT+MgM\"",
    "mtime": "2025-07-27T14:44:54.333Z",
    "size": 4250,
    "path": "../public/_nuxt/B_oVwagc.js"
  },
  "/_nuxt/C-d5ROKC.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.314Z",
    "size": 158,
    "path": "../public/_nuxt/C-d5ROKC.js"
  },
  "/_nuxt/C-zQu0cC.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.327Z",
    "size": 158,
    "path": "../public/_nuxt/C-zQu0cC.js"
  },
  "/_nuxt/C0pH1Xm3.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1270-yjN2n6WjEuM51AYBOLItGmzhxOQ\"",
    "mtime": "2025-07-27T14:44:54.274Z",
    "size": 4720,
    "path": "../public/_nuxt/C0pH1Xm3.js"
  },
  "/_nuxt/C1Ny47Bj.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3af-C6xNy54pMu6N/9TDeLu96Sv16wM\"",
    "mtime": "2025-07-27T14:44:54.330Z",
    "size": 943,
    "path": "../public/_nuxt/C1Ny47Bj.js"
  },
  "/_nuxt/C1VhSNea.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d4-sb19bdDzaOsyX6WDkGKb5oKPBTk\"",
    "mtime": "2025-07-27T14:44:54.320Z",
    "size": 212,
    "path": "../public/_nuxt/C1VhSNea.js"
  },
  "/_nuxt/C2GZEVJ1.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.317Z",
    "size": 158,
    "path": "../public/_nuxt/C2GZEVJ1.js"
  },
  "/_nuxt/C3MqOGeg.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"605-YJPPZfVmU+xyMZQ2kGg3pA5Srn4\"",
    "mtime": "2025-07-27T14:44:54.303Z",
    "size": 1541,
    "path": "../public/_nuxt/C3MqOGeg.js"
  },
  "/_nuxt/C4BwyDfY.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"668-gB7XqwEhE3PEZbJ0f8olELhC/Z0\"",
    "mtime": "2025-07-27T14:44:54.268Z",
    "size": 1640,
    "path": "../public/_nuxt/C4BwyDfY.js"
  },
  "/_nuxt/C4Gx61k9.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"716-A+EzQD14m337E/3ZVcRLIxI2jkI\"",
    "mtime": "2025-07-27T14:44:54.261Z",
    "size": 1814,
    "path": "../public/_nuxt/C4Gx61k9.js"
  },
  "/_nuxt/C7s66Ffh.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"646f-2TVnCbfGoVIkrzyCyxGNsCUZWaE\"",
    "mtime": "2025-07-27T14:44:54.262Z",
    "size": 25711,
    "path": "../public/_nuxt/C7s66Ffh.js"
  },
  "/_nuxt/C8yIwV5Z.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"199-tNslZUzR/OslnGou2Rxv44s8qaU\"",
    "mtime": "2025-07-27T14:44:54.326Z",
    "size": 409,
    "path": "../public/_nuxt/C8yIwV5Z.js"
  },
  "/_nuxt/CA9u11mL.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"bba-W6KEbROCVxBZqbsPm6pmpWFC2t0\"",
    "mtime": "2025-07-27T14:44:54.292Z",
    "size": 3002,
    "path": "../public/_nuxt/CA9u11mL.js"
  },
  "/_nuxt/CbniLE66.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"545-Ehi8fsQ6KgtaZKuSRwI7aQcBlZc\"",
    "mtime": "2025-07-27T14:44:54.271Z",
    "size": 1349,
    "path": "../public/_nuxt/CbniLE66.js"
  },
  "/_nuxt/CdxtSrQY.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3cb-+4BVb/TRtcxrUn/wTjRFdL6jPjg\"",
    "mtime": "2025-07-27T14:44:54.323Z",
    "size": 971,
    "path": "../public/_nuxt/CdxtSrQY.js"
  },
  "/_nuxt/CdZzNJ5e.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1a0-th9suCO4uXuO5cUp70Mp5OybxxU\"",
    "mtime": "2025-07-27T14:44:54.333Z",
    "size": 416,
    "path": "../public/_nuxt/CdZzNJ5e.js"
  },
  "/_nuxt/CE8FhqF2.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"df-wIPG7+hampBs5iPbT3u7YEYN38A\"",
    "mtime": "2025-07-27T14:44:54.307Z",
    "size": 223,
    "path": "../public/_nuxt/CE8FhqF2.js"
  },
  "/_nuxt/CeaU_xbs.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"685-kQygBEevqi2/YiHJKAHKTYWgeCw\"",
    "mtime": "2025-07-27T14:44:54.319Z",
    "size": 1669,
    "path": "../public/_nuxt/CeaU_xbs.js"
  },
  "/_nuxt/CFDqqKD2.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2b88-wHL27YBQ+NTPwtNuUpv4s905KlE\"",
    "mtime": "2025-07-27T14:44:54.275Z",
    "size": 11144,
    "path": "../public/_nuxt/CFDqqKD2.js"
  },
  "/_nuxt/CgL6q3UP.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"17f-s+TAT1jJ3elHEL3/y9D7XJyrJEI\"",
    "mtime": "2025-07-27T14:44:54.307Z",
    "size": 383,
    "path": "../public/_nuxt/CgL6q3UP.js"
  },
  "/_nuxt/ChCjA5BS.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1465-Q4RlRvj0rh/Q2xCxZNgZwUGM6D4\"",
    "mtime": "2025-07-27T14:44:54.335Z",
    "size": 5221,
    "path": "../public/_nuxt/ChCjA5BS.js"
  },
  "/_nuxt/CHDa8xX9.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a0-mEZ41C9KTNR6I0YjNgG56wCoKM0\"",
    "mtime": "2025-07-27T14:44:54.318Z",
    "size": 160,
    "path": "../public/_nuxt/CHDa8xX9.js"
  },
  "/_nuxt/CHJCKVWt.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"19e-AndL13kpVf51BZTSp1EketFvZTA\"",
    "mtime": "2025-07-27T14:44:54.312Z",
    "size": 414,
    "path": "../public/_nuxt/CHJCKVWt.js"
  },
  "/_nuxt/Cilcli-P.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2679-MGrShda/1P0oNJHzIzXVanyRCOU\"",
    "mtime": "2025-07-27T14:44:54.288Z",
    "size": 9849,
    "path": "../public/_nuxt/Cilcli-P.js"
  },
  "/_nuxt/CiMC-r9Q.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1b01-9SQYxdvZyzZE6HAeZw7PZHOAlI8\"",
    "mtime": "2025-07-27T14:44:54.316Z",
    "size": 6913,
    "path": "../public/_nuxt/CiMC-r9Q.js"
  },
  "/_nuxt/CiRZgZ_w.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5aa-i49BM+0eirh29sphtILxOUlOecQ\"",
    "mtime": "2025-07-27T14:44:54.290Z",
    "size": 1450,
    "path": "../public/_nuxt/CiRZgZ_w.js"
  },
  "/_nuxt/Ck0nA28W.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"e2-qlg5ofIXMUcgk4ituhi0UVjMiJ8\"",
    "mtime": "2025-07-27T14:44:54.331Z",
    "size": 226,
    "path": "../public/_nuxt/Ck0nA28W.js"
  },
  "/_nuxt/ClEE6jUL.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"19b-0M7XKOEsZ2wEpBytK+QCWKcV2+Q\"",
    "mtime": "2025-07-27T14:44:54.288Z",
    "size": 411,
    "path": "../public/_nuxt/ClEE6jUL.js"
  },
  "/_nuxt/cloud-introduce.BLJ7HzHT.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"6f6-tcVAXsn43yvKhp7ksZRUK9QdRhg\"",
    "mtime": "2025-07-27T14:44:54.238Z",
    "size": 1782,
    "path": "../public/_nuxt/cloud-introduce.BLJ7HzHT.css"
  },
  "/_nuxt/cloud-introduce.DnheJ_kj.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"6f6-XFq4PRiK+1cH8EtessNyLknRgk0\"",
    "mtime": "2025-07-27T14:44:54.234Z",
    "size": 1782,
    "path": "../public/_nuxt/cloud-introduce.DnheJ_kj.css"
  },
  "/_nuxt/ClwtCopT.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"81d-zoWdMAom8RlmHhfonM/lm0+g6HQ\"",
    "mtime": "2025-07-27T14:44:54.320Z",
    "size": 2077,
    "path": "../public/_nuxt/ClwtCopT.js"
  },
  "/_nuxt/CMh-OmPX.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1207-ZH9kas5c9HalqL2tXn0bcl+XsE0\"",
    "mtime": "2025-07-27T14:44:54.274Z",
    "size": 4615,
    "path": "../public/_nuxt/CMh-OmPX.js"
  },
  "/_nuxt/CMpsK-Tn.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2d96-VNCLM6omyMiPfuNlTyLvgH6N/jg\"",
    "mtime": "2025-07-27T14:44:54.264Z",
    "size": 11670,
    "path": "../public/_nuxt/CMpsK-Tn.js"
  },
  "/_nuxt/CNgEVI6F.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"62b-KAOx3JmLeSbgHKPmYinj7YIG1Go\"",
    "mtime": "2025-07-27T14:44:54.285Z",
    "size": 1579,
    "path": "../public/_nuxt/CNgEVI6F.js"
  },
  "/_nuxt/CNgg0w77.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"de8-AJBhCiIQosn1R1/tPf+pPr8+MVU\"",
    "mtime": "2025-07-27T14:44:54.288Z",
    "size": 3560,
    "path": "../public/_nuxt/CNgg0w77.js"
  },
  "/_nuxt/CNUYV6pT.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.305Z",
    "size": 158,
    "path": "../public/_nuxt/CNUYV6pT.js"
  },
  "/_nuxt/COE7lg-m.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.308Z",
    "size": 158,
    "path": "../public/_nuxt/COE7lg-m.js"
  },
  "/_nuxt/config.BH80a3Xj.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2dd-5w+060tMl3zqcFDIurp5RhIJUVA\"",
    "mtime": "2025-07-27T14:44:54.234Z",
    "size": 733,
    "path": "../public/_nuxt/config.BH80a3Xj.css"
  },
  "/_nuxt/config.BKcKiXRp.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"b4-UJhBpxVL2bGN7VPrLNySHI687ws\"",
    "mtime": "2025-07-27T14:44:54.234Z",
    "size": 180,
    "path": "../public/_nuxt/config.BKcKiXRp.css"
  },
  "/_nuxt/console.CejtJUFf.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"b90-H9ioQFl1YhHa9YKyL/dsxlM7doc\"",
    "mtime": "2025-07-27T14:44:54.242Z",
    "size": 2960,
    "path": "../public/_nuxt/console.CejtJUFf.css"
  },
  "/_nuxt/content.C2J0ioLX.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"331-UbAYtf4ZuXthcqBYpxabTRtxxhQ\"",
    "mtime": "2025-07-27T14:44:54.229Z",
    "size": 817,
    "path": "../public/_nuxt/content.C2J0ioLX.css"
  },
  "/_nuxt/Cp4HLV7Q.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"206-D7Dy/WYUq8ghWvu41uxP9mnMJfw\"",
    "mtime": "2025-07-27T14:44:54.320Z",
    "size": 518,
    "path": "../public/_nuxt/Cp4HLV7Q.js"
  },
  "/_nuxt/Cp4NUGsu.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.300Z",
    "size": 158,
    "path": "../public/_nuxt/Cp4NUGsu.js"
  },
  "/_nuxt/Cp8hRH7I.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"103f-QtIuFPGDSdYgjB4aE0cwIKItZUg\"",
    "mtime": "2025-07-27T14:44:54.333Z",
    "size": 4159,
    "path": "../public/_nuxt/Cp8hRH7I.js"
  },
  "/_nuxt/Cp9U4_X8.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1a0-KQWJcPupSIlfowGOdqqAQeXVkBA\"",
    "mtime": "2025-07-27T14:44:54.323Z",
    "size": 416,
    "path": "../public/_nuxt/Cp9U4_X8.js"
  },
  "/_nuxt/CPkUCFT0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"390f-V+RZtzr5vXu3undxG/HjAXNvjho\"",
    "mtime": "2025-07-27T14:44:54.337Z",
    "size": 14607,
    "path": "../public/_nuxt/CPkUCFT0.js"
  },
  "/_nuxt/Cq1bVBq0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3ba-9fFVaj0nLrUJ06RS/te4WF0VsiA\"",
    "mtime": "2025-07-27T14:44:54.327Z",
    "size": 954,
    "path": "../public/_nuxt/Cq1bVBq0.js"
  },
  "/_nuxt/CQj-nl77.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1468-m/2VwpPHF8inV9axs8fI0UJ+z2o\"",
    "mtime": "2025-07-27T14:44:54.305Z",
    "size": 5224,
    "path": "../public/_nuxt/CQj-nl77.js"
  },
  "/_nuxt/CRA2z3_C.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"e2-/fjFu6SVjMQLNyYRz48FfZBzpfk\"",
    "mtime": "2025-07-27T14:44:54.251Z",
    "size": 226,
    "path": "../public/_nuxt/CRA2z3_C.js"
  },
  "/_nuxt/CrBdqt23.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"70b-mShiKe3tJAaPYHEm7yIFdQnGcb8\"",
    "mtime": "2025-07-27T14:44:54.302Z",
    "size": 1803,
    "path": "../public/_nuxt/CrBdqt23.js"
  },
  "/_nuxt/CrNqHnIA.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3a7-AL1fSklga5d0IOZyo8yhrRwr2Ts\"",
    "mtime": "2025-07-27T14:44:54.257Z",
    "size": 935,
    "path": "../public/_nuxt/CrNqHnIA.js"
  },
  "/_nuxt/CRppbCiC.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d80-MBeNqWXSvXcWaFnQcGjgIGXz7Ko\"",
    "mtime": "2025-07-27T14:44:54.261Z",
    "size": 3456,
    "path": "../public/_nuxt/CRppbCiC.js"
  },
  "/_nuxt/CS2foXdP.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"162b-tQShtksDM9/kbZvw8klmuAzFUoA\"",
    "mtime": "2025-07-27T14:44:54.273Z",
    "size": 5675,
    "path": "../public/_nuxt/CS2foXdP.js"
  },
  "/_nuxt/CsijP-9x.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"477-E2U5dKJOYoPK0aV8fSFx1KHn2ho\"",
    "mtime": "2025-07-27T14:44:54.278Z",
    "size": 1143,
    "path": "../public/_nuxt/CsijP-9x.js"
  },
  "/_nuxt/CsVNYSYq.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"10f6-2LQxQodJwnxfO9KPmfifodt5Sv4\"",
    "mtime": "2025-07-27T14:44:54.261Z",
    "size": 4342,
    "path": "../public/_nuxt/CsVNYSYq.js"
  },
  "/_nuxt/CsWq656n.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"dc-R+EhMhcCQh/eFUItXtpTqDAi7EA\"",
    "mtime": "2025-07-27T14:44:54.243Z",
    "size": 220,
    "path": "../public/_nuxt/CsWq656n.js"
  },
  "/_nuxt/CsY0QrzQ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2294-P6675YBVl0WuPLhBNgU9Dny9vU0\"",
    "mtime": "2025-07-27T14:44:54.268Z",
    "size": 8852,
    "path": "../public/_nuxt/CsY0QrzQ.js"
  },
  "/_nuxt/CTgs7Cat.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.330Z",
    "size": 158,
    "path": "../public/_nuxt/CTgs7Cat.js"
  },
  "/_nuxt/CtQdyEGy.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.252Z",
    "size": 158,
    "path": "../public/_nuxt/CtQdyEGy.js"
  },
  "/_nuxt/CUj6mfQR.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1fe4-vSb6CWGCCDY4gRvlpyfrUEJULoQ\"",
    "mtime": "2025-07-27T14:44:54.304Z",
    "size": 8164,
    "path": "../public/_nuxt/CUj6mfQR.js"
  },
  "/_nuxt/CUVyWS_I.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"38e8-oJo29RBhteCjKSEvO9wqNbzdyEU\"",
    "mtime": "2025-07-27T14:44:54.310Z",
    "size": 14568,
    "path": "../public/_nuxt/CUVyWS_I.js"
  },
  "/_nuxt/CUzANeYz.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"140e-+aRbfE+bec5PPPCbZm+K6iMC0D8\"",
    "mtime": "2025-07-27T14:44:54.270Z",
    "size": 5134,
    "path": "../public/_nuxt/CUzANeYz.js"
  },
  "/_nuxt/Cvfm8_3e.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d3-X+wW1+/pz+5JtmyfpOg6Fe97mis\"",
    "mtime": "2025-07-27T14:44:54.243Z",
    "size": 211,
    "path": "../public/_nuxt/Cvfm8_3e.js"
  },
  "/_nuxt/CVNLSpby.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5d6-D6vWfZDtvh/qURxTAEZTDik/woY\"",
    "mtime": "2025-07-27T14:44:54.274Z",
    "size": 1494,
    "path": "../public/_nuxt/CVNLSpby.js"
  },
  "/_nuxt/CvSmTauJ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"cbf-BfSIyvJYhjt7zPYEsdmnya2sIno\"",
    "mtime": "2025-07-27T14:44:54.301Z",
    "size": 3263,
    "path": "../public/_nuxt/CvSmTauJ.js"
  },
  "/_nuxt/CWQvsBKt.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4da-UfOiXvqdj/HoizoncyNkrLs935M\"",
    "mtime": "2025-07-27T14:44:54.256Z",
    "size": 1242,
    "path": "../public/_nuxt/CWQvsBKt.js"
  },
  "/_nuxt/CWraeYyn.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3df-TaHP+Tkk6kg1ZLrD7lgdQx2vsWs\"",
    "mtime": "2025-07-27T14:44:54.250Z",
    "size": 991,
    "path": "../public/_nuxt/CWraeYyn.js"
  },
  "/_nuxt/CWv9NcU9.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4e-98wESfZiby4c/xY5XqfolciLbvg\"",
    "mtime": "2025-07-27T14:44:54.324Z",
    "size": 78,
    "path": "../public/_nuxt/CWv9NcU9.js"
  },
  "/_nuxt/CXcQgsvg.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"10c4-jRkcIS9btRr9yX4IoxsGwQTehws\"",
    "mtime": "2025-07-27T14:44:54.268Z",
    "size": 4292,
    "path": "../public/_nuxt/CXcQgsvg.js"
  },
  "/_nuxt/CXd_g8d0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.250Z",
    "size": 158,
    "path": "../public/_nuxt/CXd_g8d0.js"
  },
  "/_nuxt/CXGaSxev.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"e4-CdqFoBGUrGeYOdSGnEDcZRred6c\"",
    "mtime": "2025-07-27T14:44:54.272Z",
    "size": 228,
    "path": "../public/_nuxt/CXGaSxev.js"
  },
  "/_nuxt/CyWVAdxo.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"292-nCIKqopYC3pzspNrVcfdjJtuFFQ\"",
    "mtime": "2025-07-27T14:44:54.308Z",
    "size": 658,
    "path": "../public/_nuxt/CyWVAdxo.js"
  },
  "/_nuxt/C_cQROZr.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1038-dx4V9vhB9Nn9tKG3vFNyrjhev8U\"",
    "mtime": "2025-07-27T14:44:54.329Z",
    "size": 4152,
    "path": "../public/_nuxt/C_cQROZr.js"
  },
  "/_nuxt/D06ubk4w.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"971-yEwqYZzQHaxAoMr2aPLGFuqof3A\"",
    "mtime": "2025-07-27T14:44:54.291Z",
    "size": 2417,
    "path": "../public/_nuxt/D06ubk4w.js"
  },
  "/_nuxt/D146UMnI.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"7ec3-h9+4KQZVeQ65FeBkloWw3YuRRCE\"",
    "mtime": "2025-07-27T14:44:54.271Z",
    "size": 32451,
    "path": "../public/_nuxt/D146UMnI.js"
  },
  "/_nuxt/D1TLgSx0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"e6-TBKnbDgVt/sMoK+qdpWdQbcvm1A\"",
    "mtime": "2025-07-27T14:44:54.323Z",
    "size": 230,
    "path": "../public/_nuxt/D1TLgSx0.js"
  },
  "/_nuxt/D1Tsd2EO.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.305Z",
    "size": 158,
    "path": "../public/_nuxt/D1Tsd2EO.js"
  },
  "/_nuxt/D1XKf_VF.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d8-SBH/QpxniZQh+2j8dBlgML3dr4I\"",
    "mtime": "2025-07-27T14:44:54.248Z",
    "size": 216,
    "path": "../public/_nuxt/D1XKf_VF.js"
  },
  "/_nuxt/D2PeT1yO.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"196f-VQTURdHTx9iI49w6faDZUBxWfGU\"",
    "mtime": "2025-07-27T14:44:54.254Z",
    "size": 6511,
    "path": "../public/_nuxt/D2PeT1yO.js"
  },
  "/_nuxt/D2UNmoHW.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"45e-FSEhZTZy0jR8t3saJpdTBDfLKLM\"",
    "mtime": "2025-07-27T14:44:54.284Z",
    "size": 1118,
    "path": "../public/_nuxt/D2UNmoHW.js"
  },
  "/_nuxt/D2ycOOxT.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.327Z",
    "size": 158,
    "path": "../public/_nuxt/D2ycOOxT.js"
  },
  "/_nuxt/D48XP9na.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"967-AZUo/HStExF39iIW33LJLSQgE0Q\"",
    "mtime": "2025-07-27T14:44:54.298Z",
    "size": 2407,
    "path": "../public/_nuxt/D48XP9na.js"
  },
  "/_nuxt/D5FNqFy1.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4a4-tgtmtmZh5GuqiddHPpiBfrd9/oE\"",
    "mtime": "2025-07-27T14:44:54.264Z",
    "size": 1188,
    "path": "../public/_nuxt/D5FNqFy1.js"
  },
  "/_nuxt/D5VMvvls.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1500-qpMNikYwcRW5yJiJfF6sDJvyVO8\"",
    "mtime": "2025-07-27T14:44:54.295Z",
    "size": 5376,
    "path": "../public/_nuxt/D5VMvvls.js"
  },
  "/_nuxt/D5W0Rsyi.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"7a-QKzOJacoEitPF/RNkVig6eaKEfc\"",
    "mtime": "2025-07-27T14:44:54.333Z",
    "size": 122,
    "path": "../public/_nuxt/D5W0Rsyi.js"
  },
  "/_nuxt/D61IyW2V.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d07-ZT3aQDF/4nTdTsqtMsuyOCDXVIQ\"",
    "mtime": "2025-07-27T14:44:54.303Z",
    "size": 3335,
    "path": "../public/_nuxt/D61IyW2V.js"
  },
  "/_nuxt/D6DNMRnM.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.336Z",
    "size": 158,
    "path": "../public/_nuxt/D6DNMRnM.js"
  },
  "/_nuxt/D7F87TQY.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"70b-pEF40Hk+EbCnU/NKSHpoWNlS7G0\"",
    "mtime": "2025-07-27T14:44:54.297Z",
    "size": 1803,
    "path": "../public/_nuxt/D7F87TQY.js"
  },
  "/_nuxt/Da3XbIly.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"155c-C6IrG5ZjKDAFMIsaLrYfllGQdvY\"",
    "mtime": "2025-07-27T14:44:54.314Z",
    "size": 5468,
    "path": "../public/_nuxt/Da3XbIly.js"
  },
  "/_nuxt/Daq0nVGq.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1d1e-nSnL5Qcl5dZtczRZXsO4ibOOfv8\"",
    "mtime": "2025-07-27T14:44:54.294Z",
    "size": 7454,
    "path": "../public/_nuxt/Daq0nVGq.js"
  },
  "/_nuxt/DaVkIy4g.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"90-f/zKya7ytTCM3nHMapD4E1J+sk8\"",
    "mtime": "2025-07-27T14:44:54.282Z",
    "size": 144,
    "path": "../public/_nuxt/DaVkIy4g.js"
  },
  "/_nuxt/DAW3KVPM.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2232-FhxdB3GJHWik+ZTX5q7hz6IMjy8\"",
    "mtime": "2025-07-27T14:44:54.309Z",
    "size": 8754,
    "path": "../public/_nuxt/DAW3KVPM.js"
  },
  "/_nuxt/DA_LpMgN.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"7a-aXj/lCroOYdOeEwqRMvvhupxPms\"",
    "mtime": "2025-07-27T14:44:54.327Z",
    "size": 122,
    "path": "../public/_nuxt/DA_LpMgN.js"
  },
  "/_nuxt/Dc4pqNzn.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"e2e-ZuBNOOg9gT4qtN13m0eGz4OEcEA\"",
    "mtime": "2025-07-27T14:44:54.305Z",
    "size": 3630,
    "path": "../public/_nuxt/Dc4pqNzn.js"
  },
  "/_nuxt/Dc7dwFJW.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a6-c5RE6mJJvcblJ4mQXTnk+pbJDpg\"",
    "mtime": "2025-07-27T14:44:54.278Z",
    "size": 166,
    "path": "../public/_nuxt/Dc7dwFJW.js"
  },
  "/_nuxt/DcaJP9yg.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1e67-I7GWS8zKw3wK2us7ogVe/9Z2AgQ\"",
    "mtime": "2025-07-27T14:44:54.254Z",
    "size": 7783,
    "path": "../public/_nuxt/DcaJP9yg.js"
  },
  "/_nuxt/DcJd-35J.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"69-mr2/0nzXdigDF4xNyxOt43snNQo\"",
    "mtime": "2025-07-27T14:44:54.327Z",
    "size": 105,
    "path": "../public/_nuxt/DcJd-35J.js"
  },
  "/_nuxt/Dd1wxAs0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.278Z",
    "size": 158,
    "path": "../public/_nuxt/Dd1wxAs0.js"
  },
  "/_nuxt/DD5PS145.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.316Z",
    "size": 158,
    "path": "../public/_nuxt/DD5PS145.js"
  },
  "/_nuxt/DDV2l9uU.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"190-kOZVo0sZlnVPMwVErVkF4iMcmng\"",
    "mtime": "2025-07-27T14:44:54.294Z",
    "size": 400,
    "path": "../public/_nuxt/DDV2l9uU.js"
  },
  "/_nuxt/Ddzd9SYu.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"af6-Ez1YUvQeQ/7IctzCUTDLYXTaRaU\"",
    "mtime": "2025-07-27T14:44:54.266Z",
    "size": 2806,
    "path": "../public/_nuxt/Ddzd9SYu.js"
  },
  "/_nuxt/DEpM7jM0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"357-n/5qupdVhs68zUdHM5VxfEl057k\"",
    "mtime": "2025-07-27T14:44:54.300Z",
    "size": 855,
    "path": "../public/_nuxt/DEpM7jM0.js"
  },
  "/_nuxt/Dew39qYw.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2345-ypC7ZuTdrlSLsdUip1TfWWWPUDA\"",
    "mtime": "2025-07-27T14:44:54.268Z",
    "size": 9029,
    "path": "../public/_nuxt/Dew39qYw.js"
  },
  "/_nuxt/DFDiq-gn.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"8e8-qvIGSmgiB6aJsKHo4W6sq/MptJE\"",
    "mtime": "2025-07-27T14:44:54.321Z",
    "size": 2280,
    "path": "../public/_nuxt/DFDiq-gn.js"
  },
  "/_nuxt/Dff7fzUG.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"6cf-w/aVjayqKqdjxB4WmG2oXwxOj0E\"",
    "mtime": "2025-07-27T14:44:54.323Z",
    "size": 1743,
    "path": "../public/_nuxt/Dff7fzUG.js"
  },
  "/_nuxt/Dfh_LSvR.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d51-j648GICXdg/BZ3B0kg+ERVj2820\"",
    "mtime": "2025-07-27T14:44:54.292Z",
    "size": 3409,
    "path": "../public/_nuxt/Dfh_LSvR.js"
  },
  "/_nuxt/DfW5diE-.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"6c6-j/Jx9ZsL/oDAZg4P6umPvpGhDrk\"",
    "mtime": "2025-07-27T14:44:54.312Z",
    "size": 1734,
    "path": "../public/_nuxt/DfW5diE-.js"
  },
  "/_nuxt/DG4LvDno.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"185-xG1NEu+2D7Ab+tUJ9ivw2jdi2DY\"",
    "mtime": "2025-07-27T14:44:54.261Z",
    "size": 389,
    "path": "../public/_nuxt/DG4LvDno.js"
  },
  "/_nuxt/DGp4cnYO.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-F8QNglOpxMwRcGLQ6CfzFH9DAo8\"",
    "mtime": "2025-07-27T14:44:54.248Z",
    "size": 153,
    "path": "../public/_nuxt/DGp4cnYO.js"
  },
  "/_nuxt/DH3Jq6gU.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.298Z",
    "size": 158,
    "path": "../public/_nuxt/DH3Jq6gU.js"
  },
  "/_nuxt/Dhie3_R0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.290Z",
    "size": 158,
    "path": "../public/_nuxt/Dhie3_R0.js"
  },
  "/_nuxt/DHoSPcdd.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"7de-qButjoxNI8XP8kaB4If1CN6+rTI\"",
    "mtime": "2025-07-27T14:44:54.274Z",
    "size": 2014,
    "path": "../public/_nuxt/DHoSPcdd.js"
  },
  "/_nuxt/DIkD40oF.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"e51-Vgavj88kM3H8SqRkIlKKhaUtmUw\"",
    "mtime": "2025-07-27T14:44:54.251Z",
    "size": 3665,
    "path": "../public/_nuxt/DIkD40oF.js"
  },
  "/_nuxt/DIUVh-fx.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"36e-f1/WJPWp8X21mtOKvc5Fl6B5jNE\"",
    "mtime": "2025-07-27T14:44:54.336Z",
    "size": 878,
    "path": "../public/_nuxt/DIUVh-fx.js"
  },
  "/_nuxt/DIzA2XQz.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"18d-LgzQhQ7CFwgLDsZ8NzYF1/ROzV8\"",
    "mtime": "2025-07-27T14:44:54.295Z",
    "size": 397,
    "path": "../public/_nuxt/DIzA2XQz.js"
  },
  "/_nuxt/DjUQbrL9.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"c8d-vRLXzYkZY/blegIbMsP0MO3oyl0\"",
    "mtime": "2025-07-27T14:44:54.335Z",
    "size": 3213,
    "path": "../public/_nuxt/DjUQbrL9.js"
  },
  "/_nuxt/DKb6E4w1.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"197f-e9usC/p9hAxpgu6iK9NISxYBmYU\"",
    "mtime": "2025-07-27T14:44:54.310Z",
    "size": 6527,
    "path": "../public/_nuxt/DKb6E4w1.js"
  },
  "/_nuxt/DKfseULw.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"73d-wpe7kfGJ6nIyp5tNSaSXHTnIY4M\"",
    "mtime": "2025-07-27T14:44:54.268Z",
    "size": 1853,
    "path": "../public/_nuxt/DKfseULw.js"
  },
  "/_nuxt/dKHt1AI5.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"153-b0Ihw8mD0kgECiUbckWDT3pbfws\"",
    "mtime": "2025-07-27T14:44:54.276Z",
    "size": 339,
    "path": "../public/_nuxt/dKHt1AI5.js"
  },
  "/_nuxt/dKoiKbUJ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"62a-IsUSpd3J97hh0l58tU5AdO/YMDs\"",
    "mtime": "2025-07-27T14:44:54.285Z",
    "size": 1578,
    "path": "../public/_nuxt/dKoiKbUJ.js"
  },
  "/_nuxt/DkSWzCX3.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"74c-hqs5G+Dsh+JZ/Mx9VzwHDmCKypU\"",
    "mtime": "2025-07-27T14:44:54.284Z",
    "size": 1868,
    "path": "../public/_nuxt/DkSWzCX3.js"
  },
  "/_nuxt/DL63mZQb.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"98-GSpFrsV1rOLUQq3iPqA+qeyn300\"",
    "mtime": "2025-07-27T14:44:54.320Z",
    "size": 152,
    "path": "../public/_nuxt/DL63mZQb.js"
  },
  "/_nuxt/Dlk8hIIf.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"dd-HhRCv+6Iux/mMxfCwFGlxTbB2so\"",
    "mtime": "2025-07-27T14:44:54.303Z",
    "size": 221,
    "path": "../public/_nuxt/Dlk8hIIf.js"
  },
  "/_nuxt/dnawoihdaio.Bb_DzRDU.png": {
    "type": "image/png",
    "etag": "\"ceb2-eG1cRHU964N19w1LioKhd/O+KRk\"",
    "mtime": "2025-07-27T14:44:54.197Z",
    "size": 52914,
    "path": "../public/_nuxt/dnawoihdaio.Bb_DzRDU.png"
  },
  "/_nuxt/DNef7XnG.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"976-5FN+ACh/CKLxLcug9CrxgiY+YOg\"",
    "mtime": "2025-07-27T14:44:54.249Z",
    "size": 2422,
    "path": "../public/_nuxt/DNef7XnG.js"
  },
  "/_nuxt/DNIdjQs6.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3b5-E+iJcuaVg8cSysGHgTDBxCLo22I\"",
    "mtime": "2025-07-27T14:44:54.333Z",
    "size": 949,
    "path": "../public/_nuxt/DNIdjQs6.js"
  },
  "/_nuxt/DnOQexTw.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1052-Zu34YKIrobBTiZmEqKEdHQWOAF4\"",
    "mtime": "2025-07-27T14:44:54.286Z",
    "size": 4178,
    "path": "../public/_nuxt/DnOQexTw.js"
  },
  "/_nuxt/DNr7aNYU.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1194-04Gcs6BZqG23sYnrFpYmRFCtleU\"",
    "mtime": "2025-07-27T14:44:54.258Z",
    "size": 4500,
    "path": "../public/_nuxt/DNr7aNYU.js"
  },
  "/_nuxt/Dovge3sG.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1f0-ziyS7LRhx+nKOGqdM8KLasYJLAI\"",
    "mtime": "2025-07-27T14:44:54.254Z",
    "size": 496,
    "path": "../public/_nuxt/Dovge3sG.js"
  },
  "/_nuxt/DpAzCTMJ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.307Z",
    "size": 158,
    "path": "../public/_nuxt/DpAzCTMJ.js"
  },
  "/_nuxt/Dpq2lArj.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"19e-GSCw+iAQSpK/M7XXVjQpoJGdTkw\"",
    "mtime": "2025-07-27T14:44:54.327Z",
    "size": 414,
    "path": "../public/_nuxt/Dpq2lArj.js"
  },
  "/_nuxt/DPUpU1GT.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"202-mcmws9AuALfQp4jYFzr6GbJdGFU\"",
    "mtime": "2025-07-27T14:44:54.292Z",
    "size": 514,
    "path": "../public/_nuxt/DPUpU1GT.js"
  },
  "/_nuxt/Dq7G7_z0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"67a1-UONROACzKI/TIlgTPb1Re/gczPo\"",
    "mtime": "2025-07-27T14:44:54.266Z",
    "size": 26529,
    "path": "../public/_nuxt/Dq7G7_z0.js"
  },
  "/_nuxt/DQa2z3Iv.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"8e-S0yrEYrffkH1pBD4v2xbrVR2Ix8\"",
    "mtime": "2025-07-27T14:44:54.336Z",
    "size": 142,
    "path": "../public/_nuxt/DQa2z3Iv.js"
  },
  "/_nuxt/DrKQHc2z.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"6715-WyKJwSo5txFvX3QPyPC3T17sJIw\"",
    "mtime": "2025-07-27T14:44:54.261Z",
    "size": 26389,
    "path": "../public/_nuxt/DrKQHc2z.js"
  },
  "/_nuxt/Dr_DRdBo.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"de-vS/tRrf8IBxfCudj9QoYRxp+rZc\"",
    "mtime": "2025-07-27T14:44:54.274Z",
    "size": 222,
    "path": "../public/_nuxt/Dr_DRdBo.js"
  },
  "/_nuxt/DsiqVhil.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"ae2-/Fbh2sNmgUUu5gjr5cAJMLmdqdM\"",
    "mtime": "2025-07-27T14:44:54.297Z",
    "size": 2786,
    "path": "../public/_nuxt/DsiqVhil.js"
  },
  "/_nuxt/DsMM808E.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3bd-/G8NI98ZcibWQlbq98Zx8TB6rM0\"",
    "mtime": "2025-07-27T14:44:54.334Z",
    "size": 957,
    "path": "../public/_nuxt/DsMM808E.js"
  },
  "/_nuxt/DSXxU_XX.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.274Z",
    "size": 158,
    "path": "../public/_nuxt/DSXxU_XX.js"
  },
  "/_nuxt/Dt19ZPRU.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"8e2-DO1v+DyZipJgplMW6RGP0W/NhN0\"",
    "mtime": "2025-07-27T14:44:54.242Z",
    "size": 2274,
    "path": "../public/_nuxt/Dt19ZPRU.js"
  },
  "/_nuxt/Dt1S_npc.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d1b-pj5sYuYrbZbX8ObkNZ0latjpsVw\"",
    "mtime": "2025-07-27T14:44:54.262Z",
    "size": 3355,
    "path": "../public/_nuxt/Dt1S_npc.js"
  },
  "/_nuxt/DtfoVzSr.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1c7-Yy5mmR8GJXNTZ5C0bu+xWs29LA8\"",
    "mtime": "2025-07-27T14:44:54.314Z",
    "size": 455,
    "path": "../public/_nuxt/DtfoVzSr.js"
  },
  "/_nuxt/DU0fs2bp.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1765-TpZHX++BxpBYRZMk3EbzsMGMwsA\"",
    "mtime": "2025-07-27T14:44:54.310Z",
    "size": 5989,
    "path": "../public/_nuxt/DU0fs2bp.js"
  },
  "/_nuxt/DuFg_Rff.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"30f-eQ7dG1ZSK7gSYCZ2E7unhucf0MM\"",
    "mtime": "2025-07-27T14:44:54.283Z",
    "size": 783,
    "path": "../public/_nuxt/DuFg_Rff.js"
  },
  "/_nuxt/DUQ8bYNj.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"142c-MIIAy0BWrqIJqd4aFp5NsPbSZr8\"",
    "mtime": "2025-07-27T14:44:54.318Z",
    "size": 5164,
    "path": "../public/_nuxt/DUQ8bYNj.js"
  },
  "/_nuxt/Dur0aEoK.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.248Z",
    "size": 158,
    "path": "../public/_nuxt/Dur0aEoK.js"
  },
  "/_nuxt/DW4saTin.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"6f9-hB65Ga9Aj3jIBK3E2LO6GxyoxuE\"",
    "mtime": "2025-07-27T14:44:54.286Z",
    "size": 1785,
    "path": "../public/_nuxt/DW4saTin.js"
  },
  "/_nuxt/DwsWfsEv.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"717-f2IFMtqsYyCN2tX1FwCyDzPoTgs\"",
    "mtime": "2025-07-27T14:44:54.257Z",
    "size": 1815,
    "path": "../public/_nuxt/DwsWfsEv.js"
  },
  "/_nuxt/Dwx0nP7w.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d8-Qiy6P1vf9wXYpcMoQ3uZYdFb7v4\"",
    "mtime": "2025-07-27T14:44:54.244Z",
    "size": 216,
    "path": "../public/_nuxt/Dwx0nP7w.js"
  },
  "/_nuxt/DXPZSEvQ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4b9-KcUd1P2Y8z1HUDNjyXJXb5+OCqA\"",
    "mtime": "2025-07-27T14:44:54.294Z",
    "size": 1209,
    "path": "../public/_nuxt/DXPZSEvQ.js"
  },
  "/_nuxt/DxV6TdxC.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5a1-poOSBjc2p1q9y4Vl8nd85yicwF0\"",
    "mtime": "2025-07-27T14:44:54.251Z",
    "size": 1441,
    "path": "../public/_nuxt/DxV6TdxC.js"
  },
  "/_nuxt/Dz5WCf_C.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d9-Jy0IiKGqsDs+iw7g54N59cCtNoY\"",
    "mtime": "2025-07-27T14:44:54.320Z",
    "size": 217,
    "path": "../public/_nuxt/Dz5WCf_C.js"
  },
  "/_nuxt/DZrBKBIB.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"186-qUm2/lYxwIn8Z45utKMdHUaPyfs\"",
    "mtime": "2025-07-27T14:44:54.249Z",
    "size": 390,
    "path": "../public/_nuxt/DZrBKBIB.js"
  },
  "/_nuxt/ecomm_banner-794c5f35.D1hAjOHA.jpg": {
    "type": "image/jpeg",
    "etag": "\"c76d-jVHnIQEi0fzfIubLyWQuHT8396I\"",
    "mtime": "2025-07-27T14:44:54.197Z",
    "size": 51053,
    "path": "../public/_nuxt/ecomm_banner-794c5f35.D1hAjOHA.jpg"
  },
  "/_nuxt/EKrnp0c7.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1012-UuB0F9vmGWad+4cTRmai5CI9Hos\"",
    "mtime": "2025-07-27T14:44:54.292Z",
    "size": 4114,
    "path": "../public/_nuxt/EKrnp0c7.js"
  },
  "/_nuxt/el-alert.CGNjtr_4.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"c2a-zFL913+SCu62jTn99DF7fOadqCc\"",
    "mtime": "2025-07-27T14:44:54.215Z",
    "size": 3114,
    "path": "../public/_nuxt/el-alert.CGNjtr_4.css"
  },
  "/_nuxt/el-avatar.Ca9gIz_i.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"36e-cWB3FYKRlmRMpEMmJ6Xdr7MimAY\"",
    "mtime": "2025-07-27T14:44:54.206Z",
    "size": 878,
    "path": "../public/_nuxt/el-avatar.Ca9gIz_i.css"
  },
  "/_nuxt/el-card.BJ3sbP9B.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"35f-3DngZXWR7M6Y0nxZu6kDkn57CMU\"",
    "mtime": "2025-07-27T14:44:54.206Z",
    "size": 863,
    "path": "../public/_nuxt/el-card.BJ3sbP9B.css"
  },
  "/_nuxt/el-carousel.KSYmma1D.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"107b-7pKF3rQKyfvg0TLDUJWt2JS9t9E\"",
    "mtime": "2025-07-27T14:44:54.228Z",
    "size": 4219,
    "path": "../public/_nuxt/el-carousel.KSYmma1D.css"
  },
  "/_nuxt/el-checkbox.D-TbOrpm.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1933-tKm2D/A3hhtRhAk+JhOHCzgH+bE\"",
    "mtime": "2025-07-27T14:44:54.208Z",
    "size": 6451,
    "path": "../public/_nuxt/el-checkbox.D-TbOrpm.css"
  },
  "/_nuxt/el-collapse.49iVlY31.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1127-LAH9NeAPZ019zbONtU3yRX/nc50\"",
    "mtime": "2025-07-27T14:44:54.234Z",
    "size": 4391,
    "path": "../public/_nuxt/el-collapse.49iVlY31.css"
  },
  "/_nuxt/el-dropdown.DR0EaS2B.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1be5-FK9NpsYzxyLX9JicCTBRwsPPAu0\"",
    "mtime": "2025-07-27T14:44:54.206Z",
    "size": 7141,
    "path": "../public/_nuxt/el-dropdown.DR0EaS2B.css"
  },
  "/_nuxt/el-form.C7mvLyhA.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1047-rFEHVYq0CTqPKk0pRYSi5m4f9k4\"",
    "mtime": "2025-07-27T14:44:54.206Z",
    "size": 4167,
    "path": "../public/_nuxt/el-form.C7mvLyhA.css"
  },
  "/_nuxt/el-image-viewer.QZIh28kC.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"a2a-S7Vxxp9O/q4ZQsk3OikyDUHCXNU\"",
    "mtime": "2025-07-27T14:44:54.206Z",
    "size": 2602,
    "path": "../public/_nuxt/el-image-viewer.QZIh28kC.css"
  },
  "/_nuxt/el-input-number.BsIJA5VT.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1027-/tfXtqIoAIXPYLir21LEL983jEs\"",
    "mtime": "2025-07-27T14:44:54.215Z",
    "size": 4135,
    "path": "../public/_nuxt/el-input-number.BsIJA5VT.css"
  },
  "/_nuxt/el-loading.x7H6yciF.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"64b-lOUrMvC6jy4bFAaVLPu9DN2aRMs\"",
    "mtime": "2025-07-27T14:44:54.207Z",
    "size": 1611,
    "path": "../public/_nuxt/el-loading.x7H6yciF.css"
  },
  "/_nuxt/el-menu.CLA52Vu_.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2899-MlP8lZRxfv3omWG+hR+H8HZCujw\"",
    "mtime": "2025-07-27T14:44:54.206Z",
    "size": 10393,
    "path": "../public/_nuxt/el-menu.CLA52Vu_.css"
  },
  "/_nuxt/el-pagination.C49Sr6Bb.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"19a0-7P6l99DlCJLNGa+8hcD6etVOujg\"",
    "mtime": "2025-07-27T14:44:54.207Z",
    "size": 6560,
    "path": "../public/_nuxt/el-pagination.C49Sr6Bb.css"
  },
  "/_nuxt/el-progress.Dw77gSi3.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"368d-hyY/JNWMQz9wiX3a3F9iOTHhmCc\"",
    "mtime": "2025-07-27T14:44:54.215Z",
    "size": 13965,
    "path": "../public/_nuxt/el-progress.Dw77gSi3.css"
  },
  "/_nuxt/el-scrollbar.DgVM_IK3.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"52f-GGYkEyguhSa81PVnYeGqExThuso\"",
    "mtime": "2025-07-27T14:44:54.206Z",
    "size": 1327,
    "path": "../public/_nuxt/el-scrollbar.DgVM_IK3.css"
  },
  "/_nuxt/el-select.MZSSyEQ8.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2331-2OgWvcVTC4L13a/E4ordO1nJNNw\"",
    "mtime": "2025-07-27T14:44:54.206Z",
    "size": 9009,
    "path": "../public/_nuxt/el-select.MZSSyEQ8.css"
  },
  "/_nuxt/el-skeleton-item.ODRhKdw_.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"62c-Z70oou4h72R3UjVNdEvtbguuitc\"",
    "mtime": "2025-07-27T14:44:54.206Z",
    "size": 1580,
    "path": "../public/_nuxt/el-skeleton-item.ODRhKdw_.css"
  },
  "/_nuxt/el-slider.CnmVMuSd.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"ec6-rNCQJvL8kbjg0JSSwIofhblPVkk\"",
    "mtime": "2025-07-27T14:44:54.234Z",
    "size": 3782,
    "path": "../public/_nuxt/el-slider.CnmVMuSd.css"
  },
  "/_nuxt/el-table.CJiTj-Nr.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"4648-2zWl/qtjm0JWr5igiD2k1QPqQZc\"",
    "mtime": "2025-07-27T14:44:54.207Z",
    "size": 17992,
    "path": "../public/_nuxt/el-table.CJiTj-Nr.css"
  },
  "/_nuxt/el-tabs.D0xDbMlT.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"3923-usbpaCsEAnQQlcLdykFZfPUpgR8\"",
    "mtime": "2025-07-27T14:44:54.215Z",
    "size": 14627,
    "path": "../public/_nuxt/el-tabs.D0xDbMlT.css"
  },
  "/_nuxt/el-tag.5TqU4q48.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"158f-PFEyteqAYtYqnXCoDK8gWONmogE\"",
    "mtime": "2025-07-27T14:44:54.206Z",
    "size": 5519,
    "path": "../public/_nuxt/el-tag.5TqU4q48.css"
  },
  "/_nuxt/enterprise.DhkJM09e.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1f3-WFvyxDKmaDztLyBDmPqASegAB60\"",
    "mtime": "2025-07-27T14:44:54.215Z",
    "size": 499,
    "path": "../public/_nuxt/enterprise.DhkJM09e.css"
  },
  "/_nuxt/entry.C3oBFlEX.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"509ab-8fQWg+Bd5Um+vr0sV5jBQrNdG+0\"",
    "mtime": "2025-07-27T14:44:54.198Z",
    "size": 330155,
    "path": "../public/_nuxt/entry.C3oBFlEX.css"
  },
  "/_nuxt/EwoiPKY7.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"181-pZkQYJHLdkDxlxdK0OHlY8arNAQ\"",
    "mtime": "2025-07-27T14:44:54.278Z",
    "size": 385,
    "path": "../public/_nuxt/EwoiPKY7.js"
  },
  "/_nuxt/f6iSFC3H.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"182-qUF1g3B5tL7AdyjY8X/SloRhwjU\"",
    "mtime": "2025-07-27T14:44:54.321Z",
    "size": 386,
    "path": "../public/_nuxt/f6iSFC3H.js"
  },
  "/_nuxt/fi7n_f4w.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"da-YEYo6PEd762wKEtTUst/ytzQPCU\"",
    "mtime": "2025-07-27T14:44:54.295Z",
    "size": 218,
    "path": "../public/_nuxt/fi7n_f4w.js"
  },
  "/_nuxt/financial_banner-3823ba25.2FhnT5bZ.jpg": {
    "type": "image/jpeg",
    "etag": "\"f8b1-7hlgevYqolm8olTfTRXQU9bx3bg\"",
    "mtime": "2025-07-27T14:44:54.197Z",
    "size": 63665,
    "path": "../public/_nuxt/financial_banner-3823ba25.2FhnT5bZ.jpg"
  },
  "/_nuxt/footer.alx3ifP-.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2f0-lx2ODF0+iNoDejInn6M6o+Ksc8s\"",
    "mtime": "2025-07-27T14:44:54.235Z",
    "size": 752,
    "path": "../public/_nuxt/footer.alx3ifP-.css"
  },
  "/_nuxt/Footer.CEyqvAb3.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1727-USyDcVp+j2MPVbZfrqWZQMZtLcg\"",
    "mtime": "2025-07-27T14:44:54.206Z",
    "size": 5927,
    "path": "../public/_nuxt/Footer.CEyqvAb3.css"
  },
  "/_nuxt/fuwu-background.Bb0O4vVn.jpg": {
    "type": "image/jpeg",
    "etag": "\"1481b-cqr8soQFkh/255LR5+TcBfvNfvQ\"",
    "mtime": "2025-07-27T14:44:54.197Z",
    "size": 83995,
    "path": "../public/_nuxt/fuwu-background.Bb0O4vVn.jpg"
  },
  "/_nuxt/g12iVWfG.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"17c-dxKIWfiB6GQBbU4uXV++Ncpr1wY\"",
    "mtime": "2025-07-27T14:44:54.290Z",
    "size": 380,
    "path": "../public/_nuxt/g12iVWfG.js"
  },
  "/_nuxt/game_banner-97cf5dc2.pV1cVMBu.jpg": {
    "type": "image/jpeg",
    "etag": "\"aa93-XSjgr9anGSGDAikFD5W5lVEEw90\"",
    "mtime": "2025-07-27T14:44:54.197Z",
    "size": 43667,
    "path": "../public/_nuxt/game_banner-97cf5dc2.pV1cVMBu.jpg"
  },
  "/_nuxt/gxRauXSf.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d6-wZDiWjRzba2vX8hM4YMtVMKWkUE\"",
    "mtime": "2025-07-27T14:44:54.316Z",
    "size": 214,
    "path": "../public/_nuxt/gxRauXSf.js"
  },
  "/_nuxt/HeCHLkIW.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"8ce-eye6GIfIqPmy6wJ1s4eEuRNwUuE\"",
    "mtime": "2025-07-27T14:44:54.295Z",
    "size": 2254,
    "path": "../public/_nuxt/HeCHLkIW.js"
  },
  "/_nuxt/HFYmI1o-.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1652-ppZDwX3ZpqUUfX2xjhsXTvw/PCQ\"",
    "mtime": "2025-07-27T14:44:54.288Z",
    "size": 5714,
    "path": "../public/_nuxt/HFYmI1o-.js"
  },
  "/_nuxt/hlYyaAA4.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.251Z",
    "size": 158,
    "path": "../public/_nuxt/hlYyaAA4.js"
  },
  "/_nuxt/HtNIZos3.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"664-6LlggUb4AShTC2qocHACyCL2+cs\"",
    "mtime": "2025-07-27T14:44:54.257Z",
    "size": 1636,
    "path": "../public/_nuxt/HtNIZos3.js"
  },
  "/_nuxt/i8pbjfuU.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.333Z",
    "size": 158,
    "path": "../public/_nuxt/i8pbjfuU.js"
  },
  "/_nuxt/iHeader.ClhT5VZF.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"23b-KPWWrtbZEtofzoOVQxvy5rBfP4s\"",
    "mtime": "2025-07-27T14:44:54.224Z",
    "size": 571,
    "path": "../public/_nuxt/iHeader.ClhT5VZF.css"
  },
  "/_nuxt/iMain.SHWsSR8m.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"69-7YbDf4B+hslS9SzCGLoCnSVFkP0\"",
    "mtime": "2025-07-27T14:44:54.227Z",
    "size": 105,
    "path": "../public/_nuxt/iMain.SHWsSR8m.css"
  },
  "/_nuxt/index.BFjYuWBW.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"a11d-kqRPjXKBGfZ4cMOYrUtrzjBpZ5Y\"",
    "mtime": "2025-07-27T14:44:54.214Z",
    "size": 41245,
    "path": "../public/_nuxt/index.BFjYuWBW.css"
  },
  "/_nuxt/JgbbgtY-.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.246Z",
    "size": 158,
    "path": "../public/_nuxt/JgbbgtY-.js"
  },
  "/_nuxt/JjgLVFyY.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d3-+MNUrOZS/9USP4Y58JRP0LIM+nk\"",
    "mtime": "2025-07-27T14:44:54.301Z",
    "size": 211,
    "path": "../public/_nuxt/JjgLVFyY.js"
  },
  "/_nuxt/jk03mqKS.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.274Z",
    "size": 158,
    "path": "../public/_nuxt/jk03mqKS.js"
  },
  "/_nuxt/JNylrUzK.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"14b7-qtesAYeA+FPibYn5eo4R41JeTLQ\"",
    "mtime": "2025-07-27T14:44:54.287Z",
    "size": 5303,
    "path": "../public/_nuxt/JNylrUzK.js"
  },
  "/_nuxt/K3HvgrPs.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"195-P1T6uVC3ELgNzoepNvsbjyjo70c\"",
    "mtime": "2025-07-27T14:44:54.329Z",
    "size": 405,
    "path": "../public/_nuxt/K3HvgrPs.js"
  },
  "/_nuxt/KAnli3Jq.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4b5-NJ5MyiWTTde+wcrvgC7EMMEuHoU\"",
    "mtime": "2025-07-27T14:44:54.281Z",
    "size": 1205,
    "path": "../public/_nuxt/KAnli3Jq.js"
  },
  "/_nuxt/KmHpE-QE.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9eff4-aBwi8v1/KHWTWYhtUZ00SvGOxlQ\"",
    "mtime": "2025-07-27T14:44:54.284Z",
    "size": 651252,
    "path": "../public/_nuxt/KmHpE-QE.js"
  },
  "/_nuxt/l0sNRNKZ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1-rcg7GeeTSRscbqD9i0bNnzLlkvw\"",
    "mtime": "2025-07-27T14:44:54.256Z",
    "size": 1,
    "path": "../public/_nuxt/l0sNRNKZ.js"
  },
  "/_nuxt/LB-GFbGJ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"915-TvcEtvTNVHYQSgSMTz2gXiJ+R6A\"",
    "mtime": "2025-07-27T14:44:54.285Z",
    "size": 2325,
    "path": "../public/_nuxt/LB-GFbGJ.js"
  },
  "/_nuxt/lDN-ct2m.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"45e6-PgVLzOqybqAJaF26D4LwihptrgA\"",
    "mtime": "2025-07-27T14:44:54.254Z",
    "size": 17894,
    "path": "../public/_nuxt/lDN-ct2m.js"
  },
  "/_nuxt/left-brand.70jAhvdK.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2fd-Btq7ChVgSt7IFD+AU2o//oORdPY\"",
    "mtime": "2025-07-27T14:44:54.238Z",
    "size": 765,
    "path": "../public/_nuxt/left-brand.70jAhvdK.css"
  },
  "/_nuxt/left-brand.CR-Cz7N-.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2fd-+22AsIPHO2W8O2WhGEM/8OrMqDw\"",
    "mtime": "2025-07-27T14:44:54.229Z",
    "size": 765,
    "path": "../public/_nuxt/left-brand.CR-Cz7N-.css"
  },
  "/_nuxt/left-brand.DxjCjaDn.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2fd-HxKuLMYgRdmTm34URIJo1u/jFyQ\"",
    "mtime": "2025-07-27T14:44:54.228Z",
    "size": 765,
    "path": "../public/_nuxt/left-brand.DxjCjaDn.css"
  },
  "/_nuxt/livePay.DnIhFq7R.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"129-siw/+AXFPO6X/X0AWx0dwC1e/QU\"",
    "mtime": "2025-07-27T14:44:54.216Z",
    "size": 297,
    "path": "../public/_nuxt/livePay.DnIhFq7R.css"
  },
  "/_nuxt/livePayHistory.D9F1uKMv.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1ac-FgP1NAT66G0V424jaqxbBg1C3BU\"",
    "mtime": "2025-07-27T14:44:54.216Z",
    "size": 428,
    "path": "../public/_nuxt/livePayHistory.D9F1uKMv.css"
  },
  "/_nuxt/login-by-phone.5lL_JbhB.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"63b-YtNuZQP9HHfqLdaD74T3wqSQlpY\"",
    "mtime": "2025-07-27T14:44:54.229Z",
    "size": 1595,
    "path": "../public/_nuxt/login-by-phone.5lL_JbhB.css"
  },
  "/_nuxt/login-by-phone.BsArwXwg.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"63b-2ZPUwc/UK4DZlVsjjBVWI2PfGng\"",
    "mtime": "2025-07-27T14:44:54.228Z",
    "size": 1595,
    "path": "../public/_nuxt/login-by-phone.BsArwXwg.css"
  },
  "/_nuxt/login-by-pwd.CN3aAU9Y.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"633-5rppYgCiaKBzcoNz5YuldVEkogQ\"",
    "mtime": "2025-07-27T14:44:54.228Z",
    "size": 1587,
    "path": "../public/_nuxt/login-by-pwd.CN3aAU9Y.css"
  },
  "/_nuxt/login-by-pwd.DLxYPICr.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"633-adxI9IP08f8CgEL+07a/uBt3UzM\"",
    "mtime": "2025-07-27T14:44:54.230Z",
    "size": 1587,
    "path": "../public/_nuxt/login-by-pwd.DLxYPICr.css"
  },
  "/_nuxt/login-by-wx.BUgATrVh.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2ee-1QY9aSaCIOc5TiCcDuQYGCo1Szw\"",
    "mtime": "2025-07-27T14:44:54.228Z",
    "size": 750,
    "path": "../public/_nuxt/login-by-wx.BUgATrVh.css"
  },
  "/_nuxt/login-by-wx.DuyGFk1u.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2ee-3zvDVHdc26uMNNwv8lwZlOBFGME\"",
    "mtime": "2025-07-27T14:44:54.230Z",
    "size": 750,
    "path": "../public/_nuxt/login-by-wx.DuyGFk1u.css"
  },
  "/_nuxt/login-form.77V9pHeT.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"294-ww7xLRYnN4eEK6Cp8+TPfyPzgss\"",
    "mtime": "2025-07-27T14:44:54.231Z",
    "size": 660,
    "path": "../public/_nuxt/login-form.77V9pHeT.css"
  },
  "/_nuxt/login-form.B8sUM9o8.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"294-r4uPaGUtBfHB5sTQoMUvZYMuRus\"",
    "mtime": "2025-07-27T14:44:54.228Z",
    "size": 660,
    "path": "../public/_nuxt/login-form.B8sUM9o8.css"
  },
  "/_nuxt/lxvryp2e.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"296b-oFO/krmHvlRi1az63zPCl1COF9Q\"",
    "mtime": "2025-07-27T14:44:54.258Z",
    "size": 10603,
    "path": "../public/_nuxt/lxvryp2e.js"
  },
  "/_nuxt/L_db688s.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.288Z",
    "size": 158,
    "path": "../public/_nuxt/L_db688s.js"
  },
  "/_nuxt/m-LzOVS6.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.311Z",
    "size": 158,
    "path": "../public/_nuxt/m-LzOVS6.js"
  },
  "/_nuxt/m1.DzvmCsh-.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"11b3-N7TjBhzpxG0Q3pP50cWmDhc/Uf0\"",
    "mtime": "2025-07-27T14:44:54.221Z",
    "size": 4531,
    "path": "../public/_nuxt/m1.DzvmCsh-.css"
  },
  "/_nuxt/m2.BSk-exSB.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"24-X+IKf0gFc99SFj+gDGCxsyxQ2fI\"",
    "mtime": "2025-07-27T14:44:54.221Z",
    "size": 36,
    "path": "../public/_nuxt/m2.BSk-exSB.css"
  },
  "/_nuxt/m3.B96Rd_In.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"441-DybtkAmSBJQoeQuJ+/TLqSeJLBs\"",
    "mtime": "2025-07-27T14:44:54.221Z",
    "size": 1089,
    "path": "../public/_nuxt/m3.B96Rd_In.css"
  },
  "/_nuxt/m4.4vMPGeRI.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"60-kLYLQ9C3s84yeA3Ic8Ze6j5cOEw\"",
    "mtime": "2025-07-27T14:44:54.221Z",
    "size": 96,
    "path": "../public/_nuxt/m4.4vMPGeRI.css"
  },
  "/_nuxt/m7.DDta-2R0.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"b9-xHKhJ0imdXUu46UudmPiI1e56+s\"",
    "mtime": "2025-07-27T14:44:54.221Z",
    "size": 185,
    "path": "../public/_nuxt/m7.DDta-2R0.css"
  },
  "/_nuxt/m8.BIBFNHpq.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"b1-LBCfsjpT4eU+JbC1PSSrKPHnZm0\"",
    "mtime": "2025-07-27T14:44:54.221Z",
    "size": 177,
    "path": "../public/_nuxt/m8.BIBFNHpq.css"
  },
  "/_nuxt/m9.D87FFEb6.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1f6-MvlAcBFZnMDFHrURNUgLWii0Kp4\"",
    "mtime": "2025-07-27T14:44:54.221Z",
    "size": 502,
    "path": "../public/_nuxt/m9.D87FFEb6.css"
  },
  "/_nuxt/mainB.DQJ-GbAZ.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"9dc-Xfz/IitmhyH9j2Hpmz4awXUQiA0\"",
    "mtime": "2025-07-27T14:44:54.228Z",
    "size": 2524,
    "path": "../public/_nuxt/mainB.DQJ-GbAZ.css"
  },
  "/_nuxt/mainM.WEb_2Shl.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"5f8-Y/ieSaA8x/75PQdI+vG/pFnHpAc\"",
    "mtime": "2025-07-27T14:44:54.228Z",
    "size": 1528,
    "path": "../public/_nuxt/mainM.WEb_2Shl.css"
  },
  "/_nuxt/maintop.DvoiuotK.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"d0a-syBHXQcrlCXLu+R4VHNBo8HmXk8\"",
    "mtime": "2025-07-27T14:44:54.228Z",
    "size": 3338,
    "path": "../public/_nuxt/maintop.DvoiuotK.css"
  },
  "/_nuxt/mJ5v5SUZ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a0-mEZ41C9KTNR6I0YjNgG56wCoKM0\"",
    "mtime": "2025-07-27T14:44:54.301Z",
    "size": 160,
    "path": "../public/_nuxt/mJ5v5SUZ.js"
  },
  "/_nuxt/mobile_banner-d07c2edf.Dgy4Uf4P.jpg": {
    "type": "image/jpeg",
    "etag": "\"bfdf-swsB4MjzVvZlIyxjxpI8SfSw000\"",
    "mtime": "2025-07-27T14:44:54.197Z",
    "size": 49119,
    "path": "../public/_nuxt/mobile_banner-d07c2edf.Dgy4Uf4P.jpg"
  },
  "/_nuxt/msg-dialog.CHiz4Uuo.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"f7b-BO8MHZoTuiYxfqWP3blUutiOPdk\"",
    "mtime": "2025-07-27T14:44:54.221Z",
    "size": 3963,
    "path": "../public/_nuxt/msg-dialog.CHiz4Uuo.css"
  },
  "/_nuxt/my-container.CJgP3uwg.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"4ea-XFddJac1YSig79xat46rDniSB44\"",
    "mtime": "2025-07-27T14:44:54.242Z",
    "size": 1258,
    "path": "../public/_nuxt/my-container.CJgP3uwg.css"
  },
  "/_nuxt/MywVHrCt.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"25d5-if2M5a+BDl+y4na/nuGd9sxW6SQ\"",
    "mtime": "2025-07-27T14:44:54.299Z",
    "size": 9685,
    "path": "../public/_nuxt/MywVHrCt.js"
  },
  "/_nuxt/NetworkConfiguration-dialog.C8co6fxF.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"a9-nEiPn4Hfpol2fk+jFUmTdLHS+MQ\"",
    "mtime": "2025-07-27T14:44:54.221Z",
    "size": 169,
    "path": "../public/_nuxt/NetworkConfiguration-dialog.C8co6fxF.css"
  },
  "/_nuxt/nkFNNQ_c.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"54c-AOzUVTGMjWvaghkUcJDPS1kPzn4\"",
    "mtime": "2025-07-27T14:44:54.277Z",
    "size": 1356,
    "path": "../public/_nuxt/nkFNNQ_c.js"
  },
  "/_nuxt/O7L_y5xE.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"525-M7yJVpCt1bU1Bj2k/nNlSjRS7TE\"",
    "mtime": "2025-07-27T14:44:54.314Z",
    "size": 1317,
    "path": "../public/_nuxt/O7L_y5xE.js"
  },
  "/_nuxt/Odzdo2wh.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5af-lBZZehl7y1wvyVkl0rOlLPVWNaU\"",
    "mtime": "2025-07-27T14:44:54.270Z",
    "size": 1455,
    "path": "../public/_nuxt/Odzdo2wh.js"
  },
  "/_nuxt/order-detial.eNNMQgtn.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"80-W2BEOR+t52w2ZX4+4qQXH/ILa0s\"",
    "mtime": "2025-07-27T14:44:54.215Z",
    "size": 128,
    "path": "../public/_nuxt/order-detial.eNNMQgtn.css"
  },
  "/_nuxt/order-table.Cc4A9zn5.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"5f9-AHmQzba2DkyBx4WC39tBD51lzJ8\"",
    "mtime": "2025-07-27T14:44:54.215Z",
    "size": 1529,
    "path": "../public/_nuxt/order-table.Cc4A9zn5.css"
  },
  "/_nuxt/OUV2P6r_.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.248Z",
    "size": 158,
    "path": "../public/_nuxt/OUV2P6r_.js"
  },
  "/_nuxt/OW4gvG8B.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1624-OaZ/sr9n2DT6XBsAEDvO/rtXESs\"",
    "mtime": "2025-07-27T14:44:54.316Z",
    "size": 5668,
    "path": "../public/_nuxt/OW4gvG8B.js"
  },
  "/_nuxt/personal.CXZYoFip.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1bb-vHHDVrBmX57INIArGC1hz+xpuS4\"",
    "mtime": "2025-07-27T14:44:54.221Z",
    "size": 443,
    "path": "../public/_nuxt/personal.CXZYoFip.css"
  },
  "/_nuxt/Pfr-l5td.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"381a-vus8soLZdH0GrUk7gH4etCU2kYo\"",
    "mtime": "2025-07-27T14:44:54.255Z",
    "size": 14362,
    "path": "../public/_nuxt/Pfr-l5td.js"
  },
  "/_nuxt/PromotionalBackground.F5k9AhmN.png": {
    "type": "image/png",
    "etag": "\"2da5e-D7TLLaingZR7CsN0goRuwlsQ3bo\"",
    "mtime": "2025-07-27T14:44:54.197Z",
    "size": 186974,
    "path": "../public/_nuxt/PromotionalBackground.F5k9AhmN.png"
  },
  "/_nuxt/PuvG0xt2.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.271Z",
    "size": 158,
    "path": "../public/_nuxt/PuvG0xt2.js"
  },
  "/_nuxt/PWV1z8Ru.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1fd2-mriIw4Pm9n7JBRu6Nx9RcChj300\"",
    "mtime": "2025-07-27T14:44:54.288Z",
    "size": 8146,
    "path": "../public/_nuxt/PWV1z8Ru.js"
  },
  "/_nuxt/qX4npD5A.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1c4f-s8C9s26Ona3MXAWLrmHYz0ANe3c\"",
    "mtime": "2025-07-27T14:44:54.310Z",
    "size": 7247,
    "path": "../public/_nuxt/qX4npD5A.js"
  },
  "/_nuxt/region.CpdETT23.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"b4-1Fz6x4cN8dklSrGMk5E2APNrYEU\"",
    "mtime": "2025-07-27T14:44:54.234Z",
    "size": 180,
    "path": "../public/_nuxt/region.CpdETT23.css"
  },
  "/_nuxt/region.h2LHFsVA.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2dd-MvLhi46KzQHIQ97YQKfgN1lp460\"",
    "mtime": "2025-07-27T14:44:54.236Z",
    "size": 733,
    "path": "../public/_nuxt/region.h2LHFsVA.css"
  },
  "/_nuxt/regist-form.CLdUkHVq.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"24c-+JD5iNTqeVbOK7HsoClKjHgkR7U\"",
    "mtime": "2025-07-27T14:44:54.242Z",
    "size": 588,
    "path": "../public/_nuxt/regist-form.CLdUkHVq.css"
  },
  "/_nuxt/regist-form.W1_tvKcq.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"683-hp+jBAdGV80kxxBmk28RSgwgv8Y\"",
    "mtime": "2025-07-27T14:44:54.242Z",
    "size": 1667,
    "path": "../public/_nuxt/regist-form.W1_tvKcq.css"
  },
  "/_nuxt/reinstall-server.BhvP3XGf.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"237-qNA0ptq64a9KEyPlzJnFGBqyvnE\"",
    "mtime": "2025-07-27T14:44:54.214Z",
    "size": 567,
    "path": "../public/_nuxt/reinstall-server.BhvP3XGf.css"
  },
  "/_nuxt/resetPws.DkVs2CvQ.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"237-MZnqpntJqQm7bjLDVhjaxP3IL0k\"",
    "mtime": "2025-07-27T14:44:54.214Z",
    "size": 567,
    "path": "../public/_nuxt/resetPws.DkVs2CvQ.css"
  },
  "/_nuxt/rOTTrr17.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9c436-epGI6vCI1jmYTIbIGAb7K+GsxSo\"",
    "mtime": "2025-07-27T14:44:54.244Z",
    "size": 640054,
    "path": "../public/_nuxt/rOTTrr17.js"
  },
  "/_nuxt/rPKcNqo-.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1fe-ZHbSCjZelftTnWNUcXO/aZnyCxw\"",
    "mtime": "2025-07-27T14:44:54.254Z",
    "size": 510,
    "path": "../public/_nuxt/rPKcNqo-.js"
  },
  "/_nuxt/ruMlA8El.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"7a-FWZuz8avlUZMZhROkS7v+2639ts\"",
    "mtime": "2025-07-27T14:44:54.330Z",
    "size": 122,
    "path": "../public/_nuxt/ruMlA8El.js"
  },
  "/_nuxt/RWxI7A4n.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2605-+o59lctbe26nj7vAt+csA8DS/+0\"",
    "mtime": "2025-07-27T14:44:54.265Z",
    "size": 9733,
    "path": "../public/_nuxt/RWxI7A4n.js"
  },
  "/_nuxt/safe.C6xSkFiR.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"110-g6+LGA+fk50g3wcRTZu8CAVRQqI\"",
    "mtime": "2025-07-27T14:44:54.221Z",
    "size": 272,
    "path": "../public/_nuxt/safe.C6xSkFiR.css"
  },
  "/_nuxt/sChMdFL0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"475-hI+Irq1421NladgemX+5C3VY/Sw\"",
    "mtime": "2025-07-27T14:44:54.306Z",
    "size": 1141,
    "path": "../public/_nuxt/sChMdFL0.js"
  },
  "/_nuxt/server-footer.PPURWD7Z.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2df-qHp+o6fK5U9gWWykEs2VuImhc7I\"",
    "mtime": "2025-07-27T14:44:54.234Z",
    "size": 735,
    "path": "../public/_nuxt/server-footer.PPURWD7Z.css"
  },
  "/_nuxt/server-table.D5rtQD3B.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"41a-kWwfJ99qLy1nE22xS/H5iG7XKqo\"",
    "mtime": "2025-07-27T14:44:54.198Z",
    "size": 1050,
    "path": "../public/_nuxt/server-table.D5rtQD3B.css"
  },
  "/_nuxt/service-error.ByZIPmgv.svg": {
    "type": "image/svg+xml",
    "etag": "\"12750-Bm6qcGIfXu+I+SfTLPW7MjrY7as\"",
    "mtime": "2025-07-27T14:44:54.198Z",
    "size": 75600,
    "path": "../public/_nuxt/service-error.ByZIPmgv.svg"
  },
  "/_nuxt/service-list-table.D1dMBwO8.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1e0-EiNPrGU+W7QJtCIwkyRNeEF/f20\"",
    "mtime": "2025-07-27T14:44:54.223Z",
    "size": 480,
    "path": "../public/_nuxt/service-list-table.D1dMBwO8.css"
  },
  "/_nuxt/sRYK2wCo.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.243Z",
    "size": 158,
    "path": "../public/_nuxt/sRYK2wCo.js"
  },
  "/_nuxt/style.eeU_1Ohb.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"7f4-cE1h01jQI9R8JXzK9tgLiRMbtYM\"",
    "mtime": "2025-07-27T14:44:54.215Z",
    "size": 2036,
    "path": "../public/_nuxt/style.eeU_1Ohb.css"
  },
  "/_nuxt/system.C8LpkBeO.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"b4-DME7RaXIuBfX1saNcSbkQaW0vNI\"",
    "mtime": "2025-07-27T14:44:54.236Z",
    "size": 180,
    "path": "../public/_nuxt/system.C8LpkBeO.css"
  },
  "/_nuxt/system.D53iyVK7.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"b4-lQ39c+3nE98HpnRAHOP3ddjO2b4\"",
    "mtime": "2025-07-27T14:44:54.234Z",
    "size": 180,
    "path": "../public/_nuxt/system.D53iyVK7.css"
  },
  "/_nuxt/table.C8H04Ra6.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1ac-mWUusIH6fKg2e8aTk062812wKaA\"",
    "mtime": "2025-07-27T14:44:54.206Z",
    "size": 428,
    "path": "../public/_nuxt/table.C8H04Ra6.css"
  },
  "/_nuxt/template1.B5EhA8KZ.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-nnT7k9W6j8UtSpBEcrJjWAz0oYQ\"",
    "mtime": "2025-07-27T14:44:54.206Z",
    "size": 83,
    "path": "../public/_nuxt/template1.B5EhA8KZ.css"
  },
  "/_nuxt/template1.BcXOYPkq.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-CEr/ChzxWj1vzKZGIuSD0FYpfmg\"",
    "mtime": "2025-07-27T14:44:54.198Z",
    "size": 83,
    "path": "../public/_nuxt/template1.BcXOYPkq.css"
  },
  "/_nuxt/template1.BGz9RISQ.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-erV7F7uGAcHlP3VnZ08hGwO9erQ\"",
    "mtime": "2025-07-27T14:44:54.221Z",
    "size": 83,
    "path": "../public/_nuxt/template1.BGz9RISQ.css"
  },
  "/_nuxt/template1.BvEXhGLu.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"11db-8SYUMhJVUUF02469l5fQgyU/UwI\"",
    "mtime": "2025-07-27T14:44:54.198Z",
    "size": 4571,
    "path": "../public/_nuxt/template1.BvEXhGLu.css"
  },
  "/_nuxt/template1.BwUfQw8s.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"f9-dI4XWtgFicG4UOsalQjEo18YYBU\"",
    "mtime": "2025-07-27T14:44:54.234Z",
    "size": 249,
    "path": "../public/_nuxt/template1.BwUfQw8s.css"
  },
  "/_nuxt/template1.BXRed6oG.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-8PlkR0HlexKVOCegTatxB9TOKJc\"",
    "mtime": "2025-07-27T14:44:54.205Z",
    "size": 83,
    "path": "../public/_nuxt/template1.BXRed6oG.css"
  },
  "/_nuxt/template1.C0E4tpRb.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-eQcUB2RNdrnYp+D0qR1czCRW7Ks\"",
    "mtime": "2025-07-27T14:44:54.215Z",
    "size": 83,
    "path": "../public/_nuxt/template1.C0E4tpRb.css"
  },
  "/_nuxt/template1.C3bEcknW.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-XW+c3rTcvgiMPD315KU+d5cVYFo\"",
    "mtime": "2025-07-27T14:44:54.228Z",
    "size": 83,
    "path": "../public/_nuxt/template1.C3bEcknW.css"
  },
  "/_nuxt/template1.CeonsTSA.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"753-lC9bodhOKjeR7RpnuMkTLOundw8\"",
    "mtime": "2025-07-27T14:44:54.237Z",
    "size": 1875,
    "path": "../public/_nuxt/template1.CeonsTSA.css"
  },
  "/_nuxt/template1.CEQsMt8e.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-km9fULkLeEJ5OOTIAKzMdSBeqo8\"",
    "mtime": "2025-07-27T14:44:54.221Z",
    "size": 83,
    "path": "../public/_nuxt/template1.CEQsMt8e.css"
  },
  "/_nuxt/template1.CEuQELBx.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-XYFULKwXvSgqSBfNR6r/X/zUHT4\"",
    "mtime": "2025-07-27T14:44:54.215Z",
    "size": 83,
    "path": "../public/_nuxt/template1.CEuQELBx.css"
  },
  "/_nuxt/template1.Cg36jgSW.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"f9-IkRTXus7pkcMNgaij7SnAFR6oPk\"",
    "mtime": "2025-07-27T14:44:54.228Z",
    "size": 249,
    "path": "../public/_nuxt/template1.Cg36jgSW.css"
  },
  "/_nuxt/template1.DDO6QmQp.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-xpyVIWJ2sNZXrgCrIrh4PXJaTck\"",
    "mtime": "2025-07-27T14:44:54.216Z",
    "size": 83,
    "path": "../public/_nuxt/template1.DDO6QmQp.css"
  },
  "/_nuxt/template1.DHek2L2d.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-BZA8svf3K8EElS0x4StwiISZL/A\"",
    "mtime": "2025-07-27T14:44:54.223Z",
    "size": 83,
    "path": "../public/_nuxt/template1.DHek2L2d.css"
  },
  "/_nuxt/template1.DyJwlPwS.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-vzePNhOk8CkF8RCBri2LnnrJ83U\"",
    "mtime": "2025-07-27T14:44:54.198Z",
    "size": 83,
    "path": "../public/_nuxt/template1.DyJwlPwS.css"
  },
  "/_nuxt/template1.G_XZ9WjG.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-hpggbMXS/zJT33fCMrX6mBLeS3U\"",
    "mtime": "2025-07-27T14:44:54.221Z",
    "size": 83,
    "path": "../public/_nuxt/template1.G_XZ9WjG.css"
  },
  "/_nuxt/template1.p75_zKOi.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"f9-Vzrg7thlRSFsmWwJg67MAaR5uKU\"",
    "mtime": "2025-07-27T14:44:54.242Z",
    "size": 249,
    "path": "../public/_nuxt/template1.p75_zKOi.css"
  },
  "/_nuxt/template1.vFjIlSrx.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"753-812E3yi0iLmfWyTohVZLWyjckHo\"",
    "mtime": "2025-07-27T14:44:54.234Z",
    "size": 1875,
    "path": "../public/_nuxt/template1.vFjIlSrx.css"
  },
  "/_nuxt/template1._iHuS0zI.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"53-deMhrfXv+5A+yz2urZ8cvH83MXI\"",
    "mtime": "2025-07-27T14:44:54.218Z",
    "size": 83,
    "path": "../public/_nuxt/template1._iHuS0zI.css"
  },
  "/_nuxt/transferDialog.BiiLOMiR.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"32-4aVOZiiYLjtPiTR0+WJ6bLKayA0\"",
    "mtime": "2025-07-27T14:44:54.214Z",
    "size": 50,
    "path": "../public/_nuxt/transferDialog.BiiLOMiR.css"
  },
  "/_nuxt/transferList.DoU8uSrK.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1e0-qbHC/FyNyQ1B0/cqvpqgKPLsiZk\"",
    "mtime": "2025-07-27T14:44:54.223Z",
    "size": 480,
    "path": "../public/_nuxt/transferList.DoU8uSrK.css"
  },
  "/_nuxt/U8wdSkpa.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"b73-uZ28XQHFuzqSA/FZDy5QXv+T0OY\"",
    "mtime": "2025-07-27T14:44:54.302Z",
    "size": 2931,
    "path": "../public/_nuxt/U8wdSkpa.js"
  },
  "/_nuxt/UkjGYQLS.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5d7-kxaoLalWAnsqAfxUNZVswdPzoWc\"",
    "mtime": "2025-07-27T14:44:54.282Z",
    "size": 1495,
    "path": "../public/_nuxt/UkjGYQLS.js"
  },
  "/_nuxt/userInfo.DT64xj-v.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"727-yEhU/JZ6SHN+dWr35Q4j6P4qhg0\"",
    "mtime": "2025-07-27T14:44:54.198Z",
    "size": 1831,
    "path": "../public/_nuxt/userInfo.DT64xj-v.css"
  },
  "/_nuxt/useWindow.CoEb_xSs.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"15dc-To1FHJQBGDiiz6iIwmUgwXXSvqI\"",
    "mtime": "2025-07-27T14:44:54.216Z",
    "size": 5596,
    "path": "../public/_nuxt/useWindow.CoEb_xSs.css"
  },
  "/_nuxt/uSkM_4pu.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2a05-jXcyl/Q+zkeluCmVRBlHiQ677ZQ\"",
    "mtime": "2025-07-27T14:44:54.249Z",
    "size": 10757,
    "path": "../public/_nuxt/uSkM_4pu.js"
  },
  "/_nuxt/vDMfSjRH.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a0-mEZ41C9KTNR6I0YjNgG56wCoKM0\"",
    "mtime": "2025-07-27T14:44:54.297Z",
    "size": 160,
    "path": "../public/_nuxt/vDMfSjRH.js"
  },
  "/_nuxt/VrVrGzsT.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"e0-Bgsg88Kk63k9l6N747eUQJSh4ls\"",
    "mtime": "2025-07-27T14:44:54.335Z",
    "size": 224,
    "path": "../public/_nuxt/VrVrGzsT.js"
  },
  "/_nuxt/web-deploy.BsYY94xU.png": {
    "type": "image/png",
    "etag": "\"c930-+SvXTQ0mR8jm8Mq+hMC1ucOvxRI\"",
    "mtime": "2025-07-27T14:44:54.197Z",
    "size": 51504,
    "path": "../public/_nuxt/web-deploy.BsYY94xU.png"
  },
  "/_nuxt/web_banner-7f0fb408.BFfypcec.jpg": {
    "type": "image/jpeg",
    "etag": "\"1019e-3XgYXbBO2MhnX8bBya99asPHM6I\"",
    "mtime": "2025-07-27T14:44:54.197Z",
    "size": 65950,
    "path": "../public/_nuxt/web_banner-7f0fb408.BFfypcec.jpg"
  },
  "/_nuxt/Workorder.xwb5hmG2.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"4f9-HaSE3NvViKG9CG78GzHbT9PqjEE\"",
    "mtime": "2025-07-27T14:44:54.221Z",
    "size": 1273,
    "path": "../public/_nuxt/Workorder.xwb5hmG2.css"
  },
  "/_nuxt/WsOP-M5e.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9e-bLPasr/N/n6FXt0YkgRZQt4nfcI\"",
    "mtime": "2025-07-27T14:44:54.290Z",
    "size": 158,
    "path": "../public/_nuxt/WsOP-M5e.js"
  },
  "/_nuxt/WvJJBv2D.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d61b-BxGZsxZV52KLl5N+4SsB4ypKZpg\"",
    "mtime": "2025-07-27T14:44:54.269Z",
    "size": 54811,
    "path": "../public/_nuxt/WvJJBv2D.js"
  },
  "/_nuxt/wx-callback.Blaxjhhw.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"f3-fL0dF1OIZj+PQcrH+80j6VZaXYQ\"",
    "mtime": "2025-07-27T14:44:54.242Z",
    "size": 243,
    "path": "../public/_nuxt/wx-callback.Blaxjhhw.css"
  },
  "/_nuxt/wx-login.DTyobf1k.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"63b-VRNqyoKJ/0xtFc1EpRTZdd2NQ1g\"",
    "mtime": "2025-07-27T14:44:54.242Z",
    "size": 1595,
    "path": "../public/_nuxt/wx-login.DTyobf1k.css"
  },
  "/_nuxt/wx-register.8P66HTqz.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"683-a88Ssoag219VW20qv47D073Qe1k\"",
    "mtime": "2025-07-27T14:44:54.242Z",
    "size": 1667,
    "path": "../public/_nuxt/wx-register.8P66HTqz.css"
  },
  "/_nuxt/wxTips.D_Y4mqwz.png": {
    "type": "image/png",
    "etag": "\"1ea01-KNbWiAOcTZOFNdfIzPAehV86g8k\"",
    "mtime": "2025-07-27T14:44:54.198Z",
    "size": 125441,
    "path": "../public/_nuxt/wxTips.D_Y4mqwz.png"
  },
  "/_nuxt/X2MYNync.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"187-0H1gJeJn4aYvboL3iRTlQkM2j2I\"",
    "mtime": "2025-07-27T14:44:54.271Z",
    "size": 391,
    "path": "../public/_nuxt/X2MYNync.js"
  },
  "/_nuxt/XCHQw0Sd.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1227-acOzuiea01Dn/otaAPSFPfcfXsc\"",
    "mtime": "2025-07-27T14:44:54.309Z",
    "size": 4647,
    "path": "../public/_nuxt/XCHQw0Sd.js"
  },
  "/_nuxt/XK85KnEQ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"18b-EJrqU5wKibY1FCs73ac79IpDcJo\"",
    "mtime": "2025-07-27T14:44:54.274Z",
    "size": 395,
    "path": "../public/_nuxt/XK85KnEQ.js"
  },
  "/_nuxt/XxtnzB7g.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"6d2-ILOPwxsvYFaYwHUr/em+HnYf/d8\"",
    "mtime": "2025-07-27T14:44:54.275Z",
    "size": 1746,
    "path": "../public/_nuxt/XxtnzB7g.js"
  },
  "/_nuxt/XY12UdG1.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"92-kev9yW9ulXWSfh2sbHJueN2+sY4\"",
    "mtime": "2025-07-27T14:44:54.263Z",
    "size": 146,
    "path": "../public/_nuxt/XY12UdG1.js"
  },
  "/_nuxt/builds/latest.json": {
    "type": "application/json",
    "etag": "\"47-thlWyKeg47E8s/2GVqeDNpg2CrI\"",
    "mtime": "2025-07-27T14:45:29.626Z",
    "size": 71,
    "path": "../public/_nuxt/builds/latest.json"
  },
  "/_nuxt/builds/meta/fd60578f-ecee-40c4-a52b-68f622f7aba1.json": {
    "type": "application/json",
    "etag": "\"8b-l5x5XvN3odoJ3W3afGPXpFLD5FI\"",
    "mtime": "2025-07-27T14:45:29.626Z",
    "size": 139,
    "path": "../public/_nuxt/builds/meta/fd60578f-ecee-40c4-a52b-68f622f7aba1.json"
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
const resolve = function(...arguments_) {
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
  return promises.readFile(resolve(serverDir, assets[id].path))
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
const _f4b49z = eventHandler((event) => {
  if (event.method && !METHODS.has(event.method)) {
    return;
  }
  let id = decodePath(
    withLeadingSlash(withoutTrailingSlash(parseURL(event.path).pathname))
  );
  let asset;
  const encodingHeader = String(
    getRequestHeader(event, "accept-encoding") || ""
  );
  const encodings = [
    ...encodingHeader.split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(),
    ""
  ];
  if (encodings.length > 1) {
    setResponseHeader(event, "Vary", "Accept-Encoding");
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
  const ifNotMatch = getRequestHeader(event, "if-none-match") === asset.etag;
  if (ifNotMatch) {
    setResponseStatus(event, 304, "Not Modified");
    return "";
  }
  const ifModifiedSinceH = getRequestHeader(event, "if-modified-since");
  const mtimeDate = new Date(asset.mtime);
  if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
    setResponseStatus(event, 304, "Not Modified");
    return "";
  }
  if (asset.type && !getResponseHeader(event, "Content-Type")) {
    setResponseHeader(event, "Content-Type", asset.type);
  }
  if (asset.etag && !getResponseHeader(event, "ETag")) {
    setResponseHeader(event, "ETag", asset.etag);
  }
  if (asset.mtime && !getResponseHeader(event, "Last-Modified")) {
    setResponseHeader(event, "Last-Modified", mtimeDate.toUTCString());
  }
  if (asset.encoding && !getResponseHeader(event, "Content-Encoding")) {
    setResponseHeader(event, "Content-Encoding", asset.encoding);
  }
  if (asset.size > 0 && !getResponseHeader(event, "Content-Length")) {
    setResponseHeader(event, "Content-Length", asset.size);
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

typeof setImmediate === "undefined" ? (fn) => fn() : setImmediate;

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

const _lazy_DK6SKF = () => Promise.resolve().then(function () { return index$1; });
const _lazy_3V7y3o = () => Promise.resolve().then(function () { return index; });
const _lazy_XJlt51 = () => import('./triggerUpdate.post.mjs');
const _lazy_5rv2tR = () => import('../renderer.mjs').then(function (n) { return n.r; });

const handlers = [
  { route: '', handler: _f4b49z, lazy: false, middleware: true, method: undefined },
  { route: '/api/app', handler: _lazy_DK6SKF, lazy: true, middleware: false, method: undefined },
  { route: '/api/login', handler: _lazy_3V7y3o, lazy: true, middleware: false, method: undefined },
  { route: '/api/triggerUpdate', handler: _lazy_XJlt51, lazy: true, middleware: false, method: "post" },
  { route: '/__nuxt_error', handler: _lazy_5rv2tR, lazy: true, middleware: false, method: undefined },
  { route: '/api/_nuxt_icon/:collection', handler: _qR4s7o, lazy: false, middleware: false, method: undefined },
  { route: '/**', handler: _lazy_5rv2tR, lazy: true, middleware: false, method: undefined }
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
    eventHandler((event) => {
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
      if (socket.server instanceof vt$1.Server) {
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

export { getRequestHeader as a, setCookie as b, getCookie as c, defineEventHandler as d, deleteCookie as e, createHooks as f, getHeader as g, createError$2 as h, getRequestHeaders as i, createRouter$1 as j, eventHandler as k, setResponseHeader as l, send as m, getResponseStatus as n, setResponseStatus as o, parseCookies as p, setResponseHeaders as q, useNitroApp as r, sanitizeStatusCode$1 as s, toRouteMatcher as t, useRuntimeConfig as u, joinRelativeURL as v, getQuery$1 as w, getRouteRules as x, getResponseStatusText as y, nodeServer as z };
//# sourceMappingURL=index.mjs.map
