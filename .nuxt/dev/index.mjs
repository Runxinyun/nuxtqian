import process from 'node:process';globalThis._importMeta_={url:import.meta.url,env:process.env};import { Server } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { mkdirSync } from 'node:fs';
import { parentPort, threadId } from 'node:worker_threads';
import { defineEventHandler, handleCacheHeaders, splitCookiesString, isEvent, createEvent, fetchWithEvent, getRequestHeader, eventHandler, setHeaders, sendRedirect, proxyRequest, createError, setResponseHeader, send, getResponseStatus, setResponseStatus, setResponseHeaders, getRequestHeaders, getRequestHost, getRequestProtocol, getQuery as getQuery$1, getRequestURL, setHeader, getHeader, createApp, createRouter as createRouter$1, toNodeListener, lazyEventHandler, getRouterParam, readBody, getResponseStatusText } from 'file://D:/mydev/template/template/template/template/mynuxt/node_modules/.pnpm/h3@1.13.0/node_modules/h3/dist/index.mjs';
import { exec } from 'child_process';
import { writeFile } from 'fs/promises';
import path from 'path';
import fsExtra from 'file://D:/mydev/template/template/template/template/mynuxt/node_modules/.pnpm/fs-extra@11.3.0/node_modules/fs-extra/lib/index.js';
import AdmZip from 'file://D:/mydev/template/template/template/template/mynuxt/node_modules/.pnpm/adm-zip@0.5.16/node_modules/adm-zip/adm-zip.js';
import { getRequestDependencies, getPreloadLinks, getPrefetchLinks, createRenderer } from 'file://D:/mydev/template/template/template/template/mynuxt/node_modules/.pnpm/vue-bundle-renderer@2.1.1/node_modules/vue-bundle-renderer/dist/runtime.mjs';
import { stringify, uneval } from 'file://D:/mydev/template/template/template/template/mynuxt/node_modules/.pnpm/devalue@5.1.1/node_modules/devalue/index.js';
import destr from 'file://D:/mydev/template/template/template/template/mynuxt/node_modules/.pnpm/destr@2.0.3/node_modules/destr/dist/index.mjs';
import { renderToString } from 'file://D:/mydev/template/template/template/template/mynuxt/node_modules/.pnpm/vue@3.5.12_typescript@5.8.2/node_modules/vue/server-renderer/index.mjs';
import { propsToString, renderSSRHead } from 'file://D:/mydev/template/template/template/template/mynuxt/node_modules/.pnpm/@unhead+ssr@1.11.10/node_modules/@unhead/ssr/dist/index.mjs';
import { createServerHead as createServerHead$1, CapoPlugin } from 'file://D:/mydev/template/template/template/template/mynuxt/node_modules/.pnpm/unhead@1.11.10/node_modules/unhead/dist/index.mjs';
import { isVNode, toValue, version, unref } from 'file://D:/mydev/template/template/template/template/mynuxt/node_modules/.pnpm/vue@3.5.12_typescript@5.8.2/node_modules/vue/index.mjs';
import { defineHeadPlugin } from 'file://D:/mydev/template/template/template/template/mynuxt/node_modules/.pnpm/@unhead+shared@1.11.10/node_modules/@unhead/shared/dist/index.mjs';
import defu, { defuFn, defu as defu$1, createDefu } from 'file://D:/mydev/template/template/template/template/mynuxt/node_modules/.pnpm/defu@6.1.4/node_modules/defu/dist/defu.mjs';
import { toRouteMatcher, createRouter } from 'file://D:/mydev/template/template/template/template/mynuxt/node_modules/.pnpm/radix3@1.1.2/node_modules/radix3/dist/index.mjs';
import { consola, createConsola } from 'file://D:/mydev/template/template/template/template/mynuxt/node_modules/.pnpm/consola@3.2.3/node_modules/consola/dist/index.mjs';
import { klona } from 'file://D:/mydev/template/template/template/template/mynuxt/node_modules/.pnpm/klona@2.0.6/node_modules/klona/dist/index.mjs';
import { snakeCase } from 'file://D:/mydev/template/template/template/template/mynuxt/node_modules/.pnpm/scule@1.3.0/node_modules/scule/dist/index.mjs';
import { hash } from 'file://D:/mydev/template/template/template/template/mynuxt/node_modules/.pnpm/ohash@1.1.4/node_modules/ohash/dist/index.mjs';
import { createStorage, prefixStorage } from 'file://D:/mydev/template/template/template/template/mynuxt/node_modules/.pnpm/unstorage@1.12.0_ioredis@5.4.1/node_modules/unstorage/dist/index.mjs';
import unstorage_47drivers_47fs from 'file://D:/mydev/template/template/template/template/mynuxt/node_modules/.pnpm/unstorage@1.12.0_ioredis@5.4.1/node_modules/unstorage/drivers/fs.mjs';
import { createFetch as createFetch$1, Headers as Headers$1 } from 'file://D:/mydev/template/template/template/template/mynuxt/node_modules/.pnpm/ofetch@1.4.1/node_modules/ofetch/dist/node.mjs';
import { createCall, createFetch } from 'file://D:/mydev/template/template/template/template/mynuxt/node_modules/.pnpm/unenv@1.10.0/node_modules/unenv/runtime/fetch/index.mjs';
import { createHooks } from 'file://D:/mydev/template/template/template/template/mynuxt/node_modules/.pnpm/hookable@5.5.3/node_modules/hookable/dist/index.mjs';
import { AsyncLocalStorage } from 'node:async_hooks';
import { getContext } from 'file://D:/mydev/template/template/template/template/mynuxt/node_modules/.pnpm/unctx@2.3.1/node_modules/unctx/dist/index.mjs';
import { captureRawStackTrace, parseRawStackTrace } from 'file://D:/mydev/template/template/template/template/mynuxt/node_modules/.pnpm/errx@0.1.0/node_modules/errx/dist/index.js';
import devalue from 'file://D:/mydev/template/template/template/template/mynuxt/node_modules/.pnpm/@nuxt+devalue@2.0.2/node_modules/@nuxt/devalue/dist/devalue.mjs';
import { basename } from 'file://D:/mydev/template/template/template/template/mynuxt/node_modules/.pnpm/pathe@1.1.2/node_modules/pathe/dist/index.mjs';
import { getIcons } from 'file://D:/mydev/template/template/template/template/mynuxt/node_modules/.pnpm/@iconify+utils@2.3.0/node_modules/@iconify/utils/lib/index.mjs';
import { collections } from 'file://D:/mydev/template/template/template/template/mynuxt/.nuxt/nuxt-icon-server-bundle.mjs';

const r=Object.create(null),i=e=>globalThis.process?.env||globalThis._importMeta_.env||globalThis.Deno?.env.toObject()||globalThis.__env__||(e?r:globalThis),s=new Proxy(r,{get(e,o){return i()[o]??r[o]},has(e,o){const E=i();return o in E||o in r},set(e,o,E){const b=i(!0);return b[o]=E,!0},deleteProperty(e,o){if(!o)return !1;const E=i(!0);return delete E[o],!0},ownKeys(){const e=i(!0);return Object.keys(e)}}),t=typeof process<"u"&&process.env&&"development"||"",B=[["APPVEYOR"],["AWS_AMPLIFY","AWS_APP_ID",{ci:!0}],["AZURE_PIPELINES","SYSTEM_TEAMFOUNDATIONCOLLECTIONURI"],["AZURE_STATIC","INPUT_AZURE_STATIC_WEB_APPS_API_TOKEN"],["APPCIRCLE","AC_APPCIRCLE"],["BAMBOO","bamboo_planKey"],["BITBUCKET","BITBUCKET_COMMIT"],["BITRISE","BITRISE_IO"],["BUDDY","BUDDY_WORKSPACE_ID"],["BUILDKITE"],["CIRCLE","CIRCLECI"],["CIRRUS","CIRRUS_CI"],["CLOUDFLARE_PAGES","CF_PAGES",{ci:!0}],["CODEBUILD","CODEBUILD_BUILD_ARN"],["CODEFRESH","CF_BUILD_ID"],["DRONE"],["DRONE","DRONE_BUILD_EVENT"],["DSARI"],["GITHUB_ACTIONS"],["GITLAB","GITLAB_CI"],["GITLAB","CI_MERGE_REQUEST_ID"],["GOCD","GO_PIPELINE_LABEL"],["LAYERCI"],["HUDSON","HUDSON_URL"],["JENKINS","JENKINS_URL"],["MAGNUM"],["NETLIFY"],["NETLIFY","NETLIFY_LOCAL",{ci:!1}],["NEVERCODE"],["RENDER"],["SAIL","SAILCI"],["SEMAPHORE"],["SCREWDRIVER"],["SHIPPABLE"],["SOLANO","TDDIUM"],["STRIDER"],["TEAMCITY","TEAMCITY_VERSION"],["TRAVIS"],["VERCEL","NOW_BUILDER"],["VERCEL","VERCEL",{ci:!1}],["VERCEL","VERCEL_ENV",{ci:!1}],["APPCENTER","APPCENTER_BUILD_ID"],["CODESANDBOX","CODESANDBOX_SSE",{ci:!1}],["STACKBLITZ"],["STORMKIT"],["CLEAVR"],["ZEABUR"],["CODESPHERE","CODESPHERE_APP_ID",{ci:!0}],["RAILWAY","RAILWAY_PROJECT_ID"],["RAILWAY","RAILWAY_SERVICE_ID"],["DENO-DEPLOY","DENO_DEPLOYMENT_ID"],["FIREBASE_APP_HOSTING","FIREBASE_APP_HOSTING",{ci:!0}]];function p(){if(globalThis.process?.env)for(const e of B){const o=e[1]||e[0];if(globalThis.process?.env[o])return {name:e[0].toLowerCase(),...e[2]}}return globalThis.process?.env?.SHELL==="/bin/jsh"&&globalThis.process?.versions?.webcontainer?{name:"stackblitz",ci:!1}:{name:"",ci:!1}}const l=p(),d=l.name;function n(e){return e?e!=="false":!1}const I=globalThis.process?.platform||"",T=n(s.CI)||l.ci!==!1,R=n(globalThis.process?.stdout&&globalThis.process?.stdout.isTTY);n(s.DEBUG);const A=t==="test"||n(s.TEST);n(s.MINIMAL)||T||A||!R;const _=/^win/i.test(I);!n(s.NO_COLOR)&&(n(s.FORCE_COLOR)||(R||_)&&s.TERM!=="dumb"||T);const C=(globalThis.process?.versions?.node||"").replace(/^v/,"")||null;Number(C?.split(".")[0])||null;const y=globalThis.process||Object.create(null),c={versions:{}};new Proxy(y,{get(e,o){if(o==="env")return s;if(o in e)return e[o];if(o in c)return c[o]}});const L=globalThis.process?.release?.name==="node",a=!!globalThis.Bun||!!globalThis.process?.versions?.bun,D=!!globalThis.Deno,O=!!globalThis.fastly,S=!!globalThis.Netlify,N=!!globalThis.EdgeRuntime,P=globalThis.navigator?.userAgent==="Cloudflare-Workers",F=[[S,"netlify"],[N,"edge-light"],[P,"workerd"],[O,"fastly"],[D,"deno"],[a,"bun"],[L,"node"]];function G(){const e=F.find(o=>o[0]);if(e)return {name:e[1]}}const u=G();u?.name||"";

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
    "buildId": "dev",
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
    "cacheMaxAgeSeconds": 0,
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
          "/zh/**",
          "/zh-TW/**",
          "/en/**"
        ],
        "exclude": [
          "/console/**",
          "/zh/console/**",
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
          "/zh/**",
          "/zh-TW/**",
          "/en/**"
        ],
        "exclude": [
          "/console/**",
          "/zh/console/**",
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
          "/zh/**",
          "/zh-TW/**",
          "/en/**"
        ],
        "exclude": [
          "/console/**",
          "/zh/console/**",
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
        "env": "development"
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
function decode(text = "") {
  try {
    return decodeURIComponent("" + text);
  } catch {
    return "" + text;
  }
}
function decodeQueryKey(text) {
  return decode(text.replace(PLUS_RE, " "));
}
function decodeQueryValue(text) {
  return decode(text.replace(PLUS_RE, " "));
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
function getQuery(input) {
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
function withoutProtocol(input) {
  return withProtocol(input, "");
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

const serverAssets = [{"baseName":"server","dir":"D:/mydev/template/template/template/template/mynuxt/server/assets"}];

const assets = createStorage();

for (const asset of serverAssets) {
  assets.mount(asset.baseName, unstorage_47drivers_47fs({ base: asset.dir }));
}

const storage = createStorage({});

storage.mount('/assets', assets);

storage.mount('root', unstorage_47drivers_47fs({"driver":"fs","readOnly":true,"base":"D:\\mydev\\template\\template\\template\\template\\mynuxt","ignore":["**/node_modules/**","**/.git/**"]}));
storage.mount('src', unstorage_47drivers_47fs({"driver":"fs","readOnly":true,"base":"D:\\mydev\\template\\template\\template\\template\\mynuxt\\server","ignore":["**/node_modules/**","**/.git/**"]}));
storage.mount('build', unstorage_47drivers_47fs({"driver":"fs","readOnly":false,"base":"D:\\mydev\\template\\template\\template\\template\\mynuxt\\.nuxt","ignore":["**/node_modules/**","**/.git/**"]}));
storage.mount('cache', unstorage_47drivers_47fs({"driver":"fs","readOnly":false,"base":"D:\\mydev\\template\\template\\template\\template\\mynuxt\\.nuxt\\cache","ignore":["**/node_modules/**","**/.git/**"]}));
storage.mount('data', unstorage_47drivers_47fs({"driver":"fs","base":"D:\\mydev\\template\\template\\template\\template\\mynuxt\\.data\\kv","ignore":["**/node_modules/**","**/.git/**"]}));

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
  createRouter({ routes: config.nitro.routeRules })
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
        const query = getQuery(event.path);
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
        const query = getQuery(event.path);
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

const script = `
if (!window.__NUXT_DEVTOOLS_TIME_METRIC__) {
  Object.defineProperty(window, '__NUXT_DEVTOOLS_TIME_METRIC__', {
    value: {},
    enumerable: false,
    configurable: true,
  })
}
window.__NUXT_DEVTOOLS_TIME_METRIC__.appInit = Date.now()
`;

const _cAguRkzKcG = (function(nitro) {
  nitro.hooks.hook("render:html", (htmlContext) => {
    htmlContext.head.push(`<script>${script}<\/script>`);
  });
});

const rootDir = "D:/mydev/template/template/template/template/mynuxt";

const appHead = {"meta":[{"name":"viewport","content":"width=device-width, initial-scale=1"},{"charset":"utf-8"}],"link":[],"style":[],"script":[],"noscript":[]};

const appRootTag = "div";

const appRootAttrs = {"id":"__nuxt"};

const appTeleportTag = "div";

const appTeleportAttrs = {"id":"teleports"};

const appId = "nuxt-app";

const devReducers = {
  VNode: (data) => isVNode(data) ? { type: data.type, props: data.props } : void 0,
  URL: (data) => data instanceof URL ? data.toString() : void 0
};
const asyncContext = getContext("nuxt-dev", { asyncContext: true, AsyncLocalStorage });
const _he931CATSs = (nitroApp) => {
  const handler = nitroApp.h3App.handler;
  nitroApp.h3App.handler = (event) => {
    return asyncContext.callAsync({ logs: [], event }, () => handler(event));
  };
  onConsoleLog((_log) => {
    const ctx = asyncContext.tryUse();
    if (!ctx) {
      return;
    }
    const rawStack = captureRawStackTrace();
    if (!rawStack || rawStack.includes("runtime/vite-node.mjs")) {
      return;
    }
    const trace = [];
    let filename = "";
    for (const entry of parseRawStackTrace(rawStack)) {
      if (entry.source === globalThis._importMeta_.url) {
        continue;
      }
      if (EXCLUDE_TRACE_RE.test(entry.source)) {
        continue;
      }
      filename ||= entry.source.replace(withTrailingSlash(rootDir), "");
      trace.push({
        ...entry,
        source: entry.source.startsWith("file://") ? entry.source.replace("file://", "") : entry.source
      });
    }
    const log = {
      ..._log,
      // Pass along filename to allow the client to display more info about where log comes from
      filename,
      // Clean up file names in stack trace
      stack: trace
    };
    ctx.logs.push(log);
  });
  nitroApp.hooks.hook("afterResponse", () => {
    const ctx = asyncContext.tryUse();
    if (!ctx) {
      return;
    }
    return nitroApp.hooks.callHook("dev:ssr-logs", { logs: ctx.logs, path: ctx.event.path });
  });
  nitroApp.hooks.hook("render:html", (htmlContext) => {
    const ctx = asyncContext.tryUse();
    if (!ctx) {
      return;
    }
    try {
      const reducers = Object.assign(/* @__PURE__ */ Object.create(null), devReducers, ctx.event.context._payloadReducers);
      htmlContext.bodyAppend.unshift(`<script type="application/json" data-nuxt-logs="${appId}">${stringify(ctx.logs, reducers)}<\/script>`);
    } catch (e) {
      const shortError = e instanceof Error && "toString" in e ? ` Received \`${e.toString()}\`.` : "";
      console.warn(`[nuxt] Failed to stringify dev server logs.${shortError} You can define your own reducer/reviver for rich types following the instructions in https://nuxt.com/docs/api/composables/use-nuxt-app#payload.`);
    }
  });
};
const EXCLUDE_TRACE_RE = /\/node_modules\/(?:.*\/)?(?:nuxt|nuxt-nightly|nuxt-edge|nuxt3|consola|@vue)\/|core\/runtime\/nitro/;
function onConsoleLog(callback) {
  consola.addReporter({
    log(logObj) {
      callback(logObj);
    }
  });
  consola.wrapConsole();
}

function defineNitroPlugin(def) {
  return def;
}

const scheduledTasks = false;

const tasks = {
  
};

const __runningTasks__ = {};
async function runTask(name, {
  payload = {},
  context = {}
} = {}) {
  if (__runningTasks__[name]) {
    return __runningTasks__[name];
  }
  if (!(name in tasks)) {
    throw createError({
      message: `Task \`${name}\` is not available!`,
      statusCode: 404
    });
  }
  if (!tasks[name].resolve) {
    throw createError({
      message: `Task \`${name}\` is not implemented!`,
      statusCode: 501
    });
  }
  const handler = await tasks[name].resolve();
  const taskEvent = { name, payload, context };
  __runningTasks__[name] = handler.run(taskEvent);
  try {
    const res = await __runningTasks__[name];
    return res;
  } finally {
    delete __runningTasks__[name];
  }
}

function defineRenderHandler(handler) {
  const runtimeConfig = useRuntimeConfig();
  return eventHandler(async (event) => {
    if (event.path === `${runtimeConfig.app.baseURL}favicon.ico`) {
      setResponseHeader(event, "Content-Type", "image/x-icon");
      return send(
        event,
        "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
      );
    }
    const response = await handler(event);
    if (!response) {
      const _currentStatus = getResponseStatus(event);
      setResponseStatus(event, _currentStatus === 200 ? 500 : _currentStatus);
      return send(
        event,
        "No response returned from render handler: " + event.path
      );
    }
    const nitroApp = useNitroApp();
    await nitroApp.hooks.callHook("render:response", response, { event });
    if (response.headers) {
      setResponseHeaders(event, response.headers);
    }
    if (response.statusCode || response.statusMessage) {
      setResponseStatus(event, response.statusCode, response.statusMessage);
    }
    return response.body;
  });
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

const logger$1 = /* @__PURE__ */ createConsola({
  defaults: {
    tag: "nuxt-site-config"
  }
});

function getSiteConfig(e, _options) {
  if (!e.context._initedSiteConfig) {
    logger$1.warn("Site config has not been initialized yet. If you're trying to access site config in a server middleware then this not yet supported. See https://github.com/harlan-zw/nuxt-seo/issues/397");
  }
  e.context.siteConfig = e.context.siteConfig || createSiteConfigStack();
  const options = defu$1(_options, useRuntimeConfig(e)["nuxt-site-config"], { debug: false });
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
  _cAguRkzKcG,
_he931CATSs,
_A8LddsQTPH
];

const errorHandler = (async function errorhandler(error, event) {
  const { stack, statusCode, statusMessage, message } = normalizeError(error);
  const errorObject = {
    url: event.path,
    statusCode,
    statusMessage,
    message,
    stack: statusCode !== 404 ? `<pre>${stack.map((i) => `<span class="stack${i.internal ? " internal" : ""}">${i.text}</span>`).join("\n")}</pre>` : "",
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
    const { template } = await Promise.resolve().then(function () { return errorDev; }) ;
    {
      errorObject.description = errorObject.message;
    }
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

function buildAssetsDir() {
  return useRuntimeConfig().app.buildAssetsDir;
}
function buildAssetsURL(...path) {
  return joinRelativeURL(publicAssetsURL(), buildAssetsDir(), ...path);
}
function publicAssetsURL(...path) {
  const app = useRuntimeConfig().app;
  const publicBase = app.cdnURL || app.baseURL;
  return path.length ? joinRelativeURL(publicBase, ...path) : publicBase;
}

function getNitroOrigin(e) {
  const cert = process.env.NITRO_SSL_CERT;
  const key = process.env.NITRO_SSL_KEY;
  let host = process.env.NITRO_HOST || process.env.HOST || false;
  let port = false;
  port = process.env.NITRO_PORT || process.env.PORT || "3000";
  let protocol = cert && key || !true ? "https" : "http";
  if (process.env.__NUXT_DEV__) {
    const origin = JSON.parse(process.env.__NUXT_DEV__).proxy.url;
    host = withoutProtocol(origin);
    protocol = origin.includes("https") ? "https" : "http";
  } else if (process.env.NUXT_VITE_NODE_OPTIONS) {
    const origin = JSON.parse(process.env.NUXT_VITE_NODE_OPTIONS).baseURL.replace("/__nuxt_vite_node__", "");
    host = withoutProtocol(origin);
    protocol = origin.includes("https") ? "https" : "http";
  } else if (e) {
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

function useNitroOrigin(e) {
  return getNitroOrigin(e);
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

const warnOnceSet = /* @__PURE__ */ new Set();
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
  } else {
    if (collectionName && !warnOnceSet.has(collectionName) && apiEndPoint === DEFAULT_ENDPOINT) {
      consola.warn([
        `[Icon] Collection \`${collectionName}\` is not found locally`,
        `We suggest to install it via \`npm i -D @iconify-json/${collectionName}\` to provide the best end-user experience.`
      ].join("\n"));
      warnOnceSet.add(collectionName);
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
    const icons = String(getQuery$1(event).icons || "");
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

const _vL5aFp = eventHandler(async (e) => {
  const siteConfig = getSiteConfig(e);
  const nitroOrigin = getNitroOrigin(e);
  const runtimeConfig = useRuntimeConfig(e);
  const stack = e.context.siteConfig.stack;
  setHeader(e, "Content-Type", "application/json");
  return {
    config: siteConfig,
    stack,
    nitroOrigin,
    version: runtimeConfig["nuxt-site-config"].version
  };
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
        const routeRulesMatcher = toRouteMatcher(createRouter({ routes, strictTrailingSlash: false }));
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
  const { XMLParser } = await import('file://D:/mydev/template/template/template/template/mynuxt/node_modules/.pnpm/fast-xml-parser@5.3.2/node_modules/fast-xml-parser/src/fxp.js');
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
    const mergedHeaders = defu$1(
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
  return Promise.resolve().then(function () { return globalSources; }).then((m) => m.sources);
}
function childSitemapSources(definition) {
  return definition?._hasSourceChunk ? Promise.resolve().then(function () { return childSources; }).then((m) => m.sources[definition.sitemapName] || []) : Promise.resolve([]);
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

const _Ov62AL = defineEventHandler(async (e) => {
  const _runtimeConfig = useSitemapRuntimeConfig();
  const { sitemaps: _sitemaps } = _runtimeConfig;
  const runtimeConfig = { ..._runtimeConfig };
  delete runtimeConfig.sitemaps;
  const globalSources = await globalSitemapSources();
  const nitroOrigin = useNitroOrigin(e);
  const sitemaps = {};
  for (const s of Object.keys(_sitemaps)) {
    sitemaps[s] = {
      ..._sitemaps[s],
      sources: await resolveSitemapSources(await childSitemapSources(_sitemaps[s]), e)
    };
  }
  return {
    nitroOrigin,
    sitemaps,
    runtimeConfig,
    globalSources: await resolveSitemapSources(globalSources, e)
  };
});

function withoutQuery(path) {
  return path.split("?")[0];
}
function createNitroRouteRuleMatcher() {
  const { nitro, app } = useRuntimeConfig();
  const _routeRulesMatcher = toRouteMatcher(
    createRouter({
      routes: Object.fromEntries(
        Object.entries(nitro?.routeRules || {}).map(([path, rules]) => [path === "/" ? path : withoutTrailingSlash(path), rules])
      )
    })
  );
  return (pathOrUrl) => {
    const path = pathOrUrl[0] === "/" ? pathOrUrl : parseURL(pathOrUrl, app.baseURL).pathname;
    const pathWithoutQuery = withoutQuery(path);
    return defu$1({}, ..._routeRulesMatcher.matchAll(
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
  const e = defu$1(_e, defaults);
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
  let warnIncorrectI18nTransformUsage = false;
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
        if (autoI18n.strategy === "no_prefix") {
          warnIncorrectI18nTransformUsage = true;
        }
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
  if (warnIncorrectI18nTransformUsage) {
    logger.warn("You're using _i18nTransform with the `no_prefix` strategy. This will cause issues with the sitemap. Please remove the _i18nTransform flag or change i18n strategy.");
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
  const canonicalQuery = getQuery$1(e).canonical;
  const isShowingCanonical = typeof canonicalQuery !== "undefined" && canonicalQuery !== "false";
  const siteConfig = useSiteConfig(e);
  return {
    event: e,
    fixSlashes: (path) => fixSlashes(siteConfig.trailingSlash, path),
    // we need these as they depend on the nitro event
    canonicalUrlResolver: createSitePathResolver(e, {
      canonical: isShowingCanonical || !true,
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
        routeRules = defu$1(routeRules, routeRuleMatcher(pathWithoutPrefix));
    }
    if (routeRules.sitemap === false)
      continue;
    if (typeof routeRules.robots !== "undefined" && !routeRules.robots)
      continue;
    const hasRobotsDisabled = Object.entries(routeRules.headers || {}).some(([name, value]) => name.toLowerCase() === "x-robots-tag" && value.toLowerCase().includes("noindex"));
    if (routeRules.redirect || hasRobotsDisabled)
      continue;
    sitemapUrls[validCount++] = routeRules.sitemap ? defu$1(u, routeRules.sitemap) : u;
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
defineCachedFunction(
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
  const xml = await buildSitemapXml(event, definition, resolvers, runtimeConfig);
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
    return sendRedirect(e, withBase("/sitemap_index.xml", useRuntimeConfig().app.baseURL), 302 );
  }
  return createSitemap(e, Object.values(sitemaps)[0], runtimeConfig);
});

const _lazy_DK6SKF = () => Promise.resolve().then(function () { return index$1; });
const _lazy_3V7y3o = () => Promise.resolve().then(function () { return index; });
const _lazy_XJlt51 = () => Promise.resolve().then(function () { return triggerUpdate_post$1; });
const _lazy_DeLIF9 = () => Promise.resolve().then(function () { return robots_txt$1; });
const _lazy_WtRaky = () => Promise.resolve().then(function () { return renderer$1; });
const _lazy_NI9fvj = () => Promise.resolve().then(function () { return sitemap_index_xml$1; });
const _lazy_v8tUoP = () => Promise.resolve().then(function () { return _sitemap__xml$1; });

const handlers = [
  { route: '/api/app', handler: _lazy_DK6SKF, lazy: true, middleware: false, method: undefined },
  { route: '/api/login', handler: _lazy_3V7y3o, lazy: true, middleware: false, method: undefined },
  { route: '/api/triggerUpdate', handler: _lazy_XJlt51, lazy: true, middleware: false, method: "post" },
  { route: '/robots.txt', handler: _lazy_DeLIF9, lazy: true, middleware: false, method: undefined },
  { route: '/__nuxt_error', handler: _lazy_WtRaky, lazy: true, middleware: false, method: undefined },
  { route: '/api/_nuxt_icon/:collection', handler: _qR4s7o, lazy: false, middleware: false, method: undefined },
  { route: '', handler: _tZFfTb, lazy: false, middleware: true, method: undefined },
  { route: '/__site-config__/debug.json', handler: _vL5aFp, lazy: false, middleware: false, method: undefined },
  { route: '/sitemap_index.xml', handler: _lazy_NI9fvj, lazy: true, middleware: false, method: undefined },
  { route: '/__sitemap__/**:sitemap', handler: _lazy_v8tUoP, lazy: true, middleware: false, method: undefined },
  { route: '/__sitemap__/debug.json', handler: _Ov62AL, lazy: false, middleware: false, method: undefined },
  { route: '/__sitemap__/**:sitemap', handler: _lazy_v8tUoP, lazy: true, middleware: true, method: undefined },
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
    debug: destr(true),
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
  const router = createRouter$1({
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

const server = new Server(toNodeListener(nitroApp.h3App));
function getAddress() {
  if (d === "stackblitz" || process.env.NITRO_NO_UNIX_SOCKET || process.versions.bun) {
    return 0;
  }
  const socketName = `worker-${process.pid}-${threadId}.sock`;
  if (_) {
    return join("\\\\.\\pipe\\nitro", socketName);
  } else {
    const socketDir = join(tmpdir(), "nitro");
    mkdirSync(socketDir, { recursive: true });
    return join(socketDir, socketName);
  }
}
const listenAddress = getAddress();
server.listen(listenAddress, () => {
  const _address = server.address();
  parentPort.postMessage({
    event: "listen",
    address: typeof _address === "string" ? { socketPath: _address } : { host: "localhost", port: _address.port }
  });
});
nitroApp.router.get(
  "/_nitro/tasks",
  defineEventHandler(async (event) => {
    const _tasks = await Promise.all(
      Object.entries(tasks).map(async ([name, task]) => {
        const _task = await task.resolve?.();
        return [name, { description: _task?.meta?.description }];
      })
    );
    return {
      tasks: Object.fromEntries(_tasks),
      scheduledTasks
    };
  })
);
nitroApp.router.use(
  "/_nitro/tasks/:name",
  defineEventHandler(async (event) => {
    const name = getRouterParam(event, "name");
    const payload = {
      ...getQuery$1(event),
      ...await readBody(event).then((r) => r?.payload).catch(() => ({}))
    };
    return await runTask(name, { payload });
  })
);
trapUnhandledNodeErrors();
async function onShutdown(signal) {
  await nitroApp.hooks.callHook("close");
}
parentPort.on("message", async (msg) => {
  if (msg && msg.event === "shutdown") {
    await onShutdown();
    parentPort.postMessage({ event: "exit" });
  }
});

const _messages = { "appName": "Nuxt", "version": "", "statusCode": 500, "statusMessage": "Server error", "description": "An error occurred in the application and the page could not be served. If you are the application owner, check your server logs for details.", "stack": "" };
const template$1 = (messages) => {
  messages = { ..._messages, ...messages };
  return '<!DOCTYPE html><html lang="en"><head><title>' + messages.statusCode + " - " + messages.statusMessage + " | " + messages.appName + `</title><meta charset="utf-8"><meta content="width=device-width,initial-scale=1.0,minimum-scale=1.0" name="viewport"><style>.spotlight{background:linear-gradient(45deg,#00dc82,#36e4da 50%,#0047e1);bottom:-40vh;filter:blur(30vh);height:60vh;opacity:.8}*,:after,:before{border-color:var(--un-default-border-color,#e5e7eb);border-style:solid;border-width:0;box-sizing:border-box}:after,:before{--un-content:""}html{line-height:1.5;-webkit-text-size-adjust:100%;font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;font-feature-settings:normal;font-variation-settings:normal;-moz-tab-size:4;tab-size:4;-webkit-tap-highlight-color:transparent}body{line-height:inherit;margin:0}h1{font-size:inherit;font-weight:inherit}pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-size:1em;font-variation-settings:normal}h1,p,pre{margin:0}*,:after,:before{--un-rotate:0;--un-rotate-x:0;--un-rotate-y:0;--un-rotate-z:0;--un-scale-x:1;--un-scale-y:1;--un-scale-z:1;--un-skew-x:0;--un-skew-y:0;--un-translate-x:0;--un-translate-y:0;--un-translate-z:0;--un-pan-x: ;--un-pan-y: ;--un-pinch-zoom: ;--un-scroll-snap-strictness:proximity;--un-ordinal: ;--un-slashed-zero: ;--un-numeric-figure: ;--un-numeric-spacing: ;--un-numeric-fraction: ;--un-border-spacing-x:0;--un-border-spacing-y:0;--un-ring-offset-shadow:0 0 transparent;--un-ring-shadow:0 0 transparent;--un-shadow-inset: ;--un-shadow:0 0 transparent;--un-ring-inset: ;--un-ring-offset-width:0px;--un-ring-offset-color:#fff;--un-ring-width:0px;--un-ring-color:rgba(147,197,253,.5);--un-blur: ;--un-brightness: ;--un-contrast: ;--un-drop-shadow: ;--un-grayscale: ;--un-hue-rotate: ;--un-invert: ;--un-saturate: ;--un-sepia: ;--un-backdrop-blur: ;--un-backdrop-brightness: ;--un-backdrop-contrast: ;--un-backdrop-grayscale: ;--un-backdrop-hue-rotate: ;--un-backdrop-invert: ;--un-backdrop-opacity: ;--un-backdrop-saturate: ;--un-backdrop-sepia: }.fixed{position:fixed}.left-0{left:0}.right-0{right:0}.z-10{z-index:10}.mb-6{margin-bottom:1.5rem}.mb-8{margin-bottom:2rem}.h-auto{height:auto}.min-h-screen{min-height:100vh}.flex{display:flex}.flex-1{flex:1 1 0%}.flex-col{flex-direction:column}.overflow-y-auto{overflow-y:auto}.rounded-t-md{border-top-left-radius:.375rem;border-top-right-radius:.375rem}.bg-black\\/5{background-color:#0000000d}.bg-white{--un-bg-opacity:1;background-color:rgb(255 255 255/var(--un-bg-opacity))}.p-8{padding:2rem}.px-10{padding-left:2.5rem;padding-right:2.5rem}.pt-14{padding-top:3.5rem}.text-6xl{font-size:3.75rem;line-height:1}.text-xl{font-size:1.25rem;line-height:1.75rem}.text-black{--un-text-opacity:1;color:rgb(0 0 0/var(--un-text-opacity))}.font-light{font-weight:300}.font-medium{font-weight:500}.leading-tight{line-height:1.25}.font-sans{font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}@media (prefers-color-scheme:dark){.dark\\:bg-black{--un-bg-opacity:1;background-color:rgb(0 0 0/var(--un-bg-opacity))}.dark\\:bg-white\\/10{background-color:#ffffff1a}.dark\\:text-white{--un-text-opacity:1;color:rgb(255 255 255/var(--un-text-opacity))}}@media (min-width:640px){.sm\\:text-2xl{font-size:1.5rem;line-height:2rem}.sm\\:text-8xl{font-size:6rem;line-height:1}}</style><script>!function(){const e=document.createElement("link").relList;if(!(e&&e.supports&&e.supports("modulepreload"))){for(const e of document.querySelectorAll('link[rel="modulepreload"]'))r(e);new MutationObserver((e=>{for(const o of e)if("childList"===o.type)for(const e of o.addedNodes)"LINK"===e.tagName&&"modulepreload"===e.rel&&r(e)})).observe(document,{childList:!0,subtree:!0})}function r(e){if(e.ep)return;e.ep=!0;const r=function(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),"use-credentials"===e.crossOrigin?r.credentials="include":"anonymous"===e.crossOrigin?r.credentials="omit":r.credentials="same-origin",r}(e);fetch(e.href,r)}}();<\/script></head><body class="antialiased bg-white dark:bg-black dark:text-white flex flex-col font-sans min-h-screen pt-14 px-10 text-black"><div class="fixed left-0 right-0 spotlight"></div><h1 class="font-medium mb-6 sm:text-8xl text-6xl">` + messages.statusCode + '</h1><p class="font-light leading-tight mb-8 sm:text-2xl text-xl">' + messages.description + '</p><div class="bg-black/5 bg-white dark:bg-white/10 flex-1 h-auto overflow-y-auto rounded-t-md"><pre class="font-light leading-tight p-8 text-xl z-10">' + messages.stack + "</pre></div></body></html>";
};

const errorDev = /*#__PURE__*/Object.freeze({
  __proto__: null,
  template: template$1
});

const sources$1 = [
    {
        "context": {
            "name": "sitemap:urls",
            "description": "Set with the `sitemap.urls` config."
        },
        "urls": [],
        "sourceType": "user"
    },
    {
        "context": {
            "name": "nuxt:pages",
            "description": "Generated from your static page files.",
            "tips": [
                "Can be disabled with `{ excludeAppSources: ['nuxt:pages'] }`."
            ]
        },
        "urls": [
            {
                "loc": "/sitemap.xml",
                "lastmod": "2025-02-28T12:05:47.151Z",
                "_sitemap": "zh-CN"
            },
            {
                "loc": "/zh/about/contact-template/template1",
                "lastmod": "2025-11-21T03:04:49.480Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/contact-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/contact-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/contact-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/contact-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/about/contact-template/template1",
                "lastmod": "2025-11-21T03:04:49.480Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/contact-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/contact-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/contact-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/contact-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/about/contact-template/template1",
                "lastmod": "2025-11-21T03:04:49.480Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/contact-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/contact-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/contact-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/contact-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/about/contact-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/contact-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/contact-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/contact-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/contact-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/about/contact-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/contact-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/contact-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/contact-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/contact-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/about/contact-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/contact-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/contact-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/contact-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/contact-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/about/contact",
                "lastmod": "2025-11-21T03:04:45.965Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/contact"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/contact"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/contact"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/contact"
                    }
                ]
            },
            {
                "loc": "/zh-TW/about/contact",
                "lastmod": "2025-11-21T03:04:45.965Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/contact"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/contact"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/contact"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/contact"
                    }
                ]
            },
            {
                "loc": "/en/about/contact",
                "lastmod": "2025-11-21T03:04:45.965Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/contact"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/contact"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/contact"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/contact"
                    }
                ]
            },
            {
                "loc": "/zh/about",
                "lastmod": "2025-03-04T07:20:51.651Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about"
                    }
                ]
            },
            {
                "loc": "/zh-TW/about",
                "lastmod": "2025-03-04T07:20:51.651Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about"
                    }
                ]
            },
            {
                "loc": "/en/about",
                "lastmod": "2025-03-04T07:20:51.651Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about"
                    }
                ]
            },
            {
                "loc": "/zh/about/intro-template/template1",
                "lastmod": "2025-11-21T03:05:15.463Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/intro-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/intro-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/intro-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/intro-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/about/intro-template/template1",
                "lastmod": "2025-11-21T03:05:15.463Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/intro-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/intro-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/intro-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/intro-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/about/intro-template/template1",
                "lastmod": "2025-11-21T03:05:15.463Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/intro-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/intro-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/intro-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/intro-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/about/intro-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/intro-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/intro-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/intro-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/intro-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/about/intro-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/intro-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/intro-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/intro-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/intro-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/about/intro-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/intro-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/intro-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/intro-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/intro-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/about/intro",
                "lastmod": "2025-11-21T03:05:23.119Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/intro"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/intro"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/intro"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/intro"
                    }
                ]
            },
            {
                "loc": "/zh-TW/about/intro",
                "lastmod": "2025-11-21T03:05:23.119Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/intro"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/intro"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/intro"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/intro"
                    }
                ]
            },
            {
                "loc": "/en/about/intro",
                "lastmod": "2025-11-21T03:05:23.119Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/intro"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/intro"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/intro"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/intro"
                    }
                ]
            },
            {
                "loc": "/zh/about/links-template/template1",
                "lastmod": "2025-11-21T03:05:39.813Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/links-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/links-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/links-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/links-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/about/links-template/template1",
                "lastmod": "2025-11-21T03:05:39.813Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/links-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/links-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/links-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/links-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/about/links-template/template1",
                "lastmod": "2025-11-21T03:05:39.813Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/links-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/links-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/links-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/links-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/about/links-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/links-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/links-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/links-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/links-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/about/links-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/links-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/links-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/links-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/links-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/about/links-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/links-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/links-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/links-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/links-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/about/links",
                "lastmod": "2025-11-21T03:05:49.851Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/links"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/links"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/links"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/links"
                    }
                ]
            },
            {
                "loc": "/zh-TW/about/links",
                "lastmod": "2025-11-21T03:05:49.851Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/links"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/links"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/links"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/links"
                    }
                ]
            },
            {
                "loc": "/en/about/links",
                "lastmod": "2025-11-21T03:05:49.851Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/links"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/links"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/links"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/links"
                    }
                ]
            },
            {
                "loc": "/zh/about/template/template1",
                "lastmod": "2025-04-27T05:59:17.315Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/about/template/template1",
                "lastmod": "2025-04-27T05:59:17.315Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/template/template1"
                    }
                ]
            },
            {
                "loc": "/en/about/template/template1",
                "lastmod": "2025-04-27T05:59:17.315Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/about/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/about/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/template/template2"
                    }
                ]
            },
            {
                "loc": "/en/about/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/baseInfo-template/template1-modules/userInfo",
                "lastmod": "2025-04-21T02:44:19.909Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/baseInfo-template/template1-modules/userInfo"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/baseInfo-template/template1-modules/userInfo"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/baseInfo-template/template1-modules/userInfo"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/baseInfo-template/template1-modules/userInfo"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/baseInfo-template/template1-modules/userInfo",
                "lastmod": "2025-04-21T02:44:19.909Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/baseInfo-template/template1-modules/userInfo"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/baseInfo-template/template1-modules/userInfo"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/baseInfo-template/template1-modules/userInfo"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/baseInfo-template/template1-modules/userInfo"
                    }
                ]
            },
            {
                "loc": "/en/console/baseInfo-template/template1-modules/userInfo",
                "lastmod": "2025-04-21T02:44:19.909Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/baseInfo-template/template1-modules/userInfo"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/baseInfo-template/template1-modules/userInfo"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/baseInfo-template/template1-modules/userInfo"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/baseInfo-template/template1-modules/userInfo"
                    }
                ]
            },
            {
                "loc": "/zh/console/baseInfo-template/template1",
                "lastmod": "2025-04-21T02:34:02.597Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/baseInfo-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/baseInfo-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/baseInfo-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/baseInfo-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/baseInfo-template/template1",
                "lastmod": "2025-04-21T02:34:02.597Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/baseInfo-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/baseInfo-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/baseInfo-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/baseInfo-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/console/baseInfo-template/template1",
                "lastmod": "2025-04-21T02:34:02.597Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/baseInfo-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/baseInfo-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/baseInfo-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/baseInfo-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/console/baseInfo-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/baseInfo-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/baseInfo-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/baseInfo-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/baseInfo-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/baseInfo-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/baseInfo-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/baseInfo-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/baseInfo-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/baseInfo-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/console/baseInfo-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/baseInfo-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/baseInfo-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/baseInfo-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/baseInfo-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/baseInfo",
                "lastmod": "2025-05-23T05:09:36.801Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/baseInfo"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/baseInfo"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/baseInfo"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/baseInfo"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/baseInfo",
                "lastmod": "2025-05-23T05:09:36.801Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/baseInfo"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/baseInfo"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/baseInfo"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/baseInfo"
                    }
                ]
            },
            {
                "loc": "/en/console/baseInfo",
                "lastmod": "2025-05-23T05:09:36.801Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/baseInfo"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/baseInfo"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/baseInfo"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/baseInfo"
                    }
                ]
            },
            {
                "loc": "/zh/console/cloud-console",
                "lastmod": "2025-05-23T05:03:44.426Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/cloud-console"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/cloud-console"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/cloud-console"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/cloud-console"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/cloud-console",
                "lastmod": "2025-05-23T05:03:44.426Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/cloud-console"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/cloud-console"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/cloud-console"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/cloud-console"
                    }
                ]
            },
            {
                "loc": "/en/console/cloud-console",
                "lastmod": "2025-05-23T05:03:44.426Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/cloud-console"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/cloud-console"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/cloud-console"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/cloud-console"
                    }
                ]
            },
            {
                "loc": "/zh/console/cloudConsole-template/template1-modules/dialog/addRemarkDialog",
                "lastmod": "2025-12-08T08:06:10.588Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/cloudConsole-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/cloudConsole-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/cloudConsole-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/cloudConsole-template/template1-modules/dialog/addRemarkDialog"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/cloudConsole-template/template1-modules/dialog/addRemarkDialog",
                "lastmod": "2025-12-08T08:06:10.588Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/cloudConsole-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/cloudConsole-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/cloudConsole-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/cloudConsole-template/template1-modules/dialog/addRemarkDialog"
                    }
                ]
            },
            {
                "loc": "/en/console/cloudConsole-template/template1-modules/dialog/addRemarkDialog",
                "lastmod": "2025-12-08T08:06:10.588Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/cloudConsole-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/cloudConsole-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/cloudConsole-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/cloudConsole-template/template1-modules/dialog/addRemarkDialog"
                    }
                ]
            },
            {
                "loc": "/zh/console/cloudConsole-template/template1-modules/server-table",
                "lastmod": "2025-12-08T08:05:37.555Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/cloudConsole-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/cloudConsole-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/cloudConsole-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/cloudConsole-template/template1-modules/server-table"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/cloudConsole-template/template1-modules/server-table",
                "lastmod": "2025-12-08T08:05:37.555Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/cloudConsole-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/cloudConsole-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/cloudConsole-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/cloudConsole-template/template1-modules/server-table"
                    }
                ]
            },
            {
                "loc": "/en/console/cloudConsole-template/template1-modules/server-table",
                "lastmod": "2025-12-08T08:05:37.555Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/cloudConsole-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/cloudConsole-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/cloudConsole-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/cloudConsole-template/template1-modules/server-table"
                    }
                ]
            },
            {
                "loc": "/zh/console/cloudConsole-template/template1",
                "lastmod": "2025-09-11T07:07:01.888Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/cloudConsole-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/cloudConsole-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/cloudConsole-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/cloudConsole-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/cloudConsole-template/template1",
                "lastmod": "2025-09-11T07:07:01.888Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/cloudConsole-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/cloudConsole-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/cloudConsole-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/cloudConsole-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/console/cloudConsole-template/template1",
                "lastmod": "2025-09-11T07:07:01.888Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/cloudConsole-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/cloudConsole-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/cloudConsole-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/cloudConsole-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/console/cloudConsole-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/cloudConsole-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/cloudConsole-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/cloudConsole-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/cloudConsole-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/cloudConsole-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/cloudConsole-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/cloudConsole-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/cloudConsole-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/cloudConsole-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/console/cloudConsole-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/cloudConsole-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/cloudConsole-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/cloudConsole-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/cloudConsole-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedcloudServer-template/template1-modules/dialog/addRemarkDialog",
                "lastmod": "2025-10-13T06:27:33.527Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedcloudServer-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedcloudServer-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedcloudServer-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedcloudServer-template/template1-modules/dialog/addRemarkDialog"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedcloudServer-template/template1-modules/dialog/addRemarkDialog",
                "lastmod": "2025-10-13T06:27:33.527Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedcloudServer-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedcloudServer-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedcloudServer-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedcloudServer-template/template1-modules/dialog/addRemarkDialog"
                    }
                ]
            },
            {
                "loc": "/en/console/dedcloudServer-template/template1-modules/dialog/addRemarkDialog",
                "lastmod": "2025-10-13T06:27:33.527Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedcloudServer-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedcloudServer-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedcloudServer-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedcloudServer-template/template1-modules/dialog/addRemarkDialog"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedcloudServer-template/template1-modules/server-table",
                "lastmod": "2025-12-09T03:33:17.103Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedcloudServer-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedcloudServer-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedcloudServer-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedcloudServer-template/template1-modules/server-table"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedcloudServer-template/template1-modules/server-table",
                "lastmod": "2025-12-09T03:33:17.103Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedcloudServer-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedcloudServer-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedcloudServer-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedcloudServer-template/template1-modules/server-table"
                    }
                ]
            },
            {
                "loc": "/en/console/dedcloudServer-template/template1-modules/server-table",
                "lastmod": "2025-12-09T03:33:17.103Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedcloudServer-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedcloudServer-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedcloudServer-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedcloudServer-template/template1-modules/server-table"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedcloudServer-template/template1",
                "lastmod": "2025-10-28T07:03:46.070Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedcloudServer-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedcloudServer-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedcloudServer-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedcloudServer-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedcloudServer-template/template1",
                "lastmod": "2025-10-28T07:03:46.070Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedcloudServer-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedcloudServer-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedcloudServer-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedcloudServer-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/console/dedcloudServer-template/template1",
                "lastmod": "2025-10-28T07:03:46.070Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedcloudServer-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedcloudServer-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedcloudServer-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedcloudServer-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedcloudServer-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedcloudServer-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedcloudServer-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedcloudServer-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedcloudServer-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedcloudServer-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedcloudServer-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedcloudServer-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedcloudServer-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedcloudServer-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/console/dedcloudServer-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedcloudServer-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedcloudServer-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedcloudServer-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedcloudServer-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedcloudServer",
                "lastmod": "2025-10-27T09:53:27.860Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedcloudServer"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedcloudServer"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedcloudServer"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedcloudServer"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedcloudServer",
                "lastmod": "2025-10-27T09:53:27.860Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedcloudServer"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedcloudServer"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedcloudServer"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedcloudServer"
                    }
                ]
            },
            {
                "loc": "/en/console/dedcloudServer",
                "lastmod": "2025-10-27T09:53:27.860Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedcloudServer"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedcloudServer"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedcloudServer"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedcloudServer"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart",
                "lastmod": "2025-04-17T02:53:25.356Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart",
                "lastmod": "2025-04-17T02:53:25.356Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart",
                "lastmod": "2025-04-17T02:53:25.356Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart",
                "lastmod": "2025-04-17T02:19:56.424Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart",
                "lastmod": "2025-04-17T02:19:56.424Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart",
                "lastmod": "2025-04-17T02:19:56.424Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2",
                "lastmod": "2025-04-17T02:20:19.476Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2",
                "lastmod": "2025-04-17T02:20:19.476Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2",
                "lastmod": "2025-04-17T02:20:19.476Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3",
                "lastmod": "2025-04-17T02:20:29.884Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3",
                "lastmod": "2025-04-17T02:20:29.884Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3",
                "lastmod": "2025-04-17T02:20:29.884Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog",
                "lastmod": "2025-10-13T06:27:38.326Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog",
                "lastmod": "2025-10-13T06:27:38.326Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog",
                "lastmod": "2025-10-13T06:27:38.326Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart",
                "lastmod": "2025-04-17T02:48:16.788Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart",
                "lastmod": "2025-04-17T02:48:16.788Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart",
                "lastmod": "2025-04-17T02:48:16.788Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort",
                "lastmod": "2025-04-18T02:54:42.375Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort",
                "lastmod": "2025-04-18T02:54:42.375Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort",
                "lastmod": "2025-04-18T02:54:42.375Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server",
                "lastmod": "2025-12-04T07:24:36.047Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server",
                "lastmod": "2025-12-04T07:24:36.047Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server",
                "lastmod": "2025-12-04T07:24:36.047Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog",
                "lastmod": "2025-12-04T07:19:52.695Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog",
                "lastmod": "2025-12-04T07:19:52.695Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog",
                "lastmod": "2025-12-04T07:19:52.695Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws",
                "lastmod": "2025-10-13T06:28:03.390Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws",
                "lastmod": "2025-10-13T06:28:03.390Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws",
                "lastmod": "2025-10-13T06:28:03.390Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog",
                "lastmod": "2025-11-12T02:29:30.392Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog",
                "lastmod": "2025-11-12T02:29:30.392Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog",
                "lastmod": "2025-11-12T02:29:30.392Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/addIpUpgradePanel",
                "lastmod": "2025-11-07T08:09:29.681Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/addIpUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/addIpUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/addIpUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/addIpUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/addIpUpgradePanel",
                "lastmod": "2025-11-07T08:09:29.681Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/addIpUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/addIpUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/addIpUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/addIpUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/addIpUpgradePanel",
                "lastmod": "2025-11-07T08:09:29.681Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/addIpUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/addIpUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/addIpUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/addIpUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel",
                "lastmod": "2025-11-07T08:08:39.071Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel",
                "lastmod": "2025-11-07T08:08:39.071Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel",
                "lastmod": "2025-11-07T08:08:39.071Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel",
                "lastmod": "2025-11-07T08:05:09.325Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel",
                "lastmod": "2025-11-07T08:05:09.325Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel",
                "lastmod": "2025-11-07T08:05:09.325Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog",
                "lastmod": "2025-11-10T07:34:56.678Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog",
                "lastmod": "2025-11-10T07:34:56.678Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog",
                "lastmod": "2025-11-10T07:34:56.678Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m1",
                "lastmod": "2025-11-19T07:45:15.197Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m1",
                "lastmod": "2025-11-19T07:45:15.197Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m1"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m1",
                "lastmod": "2025-11-19T07:45:15.197Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m1"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m2",
                "lastmod": "2025-04-21T03:10:26.210Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m2",
                "lastmod": "2025-04-21T03:10:26.210Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m2"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m2",
                "lastmod": "2025-04-21T03:10:26.210Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m2"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m3",
                "lastmod": "2025-12-04T07:19:52.454Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m3"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m3",
                "lastmod": "2025-12-04T07:19:52.454Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m3"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m3",
                "lastmod": "2025-12-04T07:19:52.454Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m3"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m4",
                "lastmod": "2025-04-21T03:17:47.131Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m4"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m4",
                "lastmod": "2025-04-21T03:17:47.131Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m4"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m4",
                "lastmod": "2025-04-21T03:17:47.131Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m4"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m5",
                "lastmod": "2025-04-21T03:22:53.132Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m5"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m5",
                "lastmod": "2025-04-21T03:22:53.132Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m5"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m5",
                "lastmod": "2025-04-21T03:22:53.132Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m5"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m6",
                "lastmod": "2025-04-21T03:25:13.124Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m6"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m6",
                "lastmod": "2025-04-21T03:25:13.124Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m6"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m6",
                "lastmod": "2025-04-21T03:25:13.124Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m6"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m7",
                "lastmod": "2025-04-21T03:27:26.554Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m7"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m7",
                "lastmod": "2025-04-21T03:27:26.554Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m7"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m7",
                "lastmod": "2025-04-21T03:27:26.554Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m7"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m8",
                "lastmod": "2025-04-21T03:28:54.435Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m8"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m8",
                "lastmod": "2025-04-21T03:28:54.435Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m8"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m8",
                "lastmod": "2025-04-21T03:28:54.435Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m8"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m9",
                "lastmod": "2025-12-04T07:19:52.282Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m9"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m9",
                "lastmod": "2025-12-04T07:19:52.282Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m9"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m9",
                "lastmod": "2025-12-04T07:19:52.282Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m9"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1",
                "lastmod": "2025-11-13T02:14:28.596Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1",
                "lastmod": "2025-11-13T02:14:28.596Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1",
                "lastmod": "2025-11-13T02:14:28.596Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin",
                "lastmod": "2025-10-27T10:15:58.695Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin",
                "lastmod": "2025-10-27T10:15:58.695Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin",
                "lastmod": "2025-10-27T10:15:58.695Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin"
                    }
                ]
            },
            {
                "loc": "/zh/console/enterprise-template/template1",
                "lastmod": "2025-04-14T13:39:11.545Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/enterprise-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/enterprise-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/enterprise-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/enterprise-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/enterprise-template/template1",
                "lastmod": "2025-04-14T13:39:11.545Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/enterprise-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/enterprise-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/enterprise-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/enterprise-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/console/enterprise-template/template1",
                "lastmod": "2025-04-14T13:39:11.545Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/enterprise-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/enterprise-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/enterprise-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/enterprise-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/console/enterprise-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/enterprise-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/enterprise-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/enterprise-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/enterprise-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/enterprise-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/enterprise-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/enterprise-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/enterprise-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/enterprise-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/console/enterprise-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/enterprise-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/enterprise-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/enterprise-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/enterprise-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/enterprise",
                "lastmod": "2025-04-14T13:32:14.838Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/enterprise"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/enterprise"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/enterprise"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/enterprise"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/enterprise",
                "lastmod": "2025-04-14T13:32:14.838Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/enterprise"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/enterprise"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/enterprise"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/enterprise"
                    }
                ]
            },
            {
                "loc": "/en/console/enterprise",
                "lastmod": "2025-04-14T13:32:14.838Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/enterprise"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/enterprise"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/enterprise"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/enterprise"
                    }
                ]
            },
            {
                "loc": "/zh/console",
                "lastmod": "2025-05-23T05:03:04.158Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console",
                "lastmod": "2025-05-23T05:03:04.158Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console"
                    }
                ]
            },
            {
                "loc": "/en/console",
                "lastmod": "2025-05-23T05:03:04.158Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console"
                    }
                ]
            },
            {
                "loc": "/zh/console/money-template/template1-modules/table",
                "lastmod": "2025-12-04T07:19:49.983Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/money-template/template1-modules/table"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/money-template/template1-modules/table"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/money-template/template1-modules/table"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/money-template/template1-modules/table"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/money-template/template1-modules/table",
                "lastmod": "2025-12-04T07:19:49.983Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/money-template/template1-modules/table"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/money-template/template1-modules/table"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/money-template/template1-modules/table"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/money-template/template1-modules/table"
                    }
                ]
            },
            {
                "loc": "/en/console/money-template/template1-modules/table",
                "lastmod": "2025-12-04T07:19:49.983Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/money-template/template1-modules/table"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/money-template/template1-modules/table"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/money-template/template1-modules/table"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/money-template/template1-modules/table"
                    }
                ]
            },
            {
                "loc": "/zh/console/money-template/template1",
                "lastmod": "2025-05-21T12:18:25.735Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/money-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/money-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/money-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/money-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/money-template/template1",
                "lastmod": "2025-05-21T12:18:25.735Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/money-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/money-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/money-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/money-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/console/money-template/template1",
                "lastmod": "2025-05-21T12:18:25.735Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/money-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/money-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/money-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/money-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/console/money-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/money-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/money-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/money-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/money-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/money-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/money-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/money-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/money-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/money-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/console/money-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/money-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/money-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/money-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/money-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/money",
                "lastmod": "2025-05-23T05:07:22.563Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/money"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/money"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/money"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/money"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/money",
                "lastmod": "2025-05-23T05:07:22.563Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/money"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/money"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/money"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/money"
                    }
                ]
            },
            {
                "loc": "/en/console/money",
                "lastmod": "2025-05-23T05:07:22.563Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/money"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/money"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/money"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/money"
                    }
                ]
            },
            {
                "loc": "/zh/console/order-template/template1-modules/order-table",
                "lastmod": "2025-12-04T07:19:49.749Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/order-template/template1-modules/order-table"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/order-template/template1-modules/order-table"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/order-template/template1-modules/order-table"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/order-template/template1-modules/order-table"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/order-template/template1-modules/order-table",
                "lastmod": "2025-12-04T07:19:49.749Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/order-template/template1-modules/order-table"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/order-template/template1-modules/order-table"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/order-template/template1-modules/order-table"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/order-template/template1-modules/order-table"
                    }
                ]
            },
            {
                "loc": "/en/console/order-template/template1-modules/order-table",
                "lastmod": "2025-12-04T07:19:49.749Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/order-template/template1-modules/order-table"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/order-template/template1-modules/order-table"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/order-template/template1-modules/order-table"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/order-template/template1-modules/order-table"
                    }
                ]
            },
            {
                "loc": "/zh/console/order-template/template1",
                "lastmod": "2025-04-08T13:36:21.890Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/order-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/order-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/order-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/order-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/order-template/template1",
                "lastmod": "2025-04-08T13:36:21.890Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/order-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/order-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/order-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/order-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/console/order-template/template1",
                "lastmod": "2025-04-08T13:36:21.890Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/order-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/order-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/order-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/order-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/console/order-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/order-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/order-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/order-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/order-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/order-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/order-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/order-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/order-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/order-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/console/order-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/order-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/order-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/order-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/order-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/order",
                "lastmod": "2025-05-23T05:07:40.474Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/order"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/order"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/order"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/order"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/order",
                "lastmod": "2025-05-23T05:07:40.474Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/order"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/order"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/order"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/order"
                    }
                ]
            },
            {
                "loc": "/en/console/order",
                "lastmod": "2025-05-23T05:07:40.474Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/order"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/order"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/order"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/order"
                    }
                ]
            },
            {
                "loc": "/zh/console/orderDetail-template/template1-modules/order-detial",
                "lastmod": "2025-12-04T07:19:49.164Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail-template/template1-modules/order-detial"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail-template/template1-modules/order-detial"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail-template/template1-modules/order-detial"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail-template/template1-modules/order-detial"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/orderDetail-template/template1-modules/order-detial",
                "lastmod": "2025-12-04T07:19:49.164Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail-template/template1-modules/order-detial"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail-template/template1-modules/order-detial"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail-template/template1-modules/order-detial"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail-template/template1-modules/order-detial"
                    }
                ]
            },
            {
                "loc": "/en/console/orderDetail-template/template1-modules/order-detial",
                "lastmod": "2025-12-04T07:19:49.164Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail-template/template1-modules/order-detial"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail-template/template1-modules/order-detial"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail-template/template1-modules/order-detial"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail-template/template1-modules/order-detial"
                    }
                ]
            },
            {
                "loc": "/zh/console/orderDetail-template/template1-modules/templete1-modules/order-bottom",
                "lastmod": "2025-12-04T14:05:58.154Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail-template/template1-modules/templete1-modules/order-bottom"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail-template/template1-modules/templete1-modules/order-bottom"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail-template/template1-modules/templete1-modules/order-bottom"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail-template/template1-modules/templete1-modules/order-bottom"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/orderDetail-template/template1-modules/templete1-modules/order-bottom",
                "lastmod": "2025-12-04T14:05:58.154Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail-template/template1-modules/templete1-modules/order-bottom"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail-template/template1-modules/templete1-modules/order-bottom"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail-template/template1-modules/templete1-modules/order-bottom"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail-template/template1-modules/templete1-modules/order-bottom"
                    }
                ]
            },
            {
                "loc": "/en/console/orderDetail-template/template1-modules/templete1-modules/order-bottom",
                "lastmod": "2025-12-04T14:05:58.154Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail-template/template1-modules/templete1-modules/order-bottom"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail-template/template1-modules/templete1-modules/order-bottom"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail-template/template1-modules/templete1-modules/order-bottom"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail-template/template1-modules/templete1-modules/order-bottom"
                    }
                ]
            },
            {
                "loc": "/zh/console/orderDetail-template/template1-modules/templete1-modules/order-top",
                "lastmod": "2025-09-04T07:54:25.637Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail-template/template1-modules/templete1-modules/order-top"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail-template/template1-modules/templete1-modules/order-top"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail-template/template1-modules/templete1-modules/order-top"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail-template/template1-modules/templete1-modules/order-top"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/orderDetail-template/template1-modules/templete1-modules/order-top",
                "lastmod": "2025-09-04T07:54:25.637Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail-template/template1-modules/templete1-modules/order-top"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail-template/template1-modules/templete1-modules/order-top"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail-template/template1-modules/templete1-modules/order-top"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail-template/template1-modules/templete1-modules/order-top"
                    }
                ]
            },
            {
                "loc": "/en/console/orderDetail-template/template1-modules/templete1-modules/order-top",
                "lastmod": "2025-09-04T07:54:25.637Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail-template/template1-modules/templete1-modules/order-top"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail-template/template1-modules/templete1-modules/order-top"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail-template/template1-modules/templete1-modules/order-top"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail-template/template1-modules/templete1-modules/order-top"
                    }
                ]
            },
            {
                "loc": "/zh/console/orderDetail-template/template1",
                "lastmod": "2025-04-08T13:43:33.210Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/orderDetail-template/template1",
                "lastmod": "2025-04-08T13:43:33.210Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/console/orderDetail-template/template1",
                "lastmod": "2025-04-08T13:43:33.210Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/console/orderDetail-template/template2",
                "lastmod": "2025-04-07T11:52:36.326Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/orderDetail-template/template2",
                "lastmod": "2025-04-07T11:52:36.326Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/console/orderDetail-template/template2",
                "lastmod": "2025-04-07T11:52:36.326Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/orderDetail",
                "lastmod": "2025-04-07T11:53:23.552Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/orderDetail",
                "lastmod": "2025-04-07T11:53:23.552Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail"
                    }
                ]
            },
            {
                "loc": "/en/console/orderDetail",
                "lastmod": "2025-04-07T11:53:23.552Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail"
                    }
                ]
            },
            {
                "loc": "/zh/console/payment-template/template1-modules/livePay",
                "lastmod": "2025-12-04T14:06:03.876Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/payment-template/template1-modules/livePay"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/payment-template/template1-modules/livePay"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/payment-template/template1-modules/livePay"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/payment-template/template1-modules/livePay"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/payment-template/template1-modules/livePay",
                "lastmod": "2025-12-04T14:06:03.876Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/payment-template/template1-modules/livePay"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/payment-template/template1-modules/livePay"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/payment-template/template1-modules/livePay"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/payment-template/template1-modules/livePay"
                    }
                ]
            },
            {
                "loc": "/en/console/payment-template/template1-modules/livePay",
                "lastmod": "2025-12-04T14:06:03.876Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/payment-template/template1-modules/livePay"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/payment-template/template1-modules/livePay"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/payment-template/template1-modules/livePay"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/payment-template/template1-modules/livePay"
                    }
                ]
            },
            {
                "loc": "/zh/console/payment-template/template1-modules/livePayHistory",
                "lastmod": "2025-12-04T07:19:49.163Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/payment-template/template1-modules/livePayHistory"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/payment-template/template1-modules/livePayHistory"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/payment-template/template1-modules/livePayHistory"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/payment-template/template1-modules/livePayHistory"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/payment-template/template1-modules/livePayHistory",
                "lastmod": "2025-12-04T07:19:49.163Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/payment-template/template1-modules/livePayHistory"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/payment-template/template1-modules/livePayHistory"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/payment-template/template1-modules/livePayHistory"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/payment-template/template1-modules/livePayHistory"
                    }
                ]
            },
            {
                "loc": "/en/console/payment-template/template1-modules/livePayHistory",
                "lastmod": "2025-12-04T07:19:49.163Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/payment-template/template1-modules/livePayHistory"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/payment-template/template1-modules/livePayHistory"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/payment-template/template1-modules/livePayHistory"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/payment-template/template1-modules/livePayHistory"
                    }
                ]
            },
            {
                "loc": "/zh/console/payment-template/template1",
                "lastmod": "2025-04-10T09:03:50.921Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/payment-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/payment-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/payment-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/payment-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/payment-template/template1",
                "lastmod": "2025-04-10T09:03:50.921Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/payment-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/payment-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/payment-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/payment-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/console/payment-template/template1",
                "lastmod": "2025-04-10T09:03:50.921Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/payment-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/payment-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/payment-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/payment-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/console/payment-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/payment-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/payment-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/payment-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/payment-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/payment-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/payment-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/payment-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/payment-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/payment-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/console/payment-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/payment-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/payment-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/payment-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/payment-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/payment",
                "lastmod": "2025-05-23T05:05:22.849Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/payment"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/payment"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/payment"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/payment"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/payment",
                "lastmod": "2025-05-23T05:05:22.849Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/payment"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/payment"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/payment"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/payment"
                    }
                ]
            },
            {
                "loc": "/en/console/payment",
                "lastmod": "2025-05-23T05:05:22.849Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/payment"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/payment"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/payment"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/payment"
                    }
                ]
            },
            {
                "loc": "/zh/console/personal-template/template1",
                "lastmod": "2025-04-14T13:38:45.075Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/personal-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/personal-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/personal-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/personal-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/personal-template/template1",
                "lastmod": "2025-04-14T13:38:45.075Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/personal-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/personal-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/personal-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/personal-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/console/personal-template/template1",
                "lastmod": "2025-04-14T13:38:45.075Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/personal-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/personal-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/personal-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/personal-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/console/personal-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/personal-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/personal-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/personal-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/personal-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/personal-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/personal-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/personal-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/personal-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/personal-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/console/personal-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/personal-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/personal-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/personal-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/personal-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/personal",
                "lastmod": "2025-04-14T13:32:05.564Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/personal"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/personal"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/personal"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/personal"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/personal",
                "lastmod": "2025-04-14T13:32:05.564Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/personal"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/personal"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/personal"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/personal"
                    }
                ]
            },
            {
                "loc": "/en/console/personal",
                "lastmod": "2025-04-14T13:32:05.564Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/personal"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/personal"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/personal"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/personal"
                    }
                ]
            },
            {
                "loc": "/zh/console/safesetting-template/template1-modules/module/message-box",
                "lastmod": "2025-04-22T03:58:55.473Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/safesetting-template/template1-modules/module/message-box"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/safesetting-template/template1-modules/module/message-box"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/safesetting-template/template1-modules/module/message-box"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/safesetting-template/template1-modules/module/message-box"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/safesetting-template/template1-modules/module/message-box",
                "lastmod": "2025-04-22T03:58:55.473Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/safesetting-template/template1-modules/module/message-box"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/safesetting-template/template1-modules/module/message-box"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/safesetting-template/template1-modules/module/message-box"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/safesetting-template/template1-modules/module/message-box"
                    }
                ]
            },
            {
                "loc": "/en/console/safesetting-template/template1-modules/module/message-box",
                "lastmod": "2025-04-22T03:58:55.473Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/safesetting-template/template1-modules/module/message-box"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/safesetting-template/template1-modules/module/message-box"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/safesetting-template/template1-modules/module/message-box"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/safesetting-template/template1-modules/module/message-box"
                    }
                ]
            },
            {
                "loc": "/zh/console/safesetting-template/template1-modules/safe",
                "lastmod": "2025-12-04T07:19:49.519Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/safesetting-template/template1-modules/safe"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/safesetting-template/template1-modules/safe"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/safesetting-template/template1-modules/safe"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/safesetting-template/template1-modules/safe"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/safesetting-template/template1-modules/safe",
                "lastmod": "2025-12-04T07:19:49.519Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/safesetting-template/template1-modules/safe"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/safesetting-template/template1-modules/safe"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/safesetting-template/template1-modules/safe"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/safesetting-template/template1-modules/safe"
                    }
                ]
            },
            {
                "loc": "/en/console/safesetting-template/template1-modules/safe",
                "lastmod": "2025-12-04T07:19:49.519Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/safesetting-template/template1-modules/safe"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/safesetting-template/template1-modules/safe"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/safesetting-template/template1-modules/safe"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/safesetting-template/template1-modules/safe"
                    }
                ]
            },
            {
                "loc": "/zh/console/safesetting-template/template1",
                "lastmod": "2025-04-21T02:56:59.957Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/safesetting-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/safesetting-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/safesetting-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/safesetting-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/safesetting-template/template1",
                "lastmod": "2025-04-21T02:56:59.957Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/safesetting-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/safesetting-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/safesetting-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/safesetting-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/console/safesetting-template/template1",
                "lastmod": "2025-04-21T02:56:59.957Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/safesetting-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/safesetting-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/safesetting-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/safesetting-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/console/safesetting-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/safesetting-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/safesetting-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/safesetting-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/safesetting-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/safesetting-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/safesetting-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/safesetting-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/safesetting-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/safesetting-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/console/safesetting-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/safesetting-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/safesetting-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/safesetting-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/safesetting-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/safesetting",
                "lastmod": "2025-05-23T05:08:06.606Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/safesetting"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/safesetting"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/safesetting"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/safesetting"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/safesetting",
                "lastmod": "2025-05-23T05:08:06.606Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/safesetting"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/safesetting"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/safesetting"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/safesetting"
                    }
                ]
            },
            {
                "loc": "/en/console/safesetting",
                "lastmod": "2025-05-23T05:08:06.606Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/safesetting"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/safesetting"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/safesetting"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/safesetting"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart",
                "lastmod": "2025-04-17T02:53:25.356Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart",
                "lastmod": "2025-04-17T02:53:25.356Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart",
                "lastmod": "2025-04-17T02:53:25.356Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart",
                "lastmod": "2025-04-17T02:19:56.424Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart",
                "lastmod": "2025-04-17T02:19:56.424Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart",
                "lastmod": "2025-04-17T02:19:56.424Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2",
                "lastmod": "2025-04-17T02:20:19.476Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2",
                "lastmod": "2025-04-17T02:20:19.476Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2",
                "lastmod": "2025-04-17T02:20:19.476Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3",
                "lastmod": "2025-04-17T02:20:29.884Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3",
                "lastmod": "2025-04-17T02:20:29.884Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3",
                "lastmod": "2025-04-17T02:20:29.884Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog",
                "lastmod": "2025-10-13T06:27:38.326Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog",
                "lastmod": "2025-10-13T06:27:38.326Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog",
                "lastmod": "2025-10-13T06:27:38.326Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart",
                "lastmod": "2025-04-17T02:48:16.788Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart",
                "lastmod": "2025-04-17T02:48:16.788Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart",
                "lastmod": "2025-04-17T02:48:16.788Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort",
                "lastmod": "2025-04-18T02:54:42.375Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort",
                "lastmod": "2025-04-18T02:54:42.375Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort",
                "lastmod": "2025-04-18T02:54:42.375Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server",
                "lastmod": "2025-12-04T07:19:52.873Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server",
                "lastmod": "2025-12-04T07:19:52.873Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server",
                "lastmod": "2025-12-04T07:19:52.873Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog",
                "lastmod": "2025-12-04T07:19:53.138Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog",
                "lastmod": "2025-12-04T07:19:53.138Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog",
                "lastmod": "2025-12-04T07:19:53.138Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws",
                "lastmod": "2025-10-13T06:28:03.390Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws",
                "lastmod": "2025-10-13T06:28:03.390Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws",
                "lastmod": "2025-10-13T06:28:03.390Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog",
                "lastmod": "2025-11-12T02:30:05.494Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog",
                "lastmod": "2025-11-12T02:30:05.494Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog",
                "lastmod": "2025-11-12T02:30:05.494Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel",
                "lastmod": "2025-09-04T07:53:31.155Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel",
                "lastmod": "2025-09-04T07:53:31.155Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel",
                "lastmod": "2025-09-04T07:53:31.155Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/ConfigUpgradePanel",
                "lastmod": "2025-09-01T07:50:06.664Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/ConfigUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/ConfigUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/ConfigUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/ConfigUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/ConfigUpgradePanel",
                "lastmod": "2025-09-01T07:50:06.664Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/ConfigUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/ConfigUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/ConfigUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/ConfigUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/ConfigUpgradePanel",
                "lastmod": "2025-09-01T07:50:06.664Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/ConfigUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/ConfigUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/ConfigUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/ConfigUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel",
                "lastmod": "2025-09-03T09:59:26.586Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel",
                "lastmod": "2025-09-03T09:59:26.586Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel",
                "lastmod": "2025-09-03T09:59:26.586Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DiskUpgradePanel",
                "lastmod": "2025-09-04T07:35:01.329Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DiskUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DiskUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DiskUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DiskUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DiskUpgradePanel",
                "lastmod": "2025-09-04T07:35:01.329Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DiskUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DiskUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DiskUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DiskUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DiskUpgradePanel",
                "lastmod": "2025-09-04T07:35:01.329Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DiskUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DiskUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DiskUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DiskUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog",
                "lastmod": "2025-11-07T06:03:40.256Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog",
                "lastmod": "2025-11-07T06:03:40.256Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog",
                "lastmod": "2025-11-07T06:03:40.256Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m1",
                "lastmod": "2025-11-21T07:55:40.063Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m1",
                "lastmod": "2025-11-21T07:55:40.063Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m1"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m1",
                "lastmod": "2025-11-21T07:55:40.063Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m1"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m2",
                "lastmod": "2025-04-21T03:10:26.210Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m2",
                "lastmod": "2025-04-21T03:10:26.210Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m2"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m2",
                "lastmod": "2025-04-21T03:10:26.210Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m2"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m3",
                "lastmod": "2025-04-21T03:13:13.978Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m3"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m3",
                "lastmod": "2025-04-21T03:13:13.978Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m3"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m3",
                "lastmod": "2025-04-21T03:13:13.978Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m3"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m4",
                "lastmod": "2025-04-21T03:17:47.131Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m4"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m4",
                "lastmod": "2025-04-21T03:17:47.131Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m4"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m4",
                "lastmod": "2025-04-21T03:17:47.131Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m4"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m5",
                "lastmod": "2025-04-21T03:22:53.132Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m5"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m5",
                "lastmod": "2025-04-21T03:22:53.132Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m5"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m5",
                "lastmod": "2025-04-21T03:22:53.132Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m5"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m6",
                "lastmod": "2025-04-21T03:25:13.124Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m6"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m6",
                "lastmod": "2025-04-21T03:25:13.124Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m6"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m6",
                "lastmod": "2025-04-21T03:25:13.124Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m6"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m7",
                "lastmod": "2025-04-21T03:27:26.554Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m7"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m7",
                "lastmod": "2025-04-21T03:27:26.554Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m7"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m7",
                "lastmod": "2025-04-21T03:27:26.554Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m7"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m8",
                "lastmod": "2025-04-21T03:28:54.435Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m8"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m8",
                "lastmod": "2025-04-21T03:28:54.435Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m8"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m8",
                "lastmod": "2025-04-21T03:28:54.435Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m8"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m9",
                "lastmod": "2025-12-04T07:19:52.050Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m9"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m9",
                "lastmod": "2025-12-04T07:19:52.050Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m9"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m9",
                "lastmod": "2025-12-04T07:19:52.050Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m9"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1",
                "lastmod": "2025-10-27T10:09:05.911Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1",
                "lastmod": "2025-10-27T10:09:05.911Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1",
                "lastmod": "2025-10-27T10:09:05.911Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin",
                "lastmod": "2025-10-27T10:15:47.910Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin",
                "lastmod": "2025-10-27T10:15:47.910Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin",
                "lastmod": "2025-10-27T10:15:47.910Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin"
                    }
                ]
            },
            {
                "loc": "/zh/console/service-template/template1-modules/module/msg-dialog",
                "lastmod": "2025-12-04T07:24:39.756Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service-template/template1-modules/module/msg-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service-template/template1-modules/module/msg-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service-template/template1-modules/module/msg-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service-template/template1-modules/module/msg-dialog"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/service-template/template1-modules/module/msg-dialog",
                "lastmod": "2025-12-04T07:24:39.756Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service-template/template1-modules/module/msg-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service-template/template1-modules/module/msg-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service-template/template1-modules/module/msg-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service-template/template1-modules/module/msg-dialog"
                    }
                ]
            },
            {
                "loc": "/en/console/service-template/template1-modules/module/msg-dialog",
                "lastmod": "2025-12-04T07:24:39.756Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service-template/template1-modules/module/msg-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service-template/template1-modules/module/msg-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service-template/template1-modules/module/msg-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service-template/template1-modules/module/msg-dialog"
                    }
                ]
            },
            {
                "loc": "/zh/console/service-template/template1-modules/module/Workorder",
                "lastmod": "2025-12-04T07:19:49.171Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service-template/template1-modules/module/Workorder"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service-template/template1-modules/module/Workorder"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service-template/template1-modules/module/Workorder"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service-template/template1-modules/module/Workorder"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/service-template/template1-modules/module/Workorder",
                "lastmod": "2025-12-04T07:19:49.171Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service-template/template1-modules/module/Workorder"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service-template/template1-modules/module/Workorder"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service-template/template1-modules/module/Workorder"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service-template/template1-modules/module/Workorder"
                    }
                ]
            },
            {
                "loc": "/en/console/service-template/template1-modules/module/Workorder",
                "lastmod": "2025-12-04T07:19:49.171Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service-template/template1-modules/module/Workorder"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service-template/template1-modules/module/Workorder"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service-template/template1-modules/module/Workorder"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service-template/template1-modules/module/Workorder"
                    }
                ]
            },
            {
                "loc": "/zh/console/service-template/template1-modules/service-list-table",
                "lastmod": "2025-12-04T07:19:49.165Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service-template/template1-modules/service-list-table"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service-template/template1-modules/service-list-table"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service-template/template1-modules/service-list-table"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service-template/template1-modules/service-list-table"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/service-template/template1-modules/service-list-table",
                "lastmod": "2025-12-04T07:19:49.165Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service-template/template1-modules/service-list-table"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service-template/template1-modules/service-list-table"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service-template/template1-modules/service-list-table"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service-template/template1-modules/service-list-table"
                    }
                ]
            },
            {
                "loc": "/en/console/service-template/template1-modules/service-list-table",
                "lastmod": "2025-12-04T07:19:49.165Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service-template/template1-modules/service-list-table"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service-template/template1-modules/service-list-table"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service-template/template1-modules/service-list-table"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service-template/template1-modules/service-list-table"
                    }
                ]
            },
            {
                "loc": "/zh/console/service-template/template1",
                "lastmod": "2025-04-22T02:19:11.120Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/service-template/template1",
                "lastmod": "2025-04-22T02:19:11.120Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/console/service-template/template1",
                "lastmod": "2025-04-22T02:19:11.120Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/console/service-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/service-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/console/service-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/service",
                "lastmod": "2025-05-23T05:10:48.306Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/service",
                "lastmod": "2025-05-23T05:10:48.306Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service"
                    }
                ]
            },
            {
                "loc": "/en/console/service",
                "lastmod": "2025-05-23T05:10:48.306Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service"
                    }
                ]
            },
            {
                "loc": "/zh/console/supportService-template/template1-modules/transferList",
                "lastmod": "2025-12-04T07:19:49.218Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/supportService-template/template1-modules/transferList"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/supportService-template/template1-modules/transferList"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/supportService-template/template1-modules/transferList"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/supportService-template/template1-modules/transferList"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/supportService-template/template1-modules/transferList",
                "lastmod": "2025-12-04T07:19:49.218Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/supportService-template/template1-modules/transferList"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/supportService-template/template1-modules/transferList"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/supportService-template/template1-modules/transferList"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/supportService-template/template1-modules/transferList"
                    }
                ]
            },
            {
                "loc": "/en/console/supportService-template/template1-modules/transferList",
                "lastmod": "2025-12-04T07:19:49.218Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/supportService-template/template1-modules/transferList"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/supportService-template/template1-modules/transferList"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/supportService-template/template1-modules/transferList"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/supportService-template/template1-modules/transferList"
                    }
                ]
            },
            {
                "loc": "/zh/console/supportService-template/template1",
                "lastmod": "2025-05-20T11:39:39.976Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/supportService-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/supportService-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/supportService-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/supportService-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/supportService-template/template1",
                "lastmod": "2025-05-20T11:39:39.976Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/supportService-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/supportService-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/supportService-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/supportService-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/console/supportService-template/template1",
                "lastmod": "2025-05-20T11:39:39.976Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/supportService-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/supportService-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/supportService-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/supportService-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/console/supportService-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/supportService-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/supportService-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/supportService-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/supportService-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/supportService-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/supportService-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/supportService-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/supportService-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/supportService-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/console/supportService-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/supportService-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/supportService-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/supportService-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/supportService-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/template/template1-modules/iHeader",
                "lastmod": "2025-11-25T07:14:19.895Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1-modules/iHeader"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1-modules/iHeader"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1-modules/iHeader"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1-modules/iHeader"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/template/template1-modules/iHeader",
                "lastmod": "2025-11-25T07:14:19.895Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1-modules/iHeader"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1-modules/iHeader"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1-modules/iHeader"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1-modules/iHeader"
                    }
                ]
            },
            {
                "loc": "/en/console/template/template1-modules/iHeader",
                "lastmod": "2025-11-25T07:14:19.895Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1-modules/iHeader"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1-modules/iHeader"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1-modules/iHeader"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1-modules/iHeader"
                    }
                ]
            },
            {
                "loc": "/zh/console/template/template1-modules/iMain",
                "lastmod": "2024-09-06T02:11:57.000Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1-modules/iMain"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1-modules/iMain"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1-modules/iMain"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1-modules/iMain"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/template/template1-modules/iMain",
                "lastmod": "2024-09-06T02:11:57.000Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1-modules/iMain"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1-modules/iMain"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1-modules/iMain"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1-modules/iMain"
                    }
                ]
            },
            {
                "loc": "/en/console/template/template1-modules/iMain",
                "lastmod": "2024-09-06T02:11:57.000Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1-modules/iMain"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1-modules/iMain"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1-modules/iMain"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1-modules/iMain"
                    }
                ]
            },
            {
                "loc": "/zh/console/template/template1-modules/main/mainB",
                "lastmod": "2025-12-04T07:19:49.164Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1-modules/main/mainB"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1-modules/main/mainB"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1-modules/main/mainB"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1-modules/main/mainB"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/template/template1-modules/main/mainB",
                "lastmod": "2025-12-04T07:19:49.164Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1-modules/main/mainB"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1-modules/main/mainB"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1-modules/main/mainB"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1-modules/main/mainB"
                    }
                ]
            },
            {
                "loc": "/en/console/template/template1-modules/main/mainB",
                "lastmod": "2025-12-04T07:19:49.164Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1-modules/main/mainB"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1-modules/main/mainB"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1-modules/main/mainB"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1-modules/main/mainB"
                    }
                ]
            },
            {
                "loc": "/zh/console/template/template1-modules/main/mainM",
                "lastmod": "2025-05-12T09:37:35.163Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1-modules/main/mainM"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1-modules/main/mainM"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1-modules/main/mainM"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1-modules/main/mainM"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/template/template1-modules/main/mainM",
                "lastmod": "2025-05-12T09:37:35.163Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1-modules/main/mainM"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1-modules/main/mainM"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1-modules/main/mainM"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1-modules/main/mainM"
                    }
                ]
            },
            {
                "loc": "/en/console/template/template1-modules/main/mainM",
                "lastmod": "2025-05-12T09:37:35.163Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1-modules/main/mainM"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1-modules/main/mainM"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1-modules/main/mainM"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1-modules/main/mainM"
                    }
                ]
            },
            {
                "loc": "/zh/console/template/template1-modules/main/maintop",
                "lastmod": "2025-12-04T14:05:40.497Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1-modules/main/maintop"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1-modules/main/maintop"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1-modules/main/maintop"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1-modules/main/maintop"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/template/template1-modules/main/maintop",
                "lastmod": "2025-12-04T14:05:40.497Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1-modules/main/maintop"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1-modules/main/maintop"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1-modules/main/maintop"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1-modules/main/maintop"
                    }
                ]
            },
            {
                "loc": "/en/console/template/template1-modules/main/maintop",
                "lastmod": "2025-12-04T14:05:40.497Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1-modules/main/maintop"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1-modules/main/maintop"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1-modules/main/maintop"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1-modules/main/maintop"
                    }
                ]
            },
            {
                "loc": "/zh/console/template/template1",
                "lastmod": "2025-03-28T13:01:19.082Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/template/template1",
                "lastmod": "2025-03-28T13:01:19.082Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1"
                    }
                ]
            },
            {
                "loc": "/en/console/template/template1",
                "lastmod": "2025-03-28T13:01:19.082Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/console/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template2"
                    }
                ]
            },
            {
                "loc": "/en/console/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/transferPlus",
                "lastmod": "2025-05-23T05:11:36.786Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/transferPlus"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/transferPlus"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/transferPlus"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/transferPlus"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/transferPlus",
                "lastmod": "2025-05-23T05:11:36.786Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/transferPlus"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/transferPlus"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/transferPlus"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/transferPlus"
                    }
                ]
            },
            {
                "loc": "/en/console/transferPlus",
                "lastmod": "2025-05-23T05:11:36.786Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/transferPlus"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/transferPlus"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/transferPlus"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/transferPlus"
                    }
                ]
            },
            {
                "loc": "/zh/console/verified-template/template1-modules/auth-dialog",
                "lastmod": "2025-04-15T09:48:06.870Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template1-modules/auth-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template1-modules/auth-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template1-modules/auth-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template1-modules/auth-dialog"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/verified-template/template1-modules/auth-dialog",
                "lastmod": "2025-04-15T09:48:06.870Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template1-modules/auth-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template1-modules/auth-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template1-modules/auth-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template1-modules/auth-dialog"
                    }
                ]
            },
            {
                "loc": "/en/console/verified-template/template1-modules/auth-dialog",
                "lastmod": "2025-04-15T09:48:06.870Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template1-modules/auth-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template1-modules/auth-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template1-modules/auth-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template1-modules/auth-dialog"
                    }
                ]
            },
            {
                "loc": "/zh/console/verified-template/template1-modules/auth",
                "lastmod": "2025-04-21T02:53:44.325Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template1-modules/auth"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template1-modules/auth"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template1-modules/auth"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template1-modules/auth"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/verified-template/template1-modules/auth",
                "lastmod": "2025-04-21T02:53:44.325Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template1-modules/auth"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template1-modules/auth"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template1-modules/auth"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template1-modules/auth"
                    }
                ]
            },
            {
                "loc": "/en/console/verified-template/template1-modules/auth",
                "lastmod": "2025-04-21T02:53:44.325Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template1-modules/auth"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template1-modules/auth"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template1-modules/auth"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template1-modules/auth"
                    }
                ]
            },
            {
                "loc": "/zh/console/verified-template/template1-modules/enterprise",
                "lastmod": "2025-12-04T07:19:49.077Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template1-modules/enterprise"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template1-modules/enterprise"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template1-modules/enterprise"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template1-modules/enterprise"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/verified-template/template1-modules/enterprise",
                "lastmod": "2025-12-04T07:19:49.077Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template1-modules/enterprise"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template1-modules/enterprise"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template1-modules/enterprise"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template1-modules/enterprise"
                    }
                ]
            },
            {
                "loc": "/en/console/verified-template/template1-modules/enterprise",
                "lastmod": "2025-12-04T07:19:49.077Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template1-modules/enterprise"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template1-modules/enterprise"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template1-modules/enterprise"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template1-modules/enterprise"
                    }
                ]
            },
            {
                "loc": "/zh/console/verified-template/template1-modules/personal",
                "lastmod": "2025-12-04T07:19:49.072Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template1-modules/personal"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template1-modules/personal"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template1-modules/personal"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template1-modules/personal"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/verified-template/template1-modules/personal",
                "lastmod": "2025-12-04T07:19:49.072Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template1-modules/personal"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template1-modules/personal"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template1-modules/personal"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template1-modules/personal"
                    }
                ]
            },
            {
                "loc": "/en/console/verified-template/template1-modules/personal",
                "lastmod": "2025-12-04T07:19:49.072Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template1-modules/personal"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template1-modules/personal"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template1-modules/personal"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template1-modules/personal"
                    }
                ]
            },
            {
                "loc": "/zh/console/verified-template/template1",
                "lastmod": "2025-04-21T02:48:26.470Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/verified-template/template1",
                "lastmod": "2025-04-21T02:48:26.470Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/console/verified-template/template1",
                "lastmod": "2025-04-21T02:48:26.470Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/console/verified-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/verified-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/console/verified-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/verified",
                "lastmod": "2025-05-23T05:09:56.621Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/verified",
                "lastmod": "2025-05-23T05:09:56.621Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified"
                    }
                ]
            },
            {
                "loc": "/en/console/verified",
                "lastmod": "2025-05-23T05:09:56.621Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified"
                    }
                ]
            },
            {
                "loc": "/zh/forget-login",
                "lastmod": "2025-11-21T02:41:15.366Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login"
                    }
                ]
            },
            {
                "loc": "/zh-TW/forget-login",
                "lastmod": "2025-11-21T02:41:15.366Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login"
                    }
                ]
            },
            {
                "loc": "/en/forget-login",
                "lastmod": "2025-11-21T02:41:15.366Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login"
                    }
                ]
            },
            {
                "loc": "/zh/forget-login/template/template1-module/left-brand",
                "lastmod": "2025-11-19T03:51:34.213Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/left-brand"
                    }
                ]
            },
            {
                "loc": "/zh-TW/forget-login/template/template1-module/left-brand",
                "lastmod": "2025-11-19T03:51:34.213Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/left-brand"
                    }
                ]
            },
            {
                "loc": "/en/forget-login/template/template1-module/left-brand",
                "lastmod": "2025-11-19T03:51:34.213Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/left-brand"
                    }
                ]
            },
            {
                "loc": "/zh/forget-login/template/template1-module/login-form-module/get-pnone-code-dialog",
                "lastmod": "2025-03-07T09:36:20.140Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    }
                ]
            },
            {
                "loc": "/zh-TW/forget-login/template/template1-module/login-form-module/get-pnone-code-dialog",
                "lastmod": "2025-03-07T09:36:20.140Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    }
                ]
            },
            {
                "loc": "/en/forget-login/template/template1-module/login-form-module/get-pnone-code-dialog",
                "lastmod": "2025-03-07T09:36:20.140Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    }
                ]
            },
            {
                "loc": "/zh/forget-login/template/template1-module/login-form-module/login-by-phone",
                "lastmod": "2025-12-04T07:19:53.274Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-phone"
                    }
                ]
            },
            {
                "loc": "/zh-TW/forget-login/template/template1-module/login-form-module/login-by-phone",
                "lastmod": "2025-12-04T07:19:53.274Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-phone"
                    }
                ]
            },
            {
                "loc": "/en/forget-login/template/template1-module/login-form-module/login-by-phone",
                "lastmod": "2025-12-04T07:19:53.274Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-phone"
                    }
                ]
            },
            {
                "loc": "/zh/forget-login/template/template1-module/login-form-module/login-by-pwd",
                "lastmod": "2025-06-25T11:46:42.242Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-pwd"
                    }
                ]
            },
            {
                "loc": "/zh-TW/forget-login/template/template1-module/login-form-module/login-by-pwd",
                "lastmod": "2025-06-25T11:46:42.242Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-pwd"
                    }
                ]
            },
            {
                "loc": "/en/forget-login/template/template1-module/login-form-module/login-by-pwd",
                "lastmod": "2025-06-25T11:46:42.242Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-pwd"
                    }
                ]
            },
            {
                "loc": "/zh/forget-login/template/template1-module/login-form-module/login-by-wx",
                "lastmod": "2025-12-04T07:24:43.049Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-wx"
                    }
                ]
            },
            {
                "loc": "/zh-TW/forget-login/template/template1-module/login-form-module/login-by-wx",
                "lastmod": "2025-12-04T07:24:43.049Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-wx"
                    }
                ]
            },
            {
                "loc": "/en/forget-login/template/template1-module/login-form-module/login-by-wx",
                "lastmod": "2025-12-04T07:24:43.049Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-wx"
                    }
                ]
            },
            {
                "loc": "/zh/forget-login/template/template1-module/login-form",
                "lastmod": "2025-11-19T03:53:26.841Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/login-form"
                    }
                ]
            },
            {
                "loc": "/zh-TW/forget-login/template/template1-module/login-form",
                "lastmod": "2025-11-19T03:53:26.841Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/login-form"
                    }
                ]
            },
            {
                "loc": "/en/forget-login/template/template1-module/login-form",
                "lastmod": "2025-11-19T03:53:26.841Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/login-form"
                    }
                ]
            },
            {
                "loc": "/zh/forget-login/template/template1",
                "lastmod": "2025-11-21T02:40:41.622Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/forget-login/template/template1",
                "lastmod": "2025-11-21T02:40:41.622Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1"
                    }
                ]
            },
            {
                "loc": "/en/forget-login/template/template1",
                "lastmod": "2025-11-21T02:40:41.622Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/forget-login/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/forget-login/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template2"
                    }
                ]
            },
            {
                "loc": "/en/forget-login/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh",
                "lastmod": "2025-11-20T07:38:14.666Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh"
                    }
                ]
            },
            {
                "loc": "/zh-TW",
                "lastmod": "2025-11-20T07:38:14.666Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh"
                    }
                ]
            },
            {
                "loc": "/en",
                "lastmod": "2025-11-20T07:38:14.666Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh"
                    }
                ]
            },
            {
                "loc": "/zh//template/template1-module/banner",
                "lastmod": "2025-12-05T08:45:35.333Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh//template/template1-module/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW//template/template1-module/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en//template/template1-module/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh//template/template1-module/banner"
                    }
                ]
            },
            {
                "loc": "/zh-TW//template/template1-module/banner",
                "lastmod": "2025-12-05T08:45:35.333Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh//template/template1-module/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW//template/template1-module/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en//template/template1-module/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh//template/template1-module/banner"
                    }
                ]
            },
            {
                "loc": "/en//template/template1-module/banner",
                "lastmod": "2025-12-05T08:45:35.333Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh//template/template1-module/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW//template/template1-module/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en//template/template1-module/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh//template/template1-module/banner"
                    }
                ]
            },
            {
                "loc": "/zh//template/template1-module/content",
                "lastmod": "2025-12-05T09:10:07.277Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh//template/template1-module/content"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW//template/template1-module/content"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en//template/template1-module/content"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh//template/template1-module/content"
                    }
                ]
            },
            {
                "loc": "/zh-TW//template/template1-module/content",
                "lastmod": "2025-12-05T09:10:07.277Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh//template/template1-module/content"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW//template/template1-module/content"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en//template/template1-module/content"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh//template/template1-module/content"
                    }
                ]
            },
            {
                "loc": "/en//template/template1-module/content",
                "lastmod": "2025-12-05T09:10:07.277Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh//template/template1-module/content"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW//template/template1-module/content"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en//template/template1-module/content"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh//template/template1-module/content"
                    }
                ]
            },
            {
                "loc": "/zh//template/template1",
                "lastmod": "2025-12-05T07:46:18.236Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh//template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW//template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en//template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh//template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW//template/template1",
                "lastmod": "2025-12-05T07:46:18.236Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh//template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW//template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en//template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh//template/template1"
                    }
                ]
            },
            {
                "loc": "/en//template/template1",
                "lastmod": "2025-12-05T07:46:18.236Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh//template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW//template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en//template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh//template/template1"
                    }
                ]
            },
            {
                "loc": "/zh//template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh//template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW//template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en//template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh//template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW//template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh//template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW//template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en//template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh//template/template2"
                    }
                ]
            },
            {
                "loc": "/en//template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh//template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW//template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en//template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh//template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/login",
                "lastmod": "2025-11-20T09:29:14.742Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login"
                    }
                ]
            },
            {
                "loc": "/zh-TW/login",
                "lastmod": "2025-11-20T09:29:14.742Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login"
                    }
                ]
            },
            {
                "loc": "/en/login",
                "lastmod": "2025-11-20T09:29:14.742Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login"
                    }
                ]
            },
            {
                "loc": "/zh/login/template/template1-module/left-brand",
                "lastmod": "2025-11-19T03:37:35.277Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/left-brand"
                    }
                ]
            },
            {
                "loc": "/zh-TW/login/template/template1-module/left-brand",
                "lastmod": "2025-11-19T03:37:35.277Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/left-brand"
                    }
                ]
            },
            {
                "loc": "/en/login/template/template1-module/left-brand",
                "lastmod": "2025-11-19T03:37:35.277Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/left-brand"
                    }
                ]
            },
            {
                "loc": "/zh/login/template/template1-module/login-form-module/get-pnone-code-dialog",
                "lastmod": "2025-03-07T09:36:20.140Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    }
                ]
            },
            {
                "loc": "/zh-TW/login/template/template1-module/login-form-module/get-pnone-code-dialog",
                "lastmod": "2025-03-07T09:36:20.140Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    }
                ]
            },
            {
                "loc": "/en/login/template/template1-module/login-form-module/get-pnone-code-dialog",
                "lastmod": "2025-03-07T09:36:20.140Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    }
                ]
            },
            {
                "loc": "/zh/login/template/template1-module/login-form-module/login-by-phone",
                "lastmod": "2025-11-27T08:28:42.596Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-phone"
                    }
                ]
            },
            {
                "loc": "/zh-TW/login/template/template1-module/login-form-module/login-by-phone",
                "lastmod": "2025-11-27T08:28:42.596Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-phone"
                    }
                ]
            },
            {
                "loc": "/en/login/template/template1-module/login-form-module/login-by-phone",
                "lastmod": "2025-11-27T08:28:42.596Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-phone"
                    }
                ]
            },
            {
                "loc": "/zh/login/template/template1-module/login-form-module/login-by-pwd",
                "lastmod": "2025-11-19T03:47:39.062Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-pwd"
                    }
                ]
            },
            {
                "loc": "/zh-TW/login/template/template1-module/login-form-module/login-by-pwd",
                "lastmod": "2025-11-19T03:47:39.062Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-pwd"
                    }
                ]
            },
            {
                "loc": "/en/login/template/template1-module/login-form-module/login-by-pwd",
                "lastmod": "2025-11-19T03:47:39.062Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-pwd"
                    }
                ]
            },
            {
                "loc": "/zh/login/template/template1-module/login-form-module/login-by-wx",
                "lastmod": "2025-12-04T07:24:48.099Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-wx"
                    }
                ]
            },
            {
                "loc": "/zh-TW/login/template/template1-module/login-form-module/login-by-wx",
                "lastmod": "2025-12-04T07:24:48.099Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-wx"
                    }
                ]
            },
            {
                "loc": "/en/login/template/template1-module/login-form-module/login-by-wx",
                "lastmod": "2025-12-04T07:24:48.099Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-wx"
                    }
                ]
            },
            {
                "loc": "/zh/login/template/template1-module/login-form",
                "lastmod": "2025-11-18T07:54:49.955Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/login-form"
                    }
                ]
            },
            {
                "loc": "/zh-TW/login/template/template1-module/login-form",
                "lastmod": "2025-11-18T07:54:49.955Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/login-form"
                    }
                ]
            },
            {
                "loc": "/en/login/template/template1-module/login-form",
                "lastmod": "2025-11-18T07:54:49.955Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/login-form"
                    }
                ]
            },
            {
                "loc": "/zh/login/template/template1",
                "lastmod": "2025-11-20T08:11:15.125Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/login/template/template1",
                "lastmod": "2025-11-20T08:11:15.125Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1"
                    }
                ]
            },
            {
                "loc": "/en/login/template/template1",
                "lastmod": "2025-11-20T08:11:15.125Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/login/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/login/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template2"
                    }
                ]
            },
            {
                "loc": "/en/login/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/newsDetail",
                "lastmod": "2025-05-12T07:48:35.676Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/newsDetail"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/newsDetail"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/newsDetail"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/newsDetail"
                    }
                ]
            },
            {
                "loc": "/zh-TW/newsDetail",
                "lastmod": "2025-05-12T07:48:35.676Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/newsDetail"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/newsDetail"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/newsDetail"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/newsDetail"
                    }
                ]
            },
            {
                "loc": "/en/newsDetail",
                "lastmod": "2025-05-12T07:48:35.676Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/newsDetail"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/newsDetail"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/newsDetail"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/newsDetail"
                    }
                ]
            },
            {
                "loc": "/zh/newsDetail/template/template1",
                "lastmod": "2025-12-04T07:24:52.245Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/newsDetail/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/newsDetail/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/newsDetail/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/newsDetail/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/newsDetail/template/template1",
                "lastmod": "2025-12-04T07:24:52.245Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/newsDetail/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/newsDetail/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/newsDetail/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/newsDetail/template/template1"
                    }
                ]
            },
            {
                "loc": "/en/newsDetail/template/template1",
                "lastmod": "2025-12-04T07:24:52.245Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/newsDetail/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/newsDetail/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/newsDetail/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/newsDetail/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/newsDetail/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/newsDetail/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/newsDetail/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/newsDetail/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/newsDetail/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/newsDetail/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/newsDetail/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/newsDetail/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/newsDetail/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/newsDetail/template/template2"
                    }
                ]
            },
            {
                "loc": "/en/newsDetail/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/newsDetail/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/newsDetail/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/newsDetail/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/newsDetail/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/partnerships/agent-template/template1-modules/MyContent",
                "lastmod": "2025-06-10T01:28:18.627Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/agent-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/agent-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/agent-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/agent-template/template1-modules/MyContent"
                    }
                ]
            },
            {
                "loc": "/zh-TW/partnerships/agent-template/template1-modules/MyContent",
                "lastmod": "2025-06-10T01:28:18.627Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/agent-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/agent-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/agent-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/agent-template/template1-modules/MyContent"
                    }
                ]
            },
            {
                "loc": "/en/partnerships/agent-template/template1-modules/MyContent",
                "lastmod": "2025-06-10T01:28:18.627Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/agent-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/agent-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/agent-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/agent-template/template1-modules/MyContent"
                    }
                ]
            },
            {
                "loc": "/zh/partnerships/agent-template/template1",
                "lastmod": "2025-06-10T01:17:30.658Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/agent-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/agent-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/agent-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/agent-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/partnerships/agent-template/template1",
                "lastmod": "2025-06-10T01:17:30.658Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/agent-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/agent-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/agent-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/agent-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/partnerships/agent-template/template1",
                "lastmod": "2025-06-10T01:17:30.658Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/agent-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/agent-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/agent-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/agent-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/partnerships/agent-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/agent-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/agent-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/agent-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/agent-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/partnerships/agent-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/agent-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/agent-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/agent-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/agent-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/partnerships/agent-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/agent-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/agent-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/agent-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/agent-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/partnerships/agent",
                "lastmod": "2025-11-21T03:03:48.086Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/agent"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/agent"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/agent"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/agent"
                    }
                ]
            },
            {
                "loc": "/zh-TW/partnerships/agent",
                "lastmod": "2025-11-21T03:03:48.086Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/agent"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/agent"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/agent"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/agent"
                    }
                ]
            },
            {
                "loc": "/en/partnerships/agent",
                "lastmod": "2025-11-21T03:03:48.086Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/agent"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/agent"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/agent"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/agent"
                    }
                ]
            },
            {
                "loc": "/zh/partnerships/cps-template/template1-modules/MyContent",
                "lastmod": "2025-06-10T01:26:54.127Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/cps-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/cps-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/cps-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/cps-template/template1-modules/MyContent"
                    }
                ]
            },
            {
                "loc": "/zh-TW/partnerships/cps-template/template1-modules/MyContent",
                "lastmod": "2025-06-10T01:26:54.127Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/cps-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/cps-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/cps-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/cps-template/template1-modules/MyContent"
                    }
                ]
            },
            {
                "loc": "/en/partnerships/cps-template/template1-modules/MyContent",
                "lastmod": "2025-06-10T01:26:54.127Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/cps-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/cps-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/cps-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/cps-template/template1-modules/MyContent"
                    }
                ]
            },
            {
                "loc": "/zh/partnerships/cps-template/template1",
                "lastmod": "2025-11-28T06:32:02.198Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/cps-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/cps-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/cps-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/cps-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/partnerships/cps-template/template1",
                "lastmod": "2025-11-28T06:32:02.198Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/cps-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/cps-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/cps-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/cps-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/partnerships/cps-template/template1",
                "lastmod": "2025-11-28T06:32:02.198Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/cps-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/cps-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/cps-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/cps-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/partnerships/cps-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/cps-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/cps-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/cps-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/cps-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/partnerships/cps-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/cps-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/cps-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/cps-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/cps-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/partnerships/cps-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/cps-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/cps-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/cps-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/cps-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/partnerships/cps",
                "lastmod": "2025-11-21T03:03:31.292Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/cps"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/cps"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/cps"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/cps"
                    }
                ]
            },
            {
                "loc": "/zh-TW/partnerships/cps",
                "lastmod": "2025-11-21T03:03:31.292Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/cps"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/cps"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/cps"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/cps"
                    }
                ]
            },
            {
                "loc": "/en/partnerships/cps",
                "lastmod": "2025-11-21T03:03:31.292Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/cps"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/cps"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/cps"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/cps"
                    }
                ]
            },
            {
                "loc": "/zh/partnerships",
                "lastmod": "2025-03-04T07:20:55.572Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships"
                    }
                ]
            },
            {
                "loc": "/zh-TW/partnerships",
                "lastmod": "2025-03-04T07:20:55.572Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships"
                    }
                ]
            },
            {
                "loc": "/en/partnerships",
                "lastmod": "2025-03-04T07:20:55.572Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships"
                    }
                ]
            },
            {
                "loc": "/zh/partnerships/template/template1",
                "lastmod": "2025-03-04T07:15:24.447Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/partnerships/template/template1",
                "lastmod": "2025-03-04T07:15:24.447Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/template/template1"
                    }
                ]
            },
            {
                "loc": "/en/partnerships/template/template1",
                "lastmod": "2025-03-04T07:15:24.447Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/partnerships/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/partnerships/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/template/template2"
                    }
                ]
            },
            {
                "loc": "/en/partnerships/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/products/cloud_server-template/template1-modules/banner",
                "lastmod": "2025-12-05T07:36:41.619Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud_server-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud_server-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud_server-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud_server-template/template1-modules/banner"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/cloud_server-template/template1-modules/banner",
                "lastmod": "2025-12-05T07:36:41.619Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud_server-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud_server-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud_server-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud_server-template/template1-modules/banner"
                    }
                ]
            },
            {
                "loc": "/en/products/cloud_server-template/template1-modules/banner",
                "lastmod": "2025-12-05T07:36:41.619Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud_server-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud_server-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud_server-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud_server-template/template1-modules/banner"
                    }
                ]
            },
            {
                "loc": "/zh/products/cloud_server-template/template1-modules/cloud-introduce",
                "lastmod": "2025-03-16T10:32:13.830Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud_server-template/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud_server-template/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud_server-template/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud_server-template/template1-modules/cloud-introduce"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/cloud_server-template/template1-modules/cloud-introduce",
                "lastmod": "2025-03-16T10:32:13.830Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud_server-template/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud_server-template/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud_server-template/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud_server-template/template1-modules/cloud-introduce"
                    }
                ]
            },
            {
                "loc": "/en/products/cloud_server-template/template1-modules/cloud-introduce",
                "lastmod": "2025-03-16T10:32:13.830Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud_server-template/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud_server-template/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud_server-template/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud_server-template/template1-modules/cloud-introduce"
                    }
                ]
            },
            {
                "loc": "/zh/products/cloud_server-template/template1",
                "lastmod": "2025-05-14T12:41:02.656Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud_server-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud_server-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud_server-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud_server-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/cloud_server-template/template1",
                "lastmod": "2025-05-14T12:41:02.656Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud_server-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud_server-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud_server-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud_server-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/products/cloud_server-template/template1",
                "lastmod": "2025-05-14T12:41:02.656Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud_server-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud_server-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud_server-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud_server-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/products/cloud_server-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud_server-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud_server-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud_server-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud_server-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/cloud_server-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud_server-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud_server-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud_server-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud_server-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/products/cloud_server-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud_server-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud_server-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud_server-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud_server-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/products/cloud-server-buy-template/template1-modules/banner",
                "lastmod": "2025-04-10T08:28:36.456Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/banner"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/cloud-server-buy-template/template1-modules/banner",
                "lastmod": "2025-04-10T08:28:36.456Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/banner"
                    }
                ]
            },
            {
                "loc": "/en/products/cloud-server-buy-template/template1-modules/banner",
                "lastmod": "2025-04-10T08:28:36.456Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/banner"
                    }
                ]
            },
            {
                "loc": "/zh/products/cloud-server-buy-template/template1-modules/config",
                "lastmod": "2025-11-26T03:54:44.438Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/config"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/cloud-server-buy-template/template1-modules/config",
                "lastmod": "2025-11-26T03:54:44.438Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/config"
                    }
                ]
            },
            {
                "loc": "/en/products/cloud-server-buy-template/template1-modules/config",
                "lastmod": "2025-11-26T03:54:44.438Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/config"
                    }
                ]
            },
            {
                "loc": "/zh/products/cloud-server-buy-template/template1-modules/config2",
                "lastmod": "2025-11-28T03:41:10.338Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/config2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/config2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/config2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/config2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/cloud-server-buy-template/template1-modules/config2",
                "lastmod": "2025-11-28T03:41:10.338Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/config2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/config2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/config2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/config2"
                    }
                ]
            },
            {
                "loc": "/en/products/cloud-server-buy-template/template1-modules/config2",
                "lastmod": "2025-11-28T03:41:10.338Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/config2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/config2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/config2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/config2"
                    }
                ]
            },
            {
                "loc": "/zh/products/cloud-server-buy-template/template1-modules/genarate-pwd",
                "lastmod": "2025-10-17T08:11:25.100Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/genarate-pwd"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/genarate-pwd"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/genarate-pwd"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/genarate-pwd"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/cloud-server-buy-template/template1-modules/genarate-pwd",
                "lastmod": "2025-10-17T08:11:25.100Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/genarate-pwd"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/genarate-pwd"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/genarate-pwd"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/genarate-pwd"
                    }
                ]
            },
            {
                "loc": "/en/products/cloud-server-buy-template/template1-modules/genarate-pwd",
                "lastmod": "2025-10-17T08:11:25.100Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/genarate-pwd"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/genarate-pwd"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/genarate-pwd"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/genarate-pwd"
                    }
                ]
            },
            {
                "loc": "/zh/products/cloud-server-buy-template/template1-modules/region",
                "lastmod": "2025-12-09T03:27:57.177Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/region"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/cloud-server-buy-template/template1-modules/region",
                "lastmod": "2025-12-09T03:27:57.177Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/region"
                    }
                ]
            },
            {
                "loc": "/en/products/cloud-server-buy-template/template1-modules/region",
                "lastmod": "2025-12-09T03:27:57.177Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/region"
                    }
                ]
            },
            {
                "loc": "/zh/products/cloud-server-buy-template/template1-modules/server-footer",
                "lastmod": "2025-11-28T03:43:00.103Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/server-footer"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/server-footer"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/server-footer"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/server-footer"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/cloud-server-buy-template/template1-modules/server-footer",
                "lastmod": "2025-11-28T03:43:00.103Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/server-footer"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/server-footer"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/server-footer"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/server-footer"
                    }
                ]
            },
            {
                "loc": "/en/products/cloud-server-buy-template/template1-modules/server-footer",
                "lastmod": "2025-11-28T03:43:00.103Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/server-footer"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/server-footer"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/server-footer"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/server-footer"
                    }
                ]
            },
            {
                "loc": "/zh/products/cloud-server-buy-template/template1-modules/system",
                "lastmod": "2025-12-04T07:19:51.754Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/system"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/cloud-server-buy-template/template1-modules/system",
                "lastmod": "2025-12-04T07:19:51.754Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/system"
                    }
                ]
            },
            {
                "loc": "/en/products/cloud-server-buy-template/template1-modules/system",
                "lastmod": "2025-12-04T07:19:51.754Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/system"
                    }
                ]
            },
            {
                "loc": "/zh/products/cloud-server-buy-template/template1",
                "lastmod": "2025-09-23T03:13:58.286Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/cloud-server-buy-template/template1",
                "lastmod": "2025-09-23T03:13:58.286Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/products/cloud-server-buy-template/template1",
                "lastmod": "2025-09-23T03:13:58.286Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/products/cloud-server-buy-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/cloud-server-buy-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/products/cloud-server-buy-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/products/cloud-server-buy",
                "lastmod": "2025-11-21T02:46:27.694Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/cloud-server-buy",
                "lastmod": "2025-11-21T02:46:27.694Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy"
                    }
                ]
            },
            {
                "loc": "/en/products/cloud-server-buy",
                "lastmod": "2025-11-21T02:46:27.694Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy"
                    }
                ]
            },
            {
                "loc": "/zh/products/cloud-server",
                "lastmod": "2025-11-21T02:43:12.741Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/cloud-server",
                "lastmod": "2025-11-21T02:43:12.741Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server"
                    }
                ]
            },
            {
                "loc": "/en/products/cloud-server",
                "lastmod": "2025-11-21T02:43:12.741Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server"
                    }
                ]
            },
            {
                "loc": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/banner",
                "lastmod": "2025-05-15T02:26:38.468Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/banner"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/banner",
                "lastmod": "2025-05-15T02:26:38.468Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/banner"
                    }
                ]
            },
            {
                "loc": "/en/products/dedicatedCloudServer-buy-template/template1-modules/banner",
                "lastmod": "2025-05-15T02:26:38.468Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/banner"
                    }
                ]
            },
            {
                "loc": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/config",
                "lastmod": "2025-11-25T06:51:50.231Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/config"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/config",
                "lastmod": "2025-11-25T06:51:50.231Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/config"
                    }
                ]
            },
            {
                "loc": "/en/products/dedicatedCloudServer-buy-template/template1-modules/config",
                "lastmod": "2025-11-25T06:51:50.231Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/config"
                    }
                ]
            },
            {
                "loc": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/footer",
                "lastmod": "2025-12-01T02:26:22.908Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/footer"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/footer"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1-modules/footer"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/footer"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/footer",
                "lastmod": "2025-12-01T02:26:22.908Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/footer"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/footer"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1-modules/footer"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/footer"
                    }
                ]
            },
            {
                "loc": "/en/products/dedicatedCloudServer-buy-template/template1-modules/footer",
                "lastmod": "2025-12-01T02:26:22.908Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/footer"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/footer"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1-modules/footer"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/footer"
                    }
                ]
            },
            {
                "loc": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/region",
                "lastmod": "2025-11-25T06:54:07.410Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/region"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/region",
                "lastmod": "2025-11-25T06:54:07.410Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/region"
                    }
                ]
            },
            {
                "loc": "/en/products/dedicatedCloudServer-buy-template/template1-modules/region",
                "lastmod": "2025-11-25T06:54:07.410Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/region"
                    }
                ]
            },
            {
                "loc": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/system",
                "lastmod": "2025-12-04T07:24:56.109Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/system"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/system",
                "lastmod": "2025-12-04T07:24:56.109Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/system"
                    }
                ]
            },
            {
                "loc": "/en/products/dedicatedCloudServer-buy-template/template1-modules/system",
                "lastmod": "2025-12-04T07:24:56.109Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/system"
                    }
                ]
            },
            {
                "loc": "/zh/products/dedicatedCloudServer-buy-template/template1",
                "lastmod": "2025-11-28T02:20:42.827Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/dedicatedCloudServer-buy-template/template1",
                "lastmod": "2025-11-28T02:20:42.827Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/products/dedicatedCloudServer-buy-template/template1",
                "lastmod": "2025-11-28T02:20:42.827Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/products/dedicatedCloudServer-buy-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/dedicatedCloudServer-buy-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/products/dedicatedCloudServer-buy-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/products/dedicatedCloudServer-buy",
                "lastmod": "2025-11-21T02:51:36.873Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/dedicatedCloudServer-buy",
                "lastmod": "2025-11-21T02:51:36.873Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy"
                    }
                ]
            },
            {
                "loc": "/en/products/dedicatedCloudServer-buy",
                "lastmod": "2025-11-21T02:51:36.873Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy"
                    }
                ]
            },
            {
                "loc": "/zh/products/dedicatedCloudServer",
                "lastmod": "2025-11-21T02:48:40.994Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/dedicatedCloudServer",
                "lastmod": "2025-11-21T02:48:40.994Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer"
                    }
                ]
            },
            {
                "loc": "/en/products/dedicatedCloudServer",
                "lastmod": "2025-11-21T02:48:40.994Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer"
                    }
                ]
            },
            {
                "loc": "/zh/products/dedicatedCloudServer/template1-modules/banner",
                "lastmod": "2025-12-05T07:34:42.845Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer/template1-modules/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer/template1-modules/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer/template1-modules/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer/template1-modules/banner"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/dedicatedCloudServer/template1-modules/banner",
                "lastmod": "2025-12-05T07:34:42.845Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer/template1-modules/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer/template1-modules/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer/template1-modules/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer/template1-modules/banner"
                    }
                ]
            },
            {
                "loc": "/en/products/dedicatedCloudServer/template1-modules/banner",
                "lastmod": "2025-12-05T07:34:42.845Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer/template1-modules/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer/template1-modules/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer/template1-modules/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer/template1-modules/banner"
                    }
                ]
            },
            {
                "loc": "/zh/products/dedicatedCloudServer/template1-modules/cloud-introduce",
                "lastmod": "2025-03-16T10:32:13.830Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer/template1-modules/cloud-introduce"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/dedicatedCloudServer/template1-modules/cloud-introduce",
                "lastmod": "2025-03-16T10:32:13.830Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer/template1-modules/cloud-introduce"
                    }
                ]
            },
            {
                "loc": "/en/products/dedicatedCloudServer/template1-modules/cloud-introduce",
                "lastmod": "2025-03-16T10:32:13.830Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer/template1-modules/cloud-introduce"
                    }
                ]
            },
            {
                "loc": "/zh/products/dedicatedCloudServer/template1",
                "lastmod": "2025-05-15T02:23:50.373Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/dedicatedCloudServer/template1",
                "lastmod": "2025-05-15T02:23:50.373Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer/template1"
                    }
                ]
            },
            {
                "loc": "/en/products/dedicatedCloudServer/template1",
                "lastmod": "2025-05-15T02:23:50.373Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer/template1"
                    }
                ]
            },
            {
                "loc": "/zh/products/dedicatedCloudServer/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/dedicatedCloudServer/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer/template2"
                    }
                ]
            },
            {
                "loc": "/en/products/dedicatedCloudServer/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer/template2"
                    }
                ]
            },
            {
                "loc": "/zh/products",
                "lastmod": "2025-03-04T07:20:58.015Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products",
                "lastmod": "2025-03-04T07:20:58.015Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products"
                    }
                ]
            },
            {
                "loc": "/en/products",
                "lastmod": "2025-03-04T07:20:58.015Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products"
                    }
                ]
            },
            {
                "loc": "/zh/products/template/template1",
                "lastmod": "2025-03-04T07:15:24.447Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/template/template1",
                "lastmod": "2025-03-04T07:15:24.447Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/template/template1"
                    }
                ]
            },
            {
                "loc": "/en/products/template/template1",
                "lastmod": "2025-03-04T07:15:24.447Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/products/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/template/template2"
                    }
                ]
            },
            {
                "loc": "/en/products/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/regist",
                "lastmod": "2025-11-20T09:29:04.851Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist"
                    }
                ]
            },
            {
                "loc": "/zh-TW/regist",
                "lastmod": "2025-11-20T09:29:04.851Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist"
                    }
                ]
            },
            {
                "loc": "/en/regist",
                "lastmod": "2025-11-20T09:29:04.851Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist"
                    }
                ]
            },
            {
                "loc": "/zh/regist/template/template1-module/left-brand",
                "lastmod": "2025-11-19T03:48:31.939Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template1-module/left-brand"
                    }
                ]
            },
            {
                "loc": "/zh-TW/regist/template/template1-module/left-brand",
                "lastmod": "2025-11-19T03:48:31.939Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template1-module/left-brand"
                    }
                ]
            },
            {
                "loc": "/en/regist/template/template1-module/left-brand",
                "lastmod": "2025-11-19T03:48:31.939Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template1-module/left-brand"
                    }
                ]
            },
            {
                "loc": "/zh/regist/template/template1-module/login-form-module/get-pnone-code-dialog",
                "lastmod": "2025-03-07T09:36:20.140Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template1-module/login-form-module/get-pnone-code-dialog"
                    }
                ]
            },
            {
                "loc": "/zh-TW/regist/template/template1-module/login-form-module/get-pnone-code-dialog",
                "lastmod": "2025-03-07T09:36:20.140Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template1-module/login-form-module/get-pnone-code-dialog"
                    }
                ]
            },
            {
                "loc": "/en/regist/template/template1-module/login-form-module/get-pnone-code-dialog",
                "lastmod": "2025-03-07T09:36:20.140Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template1-module/login-form-module/get-pnone-code-dialog"
                    }
                ]
            },
            {
                "loc": "/zh/regist/template/template1-module/login-form-module/regist-form",
                "lastmod": "2025-12-04T07:19:53.000Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template1-module/login-form-module/regist-form"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template1-module/login-form-module/regist-form"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template1-module/login-form-module/regist-form"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template1-module/login-form-module/regist-form"
                    }
                ]
            },
            {
                "loc": "/zh-TW/regist/template/template1-module/login-form-module/regist-form",
                "lastmod": "2025-12-04T07:19:53.000Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template1-module/login-form-module/regist-form"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template1-module/login-form-module/regist-form"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template1-module/login-form-module/regist-form"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template1-module/login-form-module/regist-form"
                    }
                ]
            },
            {
                "loc": "/en/regist/template/template1-module/login-form-module/regist-form",
                "lastmod": "2025-12-04T07:19:53.000Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template1-module/login-form-module/regist-form"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template1-module/login-form-module/regist-form"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template1-module/login-form-module/regist-form"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template1-module/login-form-module/regist-form"
                    }
                ]
            },
            {
                "loc": "/zh/regist/template/template1-module/regist-form",
                "lastmod": "2025-11-19T03:31:44.354Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template1-module/regist-form"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template1-module/regist-form"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template1-module/regist-form"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template1-module/regist-form"
                    }
                ]
            },
            {
                "loc": "/zh-TW/regist/template/template1-module/regist-form",
                "lastmod": "2025-11-19T03:31:44.354Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template1-module/regist-form"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template1-module/regist-form"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template1-module/regist-form"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template1-module/regist-form"
                    }
                ]
            },
            {
                "loc": "/en/regist/template/template1-module/regist-form",
                "lastmod": "2025-11-19T03:31:44.354Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template1-module/regist-form"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template1-module/regist-form"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template1-module/regist-form"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template1-module/regist-form"
                    }
                ]
            },
            {
                "loc": "/zh/regist/template/template1",
                "lastmod": "2025-11-20T08:18:52.852Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/regist/template/template1",
                "lastmod": "2025-11-20T08:18:52.852Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template1"
                    }
                ]
            },
            {
                "loc": "/en/regist/template/template1",
                "lastmod": "2025-11-20T08:18:52.852Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/regist/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/regist/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template2"
                    }
                ]
            },
            {
                "loc": "/en/regist/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/server",
                "lastmod": "2025-03-04T07:24:38.916Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/server"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/server"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/server"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/server"
                    }
                ]
            },
            {
                "loc": "/zh-TW/server",
                "lastmod": "2025-03-04T07:24:38.916Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/server"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/server"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/server"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/server"
                    }
                ]
            },
            {
                "loc": "/en/server",
                "lastmod": "2025-03-04T07:24:38.916Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/server"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/server"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/server"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/server"
                    }
                ]
            },
            {
                "loc": "/zh/server/template/template1",
                "lastmod": "2025-03-04T07:24:57.550Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/server/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/server/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/server/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/server/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/server/template/template1",
                "lastmod": "2025-03-04T07:24:57.550Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/server/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/server/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/server/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/server/template/template1"
                    }
                ]
            },
            {
                "loc": "/en/server/template/template1",
                "lastmod": "2025-03-04T07:24:57.550Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/server/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/server/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/server/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/server/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/server/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/server/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/server/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/server/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/server/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/server/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/server/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/server/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/server/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/server/template/template2"
                    }
                ]
            },
            {
                "loc": "/en/server/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/server/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/server/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/server/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/server/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/services/announcements-template/template1-modules/banner",
                "lastmod": "2025-05-20T01:59:08.534Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template1-modules/banner"
                    }
                ]
            },
            {
                "loc": "/zh-TW/services/announcements-template/template1-modules/banner",
                "lastmod": "2025-05-20T01:59:08.534Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template1-modules/banner"
                    }
                ]
            },
            {
                "loc": "/en/services/announcements-template/template1-modules/banner",
                "lastmod": "2025-05-20T01:59:08.534Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template1-modules/banner"
                    }
                ]
            },
            {
                "loc": "/zh/services/announcements-template/template1-modules",
                "lastmod": "2025-04-25T06:56:17.718Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template1-modules"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template1-modules"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template1-modules"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template1-modules"
                    }
                ]
            },
            {
                "loc": "/zh-TW/services/announcements-template/template1-modules",
                "lastmod": "2025-04-25T06:56:17.718Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template1-modules"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template1-modules"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template1-modules"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template1-modules"
                    }
                ]
            },
            {
                "loc": "/en/services/announcements-template/template1-modules",
                "lastmod": "2025-04-25T06:56:17.718Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template1-modules"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template1-modules"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template1-modules"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template1-modules"
                    }
                ]
            },
            {
                "loc": "/zh/services/announcements-template/template1-modules/list",
                "lastmod": "2025-12-04T07:19:51.150Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template1-modules/list"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template1-modules/list"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template1-modules/list"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template1-modules/list"
                    }
                ]
            },
            {
                "loc": "/zh-TW/services/announcements-template/template1-modules/list",
                "lastmod": "2025-12-04T07:19:51.150Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template1-modules/list"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template1-modules/list"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template1-modules/list"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template1-modules/list"
                    }
                ]
            },
            {
                "loc": "/en/services/announcements-template/template1-modules/list",
                "lastmod": "2025-12-04T07:19:51.150Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template1-modules/list"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template1-modules/list"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template1-modules/list"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template1-modules/list"
                    }
                ]
            },
            {
                "loc": "/zh/services/announcements-template/template1-modules/my-container",
                "lastmod": "2025-12-04T07:19:51.581Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/zh-TW/services/announcements-template/template1-modules/my-container",
                "lastmod": "2025-12-04T07:19:51.581Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/en/services/announcements-template/template1-modules/my-container",
                "lastmod": "2025-12-04T07:19:51.581Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/zh/services/announcements-template/template1",
                "lastmod": "2025-04-25T06:30:01.676Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/services/announcements-template/template1",
                "lastmod": "2025-04-25T06:30:01.676Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/services/announcements-template/template1",
                "lastmod": "2025-04-25T06:30:01.676Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/services/announcements-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/services/announcements-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/services/announcements-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/services/announcements",
                "lastmod": "2025-11-21T02:57:14.526Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements"
                    }
                ]
            },
            {
                "loc": "/zh-TW/services/announcements",
                "lastmod": "2025-11-21T02:57:14.526Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements"
                    }
                ]
            },
            {
                "loc": "/en/services/announcements",
                "lastmod": "2025-11-21T02:57:14.526Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements"
                    }
                ]
            },
            {
                "loc": "/zh/services",
                "lastmod": "2025-03-04T07:24:30.886Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services"
                    }
                ]
            },
            {
                "loc": "/zh-TW/services",
                "lastmod": "2025-03-04T07:24:30.886Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services"
                    }
                ]
            },
            {
                "loc": "/en/services",
                "lastmod": "2025-03-04T07:24:30.886Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services"
                    }
                ]
            },
            {
                "loc": "/zh/services/support-template/template1-modules/MyContent",
                "lastmod": "2025-06-10T01:31:24.855Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/support-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/support-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/support-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/support-template/template1-modules/MyContent"
                    }
                ]
            },
            {
                "loc": "/zh-TW/services/support-template/template1-modules/MyContent",
                "lastmod": "2025-06-10T01:31:24.855Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/support-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/support-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/support-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/support-template/template1-modules/MyContent"
                    }
                ]
            },
            {
                "loc": "/en/services/support-template/template1-modules/MyContent",
                "lastmod": "2025-06-10T01:31:24.855Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/support-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/support-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/support-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/support-template/template1-modules/MyContent"
                    }
                ]
            },
            {
                "loc": "/zh/services/support-template/template1",
                "lastmod": "2025-11-28T06:32:10.343Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/support-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/support-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/support-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/support-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/services/support-template/template1",
                "lastmod": "2025-11-28T06:32:10.343Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/support-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/support-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/support-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/support-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/services/support-template/template1",
                "lastmod": "2025-11-28T06:32:10.343Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/support-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/support-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/support-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/support-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/services/support-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/support-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/support-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/support-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/support-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/services/support-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/support-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/support-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/support-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/support-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/services/support-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/support-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/support-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/support-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/support-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/services/support",
                "lastmod": "2025-11-21T02:56:59.734Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/support"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/support"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/support"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/support"
                    }
                ]
            },
            {
                "loc": "/zh-TW/services/support",
                "lastmod": "2025-11-21T02:56:59.734Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/support"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/support"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/support"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/support"
                    }
                ]
            },
            {
                "loc": "/en/services/support",
                "lastmod": "2025-11-21T02:56:59.734Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/support"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/support"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/support"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/support"
                    }
                ]
            },
            {
                "loc": "/zh/services/template/template1",
                "lastmod": "2025-03-04T07:25:03.259Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/services/template/template1",
                "lastmod": "2025-03-04T07:25:03.259Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/template/template1"
                    }
                ]
            },
            {
                "loc": "/en/services/template/template1",
                "lastmod": "2025-03-04T07:25:03.259Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/services/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/services/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/template/template2"
                    }
                ]
            },
            {
                "loc": "/en/services/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/ecommerce-template/template1-modules/my-container",
                "lastmod": "2025-04-29T08:15:43.009Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/ecommerce-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/ecommerce-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/ecommerce-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/ecommerce-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/ecommerce-template/template1-modules/my-container",
                "lastmod": "2025-04-29T08:15:43.009Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/ecommerce-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/ecommerce-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/ecommerce-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/ecommerce-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/en/solutions/ecommerce-template/template1-modules/my-container",
                "lastmod": "2025-04-29T08:15:43.009Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/ecommerce-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/ecommerce-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/ecommerce-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/ecommerce-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/ecommerce-template/template1",
                "lastmod": "2025-06-03T12:07:49.938Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/ecommerce-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/ecommerce-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/ecommerce-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/ecommerce-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/ecommerce-template/template1",
                "lastmod": "2025-06-03T12:07:49.938Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/ecommerce-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/ecommerce-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/ecommerce-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/ecommerce-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/solutions/ecommerce-template/template1",
                "lastmod": "2025-06-03T12:07:49.938Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/ecommerce-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/ecommerce-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/ecommerce-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/ecommerce-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/ecommerce-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/ecommerce-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/ecommerce-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/ecommerce-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/ecommerce-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/ecommerce-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/ecommerce-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/ecommerce-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/ecommerce-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/ecommerce-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/solutions/ecommerce-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/ecommerce-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/ecommerce-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/ecommerce-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/ecommerce-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/ecommerce",
                "lastmod": "2025-11-21T02:55:04.294Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/ecommerce"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/ecommerce"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/ecommerce"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/ecommerce"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/ecommerce",
                "lastmod": "2025-11-21T02:55:04.294Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/ecommerce"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/ecommerce"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/ecommerce"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/ecommerce"
                    }
                ]
            },
            {
                "loc": "/en/solutions/ecommerce",
                "lastmod": "2025-11-21T02:55:04.294Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/ecommerce"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/ecommerce"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/ecommerce"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/ecommerce"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/finance-template/template1-modules/my-container",
                "lastmod": "2025-04-29T08:01:12.269Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/finance-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/finance-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/finance-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/finance-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/finance-template/template1-modules/my-container",
                "lastmod": "2025-04-29T08:01:12.269Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/finance-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/finance-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/finance-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/finance-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/en/solutions/finance-template/template1-modules/my-container",
                "lastmod": "2025-04-29T08:01:12.269Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/finance-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/finance-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/finance-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/finance-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/finance-template/template1",
                "lastmod": "2025-06-03T12:07:49.950Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/finance-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/finance-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/finance-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/finance-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/finance-template/template1",
                "lastmod": "2025-06-03T12:07:49.950Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/finance-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/finance-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/finance-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/finance-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/solutions/finance-template/template1",
                "lastmod": "2025-06-03T12:07:49.950Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/finance-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/finance-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/finance-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/finance-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/finance-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/finance-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/finance-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/finance-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/finance-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/finance-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/finance-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/finance-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/finance-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/finance-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/solutions/finance-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/finance-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/finance-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/finance-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/finance-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/finance",
                "lastmod": "2025-11-21T02:54:46.594Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/finance"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/finance"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/finance"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/finance"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/finance",
                "lastmod": "2025-11-21T02:54:46.594Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/finance"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/finance"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/finance"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/finance"
                    }
                ]
            },
            {
                "loc": "/en/solutions/finance",
                "lastmod": "2025-11-21T02:54:46.594Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/finance"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/finance"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/finance"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/finance"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/gaming-template/template1-modules/my-container",
                "lastmod": "2025-04-29T08:37:53.672Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/gaming-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/gaming-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/gaming-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/gaming-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/gaming-template/template1-modules/my-container",
                "lastmod": "2025-04-29T08:37:53.672Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/gaming-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/gaming-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/gaming-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/gaming-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/en/solutions/gaming-template/template1-modules/my-container",
                "lastmod": "2025-04-29T08:37:53.672Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/gaming-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/gaming-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/gaming-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/gaming-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/gaming-template/template1",
                "lastmod": "2025-06-03T12:07:49.947Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/gaming-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/gaming-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/gaming-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/gaming-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/gaming-template/template1",
                "lastmod": "2025-06-03T12:07:49.947Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/gaming-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/gaming-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/gaming-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/gaming-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/solutions/gaming-template/template1",
                "lastmod": "2025-06-03T12:07:49.947Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/gaming-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/gaming-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/gaming-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/gaming-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/gaming-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/gaming-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/gaming-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/gaming-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/gaming-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/gaming-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/gaming-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/gaming-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/gaming-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/gaming-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/solutions/gaming-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/gaming-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/gaming-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/gaming-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/gaming-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/gaming",
                "lastmod": "2025-11-21T02:54:31.269Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/gaming"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/gaming"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/gaming"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/gaming"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/gaming",
                "lastmod": "2025-11-21T02:54:31.269Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/gaming"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/gaming"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/gaming"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/gaming"
                    }
                ]
            },
            {
                "loc": "/en/solutions/gaming",
                "lastmod": "2025-11-21T02:54:31.269Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/gaming"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/gaming"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/gaming"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/gaming"
                    }
                ]
            },
            {
                "loc": "/zh/solutions",
                "lastmod": "2025-03-04T07:19:49.451Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions",
                "lastmod": "2025-03-04T07:19:49.451Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions"
                    }
                ]
            },
            {
                "loc": "/en/solutions",
                "lastmod": "2025-03-04T07:19:49.451Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/mobile-template/template1-modules/my-container",
                "lastmod": "2025-04-29T08:27:26.821Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/mobile-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/mobile-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/mobile-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/mobile-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/mobile-template/template1-modules/my-container",
                "lastmod": "2025-04-29T08:27:26.821Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/mobile-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/mobile-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/mobile-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/mobile-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/en/solutions/mobile-template/template1-modules/my-container",
                "lastmod": "2025-04-29T08:27:26.821Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/mobile-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/mobile-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/mobile-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/mobile-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/mobile-template/template1",
                "lastmod": "2025-06-03T12:07:49.940Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/mobile-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/mobile-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/mobile-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/mobile-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/mobile-template/template1",
                "lastmod": "2025-06-03T12:07:49.940Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/mobile-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/mobile-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/mobile-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/mobile-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/solutions/mobile-template/template1",
                "lastmod": "2025-06-03T12:07:49.940Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/mobile-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/mobile-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/mobile-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/mobile-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/mobile-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/mobile-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/mobile-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/mobile-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/mobile-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/mobile-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/mobile-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/mobile-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/mobile-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/mobile-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/solutions/mobile-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/mobile-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/mobile-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/mobile-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/mobile-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/mobile",
                "lastmod": "2025-11-21T02:54:16.337Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/mobile"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/mobile"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/mobile"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/mobile"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/mobile",
                "lastmod": "2025-11-21T02:54:16.337Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/mobile"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/mobile"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/mobile"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/mobile"
                    }
                ]
            },
            {
                "loc": "/en/solutions/mobile",
                "lastmod": "2025-11-21T02:54:16.337Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/mobile"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/mobile"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/mobile"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/mobile"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/template/template1",
                "lastmod": "2025-03-04T07:22:47.781Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/template/template1",
                "lastmod": "2025-03-04T07:22:47.781Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/template/template1"
                    }
                ]
            },
            {
                "loc": "/en/solutions/template/template1",
                "lastmod": "2025-03-04T07:22:47.781Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/template/template2"
                    }
                ]
            },
            {
                "loc": "/en/solutions/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/web-template/template1-modules/my-container",
                "lastmod": "2025-04-28T03:07:19.958Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/web-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/web-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/web-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/web-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/web-template/template1-modules/my-container",
                "lastmod": "2025-04-28T03:07:19.958Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/web-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/web-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/web-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/web-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/en/solutions/web-template/template1-modules/my-container",
                "lastmod": "2025-04-28T03:07:19.958Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/web-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/web-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/web-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/web-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/web-template/template1",
                "lastmod": "2025-06-03T12:07:49.939Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/web-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/web-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/web-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/web-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/web-template/template1",
                "lastmod": "2025-06-03T12:07:49.939Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/web-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/web-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/web-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/web-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/solutions/web-template/template1",
                "lastmod": "2025-06-03T12:07:49.939Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/web-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/web-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/web-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/web-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/web-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/web-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/web-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/web-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/web-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/web-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/web-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/web-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/web-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/web-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/solutions/web-template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/web-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/web-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/web-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/web-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/web",
                "lastmod": "2025-11-21T02:53:58.243Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/web"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/web"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/web"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/web"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/web",
                "lastmod": "2025-11-21T02:53:58.243Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/web"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/web"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/web"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/web"
                    }
                ]
            },
            {
                "loc": "/en/solutions/web",
                "lastmod": "2025-11-21T02:53:58.243Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/web"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/web"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/web"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/web"
                    }
                ]
            },
            {
                "loc": "/zh/wxloginbackup",
                "lastmod": "2025-05-16T11:19:40.500Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup"
                    }
                ]
            },
            {
                "loc": "/zh-TW/wxloginbackup",
                "lastmod": "2025-05-16T11:19:40.500Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup"
                    }
                ]
            },
            {
                "loc": "/en/wxloginbackup",
                "lastmod": "2025-05-16T11:19:40.500Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup"
                    }
                ]
            },
            {
                "loc": "/zh/wxloginbackup/template/template1-modules/wx-callback",
                "lastmod": "2025-03-22T09:21:14.339Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-callback"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup/template/template1-modules/wx-callback"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup/template/template1-modules/wx-callback"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-callback"
                    }
                ]
            },
            {
                "loc": "/zh-TW/wxloginbackup/template/template1-modules/wx-callback",
                "lastmod": "2025-03-22T09:21:14.339Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-callback"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup/template/template1-modules/wx-callback"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup/template/template1-modules/wx-callback"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-callback"
                    }
                ]
            },
            {
                "loc": "/en/wxloginbackup/template/template1-modules/wx-callback",
                "lastmod": "2025-03-22T09:21:14.339Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-callback"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup/template/template1-modules/wx-callback"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup/template/template1-modules/wx-callback"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-callback"
                    }
                ]
            },
            {
                "loc": "/zh/wxloginbackup/template/template1-modules/wx-login",
                "lastmod": "2025-11-27T08:44:15.407Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-login"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup/template/template1-modules/wx-login"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup/template/template1-modules/wx-login"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-login"
                    }
                ]
            },
            {
                "loc": "/zh-TW/wxloginbackup/template/template1-modules/wx-login",
                "lastmod": "2025-11-27T08:44:15.407Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-login"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup/template/template1-modules/wx-login"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup/template/template1-modules/wx-login"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-login"
                    }
                ]
            },
            {
                "loc": "/en/wxloginbackup/template/template1-modules/wx-login",
                "lastmod": "2025-11-27T08:44:15.407Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-login"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup/template/template1-modules/wx-login"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup/template/template1-modules/wx-login"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-login"
                    }
                ]
            },
            {
                "loc": "/zh/wxloginbackup/template/template1-modules/wx-register",
                "lastmod": "2025-12-04T07:19:51.025Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-register"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup/template/template1-modules/wx-register"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup/template/template1-modules/wx-register"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-register"
                    }
                ]
            },
            {
                "loc": "/zh-TW/wxloginbackup/template/template1-modules/wx-register",
                "lastmod": "2025-12-04T07:19:51.025Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-register"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup/template/template1-modules/wx-register"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup/template/template1-modules/wx-register"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-register"
                    }
                ]
            },
            {
                "loc": "/en/wxloginbackup/template/template1-modules/wx-register",
                "lastmod": "2025-12-04T07:19:51.025Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-register"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup/template/template1-modules/wx-register"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup/template/template1-modules/wx-register"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-register"
                    }
                ]
            },
            {
                "loc": "/zh/wxloginbackup/template/template1",
                "lastmod": "2025-05-16T09:42:42.656Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/wxloginbackup/template/template1",
                "lastmod": "2025-05-16T09:42:42.656Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup/template/template1"
                    }
                ]
            },
            {
                "loc": "/en/wxloginbackup/template/template1",
                "lastmod": "2025-05-16T09:42:42.656Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/wxloginbackup/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/wxloginbackup/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup/template/template2"
                    }
                ]
            },
            {
                "loc": "/en/wxloginbackup/template/template2",
                "lastmod": "2025-02-28T12:54:22.925Z",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup/template/template2"
                    }
                ]
            }
        ],
        "sourceType": "app"
    }
];

const globalSources = /*#__PURE__*/Object.freeze({
  __proto__: null,
  sources: sources$1
});

const sources = {
    "zh-CN": [],
    "zh-TW": [],
    "en-US": []
};

const childSources = /*#__PURE__*/Object.freeze({
  __proto__: null,
  sources: sources
});

const index$1 = /*#__PURE__*/Object.freeze({
  __proto__: null
});

const index = /*#__PURE__*/Object.freeze({
  __proto__: null
});

const triggerUpdate_post = defineEventHandler(async () => {
  const zipUrl = "https://admin.reckonkvm.com/output.zip";
  const projectRoot = path.resolve(process.cwd(), "../../");
  const tempZipPath = path.join(projectRoot, "update-temp.zip");
  const tempExtractDir = path.join(projectRoot, ".temp");
  const deployDir = path.join(projectRoot, ".output");
  try {
    console.log("\u2705 \u5F53\u524D\u8FD0\u884C\u76EE\u5F55:", process.cwd());
    console.log("\u2705 \u9879\u76EE\u6839\u76EE\u5F55:", projectRoot);
    const res = await fetch(zipUrl);
    if (!res.ok)
      throw new Error(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${res.status} ${res.statusText}`);
    const buffer = Buffer.from(await res.arrayBuffer());
    await writeFile(tempZipPath, buffer);
    console.log("\u2705 \u4E0B\u8F7D\u5B8C\u6210\uFF0C\u5199\u5165\u6587\u4EF6\u6210\u529F");
    await fsExtra.remove(tempExtractDir);
    const zip = new AdmZip(tempZipPath);
    zip.extractAllTo(tempExtractDir, true);
    console.log("\u2705 \u89E3\u538B\u5B8C\u6210");
    const extractedOutputDir = path.join(tempExtractDir, ".output");
    const exists = await fsExtra.pathExists(extractedOutputDir);
    if (!exists)
      throw new Error("\u274C \u538B\u7F29\u5305\u4E2D\u672A\u627E\u5230 .output \u76EE\u5F55\uFF0C\u8BF7\u68C0\u67E5\u7ED3\u6784");
    console.log("\u2705 \u5207\u6362\u5F53\u524D\u8FD0\u884C\u76EE\u5F55\u5230\u9879\u76EE\u6839\u76EE\u5F55:", projectRoot);
    process.chdir(projectRoot);
    const backupDir = path.join(projectRoot, `.output_backup_${Date.now()}`);
    if (await fsExtra.pathExists(deployDir)) {
      await fsExtra.copy(deployDir, backupDir);
      console.log(`\u2705 \u539F\u59CB .output \u76EE\u5F55\u5DF2\u5907\u4EFD\u5230: ${backupDir}`);
    }
    await fsExtra.remove(deployDir);
    await fsExtra.copy(extractedOutputDir, deployDir);
    console.log("\u2705 \u90E8\u7F72\u76EE\u5F55\u66FF\u6362\u5B8C\u6210:", deployDir);
    exec("pm2 restart nuxt-app", (err, stdout, stderr) => {
      if (err) {
        console.error("\u274C PM2 \u91CD\u542F\u5931\u8D25:", stderr);
      } else {
        console.log("\u2705 PM2 \u91CD\u542F\u6210\u529F:", stdout);
      }
    });
    await fsExtra.remove(tempZipPath);
    await fsExtra.remove(tempExtractDir);
    console.log("\u2705 \u4E34\u65F6\u6587\u4EF6\u6E05\u7406\u5B8C\u6210");
    return {
      code: 0,
      message: "\u2705 \u66F4\u65B0\u6210\u529F\uFF0C\u670D\u52A1\u6B63\u5728\u91CD\u542F"
    };
  } catch (error) {
    console.error("\u274C \u66F4\u65B0\u5931\u8D25:", error);
    return {
      code: 1,
      message: "\u66F4\u65B0\u5931\u8D25",
      error: error.message
    };
  }
});

const triggerUpdate_post$1 = /*#__PURE__*/Object.freeze({
  __proto__: null,
  default: triggerUpdate_post
});

const robots_txt = defineEventHandler((event) => {
  const host = getHeader(event, "host");
  const protocol = getHeader(event, "x-forwarded-proto") === "https" || event.node.req.headers["x-forwarded-proto"] === "https" ? "https" : "http";
  const baseUrl = `${protocol}://${host}`;
  const robots = `User-agent: *
Allow: /

Sitemap: ${baseUrl}/sitemap.xml
`;
  setHeader(event, "Content-Type", "text/plain");
  setHeader(event, "Cache-Control", "public, max-age=3600");
  return robots;
});

const robots_txt$1 = /*#__PURE__*/Object.freeze({
  __proto__: null,
  default: robots_txt
});

const Vue3 = version[0] === "3";

function resolveUnref(r) {
  return typeof r === "function" ? r() : unref(r);
}
function resolveUnrefHeadInput(ref) {
  if (ref instanceof Promise || ref instanceof Date || ref instanceof RegExp)
    return ref;
  const root = resolveUnref(ref);
  if (!ref || !root)
    return root;
  if (Array.isArray(root))
    return root.map((r) => resolveUnrefHeadInput(r));
  if (typeof root === "object") {
    const resolved = {};
    for (const k in root) {
      if (!Object.prototype.hasOwnProperty.call(root, k)) {
        continue;
      }
      if (k === "titleTemplate" || k[0] === "o" && k[1] === "n") {
        resolved[k] = unref(root[k]);
        continue;
      }
      resolved[k] = resolveUnrefHeadInput(root[k]);
    }
    return resolved;
  }
  return root;
}

const VueReactivityPlugin = defineHeadPlugin({
  hooks: {
    "entries:resolve": (ctx) => {
      for (const entry of ctx.entries)
        entry.resolvedInput = resolveUnrefHeadInput(entry.input);
    }
  }
});

const headSymbol = "usehead";
function vueInstall(head) {
  const plugin = {
    install(app) {
      if (Vue3) {
        app.config.globalProperties.$unhead = head;
        app.config.globalProperties.$head = head;
        app.provide(headSymbol, head);
      }
    }
  };
  return plugin.install;
}
function createServerHead(options = {}) {
  const head = createServerHead$1(options);
  head.use(VueReactivityPlugin);
  head.install = vueInstall(head);
  return head;
}

const unheadPlugins = true ? [CapoPlugin({ track: true })] : [];

const renderSSRHeadOptions = {"omitLineBreaks":false};

globalThis.__buildAssetsURL = buildAssetsURL;
globalThis.__publicAssetsURL = publicAssetsURL;
const getClientManifest = () => import('file://D:/mydev/template/template/template/template/mynuxt/.nuxt/dist/server/client.manifest.mjs').then((r) => r.default || r).then((r) => typeof r === "function" ? r() : r);
const getServerEntry = () => import('file://D:/mydev/template/template/template/template/mynuxt/.nuxt/dist/server/server.mjs').then((r) => r.default || r);
const getSSRStyles = lazyCachedFunction(() => Promise.resolve().then(function () { return styles$1; }).then((r) => r.default || r));
const getSSRRenderer = lazyCachedFunction(async () => {
  const manifest = await getClientManifest();
  if (!manifest) {
    throw new Error("client.manifest is not available");
  }
  const createSSRApp = await getServerEntry();
  if (!createSSRApp) {
    throw new Error("Server bundle is not available");
  }
  const options = {
    manifest,
    renderToString: renderToString$1,
    buildAssetsURL
  };
  const renderer = createRenderer(createSSRApp, options);
  async function renderToString$1(input, context) {
    const html = await renderToString(input, context);
    if (process.env.NUXT_VITE_NODE_OPTIONS) {
      renderer.rendererContext.updateManifest(await getClientManifest());
    }
    return APP_ROOT_OPEN_TAG + html + APP_ROOT_CLOSE_TAG;
  }
  return renderer;
});
const getSPARenderer = lazyCachedFunction(async () => {
  const manifest = await getClientManifest();
  const spaTemplate = await Promise.resolve().then(function () { return _virtual__spaTemplate; }).then((r) => r.template).catch(() => "").then((r) => APP_ROOT_OPEN_TAG + r + APP_ROOT_CLOSE_TAG);
  const options = {
    manifest,
    renderToString: () => spaTemplate,
    buildAssetsURL
  };
  const renderer = createRenderer(() => () => {
  }, options);
  const result = await renderer.renderToString({});
  const renderToString = (ssrContext) => {
    const config = useRuntimeConfig(ssrContext.event);
    ssrContext.modules = ssrContext.modules || /* @__PURE__ */ new Set();
    ssrContext.payload.serverRendered = false;
    ssrContext.config = {
      public: config.public,
      app: config.app
    };
    return Promise.resolve(result);
  };
  return {
    rendererContext: renderer.rendererContext,
    renderToString
  };
});
const ISLAND_SUFFIX_RE = /\.json(\?.*)?$/;
async function getIslandContext(event) {
  let url = event.path || "";
  const componentParts = url.substring("/__nuxt_island".length + 1).replace(ISLAND_SUFFIX_RE, "").split("_");
  const hashId = componentParts.length > 1 ? componentParts.pop() : void 0;
  const componentName = componentParts.join("_");
  const context = event.method === "GET" ? getQuery$1(event) : await readBody(event);
  const ctx = {
    url: "/",
    ...context,
    id: hashId,
    name: componentName,
    props: destr(context.props) || {},
    slots: {},
    components: {}
  };
  return ctx;
}
const HAS_APP_TELEPORTS = !!(appTeleportAttrs.id);
const APP_TELEPORT_OPEN_TAG = HAS_APP_TELEPORTS ? `<${appTeleportTag}${propsToString(appTeleportAttrs)}>` : "";
const APP_TELEPORT_CLOSE_TAG = HAS_APP_TELEPORTS ? `</${appTeleportTag}>` : "";
const APP_ROOT_OPEN_TAG = `<${appRootTag}${propsToString(appRootAttrs)}>`;
const APP_ROOT_CLOSE_TAG = `</${appRootTag}>`;
const PAYLOAD_URL_RE = /\/_payload.json(\?.*)?$/ ;
const ROOT_NODE_REGEX = new RegExp(`^<${appRootTag}[^>]*>([\\s\\S]*)<\\/${appRootTag}>$`);
const renderer = defineRenderHandler(async (event) => {
  const nitroApp = useNitroApp();
  const ssrError = event.path.startsWith("/__nuxt_error") ? getQuery$1(event) : null;
  if (ssrError && ssrError.statusCode) {
    ssrError.statusCode = Number.parseInt(ssrError.statusCode);
  }
  if (ssrError && !("__unenv__" in event.node.req)) {
    throw createError({
      statusCode: 404,
      statusMessage: "Page Not Found: /__nuxt_error"
    });
  }
  const isRenderingIsland = event.path.startsWith("/__nuxt_island");
  const islandContext = isRenderingIsland ? await getIslandContext(event) : void 0;
  let url = ssrError?.url || islandContext?.url || event.path;
  const isRenderingPayload = PAYLOAD_URL_RE.test(url) && !isRenderingIsland;
  if (isRenderingPayload) {
    url = url.substring(0, url.lastIndexOf("/")) || "/";
    event._path = url;
    event.node.req.url = url;
  }
  const routeOptions = getRouteRules(event);
  const head = createServerHead({
    plugins: unheadPlugins
  });
  const headEntryOptions = { mode: "server" };
  if (!isRenderingIsland) {
    head.push(appHead, headEntryOptions);
  }
  const ssrContext = {
    url,
    event,
    runtimeConfig: useRuntimeConfig(event),
    noSSR: event.context.nuxt?.noSSR || routeOptions.ssr === false && !isRenderingIsland || (false),
    head,
    error: !!ssrError,
    nuxt: void 0,
    /* NuxtApp */
    payload: ssrError ? { error: ssrError } : {},
    _payloadReducers: /* @__PURE__ */ Object.create(null),
    modules: /* @__PURE__ */ new Set(),
    islandContext
  };
  const renderer = ssrContext.noSSR ? await getSPARenderer() : await getSSRRenderer();
  const _rendered = await renderer.renderToString(ssrContext).catch(async (error) => {
    if (ssrContext._renderResponse && error.message === "skipping render") {
      return {};
    }
    const _err = !ssrError && ssrContext.payload?.error || error;
    await ssrContext.nuxt?.hooks.callHook("app:error", _err);
    throw _err;
  });
  await ssrContext.nuxt?.hooks.callHook("app:rendered", { ssrContext, renderResult: _rendered });
  if (ssrContext._renderResponse) {
    return ssrContext._renderResponse;
  }
  if (ssrContext.payload?.error && !ssrError) {
    throw ssrContext.payload.error;
  }
  if (isRenderingPayload) {
    const response2 = renderPayloadResponse(ssrContext);
    return response2;
  }
  const inlinedStyles = isRenderingIsland ? await renderInlineStyles(ssrContext.modules ?? []) : [];
  const NO_SCRIPTS = routeOptions.experimentalNoScripts;
  const { styles, scripts } = getRequestDependencies(ssrContext, renderer.rendererContext);
  if (inlinedStyles.length) {
    head.push({ style: inlinedStyles });
  }
  if (!isRenderingIsland || true) {
    const link = [];
    for (const style in styles) {
      const resource = styles[style];
      if ("inline" in getQuery(resource.file)) {
        continue;
      }
      if (!isRenderingIsland || resource.file.includes("scoped") && !resource.file.includes("pages/")) {
        link.push({ rel: "stylesheet", href: renderer.rendererContext.buildAssetsURL(resource.file) });
      }
    }
    if (link.length) {
      head.push({ link }, headEntryOptions);
    }
  }
  if (!NO_SCRIPTS && !isRenderingIsland) {
    head.push({
      link: getPreloadLinks(ssrContext, renderer.rendererContext)
    }, headEntryOptions);
    head.push({
      link: getPrefetchLinks(ssrContext, renderer.rendererContext)
    }, headEntryOptions);
    head.push({
      script: renderPayloadJsonScript({ ssrContext, data: ssrContext.payload }) 
    }, {
      ...headEntryOptions,
      // this should come before another end of body scripts
      tagPosition: "bodyClose",
      tagPriority: "high"
    });
  }
  if (!routeOptions.experimentalNoScripts && !isRenderingIsland) {
    head.push({
      script: Object.values(scripts).map((resource) => ({
        type: resource.module ? "module" : null,
        src: renderer.rendererContext.buildAssetsURL(resource.file),
        defer: resource.module ? null : true,
        // if we are rendering script tag payloads that import an async payload
        // we need to ensure this resolves before executing the Nuxt entry
        tagPosition: "head",
        crossorigin: ""
      }))
    }, headEntryOptions);
  }
  const { headTags, bodyTags, bodyTagsOpen, htmlAttrs, bodyAttrs } = await renderSSRHead(head, renderSSRHeadOptions);
  const htmlContext = {
    island: isRenderingIsland,
    htmlAttrs: htmlAttrs ? [htmlAttrs] : [],
    head: normalizeChunks([headTags]),
    bodyAttrs: bodyAttrs ? [bodyAttrs] : [],
    bodyPrepend: normalizeChunks([bodyTagsOpen, ssrContext.teleports?.body]),
    body: [
      replaceIslandTeleports(ssrContext, _rendered.html) ,
      APP_TELEPORT_OPEN_TAG + (HAS_APP_TELEPORTS ? joinTags([ssrContext.teleports?.[`#${appTeleportAttrs.id}`]]) : "") + APP_TELEPORT_CLOSE_TAG
    ],
    bodyAppend: [bodyTags]
  };
  await nitroApp.hooks.callHook("render:html", htmlContext, { event });
  if (isRenderingIsland && islandContext) {
    const islandHead = {};
    for (const entry of head.headEntries()) {
      for (const [key, value] of Object.entries(resolveUnrefHeadInput(entry.input))) {
        const currentValue = islandHead[key];
        if (Array.isArray(currentValue)) {
          currentValue.push(...value);
        }
        islandHead[key] = value;
      }
    }
    islandHead.link = islandHead.link || [];
    islandHead.style = islandHead.style || [];
    const islandResponse = {
      id: islandContext.id,
      head: islandHead,
      html: getServerComponentHTML(htmlContext.body),
      components: getClientIslandResponse(ssrContext),
      slots: getSlotIslandResponse(ssrContext)
    };
    await nitroApp.hooks.callHook("render:island", islandResponse, { event, islandContext });
    const response2 = {
      body: JSON.stringify(islandResponse, null, 2),
      statusCode: getResponseStatus(event),
      statusMessage: getResponseStatusText(event),
      headers: {
        "content-type": "application/json;charset=utf-8",
        "x-powered-by": "Nuxt"
      }
    };
    return response2;
  }
  const response = {
    body: renderHTMLDocument(htmlContext),
    statusCode: getResponseStatus(event),
    statusMessage: getResponseStatusText(event),
    headers: {
      "content-type": "text/html;charset=utf-8",
      "x-powered-by": "Nuxt"
    }
  };
  return response;
});
function lazyCachedFunction(fn) {
  let res = null;
  return () => {
    if (res === null) {
      res = fn().catch((err) => {
        res = null;
        throw err;
      });
    }
    return res;
  };
}
function normalizeChunks(chunks) {
  return chunks.filter(Boolean).map((i) => i.trim());
}
function joinTags(tags) {
  return tags.join("");
}
function joinAttrs(chunks) {
  if (chunks.length === 0) {
    return "";
  }
  return " " + chunks.join(" ");
}
function renderHTMLDocument(html) {
  return `<!DOCTYPE html><html${joinAttrs(html.htmlAttrs)}><head>${joinTags(html.head)}</head><body${joinAttrs(html.bodyAttrs)}>${joinTags(html.bodyPrepend)}${joinTags(html.body)}${joinTags(html.bodyAppend)}</body></html>`;
}
async function renderInlineStyles(usedModules) {
  const styleMap = await getSSRStyles();
  const inlinedStyles = /* @__PURE__ */ new Set();
  for (const mod of usedModules) {
    if (mod in styleMap) {
      for (const style of await styleMap[mod]()) {
        inlinedStyles.add(style);
      }
    }
  }
  return Array.from(inlinedStyles).map((style) => ({ innerHTML: style }));
}
function renderPayloadResponse(ssrContext) {
  return {
    body: stringify(splitPayload(ssrContext).payload, ssrContext._payloadReducers) ,
    statusCode: getResponseStatus(ssrContext.event),
    statusMessage: getResponseStatusText(ssrContext.event),
    headers: {
      "content-type": "application/json;charset=utf-8" ,
      "x-powered-by": "Nuxt"
    }
  };
}
function renderPayloadJsonScript(opts) {
  const contents = opts.data ? stringify(opts.data, opts.ssrContext._payloadReducers) : "";
  const payload = {
    "type": "application/json",
    "innerHTML": contents,
    "data-nuxt-data": appId,
    "data-ssr": !(opts.ssrContext.noSSR)
  };
  {
    payload.id = "__NUXT_DATA__";
  }
  if (opts.src) {
    payload["data-src"] = opts.src;
  }
  const config = uneval(opts.ssrContext.config);
  return [
    payload,
    {
      innerHTML: `window.__NUXT__={};window.__NUXT__.config=${config}`
    }
  ];
}
function splitPayload(ssrContext) {
  const { data, prerenderedAt, ...initial } = ssrContext.payload;
  return {
    initial: { ...initial, prerenderedAt },
    payload: { data, prerenderedAt }
  };
}
function getServerComponentHTML(body) {
  const match = body[0].match(ROOT_NODE_REGEX);
  return match ? match[1] : body[0];
}
const SSR_SLOT_TELEPORT_MARKER = /^uid=([^;]*);slot=(.*)$/;
const SSR_CLIENT_TELEPORT_MARKER = /^uid=([^;]*);client=(.*)$/;
const SSR_CLIENT_SLOT_MARKER = /^island-slot=[^;]*;(.*)$/;
function getSlotIslandResponse(ssrContext) {
  if (!ssrContext.islandContext || !Object.keys(ssrContext.islandContext.slots).length) {
    return void 0;
  }
  const response = {};
  for (const slot in ssrContext.islandContext.slots) {
    response[slot] = {
      ...ssrContext.islandContext.slots[slot],
      fallback: ssrContext.teleports?.[`island-fallback=${slot}`]
    };
  }
  return response;
}
function getClientIslandResponse(ssrContext) {
  if (!ssrContext.islandContext || !Object.keys(ssrContext.islandContext.components).length) {
    return void 0;
  }
  const response = {};
  for (const clientUid in ssrContext.islandContext.components) {
    const html = ssrContext.teleports?.[clientUid].replaceAll("<!--teleport start anchor-->", "") || "";
    response[clientUid] = {
      ...ssrContext.islandContext.components[clientUid],
      html,
      slots: getComponentSlotTeleport(ssrContext.teleports ?? {})
    };
  }
  return response;
}
function getComponentSlotTeleport(teleports) {
  const entries = Object.entries(teleports);
  const slots = {};
  for (const [key, value] of entries) {
    const match = key.match(SSR_CLIENT_SLOT_MARKER);
    if (match) {
      const [, slot] = match;
      if (!slot) {
        continue;
      }
      slots[slot] = value;
    }
  }
  return slots;
}
function replaceIslandTeleports(ssrContext, html) {
  const { teleports, islandContext } = ssrContext;
  if (islandContext || !teleports) {
    return html;
  }
  for (const key in teleports) {
    const matchClientComp = key.match(SSR_CLIENT_TELEPORT_MARKER);
    if (matchClientComp) {
      const [, uid, clientId] = matchClientComp;
      if (!uid || !clientId) {
        continue;
      }
      html = html.replace(new RegExp(` data-island-uid="${uid}" data-island-component="${clientId}"[^>]*>`), (full) => {
        return full + teleports[key];
      });
      continue;
    }
    const matchSlot = key.match(SSR_SLOT_TELEPORT_MARKER);
    if (matchSlot) {
      const [, uid, slot] = matchSlot;
      if (!uid || !slot) {
        continue;
      }
      html = html.replace(new RegExp(` data-island-uid="${uid}" data-island-slot="${slot}"[^>]*>`), (full) => {
        return full + teleports[key];
      });
    }
  }
  return html;
}

const renderer$1 = /*#__PURE__*/Object.freeze({
  __proto__: null,
  default: renderer
});

defineCachedFunction(
  async (event, resolvers, runtimeConfig, nitro) => {
    return buildSitemapIndexInternal(resolvers, runtimeConfig, nitro);
  },
  {
    name: "sitemap:index",
    group: "sitemap",
    maxAge: 60 * 10,
    // 10 minutes default
    base: "sitemap",
    // Use the sitemap storage
    getKey: (event) => {
      const host = getHeader(event, "host") || getHeader(event, "x-forwarded-host") || "";
      const proto = getHeader(event, "x-forwarded-proto") || "https";
      return `sitemap-index-${proto}-${host}`;
    },
    swr: true
    // Enable stale-while-revalidate
  }
);
async function buildSitemapIndexInternal(resolvers, runtimeConfig, nitro) {
  const {
    sitemaps,
    // enhancing
    autoLastmod,
    // chunking
    defaultSitemapsChunkSize,
    autoI18n,
    isI18nMapped,
    sortEntries,
    sitemapsPathPrefix
  } = runtimeConfig;
  if (!sitemaps)
    throw new Error("Attempting to build a sitemap index without required `sitemaps` configuration.");
  function maybeSort(urls) {
    return sortEntries ? sortInPlace(urls) : urls;
  }
  const chunks = {};
  const allFailedSources = [];
  for (const sitemapName in sitemaps) {
    if (sitemapName === "index" || sitemapName === "chunks") continue;
    const sitemapConfig = sitemaps[sitemapName];
    if (sitemapConfig.chunks || sitemapConfig._isChunking) {
      sitemapConfig._isChunking = true;
      sitemapConfig._chunkSize = typeof sitemapConfig.chunks === "number" ? sitemapConfig.chunks : sitemapConfig.chunkSize || defaultSitemapsChunkSize || 1e3;
    } else {
      chunks[sitemapName] = chunks[sitemapName] || { urls: [] };
    }
  }
  if (typeof sitemaps.chunks !== "undefined") {
    const sitemap = sitemaps.chunks;
    let sourcesInput = await globalSitemapSources();
    if (nitro && resolvers.event) {
      const ctx = {
        event: resolvers.event,
        sitemapName: sitemap.sitemapName,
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
    allFailedSources.push(...failedSources);
    const resolvedCtx = {
      urls: sources.flatMap((s) => s.urls),
      sitemapName: sitemap.sitemapName,
      event: resolvers.event
    };
    await nitro?.hooks.callHook("sitemap:input", resolvedCtx);
    const normalisedUrls = resolveSitemapEntries(sitemap, resolvedCtx.urls, { autoI18n, isI18nMapped }, resolvers);
    const enhancedUrls = normalisedUrls.map((e) => defu$1(e, sitemap.defaults));
    const sortedUrls = maybeSort(enhancedUrls);
    sortedUrls.forEach((url, i) => {
      const chunkIndex = Math.floor(i / defaultSitemapsChunkSize);
      chunks[chunkIndex] = chunks[chunkIndex] || { urls: [] };
      chunks[chunkIndex].urls.push(url);
    });
  }
  const entries = [];
  for (const name in chunks) {
    const sitemap = chunks[name];
    const entry = {
      _sitemapName: name,
      sitemap: resolvers.canonicalUrlResolver(joinURL(sitemapsPathPrefix || "", `/${name}.xml`))
    };
    let lastmod = sitemap.urls.filter((a) => !!a?.lastmod).map((a) => typeof a.lastmod === "string" ? new Date(a.lastmod) : a.lastmod).sort((a, b) => (b?.getTime() || 0) - (a?.getTime() || 0))?.[0];
    if (!lastmod && autoLastmod)
      lastmod = /* @__PURE__ */ new Date();
    if (lastmod)
      entry.lastmod = normaliseDate(lastmod);
    entries.push(entry);
  }
  for (const sitemapName in sitemaps) {
    const sitemapConfig = sitemaps[sitemapName];
    if (sitemapName !== "index" && sitemapConfig._isChunking) {
      const chunkSize = sitemapConfig._chunkSize || defaultSitemapsChunkSize || 1e3;
      let sourcesInput = sitemapConfig.includeAppSources ? await globalSitemapSources() : [];
      sourcesInput.push(...await childSitemapSources(sitemapConfig));
      if (nitro && resolvers.event) {
        const ctx = {
          event: resolvers.event,
          sitemapName: sitemapConfig.sitemapName,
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
      allFailedSources.push(...failedSources);
      const resolvedCtx = {
        urls: sources.flatMap((s) => s.urls),
        sitemapName: sitemapConfig.sitemapName,
        event: resolvers.event
      };
      await nitro?.hooks.callHook("sitemap:input", resolvedCtx);
      const normalisedUrls = resolveSitemapEntries(sitemapConfig, resolvedCtx.urls, { autoI18n, isI18nMapped }, resolvers);
      const totalUrls = normalisedUrls.length;
      const chunkCount = Math.ceil(totalUrls / chunkSize);
      sitemapConfig._chunkCount = chunkCount;
      for (let i = 0; i < chunkCount; i++) {
        const chunkName = `${sitemapName}-${i}`;
        const entry = {
          _sitemapName: chunkName,
          sitemap: resolvers.canonicalUrlResolver(joinURL(sitemapsPathPrefix || "", `/${chunkName}.xml`))
        };
        const chunkUrls = normalisedUrls.slice(i * chunkSize, (i + 1) * chunkSize);
        let lastmod = chunkUrls.filter((a) => !!a?.lastmod).map((a) => typeof a.lastmod === "string" ? new Date(a.lastmod) : a.lastmod).sort((a, b) => (b?.getTime() || 0) - (a?.getTime() || 0))?.[0];
        if (!lastmod && autoLastmod)
          lastmod = /* @__PURE__ */ new Date();
        if (lastmod)
          entry.lastmod = normaliseDate(lastmod);
        entries.push(entry);
      }
    }
  }
  if (sitemaps.index) {
    entries.push(...sitemaps.index.sitemaps.map((entry) => {
      return typeof entry === "string" ? { sitemap: entry } : entry;
    }));
  }
  return { entries, failedSources: allFailedSources };
}
function urlsToIndexXml(sitemaps, resolvers, { version, xsl, credits, minify }, errorInfo) {
  const sitemapXml = sitemaps.map((e) => [
    "    <sitemap>",
    `        <loc>${escapeValueForXml(e.sitemap)}</loc>`,
    // lastmod is optional
    e.lastmod ? `        <lastmod>${escapeValueForXml(e.lastmod)}</lastmod>` : false,
    "    </sitemap>"
  ].filter(Boolean).join("\n")).join("\n");
  const xmlParts = [
    '<?xml version="1.0" encoding="UTF-8"?>'
  ];
  if (xsl) {
    let relativeBaseUrl = resolvers.relativeBaseUrlResolver?.(xsl) ?? xsl;
    if (errorInfo && errorInfo.messages.length > 0) {
      relativeBaseUrl = withQuery(relativeBaseUrl, {
        errors: "true",
        error_messages: errorInfo.messages,
        error_urls: errorInfo.urls
      });
    }
    xmlParts.push(`<?xml-stylesheet type="text/xsl" href="${escapeValueForXml(relativeBaseUrl)}"?>`);
  }
  xmlParts.push(
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    sitemapXml,
    "</sitemapindex>"
  );
  if (credits) {
    xmlParts.push(`<!-- XML Sitemap Index generated by @nuxtjs/sitemap v${version} at ${(/* @__PURE__ */ new Date()).toISOString()} -->`);
  }
  return minify ? xmlParts.join("").replace(/(?<!<[^>]*)\s(?![^<]*>)/g, "") : xmlParts.join("\n");
}
async function buildSitemapIndex(resolvers, runtimeConfig, nitro) {
  return buildSitemapIndexInternal(resolvers, runtimeConfig, nitro);
}

const sitemap_index_xml = defineEventHandler(async (e) => {
  const runtimeConfig = useSitemapRuntimeConfig();
  const nitro = useNitroApp();
  const resolvers = useNitroUrlResolvers(e);
  const { entries: sitemaps, failedSources } = await buildSitemapIndex(resolvers, runtimeConfig, nitro);
  const indexResolvedCtx = { sitemaps, event: e };
  await nitro.hooks.callHook("sitemap:index-resolved", indexResolvedCtx);
  const errorInfo = failedSources.length > 0 ? {
    messages: failedSources.map((f) => f.error),
    urls: failedSources.map((f) => f.url)
  } : void 0;
  const output = urlsToIndexXml(indexResolvedCtx.sitemaps, resolvers, runtimeConfig, errorInfo);
  const ctx = { sitemap: output, sitemapName: "sitemap", event: e };
  await nitro.hooks.callHook("sitemap:output", ctx);
  setHeader(e, "Content-Type", "text/xml; charset=UTF-8");
  if (runtimeConfig.cacheMaxAgeSeconds) {
    setHeader(e, "Cache-Control", `public, max-age=${runtimeConfig.cacheMaxAgeSeconds}, s-maxage=${runtimeConfig.cacheMaxAgeSeconds}, stale-while-revalidate=3600`);
    const now = /* @__PURE__ */ new Date();
    setHeader(e, "X-Sitemap-Generated", now.toISOString());
    setHeader(e, "X-Sitemap-Cache-Duration", `${runtimeConfig.cacheMaxAgeSeconds}s`);
    const expiryTime = new Date(now.getTime() + runtimeConfig.cacheMaxAgeSeconds * 1e3);
    setHeader(e, "X-Sitemap-Cache-Expires", expiryTime.toISOString());
    const remainingSeconds = Math.floor((expiryTime.getTime() - now.getTime()) / 1e3);
    setHeader(e, "X-Sitemap-Cache-Remaining", `${remainingSeconds}s`);
  } else {
    setHeader(e, "Cache-Control", `no-cache, no-store`);
  }
  return ctx.sitemap;
});

const sitemap_index_xml$1 = /*#__PURE__*/Object.freeze({
  __proto__: null,
  default: sitemap_index_xml
});

const _sitemap__xml = defineEventHandler(async (e) => {
  const runtimeConfig = useSitemapRuntimeConfig(e);
  const { sitemaps } = runtimeConfig;
  let sitemapName = getRouterParam(e, "sitemap");
  if (!sitemapName) {
    const path = e.path;
    const match = path.match(/(?:\/__sitemap__\/)?([^/]+)\.xml$/);
    if (match) {
      sitemapName = match[1];
    }
  }
  if (!sitemapName) {
    return createError({
      statusCode: 400,
      message: "Invalid sitemap request"
    });
  }
  sitemapName = withoutLeadingSlash(withoutTrailingSlash(sitemapName.replace(".xml", "").replace("__sitemap__/", "").replace(runtimeConfig.sitemapsPathPrefix || "", "")));
  const chunkInfo = parseChunkInfo(sitemapName, sitemaps, runtimeConfig.defaultSitemapsChunkSize);
  const isAutoChunked = typeof sitemaps.chunks !== "undefined" && !Number.isNaN(Number(sitemapName));
  const sitemapExists = sitemapName in sitemaps || chunkInfo.baseSitemapName in sitemaps || isAutoChunked;
  if (!sitemapExists) {
    return createError({
      statusCode: 404,
      message: `Sitemap "${sitemapName}" not found.`
    });
  }
  if (chunkInfo.isChunked && chunkInfo.chunkIndex !== void 0) {
    const baseSitemap = sitemaps[chunkInfo.baseSitemapName];
    if (baseSitemap && !baseSitemap.chunks && !baseSitemap._isChunking) {
      return createError({
        statusCode: 404,
        message: `Sitemap "${chunkInfo.baseSitemapName}" does not support chunking.`
      });
    }
    if (baseSitemap?._chunkCount !== void 0 && chunkInfo.chunkIndex >= baseSitemap._chunkCount) {
      return createError({
        statusCode: 404,
        message: `Chunk ${chunkInfo.chunkIndex} does not exist for sitemap "${chunkInfo.baseSitemapName}".`
      });
    }
  }
  const sitemapConfig = getSitemapConfig(sitemapName, sitemaps, runtimeConfig.defaultSitemapsChunkSize);
  return createSitemap(e, sitemapConfig, runtimeConfig);
});

const _sitemap__xml$1 = /*#__PURE__*/Object.freeze({
  __proto__: null,
  default: _sitemap__xml
});

const styles = {};

const styles$1 = /*#__PURE__*/Object.freeze({
  __proto__: null,
  default: styles
});

const template = "";

const _virtual__spaTemplate = /*#__PURE__*/Object.freeze({
  __proto__: null,
  template: template
});
//# sourceMappingURL=index.mjs.map
