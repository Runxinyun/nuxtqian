import type { FetchOptions } from 'ofetch';

type ApiFetchResult<T = unknown> = {
  data: T | null;
  pending: boolean;
  error: Error | null;
  refresh?: () => unknown;
};

type ApiFetchOptions = FetchOptions & {
  silentErrorMessage?: boolean;
  /** useFetch 去重 key，同一请求周期内相同 key 只发起一次 */
  key?: string;
  /**
   * 服务端也走 $fetch，不把响应写入 Nuxt payload。
   * 适合 sysBaseList 这类含大体积 base64、且结果会自行存进 useState 的接口，避免 payload 双份膨胀导致水合异常。
   */
  skipPayload?: boolean;
};

const getHeaderValue = (value: string | string[] | undefined) => {
  const raw = Array.isArray(value) ? value[0] : value;
  return String(raw || '').split(',')[0].trim();
};

const stripInternalNuxtPort = (host: string) => host.replace(/:(3000|3006)$/, '');

const getServerOrigin = () => {
  const headers = useRequestHeaders(['host', 'x-forwarded-host', 'x-forwarded-proto', 'origin', 'referer']);
  const forwardedHost = getHeaderValue(headers['x-forwarded-host']);
  const requestHost = getHeaderValue(headers.host);
  const host = stripInternalNuxtPort(forwardedHost || requestHost || 'localhost');
  const protocolFromHeader = getHeaderValue(headers['x-forwarded-proto']);

  const protocolFromUrlHeader = [headers.origin, headers.referer]
    .map((value) => {
      if (!value) return '';
      try {
        return new URL(String(value)).protocol.replace(':', '');
      } catch {
        return '';
      }
    })
    .find(Boolean);

  return `${protocolFromHeader || protocolFromUrlHeader || 'https'}://${host}`;
};

const normalizeBaseURL = (baseURL: string) => baseURL.replace(/\/+$/, '');

const getServerApiBaseURL = () => {
  const config = useRuntimeConfig();
  const configuredBaseURL = String(config.apiBaseUrl || '').trim();
  if (configuredBaseURL) {
    return normalizeBaseURL(configuredBaseURL);
  }

  const origin = getServerOrigin();
  return `${normalizeBaseURL(origin)}/member-api/member`;
};

// 获取 baseURL 的通用函数
const getBaseURL = () => {
  if (process.env.NODE_ENV === 'development') {
    // 开发环境
    return 'http://aaa.baidu.com:82/member';
  } else {
    // 生产环境：与当前请求保持同源，避免 SSR 首屏把 HTTP 请求误拼成 HTTPS。
    if (import.meta.client) {
      return `${window.location.origin}/member-api/member`;
    }
    return getServerApiBaseURL();
  }
};

const isInvalidTokenResponse = (payload: any) => {
  const code = Number(payload?.code);
  const msg = String(payload?.msg ?? payload?.message ?? '').toLowerCase();
  return (
    code === 401 ||
    msg.includes('无效token') ||
    msg.includes('token无效') ||
    msg.includes('token失效') ||
    msg.includes('token过期') ||
    msg.includes('登录已过期') ||
    msg.includes('登录过期') ||
    msg.includes('登录失效') ||
    msg.includes('请先登录') ||
    msg.includes('未登录')
  );
};

const buildFetchKey = (url: string, options: FetchOptions) => {
  const method = String(options.method || 'GET').toUpperCase();
  const params = options.params != null ? JSON.stringify(options.params) : '';
  const body =
    options.body != null
      ? typeof options.body === 'string'
        ? options.body
        : JSON.stringify(options.body)
      : '';
  return `api:${method}:${url}:${params}:${body}`;
};

const redirectToLoginForInvalidToken = (message?: string) => {
  if (!import.meta.client) return;

  const token = useCookie('token');
  const userInfo = useState('userInfo');
  token.value = null;
  userInfo.value = null;
  window.$message?.error(message || '登录已失效，请重新登录');
  navigateTo('/login');
};

// 封装 useApiFetch
export const useApiFetch = async <T = unknown>(url: string, options: ApiFetchOptions = {}): Promise<ApiFetchResult<T>> => {
  const baseUrl = getBaseURL();
  const fullUrl = `${baseUrl}${url}`;
  const token = useCookie('token');
  if (token.value) {
    options.headers = { ...options.headers, token: token.value };
  }

  const { silentErrorMessage, skipPayload, ...fetchOptions } = options;

  const defaultOptions = {
    timeout: import.meta.server ? 8000 : 30000,
    retry: import.meta.server ? 0 : 1,
    retryDelay: 500,
    ignoreResponseError: true,
    ...fetchOptions,
  };

  const fetchKey = fetchOptions.key || buildFetchKey(url, fetchOptions);

  const runRawFetch = async (): Promise<ApiFetchResult<T>> => {
    try {
      const data = await $fetch<T>(fullUrl, {
        ...defaultOptions,
        onResponse: ({ response }: any) => {
          const responseData = response._data;
          if (import.meta.client && responseData?.code !== 200 && isInvalidTokenResponse(responseData)) {
            redirectToLoginForInvalidToken(responseData?.msg);
            return;
          }

          if (import.meta.client && responseData?.code !== 200 && !silentErrorMessage) {
            if (responseData?.msg !== '认证不通过') {
              window.$message?.error(responseData.msg);
            }
          }
        },
      } as any);
      return {
        data,
        pending: false,
        error: null,
        refresh: () => useApiFetch(url, options),
      };
    } catch (err) {
      console.error(import.meta.server ? '服务端请求失败:' : '客户端请求失败:', err);
      return {
        data: null,
        pending: false,
        error: err as Error,
        refresh: () => useApiFetch(url, options),
      };
    }
  };

  // 客户端，或显式跳过 payload：统一 $fetch，避免大响应进 Nuxt 缓存
  if (import.meta.client || skipPayload) {
    return runRawFetch();
  }

  try {
    const { data, pending, error, refresh } = await useFetch<T>(fullUrl, {
      key: fetchKey,
      ...defaultOptions,
      onResponse: ({ response }: any) => {
        if (process.client && response._data?.code !== 200 && !silentErrorMessage) {
          window.$message?.error(response._data.msg);
        }
      },
    } as any);
    return { data: data.value as T | null, pending: pending.value, error: error.value, refresh };
  } catch (err) {
    console.error('服务端请求失败:', err);
    return {
      data: null,
      pending: false,
      error: err as Error,
      refresh: () => useApiFetch(url, options),
    };
  }
};

// 封装 useApiAsyncData
export const useApiAsyncData = <T = unknown>(key: string, url: string, options: FetchOptions = {}) => {
  const baseUrl = getBaseURL();
  const fullUrl = `${baseUrl}${url}`;

  // 添加 token（可选）
  const token = useCookie('token');
  if (token.value) {
    options.headers = {
      ...options.headers,
      Authorization: `Bearer ${token.value}`,
    };
  }

  const { data, pending, error, refresh } = useAsyncData<T>(key, () => $fetch(fullUrl, options as any));

  // 返回普通对象
  return {
    data: data.value as T | null,
    pending: pending.value,
    error: error.value as Error | null,
    refresh,
  };
};
