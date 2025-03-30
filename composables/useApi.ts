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
  const token = useCookie('token');
  if (token.value) {
    options.headers = { ...options.headers, token: token.value };
  }

  // 服务端用 useFetch，客户端用 $fetch
  if (process.server) {
    const { data, pending, error, refresh } = await useFetch<T>(fullUrl, {
      ...options,
      onResponse: ({ response }: any) => {
        console.log(JSON.stringify(response), 'responseresponseresponseresponse');
        if (process.client && response._data?.code !== 200) {
          window.$message?.error(response._data.msg);
        }
      },
    } as any);
    console.log(data, 'UUUUUUUUUUUUUUUUUUU (server)');
    return { data: data.value as any | null, pending: pending.value, error: error.value, refresh };
  } else {
    try {
      const data = await $fetch<T>(fullUrl, {
        ...options,
        onResponse: ({ response }: any) => {
          console.log(JSON.stringify(response), 'responseresponseresponseresponse');
          if (response._data?.code !== 200) {
            window.$message?.error(response._data.msg);
          }
        },
      } as any);
      console.log(data, 'UUUUUUUUUUUUUUUUUUU (client)');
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
