import type { FetchOptions } from 'ofetch';
import { appStore } from '@/store/modules/app/index';

// 获取 baseURL 的通用函数
const getBaseURL = () => {
  if (process.env.NODE_ENV === 'development') {
    // 开发环境
    return 'http://127.0.0.1:82/member';
  } else {
    // 生产环境
    if (import.meta.client) {
      return `https://${window.location.host}/member-api/member`;
    } else {
      const headers = useRequestHeaders(['host']);
      const host = headers.host; // 默认值兜底
      return `https://${host}/member-api/member`;
    }
  }
};

// 封装 useApiFetch
export const useApiFetch = async <T = unknown>(url: string, options: FetchOptions = {}) => {
  const baseUrl = getBaseURL();
  const fullUrl = `${baseUrl}${url}`;
  const token = useCookie('token');
  if (token.value) {
    options.headers = { ...options.headers, token: token.value };
  }

  // 添加默认超时配置,防止请求卡死
  const defaultOptions = {
    timeout: 30000, // 30秒超时
    retry: 1, // 失败重试1次
    retryDelay: 500, // 重试延迟500ms
    ...options,
  };

  // 服务端用 useFetch，客户端用 $fetch
  if (process.server) {
    const { data, pending, error, refresh } = await useFetch<T>(fullUrl, {
      ...defaultOptions,
      onResponse: ({ response }: any) => {
        if (process.client && response._data?.code !== 200) {
          window.$message?.error(response._data.msg);
        }
      },
    } as any);
    return { data: data.value as any | null, pending: pending.value, error: error.value, refresh };
  } else {
    try {
      const data = await $fetch<T>(fullUrl, {
        ...defaultOptions,
        onResponse: ({ response }: any) => {
          if (response._data?.code !== 200) {
            if (response._data?.msg !== '认证不通过') {
              window.$message?.error(response._data.msg);
              if (response._data.code === 401) {
                // Token 失效：清理本地登录状态并跳转登录页
                const token = useCookie('token');
                token.value = null;
                const userInfo = useState('userInfo');
                userInfo.value = null;
                navigateTo('/login');
              }
            }
          }
        },
      } as any);
      return {
        data,
        pending: false,
        error: null,
      };
    } catch (err) {
      console.error('客户端请求失败:', err);
      return {
        data: null,
        pending: false,
        error: err as Error,
        refresh: () => useApiFetch(url, options),
      };
    }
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
