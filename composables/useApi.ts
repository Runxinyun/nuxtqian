import type { FetchOptions } from 'ofetch';

// 获取 baseURL 的通用函数
const getBaseURL = () => {
  if (process.env.NODE_ENV === 'development') {
    // 开发环境
    return 'https://template.reckonkvm.com/member-api';
  } else {
    // 生产环境
    const headers = useRequestHeaders(['host']);
    console.log(headers, '>>>>');
    const host = headers.host; // 默认值兜底

    console.log(host, '>>>>');

    // return `https://${host}/member-api`;
    return `https://template.reckonkvm.com/member-api`;
  }
};

// 封装 useApiFetch
export const useApiFetch = async <T = unknown>(url: string, options: FetchOptions = {}) => {
  const baseUrl = getBaseURL();
  const fullUrl = `${baseUrl}${url}`;

  // 添加 token（可选）
  const token = useCookie('token');
  if (token.value) {
    options.headers = {
      ...options.headers,
      token: token.value,
    };
  }
  const { data, pending, error, refresh } = await useFetch<T>(fullUrl, {
    ...options,
    // 简单响应拦截：每次响应都进入
    onResponse: ({ response }: any) => {
      console.log(JSON.stringify(response), 'responseresponseresponseresponse');
      if (process.client) {
        if (response._data.code !== 200) {
          window.$message?.error(response._data.msg);
        }
      }
    },
  } as any);
  // 返回普通对象，而不是 Ref
  return {
    data: data.value as any | null, // 类型推导为 T 或 null
    pending: pending.value, // boolean
    error: error.value as Error | null, // Error 或 null
    refresh, // 保留刷新方法
  };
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
